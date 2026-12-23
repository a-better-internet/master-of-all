/*
 * Per-preset change report between two DSP engines (SPEC A12).
 * Usage: node tests/compare.js --ref <path/to/old/dsp.js> [--ref-presets <old presets.js>] [seconds] [--md out.md]
 *   With --ref-presets the reference side renders the OLD definition of each preset (matched by name),
 *   so preset edits show up too; presets that did not exist before are skipped.
 *   e.g. git show 150ede8:js/dsp.js > /tmp/dsp_v1.js && node tests/compare.js --ref /tmp/dsp_v1.js
 * For each factory preset: RMS change (dB) and a long-term spectral distance: the RMS difference of the
 * two 1/3-octave band spectra (50 Hz – 16 kHz), in dB. Lists the most-changed presets as a listen list.
 */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const args = process.argv.slice(2);
const refPath = args[args.indexOf('--ref') + 1];
if (!args.includes('--ref') || !fs.existsSync(refPath)) { console.error('usage: node tests/compare.js --ref <old dsp.js>'); process.exit(2); }
const seconds = +(args.find(a => /^\d+(\.\d+)?$/.test(a)) || 6);
const mdOut = args.includes('--md') ? args[args.indexOf('--md') + 1] : null;
const refPresetsPath = args.includes('--ref-presets') ? args[args.indexOf('--ref-presets') + 1] : null;
const SR = 48000;
globalThis.sampleRate = SR;
const root = path.join(__dirname, '..', 'js');
for (const f of ['specs.js', 'patch.js', 'presets.js']) vm.runInThisContext(fs.readFileSync(path.join(root, f), 'utf8'), { filename: f });
// MASTER_DSP() is called once per render: each call starts its random generators from the same seeds,
// so both engines see identical random sequences (one shared build would carry state across presets)
const NEW = require(path.join(root, 'dsp.js')), OLD = require(path.resolve(refPath));

let OLD_PRESETS = null;
if (refPresetsPath) { const ctx = vm.createContext({}); vm.runInContext(fs.readFileSync(refPresetsPath, 'utf8'), ctx); OLD_PRESETS = {}; ctx.MASTER_PRESETS.forEach(p => { OLD_PRESETS[p.name] = p; }); }
function render(DSP, pr) {
  const e = new (DSP().Engine)({ postMessage() { } });
  e.msg(MasterPatch.toMessage(MasterPatch.fromPreset(pr)));
  const n = Math.round(seconds * SR), L = new Float32Array(n), bl = new Float32Array(128), br = new Float32Array(128);
  for (let p = 0; p < n; p += 128) {
    if (pr.keys && p === 128 * 40) [60, 64, 67].forEach(x => e.msg({ t: 'noteOn', n: x, v: 0.8 }));
    e.render(bl, br);
    for (let i = 0; i < 128 && p + i < n; i++) L[p + i] = bl[i];
  }
  return L;
}
function fft(re, im) {
  const n = re.length;
  for (let i = 1, j = 0; i < n; i++) { let bit = n >> 1; for (; j & bit; bit >>= 1) j ^= bit; j ^= bit; if (i < j) { [re[i], re[j]] = [re[j], re[i]]; [im[i], im[j]] = [im[j], im[i]]; } }
  for (let len = 2; len <= n; len <<= 1) {
    const a = -2 * Math.PI / len, wr = Math.cos(a), wi = Math.sin(a);
    for (let i = 0; i < n; i += len) {
      let cr = 1, ci = 0;
      for (let k = 0; k < len / 2; k++) {
        const ur = re[i + k], ui = im[i + k], vr = re[i + k + len / 2] * cr - im[i + k + len / 2] * ci, vi = re[i + k + len / 2] * ci + im[i + k + len / 2] * cr;
        re[i + k] = ur + vr; im[i + k] = ui + vi; re[i + k + len / 2] = ur - vr; im[i + k + len / 2] = ui - vi;
        const t = cr * wr - ci * wi; ci = cr * wi + ci * wr; cr = t;
      }
    }
  }
}
const N = 4096;
const BANDS = []; for (let f = 50; f <= 16000; f *= Math.pow(2, 1 / 3)) BANDS.push(f);
function bandSpectrum(x) { // Welch average (Hann, 50 % overlap), summed into 1/3-octave bands, dB
  const acc = new Float64Array(N / 2); let frames = 0;
  for (let off = Math.round(0.3 * SR); off + N <= x.length; off += N / 2) {
    const re = new Float64Array(N), im = new Float64Array(N);
    for (let i = 0; i < N; i++) re[i] = x[off + i] * (0.5 - 0.5 * Math.cos(2 * Math.PI * i / N));
    fft(re, im);
    for (let k = 0; k < N / 2; k++) acc[k] += re[k] * re[k] + im[k] * im[k];
    frames++;
  }
  return BANDS.map(fc => {
    const lo = fc / Math.pow(2, 1 / 6), hi = fc * Math.pow(2, 1 / 6); let e = 0;
    for (let k = Math.ceil(lo * N / SR); k <= Math.floor(hi * N / SR); k++) e += acc[k] / frames;
    return 10 * Math.log10(e + 1e-14);
  });
}
const rmsDb = x => { let s = 0; for (let i = Math.round(0.3 * SR); i < x.length; i++) s += x[i] * x[i]; return 10 * Math.log10(s / (x.length - 0.3 * SR) + 1e-20); };

const rows = [];
for (const pr of MASTER_PRESETS) {
  const oldPr = OLD_PRESETS ? OLD_PRESETS[pr.name] : pr;
  if (!oldPr) continue;
  const a = render(OLD, oldPr), b = render(NEW, pr);
  const sa = bandSpectrum(a), sb = bandSpectrum(b), floor = Math.max(...sa) - 60;
  let d2 = 0, n = 0;
  for (let i = 0; i < sa.length; i++) if (sa[i] > floor || sb[i] > floor) { const d = Math.max(sb[i], floor) - Math.max(sa[i], floor); d2 += d * d; n++; }
  rows.push({ name: pr.name, drms: rmsDb(b) - rmsDb(a), lsd: Math.sqrt(d2 / Math.max(1, n)) });
}
rows.sort((x, y) => y.lsd - x.lsd);
const over1 = rows.filter(r => Math.abs(r.drms) > 1);
const med = [...rows].sort((x, y) => x.lsd - y.lsd)[rows.length >> 1].lsd;
let out = `Per-preset change vs reference engine (${rows.length} presets, ${seconds} s each)\n`;
out += `median spectral distance ${med.toFixed(2)} dB; presets with |ΔRMS| > 1 dB: ${over1.length}\n\n`;
out += 'preset'.padEnd(42) + 'ΔRMS dB'.padStart(9) + 'spectral dist dB'.padStart(18) + '\n';
for (const r of rows) out += r.name.padEnd(42) + r.drms.toFixed(2).padStart(9) + r.lsd.toFixed(2).padStart(18) + '\n';
console.log(out);
if (mdOut) {
  let md = `| Preset | ΔRMS (dB) | Spectral distance (dB) |\n|---|---|---|\n`;
  for (const r of rows) md += `| ${r.name} | ${r.drms.toFixed(2)} | ${r.lsd.toFixed(2)} |\n`;
  fs.writeFileSync(mdOut, md);
}
