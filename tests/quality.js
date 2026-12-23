/*
 * Objective sound-quality benchmark.
 * Usage: node tests/quality.js            (SR env var selects engine rate, default 48000)
 *
 * 1. Aliasing: renders bright test tones through each band-limited stage and
 *    measures the energy that is NOT on the harmonic series (= aliasing),
 *    relative to the total, in dB. Lower is cleaner.
 * 2. True peak: renders every preset and estimates inter-sample peaks with 8×
 *    windowed-sinc oversampling (what a DAC or a lossy encoder reconstructs).
 * Exits 1 when a threshold fails (SPEC A1/A2). --alias runs part 1 only.
 */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const SR = +(process.env.SR || 48000);
const root = path.join(__dirname, '..', 'js');
globalThis.sampleRate = SR;
for (const f of ['specs.js', 'patch.js', 'presets.js']) vm.runInThisContext(fs.readFileSync(path.join(root, f), 'utf8'), { filename: f });
const { Engine } = require(path.join(root, 'dsp.js'))();

function render(state, seconds, notes) {
  const eng = new Engine({ postMessage() { } });
  eng.msg(MasterPatch.toMessage(state));
  const n = Math.round(seconds * SR), L = new Float32Array(n), R = new Float32Array(n);
  const bl = new Float32Array(128), br = new Float32Array(128);
  for (let p = 0; p < n; p += 128) {
    if (notes && p === 128 * 40) notes.forEach(x => eng.msg({ t: 'noteOn', n: x, v: 0.8 }));
    eng.render(bl, br);
    for (let i = 0; i < 128 && p + i < n; i++) { L[p + i] = bl[i]; R[p + i] = br[i]; }
  }
  return { L, R };
}

function fft(re, im) {
  const n = re.length;
  for (let i = 1, j = 0; i < n; i++) {
    let bit = n >> 1;
    for (; j & bit; bit >>= 1) j ^= bit;
    j ^= bit;
    if (i < j) { [re[i], re[j]] = [re[j], re[i]]; [im[i], im[j]] = [im[j], im[i]]; }
  }
  for (let len = 2; len <= n; len <<= 1) {
    const a = -2 * Math.PI / len, wr = Math.cos(a), wi = Math.sin(a);
    for (let i = 0; i < n; i += len) {
      let cr = 1, ci = 0;
      for (let k = 0; k < len / 2; k++) {
        const ur = re[i + k], ui = im[i + k];
        const vr = re[i + k + len / 2] * cr - im[i + k + len / 2] * ci, vi = re[i + k + len / 2] * ci + im[i + k + len / 2] * cr;
        re[i + k] = ur + vr; im[i + k] = ui + vi; re[i + k + len / 2] = ur - vr; im[i + k + len / 2] = ui - vi;
        const t = cr * wr - ci * wi; ci = cr * wi + ci * wr; cr = t;
      }
    }
  }
}

// energy off the harmonic series of f0 (within the audible band) relative to total, dB
function aliasDb(sig, f0) {
  const N = 65536, re = new Float64Array(N), im = new Float64Array(N), off = sig.length - N;
  for (let i = 0; i < N; i++) {
    const w = 0.35875 - 0.48829 * Math.cos(2 * Math.PI * i / N) + 0.14128 * Math.cos(4 * Math.PI * i / N) - 0.01168 * Math.cos(6 * Math.PI * i / N);
    re[i] = sig[off + i] * w;
  }
  fft(re, im);
  let tot = 0, bad = 0;
  const binHz = SR / N, top = Math.min(20000, SR / 2);
  for (let k = 2; k < N / 2; k++) {
    const f = k * binHz;
    if (f > top) break;
    const e = re[k] * re[k] + im[k] * im[k];
    tot += e;
    const h = Math.round(f / f0), d = Math.abs(f - h * f0);
    if (h === 0 || d > 6 * binHz) bad += e;
  }
  return 10 * Math.log10(bad / tot + 1e-30);
}

// inter-sample peak estimate: 8× oversampling with a 64-tap Kaiser sinc per phase
const OS = 8, TAPS = 32;
const kern = [];
function bessel0(x) { let s = 1, t = 1; for (let k = 1; k < 30; k++) { t *= (x / (2 * k)) * (x / (2 * k)); s += t; } return s; }
for (let ph = 0; ph < OS; ph++) {
  const fr = ph / OS, row = [];
  for (let t = -TAPS + 1; t <= TAPS; t++) {
    const x = t - fr, sinc = x === 0 ? 1 : Math.sin(Math.PI * x) / (Math.PI * x);
    const w = bessel0(9 * Math.sqrt(Math.max(0, 1 - (x / TAPS) ** 2))) / bessel0(9);
    row.push(sinc * w);
  }
  kern.push(row);
}
function truePeak(x) {
  let pk = 0;
  for (let i = TAPS; i < x.length - TAPS; i++) {
    const a = Math.abs(x[i]); if (a > pk) pk = a;
    if (a < 0.5) continue; // inter-sample overs only matter near the top
    for (let ph = 1; ph < OS; ph++) {
      let s = 0; const row = kern[ph];
      for (let t = 0; t < row.length; t++) s += x[i - TAPS + 1 + t] * row[t];
      if (Math.abs(s) > pk) pk = Math.abs(s);
    }
  }
  return pk;
}
const db = x => (20 * Math.log10(x)).toFixed(2);

