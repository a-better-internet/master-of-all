/*
 * Engine audit (SPEC A6–A11). Usage: node tests/audit.js   — exits 1 on any failure.
 *   A6  denormals: a 20 s silent tail renders no slower than 1.3× the active part
 *   A7  NaN fuzz: 300 random patches with every continuous knob pushed to min or max → finite output;
 *       an injected NaN is caught and audio is finite again within 50 ms
 *   A8  zipper: a 0→max jump on level/mix/gain knobs under a 1 kHz sine adds < −80 dBFS above 12 kHz
 *   A9  preset switching: no click energy (> +1 dB above 8 kHz vs. before the switch) and a gap ≤ 60 ms
 *   A10 recording: rec chunks equal the rendered output bit-exactly; 24-bit error ≈ TPDF theory
 *   A11 every normalled input points at a real output
 */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const SR = 48000;
const root = path.join(__dirname, '..', 'js');
globalThis.sampleRate = SR;
for (const f of ['specs.js', 'patch.js', 'presets.js', 'wav.js']) vm.runInThisContext(fs.readFileSync(path.join(root, f), 'utf8'), { filename: f });
const { Engine } = require(path.join(root, 'dsp.js'))();

let fails = 0;
const check = (ok, msg) => { console.log((ok ? '  ok   ' : '  FAIL ') + msg); if (!ok) fails++; };
const B = 128;

function engine(state, msgs) {
  const e = new Engine({ postMessage: m => { if (msgs) msgs.push(m); } });
  if (state) e.msg(MasterPatch.toMessage(state));
  return e;
}
function run(e, seconds, onBlock) {
  const n = Math.ceil(seconds * SR / B), L = new Float32Array(n * B), R = new Float32Array(n * B);
  const bl = new Float32Array(B), br = new Float32Array(B);
  for (let k = 0; k < n; k++) { if (onBlock) onBlock(k * B, e); e.render(bl, br); L.set(bl, k * B); R.set(br, k * B); }
  return { L, R };
}
function patch(p, c) { return MasterPatch.fromPreset({ name: 'audit', p: Object.assign({ 'clock.run': 0 }, p), c }); }
// 4th-order Butterworth high-pass, for "energy above f" measurements
function hpRms(x, fc, from, to) {
  const mk = q => { const w = 2 * Math.PI * fc / SR, c = Math.cos(w), s = Math.sin(w), a = s / (2 * q), a0 = 1 + a; return [(1 + c) / 2 / a0, -(1 + c) / a0, (1 + c) / 2 / a0, -2 * c / a0, (1 - a) / a0]; };
  const st = [mk(0.5412), mk(1.3066)].map(k => ({ k, z1: 0, z2: 0 }));
  let sum = 0, n = 0;
  for (let i = 0; i < to; i++) {
    let v = x[i];
    for (const f of st) { const [b0, b1, b2, a1, a2] = f.k, y = b0 * v + f.z1; f.z1 = b1 * v - a1 * y + f.z2; f.z2 = b2 * v - a2 * y; v = y; }
    if (i >= from) { sum += v * v; n++; }
  }
  return Math.sqrt(sum / n);
}
const dB = x => 20 * Math.log10(x + 1e-20);

// ── A11 normals ──
console.log('A11 normals');
{
  const outs = new Set(); MASTER_SPECS.forEach(s => s.outs.forEach(o => outs.add(s.id + '.' + o)));
  const bad = []; MASTER_SPECS.forEach(s => Object.keys(s.normals || {}).forEach(k => { if (!outs.has(s.normals[k]) || !s.ins.includes(k)) bad.push(s.id + '.' + k); }));
  check(bad.length === 0, 'every normals target is a real output' + (bad.length ? ': ' + bad.join(', ') : ''));
}

