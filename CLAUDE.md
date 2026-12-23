# CLAUDE.md — Master of All

**Before any work, read `SPEC.md`. After any work, update it** (decisions + reasons, acceptance criteria,
open questions, what changed). SPEC.md is the living record; this file holds the rules.

## Workflow (from the project brief)

1. A subagent questions the idea and drafts/updates `SPEC.md`; a second subagent critiques it without editing.
2. Bring the open questions to the user. **Wait for the user's approval of the spec before building.**
3. Build with a **single builder** (one agent edits the code at a time).
4. Run the `reviewer` subagent (`.claude/agents/reviewer.md`) on the result. Fix what it finds, then report what
   changed and what is still open.
5. UI changes: take before-and-after screenshots with Playwright (headless Chromium is available here).
6. Parallel builders only after asking the user, and only on separate files (e.g. `js/dsp.js` vs `js/ui.js`),
   each with `isolation: worktree`; merge the results. Agent teams are off unless the user approves.
7. Git: never rewrite the record branch `claude/admiring-archimedes-40b5cb` (v1 on record). New work goes on a new
   branch (currently `claude/agent-workflow`). Commit only after tests pass.

## Code rules

- **No build step.** The app must run by opening `index.html` from disk (`file://`) and from any static host.
  Plain ES5-compatible scripts loaded in order: `specs.js → patch.js → presets.js → dsp.js → wav.js → ui.js → app.js`.
  No runtime dependencies (Google Fonts are optional; system fonts are the fallback).
- **One source of truth for modules:** params, jacks and normals live only in `js/specs.js`. A new module needs a
  spec entry, a DSP class in `js/dsp.js` (registered in `CLASSES`) and, if non-generic, a UI builder in `js/ui.js`.
- **DSP (`js/dsp.js`) runs in an AudioWorklet** and is stringified into a Blob: keep `MASTER_DSP` self-contained,
  no DOM, no closures over page globals. In per-sample code: no allocations, no string building, no
  `Array` methods that allocate. Precompute coefficients when `this.dirty` is set.
- **Signal conventions:** audio ±1; CV 0…1 or ±1; pitch 1.0/octave (0 = middle C); gates high > 0.4, low < 0.2,
  amplitude may carry velocity.
- **Quality bars:** oscillators band-limited (PolyBLEP + oversampling through the halfband filters `HB63`/`HB23`);
  every recursive filter or feedback loop has an anti-denormal measure (`DN` bias or flush to 0);
  all audio leaves through the OUTPUT true-peak limiter. Never remove the NaN guard or the preset fade.
- **Presets** use the compact format documented in `js/patch.js` (`p`, `c`, `sq`, `sqg`, `arp`, `keys`). Every
  param key and cable must be valid (the render test checks). Calibrate `out.level` so the preset renders at about
  −16 dBFS RMS (sparse presets may sit lower, never below −30). Names must be unique.
- **Wording:** Latin American scene presets are *homages* to techniques and textures; never claim to reproduce a
  recording. Do not name Bastl Instruments or Trinity anywhere user-facing (the required license credit lives only
  in `NOTICE.md` and the CC BY-SA header comment).
- **User data:** user presets and the session live in `localStorage` (`master-of-all.*` keys). Keep old saved
  patches loading (add aliases in `patch.js` when renaming jacks/params).

## Tests (all must pass before a commit)

```bash
node tests/render-presets.js 8 --random 20
```

```bash
node tests/browser-smoke.js
```

```bash
node tests/quality.js
```

```bash
node tests/audit.js
```

- render: no NaN, no sample above the ceiling, audible, no DC, CPU real-time factor < 0.35 per preset.
- quality: aliasing ≤ −85 dB for folded/FM test tones at 48 kHz; every preset's true peak ≤ −0.5 dBTP.
- browser: no console errors; every preset audible; patching, knobs, sequencer, save/export, recording work.
- audit: denormal tails, NaN fuzz, zipper, preset-switch clicks/gap, bit-exact recording, normals.
- change report for DSP work: `node tests/compare.js --ref <old dsp.js> --ref-presets <old presets.js>` (A12).

## Visual rules

- Dark rack aesthetic; colours only through the CSS tokens in `:root` of `css/master.css`
  (`--bg`, `--panel`, `--ink*`, `--accent`, `--k-audio/cv/gate/pitch` …). Do not hard-code new colours elsewhere.
- Jack colour = signal kind: amber audio, cyan CV, pink gate/trigger, green pitch. Outputs sit on a dark plate.
- Module panels: title (letter-spaced, module colour) + one-line subtitle describing what it does; knobs in a grid;
  jacks in a bottom strip, inputs first. Width in `--u` units (`w` in specs.js).
- Knobs: drag vertical (Shift = fine), wheel, double-click = default; value readout under the label.
  Enums/bools are pill buttons.
- Fonts: Space Grotesk (UI) and JetBrains Mono (numbers), with system fallbacks.
- Must stay usable at phone width (rows wrap; the rack scrolls inside `#rackWrap`, the page itself does not).