function tone(p, c) { return MasterPatch.fromPreset({ name: 't', p: Object.assign({ 'out.level': 0.5, 'clock.run': 0 }, p), c }); }
// [name, f0 (harmonic grid), state, notes, threshold dB (null = report only)]
const tests = [
  ['COMPLEX OSC folded, 1.9 kHz, timbre 0.8', 1900, tone({ 'cplx.pfreq': 1900, 'cplx.timbre': 0.8 }, [['cplx.out', 'out.L']]), null, -85],
  ['COMPLEX OSC through-zero FM, 1.2 kHz', 1200, tone({ 'cplx.pfreq': 1200, 'cplx.mfreq': 1200, 'cplx.fm': 0.7 }, [['cplx.out', 'out.L']]), null, -85],
  ['WAVEFOLDER on 1.9 kHz sine, folds 0.8', 1900, tone({ 'cplx.pfreq': 1900, 'fold.gain': 0.8 }, [['cplx.sine', 'fold.in'], ['fold.out', 'out.L']]), null, -85],
  ['MONO FM ratio 2, index 10, 1.9 kHz', 1900, tone({ 'fmv.freq': 1900, 'fmv.ratio': 2, 'fmv.index': 10 }, [['fmv.out', 'out.L']]), null, -85],
  ['MOD OSC square, 1.9 kHz', 1900, tone({ 'cplx.mfreq': 1900, 'cplx.mshape': 1 }, [['cplx.mod', 'out.L']]), null, -85],
  ['POLY saw voice, 1.76 kHz (key A6)', 1760, tone({ 'poly.wave': 0, 'poly.detune': 0, 'poly.cut': 16000, 'poly.res': 0, 'poly.sus': 1 }, [['poly.out', 'out.L']]), [93], -85],
  ['RING 1 kHz × 1.5 kHz (500 Hz grid)', 500, tone({ 'cplx.pfreq': 1000, 'ring.freq': 1500, 'ring.mix': 0, 'ring.level': 0.9 }, [['cplx.sine', 'ring.a'], ['ring.out', 'out.L']]), null, -85],
  ['FILTER drive 1.0 on 1.9 kHz sine', 1900, tone({ 'cplx.pfreq': 1900, 'filt.drive': 1, 'filt.cut': 19000, 'filt.res': 0 }, [['cplx.sine', 'filt.in'], ['filt.lp', 'out.L']]), null, -85]
];
let fails = 0;
console.log(`ALIASING @ ${SR} Hz (energy off the harmonic series, lower is cleaner)`);
for (const [name, f0, st, notes, thr] of tests) {
  const { L } = render(st, 2, notes);
  const a = aliasDb(L, f0), bad = thr !== null && thr !== undefined && !(a <= thr); // NaN (silent/broken render) fails too
  if (bad) fails++;
  console.log('  ' + name.padEnd(44) + a.toFixed(1).padStart(7) + ' dB' + (thr ? '   (≤ ' + thr + ')' : '') + (bad ? '   FAIL' : ''));
}

if (process.argv.includes('--alias')) process.exit(fails ? 1 : 0);
console.log(`\nTRUE PEAK over all presets (8× oversampled; ceiling −0.50 dBFS)`);
let worst = 0, worstName = '', over = 0;
for (const pr of MASTER_PRESETS) {
  const { L, R } = render(MasterPatch.fromPreset(pr), 6, pr.keys ? [60, 64, 67] : null);
  const tp = Math.max(truePeak(L), truePeak(R));
  if (!(tp <= 0.944)) over++; // NaN fails
  if (tp > worst) { worst = tp; worstName = pr.name; }
}
// random patches too (SPEC A2)
let rOver = 0, rWorst = 0;
for (let i = 1; i <= 40; i++) {
  const { L, R } = render(MasterPatch.randomize(i), 4, [60, 64, 67]);
  const tp = Math.max(truePeak(L), truePeak(R)); if (!(tp <= 0.944)) rOver++; if (tp > rWorst) rWorst = tp;
}
console.log(`  worst true peak ${db(worst)} dBTP (${worstName}); presets above −0.5 dBTP: ${over}/${MASTER_PRESETS.length}`);
console.log(`  40 random patches: worst ${db(rWorst)} dBTP; above −0.5 dBTP: ${rOver}/40`);
if (over || rOver) fails++;
console.log(fails ? `\nQUALITY: ${fails} FAILURE(S)` : '\nQUALITY: PASS');
process.exit(fails ? 1 : 0);