// ── A6 denormal tails ──
console.log('A6 denormals');
{
  const st = patch({ 'cplx.pfreq': 261.6, 'cplx.timbre': 0.3, 'func1.atk': 2, 'func1.dec': 300, 'func1.rel': 300, 'lpg.m1': 1, 'filt.cut': 2000, 'filt.res': 0.6,
    'delay.fb': 0.6, 'delay.mix': 0.4, 'verb.decay': 0.85, 'verb.mix': 0.5, 'poly.atk': 2, 'poly.rel': 200 },
    [['cplx.out', 'lpg.in1'], ['func1.env', 'lpg.cv1'], ['lpg.out1', 'filt.in'], ['filt.lp', 'mix.in1'], ['poly.out', 'mix.in2'], ['mix.out', 'delay.in'], ['delay.out', 'verb.inL'], ['verb.L', 'out.L'], ['verb.R', 'out.R']]);
  // timing is noisy on a shared machine: best of 3 attempts
  let act = 0, tl = 0, pk = 0;
  for (let attempt = 0; attempt < 3; attempt++) {
    const e = engine(st);
    run(e, 0.2);
    e.msg({ t: 'noteOn', n: 60, v: 0.9 });
    let t0 = process.hrtime.bigint(); run(e, 2); act = Number(process.hrtime.bigint() - t0) / 2e9;
    e.msg({ t: 'noteOff', n: 60 });
    run(e, 10);
    t0 = process.hrtime.bigint(); const tail = run(e, 20); tl = Number(process.hrtime.bigint() - t0) / 20e9;
    pk = 0; for (let i = tail.L.length - SR; i < tail.L.length; i++) pk = Math.max(pk, Math.abs(tail.L[i]));
    if (tl <= act * 1.3) break;
  }
  check(tl <= act * 1.3, `(best of 3) silent tail rtf ${tl.toFixed(4)} vs active ${act.toFixed(4)} (≤ 1.3×); tail level ${dB(pk).toFixed(0)} dBFS`);
}

// ── A7 NaN fuzz + injection ──
console.log('A7 NaN fuzz (300 seeds, knobs at extremes)');
{
  let nonFinite = 0, panics = 0, worstSeed = -1;
  for (let seed = 1; seed <= 300; seed++) {
    const st = MasterPatch.randomize(seed), r = MasterPatch.prng(seed * 7 + 1);
    MASTER_SPECS.forEach(s => (s.params || []).forEach(q => {
      if (s.id === 'clock' && q.k === 'run') return;
      if (s.id === 'sqncr' && (q.k === 'rec' || q.k === 'loop')) return;
      st.params[s.id][q.k] = r() < 0.5 ? q.min : q.max; // every knob, switch and selector at an extreme
    }));
    st.params.out.level = 1; st.params.clock.run = 1;
    const msgs = [], e = engine(st, msgs);
    e.msg({ t: 'noteOn', n: 60 + (seed % 24), v: 1 });
    const { L, R } = run(e, 0.6);
    for (let i = 0; i < L.length; i++) if (!Number.isFinite(L[i]) || !Number.isFinite(R[i])) { nonFinite++; worstSeed = seed; break; }
    panics += msgs.filter(m => m.t === 'panic').length;
  }
  check(nonFinite === 0, `output always finite (${nonFinite} bad patches${worstSeed > 0 ? ', e.g. seed ' + worstSeed : ''}); NaN guard caught ${panics} internal instabilities`);
  const msgs = [], e = engine(MasterPatch.fromPreset(MASTER_PRESETS.find(p => p.name === 'Bongo Pings')), msgs);
  run(e, 1);
  e.by.cplx.pph = NaN; e.by.lpg.ch[0].f.ic1 = NaN; // poison internal state
  const { L } = run(e, 0.3);
  let firstBad = -1, lastBad = -1; for (let i = 0; i < L.length; i++) if (!Number.isFinite(L[i])) { if (firstBad < 0) firstBad = i; lastBad = i; }
  const recovered = msgs.some(m => m.t === 'panic');
  check(firstBad < 0 && recovered, `injected NaN never reaches the output and is reset (panic ${recovered ? 'raised' : 'missing'})`);
  let after = 0; for (let i = Math.round(0.05 * SR); i < L.length; i++) if (Number.isFinite(L[i])) after++;
  check(after === L.length - Math.round(0.05 * SR), 'audio finite again within 50 ms');
}

// ── A8 zipper ──
console.log('A8 zipper (0 → max jumps under a 1 kHz sine)');
{
  const cases = [
    ['mix.l1', { 'mix.l1': 0 }, [['cplx.sine', 'mix.in1'], ['mix.out', 'out.L']], 1],
    ['mix.master', { 'mix.master': 0 }, [['cplx.sine', 'mix.in1'], ['mix.out', 'out.L']], 1.5],
    ['util.a1', { 'util.a1': 0 }, [['cplx.sine', 'util.in1'], ['util.out1', 'out.L']], 1],
    ['lpg.o1 (VCA)', { 'lpg.o1': 0, 'lpg.m1': 0, 'lpg.a1': 0 }, [['cplx.sine', 'lpg.in1'], ['lpg.out1', 'out.L']], 1, 'lpg.o1'],
    ['ring.level', { 'ring.level': 0, 'ring.mix': 1 }, [['cplx.sine', 'ring.a'], ['ring.out', 'out.L']], 1],
    ['fold.mix', { 'fold.mix': 0, 'fold.gain': 0 }, [['cplx.sine', 'fold.in'], ['fold.out', 'out.L']], 1],
    ['delay.mix', { 'delay.mix': 0, 'delay.fb': 0 }, [['cplx.sine', 'delay.in'], ['delay.out', 'out.L']], 1],
    ['verb.mix', { 'verb.mix': 0 }, [['cplx.sine', 'verb.inL'], ['verb.L', 'out.L']], 1],
    ['out.level', { 'out.level': 0 }, [['cplx.sine', 'out.L']], 1]
  ];
  for (const [name, p, c, max, keyOverride] of cases) {
    const key = keyOverride || name.split(' ')[0], [m, k] = key.split('.');
    const st = patch(Object.assign({ 'cplx.pfreq': 1000, 'out.level': 0.5, 'verb.decay': 0 }, p), c);
    const e = engine(st);
    const { L } = run(e, 1.2, (pos, en) => { if (pos === Math.round(0.6 * SR / B) * B) en.msg({ t: 'param', m, k, v: max }); });
    const at = Math.round(0.6 * SR / B) * B;
    const jump = hpRms(L, 12000, at, at + Math.round(0.05 * SR)), steady = hpRms(L, 12000, at + Math.round(0.4 * SR), at + Math.round(0.5 * SR));
    const added = Math.sqrt(Math.max(0, jump * jump - steady * steady));
    const rms = (a, b) => { let q = 0; for (let i = a; i < b; i++) q += L[i] * L[i]; return Math.sqrt(q / (b - a)); };
    const lvBefore = rms(at - Math.round(0.1 * SR), at), lvAfter = rms(at + Math.round(0.3 * SR), at + Math.round(0.5 * SR));
    // gain knobs must raise the level; dry/wet crossfades must have reached the new value in the engine
    const crossfade = /\.mix$/.test(key) && m !== 'mix';
    const moved = crossfade ? Math.abs(e.by[m].p[e.by[m].I[k]] - max) < 1e-6 : dB(lvAfter) - dB(lvBefore) > 6;
    check(moved && dB(added) < -80, `${name.padEnd(14)} level ${dB(lvBefore).toFixed(0)} → ${dB(lvAfter).toFixed(0)} dBFS, adds ${added > 0 ? dB(added).toFixed(1) + ' dBFS' : 'nothing'} above 12 kHz`);
  }
}

// ── A9 preset switching ──
// The click test uses steady sines, so anything above 8 kHz or any step can only come from the switch
// itself (fade-out → reset/load → fade-in). Real preset pairs are used for the gap measurement.
console.log('A9 preset switching');
{
  function switchRun(stA, stB, secsA) {
    const msgs = [], e = engine(stA, msgs);
    run(e, secsA);
    const pre = run(e, 0.2).L;
    e.msg(MasterPatch.toMessage(stB));
    const n = Math.ceil(0.4 * SR / B), y = new Float32Array(n * B), bl = new Float32Array(B), br = new Float32Array(B);
    let gap = 0;
    for (let k = 0; k < n; k++) { e.render(bl, br); y.set(bl, k * B); if (e.out.fade < 0.5) gap += B; }
    return { pre, y, gap: gap / SR * 1000 };
  }
  const sineA = patch({ 'cplx.pfreq': 1000, 'out.level': 0.6, 'verb.mix': 0.35, 'verb.decay': 0.8 }, [['cplx.sine', 'verb.inL'], ['verb.L', 'out.L'], ['verb.R', 'out.R']]);
  const sineB = patch({ 'cplx.pfreq': 1000, 'out.level': 0.4 }, [['cplx.sine', 'out.L']]); // same pitch: equal filter leakage
  const { pre, y } = switchRun(sineA, sineB, 2);
  const all = new Float32Array(pre.length + y.length); all.set(pre); all.set(y, pre.length);
  const hfPre = hpRms(all, 8000, Math.round(0.05 * SR), pre.length), hfSw = hpRms(all, 8000, pre.length, pre.length + Math.round(0.15 * SR));
  const hfPost = hpRms(all, 8000, all.length - Math.round(0.1 * SR), all.length), ref = Math.max(hfPre, hfPost);
  check(dB(hfSw) - dB(ref) <= 1, `switch adds no energy above 8 kHz (${dB(hfSw).toFixed(1)} dBFS during, steady ${dB(hfPre).toFixed(1)} before / ${dB(hfPost).toFixed(1)} after)`);
  const maxStep = (x, a, b) => { let m = 0; for (let k = a + 1; k < b; k++) m = Math.max(m, Math.abs(x[k] - x[k - 1])); return m; };
  const steady = Math.max(maxStep(pre, 1, pre.length), maxStep(y, y.length - Math.round(0.1 * SR), y.length));
  const trans = maxStep(y, 1, Math.round(0.15 * SR));
  check(trans <= steady * 1.05, `no step at the swap (largest ${trans.toFixed(4)} vs steady ${steady.toFixed(4)})`);
  let worstGap = 0;
  for (let i = 0; i < 20; i++) {
    const a = MASTER_PRESETS[i * 5 % MASTER_PRESETS.length], b = MASTER_PRESETS[(i * 5 + 1) % MASTER_PRESETS.length];
    worstGap = Math.max(worstGap, switchRun(MasterPatch.fromPreset(a), MasterPatch.fromPreset(b), 0.8).gap);
  }
  check(worstGap <= 60, `silent gap ≤ 60 ms over 20 real preset pairs (worst ${worstGap.toFixed(1)} ms)`);
}

// ── A10 recording ──
console.log('A10 recording');
(async () => {
  const msgs = [], e = engine(MasterPatch.fromPreset(MASTER_PRESETS.find(p => p.name === 'Bongo Pings')), msgs);
  run(e, 0.5);
  e.msg({ t: 'rec', on: true });
  const { L, R } = run(e, 3.1);
  e.msg({ t: 'rec', on: false });
  const chunks = msgs.filter(m => m.t === 'rec');
  const n = chunks.reduce((s, c) => s + c.l.length, 0);
  let same = n === L.length, o = 0;
  for (const c of chunks) { for (let i = 0; i < c.l.length && same; i++) if (c.l[i] !== L[o + i] || c.r[i] !== R[o + i]) same = false; o += c.l.length; }
  check(same, `${chunks.length} rec chunks (${n} frames) equal the rendered output bit-exactly`);
  const blob = encodeWav24(chunks.map(c => c.l), chunks.map(c => c.r), SR);
  const buf = Buffer.from(await blob.arrayBuffer());
  let se = 0, cnt = 0;
  for (let i = 0, p = 44; i < n; i++, p += 6) { const v = buf.readIntLE(p, 3) / 8388607; const d = v - L[i]; if (Math.abs(L[i]) < 0.99) { se += d * d; cnt++; } }
  const errDb = dB(Math.sqrt(se / cnt)), theory = dB(0.5 / 8388607);
  check(Math.abs(errDb - theory) <= 1, `24-bit error ${errDb.toFixed(1)} dBFS vs TPDF theory ${theory.toFixed(1)} dBFS`);
  console.log(fails ? `\nAUDIT: ${fails} FAILURE(S)` : '\nAUDIT: PASS');
  process.exit(fails ? 1 : 0);
})();
