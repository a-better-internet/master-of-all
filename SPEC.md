# SPEC — MASTER · OF · ALL

Living spec. Read before any work; update after any work (CLAUDE.md). Status of this round: **done 2026-12-23** (built, reviewed, reviewer findings fixed; see §6 round log, §7). Last updated 2026-12-23.

## 1. Goals and non-goals

**Goals (product)**
- A browser modular synth that opens from `index.html` (`file://` or any static host) with nothing to install.
- West-coast character: complex oscillator, wavefolder, vactrol LPGs, function generators, uncertainty, all
  fully patchable with useful normalled connections.
- Studio-clean signal chain: no dropouts, no clipping (also after MP3/AAC encoding), no zipper noise, no clicks
  on preset change, aliasing inaudible except where it is the point (LO-FI, DIGI noise, 8-bit LFOs).
- A large, curated, level-matched preset library, with a Latin American 70s/80s electronic/noise bank as homages.
- Keep and share work: user presets, JSON export/import, 24-bit / 32-bit float WAV recording.
- Every change is verified by automated tests (offline render, objective quality, headless browser).

**Non-goals**
- Dynamic module adding/removing, multiple instances of a module, or a custom-panel editor.
- Recreating specific recordings or naming the original library's maker anywhere user-facing.
- Sample playback, DAW/plugin hosting, cloud accounts or server-side storage.
- A build step, bundler or runtime dependency.

## 2. Current state (measured 2026-12-23 on `claude/agent-workflow`, commit `150ede8`)

- **26 modules** (`js/specs.js`): CLOCK, SQNCR, TOUCH, ARP, SEQ, CPLX, FMV, POLY, DRUM, NOISE, LFO 1/2,
  FUNC 1/2, RAND, SLEW, UTIL, LPG, FOLD, FILT, RING, MIX, BITS, DELAY, VERB, OUT.
- **100 presets**, banks contiguous in `js/presets.js`: Latin Noise 70s/80s 45 (idx 0–44), West Coast 20
  (45–64), Digital Machines 19 (65–83), Noise & Experimental 16 (84–99). 8 are `keys` (play-me) presets.
  Names unique.
- **Feature coverage gaps in presets:** least used modules SLEW (3 presets), TOUCH (6), FOLD (8), POLY (8),
  UTIL (10). Never patched: e.g. `clock.rst/ext`, `touch.vel/pos`, `arp.trans/gate`, `seq.eoc/trans`,
  `func*.eoc/eor/time`, `drum.snare/t1–t4` inputs, `lfo2.xor/rate`, `mix.inv`, `poly.gate`. Never set:
  `fold.sym`, `delay.freeze`, `poly.trans`, `cplx.fine`, `lfo2.res/xor/thres`, SQNCR momentary/loop/pattern.
  Only 1 preset uses multiple SQNCR patterns, 2 use GATE-mode tracks.
- **Tests** (all pass):
  - `node tests/render-presets.js 8 --random 20` → 140 patches, 0 failures. Factory RMS median −16.0 dBFS,
    min −28.7 (Feedback Cathedral), max −12.5; **13/100 outside −16 ± 3 dB**. Peak max 0.881 (ceiling 0.944).
    CPU real-time factor (node, 1 core) factory median 0.146 / max 0.23; random max 0.258.
  - `node tests/quality.js` → aliasing @48 kHz: CPLX folded −90.1, CPLX TZFM −88.8, FOLD −90.0,
    MONO FM −91.0, **MOD OSC square −75.4, POLY saw −53.5** dB. True peak worst −0.77 dBTP (Crackle Field),
    0/100 above −0.5 dBTP. **Note: quality.js only prints; it never exits non-zero.**
  - `node tests/browser-smoke.js` → passed (Chromium headless): every preset audible, arrow keys step in menu
    order incl. after RANDOM, patch/knob/SQNCR/save/export/record checks, DSP load 41.8 % of budget at 96 kHz
    (software audio). It does **not** test ◀/▶ clicks, focus, Space/Enter, key auto-repeat or session restore.
- **Preset refs are array indices** (`'f:<i>'`, `'u:<i>'`, built in `js/app.js` presetList) and the session
  stores `current` as such a ref; restore (`boot`) never checks it still matches the restored patch. Presets
  were inserted mid-list in earlier rounds (index 44 was *Crackle Field* → *LPG Marimba* → *Psicodelia Limeña*,
  confirmed in git), so a session restored from an older build points ◀/▶ at the wrong preset. Also, restore
  does not set `app.lastRef`, so after reloading a RANDOM/edited session ▶ jumps to preset 1 and ◀ to the last.
- **Audio-thread allocations** are per block, not per sample: record hand-off buffers every 8192 frames, and the
  24 Hz report (state object, new 512-sample scope array, per-module report objects, `slice` in TOUCH/ARP).

## 3. Decision log

| # | Date | Decision | Reason |
|---|---|---|---|
| D1 | v1 | Whole rack evaluated per-sample in one AudioWorklet, topological order, 1-sample delay only inside feedback loops; modules not reaching OUTPUT are skipped | No dropouts, sample-accurate cross-modulation, low CPU |
| D2 | v1 | Fixed 26-module rack, fully patchable, west-coast normalled connections | Predictable CPU and UI; normals make every module useful unpatched |
| D3 | v1 | Signals: audio ±1, CV 0–1 / ±1, pitch 1.0/oct (0 = middle C), gates high > 0.4, amplitude = velocity | One convention lets any output feed any input |
| D4 | v1 | Halfband FIR oversampling: CPLX, FOLD, MONO FM at 4×; POLY, RING at 2× | Aliasing on folded/FM tones ≈ −90 dB (was −28…−53) |
| D5 | v1 | OUTPUT: 4× polyphase true-peak look-ahead limiter at ≈ −1 dBTP, dual release; NaN guard; preset fade-out/in | No clipping even after lossy encoding (9/100 presets were up to +1.8 dBTP) |
| D6 | v1 | Recording in the audio thread after the limiter: 24-bit TPDF-dithered or 32-bit float WAV at engine rate; optional 96 kHz HQ engine | Bit-exact, sample-accurate takes |
| D7 | v1 | RANDOM builds always-routed patches; Shift = mutate; in-engine auto-level to ≈ −16 dBFS RMS | Random patches are never silent or too loud |
| D8 | v1 | No user-facing references to the original library's maker; CC BY-SA credit only in NOTICE.md + header comment | User request; license compliance |
| D9 | v1 | Latin American presets are homages to techniques/textures, never claims of reproducing recordings | Honesty; respect for the artists |
| D10 | v1 | Presets calibrated to ≈ −16 dBFS RMS (sparse ≥ −30); 100 presets in 4 banks (45/20/19/16) | Level-matched browsing |
| D11 | v1 | ← → ↑ ↓ step presets in menu order; after RANDOM stepping continues from the last loaded preset; readout "n/100" | User request |
| D12 | v1 | v1 kept on `claude/admiring-archimedes-40b5cb` (never rewritten); new work on `claude/agent-workflow` | User request: keep the current version on record |
| D13 | 2026-12-23 | Adopt the agent workflow: SPEC.md as living record, spec critique, single builder, reviewer subagent, screenshots for UI changes | User's workflow brief |
| D14 | 2026-12-23 | preset refs use the preset **name** (names are unique, C1) instead of the array index: `f:<name>` / `u:<name>`; old `f:<index>` session refs are migrated by the session's saved patch name | Index refs break whenever presets are inserted — the cause of (b) and a risk for (c). Names avoid slug collisions from "·", "’" and accents |
| D15 | 2026-12-23 | quality.js gets thresholds and exits non-zero on failure | "Optimized" must be measurable and enforced |
| D16 | 2026-12-23 | each DSP fix is its own commit; v1 stays on `claude/admiring-archimedes-40b5cb` as the rollback point | Any audible change can be reverted on its own |
| D17 | 2026-12-23 | Older Latin preset titles that are also real work titles (*Creación de la Tierra*, *Cromoplastofonia*, *Intensidad y Altura* …) stay as they are; new titles avoid real work titles | User decision. Renaming would detach saved sessions; the notes and the "Homage ·" label already frame them as homages |

## 4. This round: work items

### (a) Signal-chain audit and optimization

**Deliverable:** audit notes in §7 (rows only for modules with a finding), each fix backed by a before/after
measurement, and a per-preset report of how much each existing preset changed.

**Per-module checklist** (all 26 modules are checked; only findings are written up)
1. **Band-limiting** — discontinuities and nonlinearities at audio rate are PolyBLEP'd or oversampled. Known
   suspects: POLY saw (−53.5 dB, 2× + BLEP), MOD OSC square (−75.4 dB), POLY `tanh3` applied *after* the
   decimator (dsp.js Poly.tick), FILTER drive `tanh3` at 1×, DRUM drive `tanh3` at 1×. Exempt by design
   (character, §1): LO-FI, DIGI noise, audio-rate 8-bit LFOs.
2. **Denormals** — every recursive state has a `DN` bias or flush-to-zero.
3. **Gain staging** — no stage clips before the limiter except designed saturation; DC blockers where DC can arise.
4. **Smoothing** — continuous params are smoothed; CV paths into gain/cutoff are not stepped.
5. **NaN/Inf** — extreme params and feedback cannot produce NaN; the guard recovers.
6. **CPU** — hoist per-sample work that only changes with params (e.g. POLY `Math.pow(2, det/12)` per voice per
   sample, `SVF.set` when the cutoff input is unpatched).

**Engine-level checklist** — routing order and 1-sample feedback; every `normals` target valid; limiter
behaviour; preset-change fade; recording chunk boundaries and dither; report-path allocations.

**Acceptance criteria**
- A1 `tests/quality.js` exits 1 on any failure. Aliasing @48 kHz: CPLX folded / TZFM, FOLD, MONO FM, MOD OSC
  square ≤ −85 dB; POLY saw ≤ −70 dB; RING (1000 Hz × 1500 Hz, measured on the 500 Hz harmonic grid) ≤ −85 dB.
  At `SR=96000` the aliasing tests only, same thresholds.
- A2 True peak ≤ −0.5 dBTP (8× meter) for every factory preset and for 40 random patches.
- A3 Levels: **new** presets −16 ± 3 dBFS RMS (sparse ones ≥ −30, listed). Existing presets: report only
  (13/100 sit outside ±3 dB today; not recalibrated unless the user says so, Q4).
- A4 CPU: best of 3 runs, factory max rtf ≤ 0.30 and random max ≤ 0.35 (`render-presets.js 8 --random 20`);
  before/after per-preset deltas recorded in §7. Browser DSP load at 48 kHz reported by the smoke test, < 35 %.
- A5 Allocations: the scope buffer and report objects are reused; the only remaining audio-thread allocation
  is the 8192-frame record hand-off (transferred buffers must be new). Checked by the reviewer.
- A6 Denormals: 20 s of silent tail after a note renders at rtf ≤ 1.3 × the active rtf.
- A7 NaN fuzz: 300 random-patch seeds with every param pushed to min or max → 0 NaN at the output; an injected
  NaN recovers to finite audio within 50 ms.
- A8 Zipper: a 0→max jump on each level/mix/gain param under a 1 kHz sine adds < −80 dBFS energy above 12 kHz
  compared with an ideal 12 ms linear-ramp reference render.
- A9 Preset switching: switching between consecutive presets adds no click energy inside the fade window
  beyond a reference fade (≤ +1 dB above 8 kHz), and the silent gap is ≤ 60 ms.
- A10 Recording: concatenated `rec` chunks equal the rendered output bit-exactly (32-bit float); the 24-bit
  error RMS is within 1 dB of TPDF theory.
- A11 Normals: a test asserts every `normals` target in specs.js is a valid output.
- A12 No unnoticed audible change: per existing preset, RMS change ≤ 1 dB **and** a log-spectral-distance
  report (listed in §7, with a short listen list of the most-changed presets). All test commands pass.
- Test runtime: the whole suite (incl. new `tests/audit.js`) finishes in ≤ 10 min on this machine.

### (b) ◀ / ▶ preset stepping must advance exactly one, in menu order

Fixes that do not depend on reproducing the user's case:
1. **Name refs (D14)** in presetList, step, loadRef, syncSelect, deleteUser, import and the session; session
   restore validates the ref against the restored patch name, migrates old index refs by name, and sets
   `app.lastRef`. Rule: ◀/▶ walk the `<select>` option order (including the "My presets" group), never array order.
2. **No focus side-effects:** header buttons do not take focus on pointer down and blur after click; Space and
   Enter are handled once by the global handler with `preventDefault` on keydown **and** keyup when the target is
   a button, so a focused button is never activated by them.
3. **Key auto-repeat:** arrow keydowns with `e.repeat` do not step (one step per press, decided).
4. **One step per request:** each click steps from the last *requested* preset (already true; keep and test).
5. **Touch:** `.btn { touch-action: manipulation }` so fast taps don't double-tap-zoom on phones.
6. **Stale code:** script tags get a version query (`app.js?v=…`) so a cached old build isn't used.

**Acceptance criteria** (new block in `tests/browser-smoke.js`, Chromium)
- B1 10 clicks on ▶ at 50 ms intervals advance the UI position by exactly 10 and the engine ends on the 10th
  preset; 10 on ◀ return to the start; the names visited equal the `<select>` option order incl. wrap-around.
- B2 After a mouse click on ▶, `document.activeElement` is not the button; Space toggles run/stop and Enter
  taps tempo, and the preset position is unchanged.
- B3 Ten `ArrowRight` keydowns with `repeat: true` after one normal press advance exactly 1.
- B4 With 2 user presets saved, stepping crosses "My presets" ↔ factory correctly; readout shows n/127.
- B5 Session migration: seed localStorage with an old session (`current: 'f:44'`, patch *Crackle Field*) →
  after reload the readout shows Crackle Field's position and ▶ loads the preset after it. A reloaded RANDOM
  session steps from the last preset that was loaded before RANDOM.
- B6 (optional) Firefox/WebKit only if the user allows the download (Q3); otherwise a manual checklist.

**Compatibility:** user presets and exported JSON store full patch data and are unaffected; only the session's
`current` ref is migrated.

### (c) 25 new presets (100 → 125)

**Default split** (Q1): Latin Noise 70s/80s +13 (→ 58), West Coast +4 (→ 24), Digital Machines +4 (→ 23),
Noise & Experimental +4 (→ 20). Appended at the end of each bank (safe with D14).

**New ground — Latin bank** (homage wording, D9; titles name composers, scenes, cities, years — no band names
unless the user says so, Q2). Not yet in the bank: Guatemala — Joaquín Orellana's *útiles sonoros*; Ecuador —
Mesías Maiguashca; Uruguay — Graciela Paraskevaídis / Coriún Aharonián minimal electroacoustic; Puerto Rico —
Rafael Aponte-Ledée; Bolivia — Alberto Villalpando; Peru — Edgar Valcárcel; Mexico — Héctor Quintanar's 1970
studio; Argentina — LIPM (Recoleta) 80s computer music; Brazil — Santos *Música Nova* (Gilberto Mendes) and
late-80s São Paulo EBM; Chile — Valparaíso/Santiago 80s synth-pop scene. Already covered, so excluded: Tijuana
industrial, Mexican techno-pop, Argentine *rock nacional* synths, Paulista post-punk, Montevideo tape music.

**New ground — other banks** (under-used features, §2): SLEW follower driving the folder; TOUCH velocity/position;
`fold.sym`; `delay.freeze` loops; FUNC EOC/EOR chaining; ARP/SEQ transpose; multi-pattern SQNCR songs and
momentary patterns; GATE-mode tracks; drum triggers fed from LFO/RAND; LFO 2 XOR under CV; `mix.inv`; at least
3 new `keys` play-me voices (POLY, MONO FM, COMPLEX OSC).

**Acceptance criteria**
- C1 Exactly 125 presets; names unique (case-insensitive); each has `cat` and a one-sentence `notes`; Latin
  notes use homage wording and never name the original library's maker (grep test).
- C2 `render-presets.js` key/cable validation passes (0 unknown params, 0 bad cables).
- C3 Each new preset: RMS −16 ± 3 dBFS (sparse ≥ −30, listed), true peak ≤ −0.5 dBTP, limiter pinned < 1 %,
  rtf ≤ 0.30, not mostly silent.
- C4 New presets: `keys: true` exactly when they need playing; a non-keys preset is audible with no note input;
  a keys preset's name ends in "· play me".
- C5 Non-Latin new presets each use at least one "new ground" feature (listed per preset in §7); Latin presets
  where it fits.
- C6 All test commands pass; browser smoke confirms all 125 audible within 1.5 s.

## 5. Open questions for the user (defaults in brackets — reply "approve defaults" to accept all)

1. **Bank split for the 25 presets?** [13 Latin Noise 70s/80s, 4 West Coast, 4 Digital Machines,
   4 Noise & Experimental]
2. **Latin titles: may they name bands (e.g. Virus, Mercenárias), or only composers, scenes, cities and years as
   now?** And any scenes you want or want avoided? [composers/scenes/cities/years only; the §4(c) list]
3. **Where did the ◀/▶ jump happen?** Browser + OS, mouse/trackpad/touch, one skip or a far jump, and did you have
   a session or user presets saved from an earlier build? [all six fixes ship anyway; work does not wait for this]
   May I download Firefox + WebKit (~200 MB) to test there? [no: Chromium plus a manual checklist for you]
4. **Recalibrate the 13 existing presets that sit outside −16 ± 3 dB?** [no: leave the sounds you like as they
   are and list them in §7]
5. **Trade-off:** removing the remaining aliasing on POLY and the MOD OSC square slightly changes the timbre of
   existing presets that use them and costs CPU on POLY presets (max still ≤ 0.30). OK? [yes, with a list of the
   presets whose sound changes and a listen list]
6. **New presets: should each non-Latin one show off an under-used feature, while the Latin homages put sound
   first?** [yes]

Decided without asking (change any if you disagree): one step per arrow press, holding repeats nothing; keep the
multi-file app (no single-file build this round); LO-FI, DIGI noise and 8-bit LFO aliasing stay as character.

## 6. Process

Spec drafter → critic (no edits) → **user approves** → single builder → tests → `reviewer` subagent checks
against these criteria → fixes → report and commit on `claude/agent-workflow` (never touch
`claude/admiring-archimedes-40b5cb`). One reviewer round; no parallel builders or agent teams. UI changes get
before/after Playwright screenshots. Update this file after every round.

### Round log
- 2026-12-23 — Draft by spec subagent; critique by a second subagent (findings: unmeasurable/contradictory A4,
  A5, A8, A9, A1 tones; A3 vs recalibration; C4 already failing on *Init · Keys Voice*; name refs instead of
  slugs; missing `lastRef` on restore; covered Latin scenes; runtime budget). All incorporated above.
  Status then: awaiting user approval.
- 2026-12-23 — **User approved the spec with all default answers** (§5: 13/4/4/4 split; composers/scenes/
  cities/years, no band names; all (b) fixes, Chromium + manual checklist; no recalibration of existing presets;
  timbre/CPU trade-off accepted with a change list; non-Latin presets show off under-used features).
- 2026-12-23 — Built (single builder). Reviewer subagent found 8 bugs (duplicate user names trap ◀/▶; FILTER
  latency at DRIVE 0; edited session lost its selection on reload; DEL then ▶ skipped one; numeric user names read
  as old refs; Self-Cycling Functions not restarted after PANIC; a broken user preset trapped ◀/▶; Space/Enter
  blocked for keyboard users) and overstated claims (A5, A12, A1 @96k, A8 wording, CPU method, missing tests). All
  fixed or corrected above. Known, not changed: older Latin titles that are also real work titles (e.g. *Creación de
  la Tierra*, *Cromoplastofonia*, *Intensidad y Altura*) — renaming would break saved sessions and is the user's call.
- 2026-12-23 — User decided to **keep the older titles** (D17). Round closed; no open items except the B6
  manual browser checklist (Firefox/Safari) for the user.

## 7. Audit results and per-preset notes (round 2026-12-23)

### Findings and fixes (modules with a finding only; one commit each, D16)
| Module / area | Finding | Fix | Before → after | Commit |
|---|---|---|---|---|
| MOD OSC (COMPLEX OSC) | 2-point PolyBLEP square/saw left aliasing | 4-point (cubic B-spline) PolyBLEP | −75.4 → −93.3 dB | af320ef |
| POLY | 2-point BLEP; filter + `tanh3` ran *after* the 2× decimator; `pow`/`mtof` per voice per sample | 4-point BLEP; filter and saturation inside the 2× section; hoisted math | saw −53.5 → −89.0 dB; factory median CPU 0.146 → 0.119 × RT | af320ef |
| DRUM hats / cowbell | (tried 4-point BLEP in af320ef) | **reverted to 2-point**: at the base rate the 4-point form rolls the top end off (≈ −2.6 dB at 10 kHz) — reviewer finding | unchanged from v1 | reviewer-fix commit |
| FILTER | DRIVE `tanh3` at 1× | shaper at 4×. First version added 36 samples of latency even at DRIVE 0 (combed dry + filtered mixes, e.g. Xorshift Choir — reviewer finding); now DRIVE 0 has no latency and the 4× path crossfades in over 10 ms when DRIVE rises | −57.2 → −93.8 dB | 32883c1 + reviewer fix |
| Engine report (24 Hz) / CLOCK | new state object, scope array and per-module objects every report; CLOCK built `[1,2,4,8]` every sample (reviewer) | report objects reused; `MULTS` table hoisted | — | 88827dc + reviewer fix |
| OUTPUT / preset change | exponential fade swapped at 0.002 (not 0) | raised-cosine 28 ms fade to exactly 0; swap after the look-ahead line is empty | silent gap 48 → 29 ms | 60e23fe |
| App: ◀/▶ | index refs went stale across builds; no `lastRef` after reload | name refs + migration, see (b) | — | cae826f |
| Engine reset | PANIC / NaN guard left self-started patches (Self-Cycling Functions) silent (reviewer) | `resetAll` re-sends the CLOCK reset pulse | — | reviewer fix |

Checked, no finding: denormals (A6 tail 0.80× active CPU), NaN safety (A7: 300 extreme seeds, 0 bad, guard
catches injected NaN), zipper (A8), normals (A11), recording (A10 bit-exact; 24-bit error −144.5 dBFS = TPDF
theory), RING at 2× (−88.6 dB), DRUM kick/tom drive (sub-2 kHz content, left at 1×). Exempt by design: LO-FI, DIGI
noise, audio-rate 8-bit LFOs.

### Acceptance results
- A1 aliasing @48 kHz (all ≤ −85): CPLX folded −90.1, TZFM −88.8, FOLD −90.0, MONO FM −91.0, MOD OSC square
  −93.3, POLY saw −89.0 (spec asked ≤ −70; met the −85 bar), RING −88.6, FILTER drive −93.8. @96 kHz: −88.7, −90.8,
  −88.9, −88.5, −96.5, −87.6, −88.6, −98.8. `quality.js` exits 1 on failure, including silent/NaN renders.
- A2 true peak: worst factory −0.58 dBTP (*SQNCR · Song Mode*, a new preset; the 100 older ones −0.91), worst of 40
  random −0.86 dBTP; 0 above −0.5.
- A3 new presets: all 25 within −16 ± 3 dBFS. Existing presets outside ±3 dB (report only, not recalibrated per
  Q4): Montevideo · Cinta y Ruido −22.5, Rock Nacional −20.4, Tijuana Cassette Noise −20.4, LPG Marimba −12.6,
  Harmonic Ladder −12.5, POLY Electric Piano −20.9, Feedback Cathedral −29.1, Crackle Field −24.2, Geiger
  Counter −20.1, Insect Swarm −21.5, Rain on Corrugated Roof −23.4 (11, was 13: two moved inside).
- A4 CPU (`render-presets.js 8 --random 20`, 125 presets): factory median 0.163, max 0.282 (budget 0.30, best of 3); random
  max 0.280 (budget 0.35) × real time, one core. Single-run figures vary ±20 % on this machine (an earlier run of the
  same code gave median 0.119 / max 0.23), so the budgets, not small deltas, are the gate.
- A5 corrected after review: the report path and CLOCK no longer allocate. Remaining audio-thread allocations,
  all per event, none per sample: the record hand-off (`slice` + new 8192-frame buffers, required for transfer),
  ARP SORT (`slice().sort()` once per clock in SORT mode) and the SQNCR edit list while live-recording.
- A6–A11: `node tests/audit.js` PASS (A6 best of 3). A7 now pushes every knob, switch and selector to an extreme.
  A8 is measured against the steady state after the jump (not a 12 ms ramp reference, as first written) on 9
  level/mix/gain controls. A9 "gap" = time with fade gain < 0.5 (proxy for silence).
- A12 vs v1 engine **and v1 preset definitions** (`tests/compare.js --ref … --ref-presets …`, 6 s; full table in
  `docs/a12-change-report.md`): median spectral distance 0.30 dB. Two presets moved > 1 dB in RMS: *Del Mónaco*
  +1.2 dB (deliberate `lpg.o1` 0.1 so it is never silent) and *Russek · Concreta DF* +1.9 dB over 6 s — a chaotic
  feedback patch whose two renders alternate above and below each other and average within 0.2 dB over 24 s.
  **Listen list** (largest spectral change): Del Mónaco 3.6 dB, Bongos · Five Against Seven 2.6, LPG Marimba 2.3,
  Metal Rain 1.8, Russek 1.8, Andes Cósmicos 1.7, Timbre Lead 1.7.
- B1–B5: `browser-smoke.js` PASS (Chromium), plus: Space really toggles run, Enter taps; a mouse-focused rack button
  is not re-triggered by Space; Tab to ▶ + Enter steps (keyboard access kept); DEL then ▶; reloading an edited
  preset keeps it selected. Browser DSP load at 44.1 kHz 22.7 % (< 35 %), 96 kHz HQ 38 %. B6: manual checklist below.
- C1–C6: 125 presets; `render-presets.js` now fails on duplicate names, maker names and factory presets outside
  −16 ± 3 dB (11 existing ones exempt, listed in A3); keys presets named "· play me"; all audible. Latin notes are
  shown as "Homage · …" in the info line. Two new titles were renamed because they echoed real work titles
  (Paraskevaídis *Magma* → *Montevideo Austera*, Valcárcel *Invención* → *Laboratorio Lima*).

### New presets and the feature each covers (C5)
- West Coast: Follower-Folded Bass (SLEW follower → fold CV, `fold.sym`); Velocity Plate · play me (`touch.vel`,
  `touch.pos`); Self-Cycling Functions (FUNC EOR/EOC chaining); Key-Changing Sequence (`seq.trans`).
- Digital Machines: SQNCR · Song Mode (4 patterns via `sqncr.pat`); MONO FM Velocity Keys · play me
  (`touch.vel`); LFO 2 · XOR Organ (`lfo2.xor` under CV, `lfo2.rate` V/oct); POLY · Wide Shimmer · play me
  (`poly.trans`, `mix.inv`).
- Noise & Experimental: Crackle-Following Wind (SLEW follower); Random Stutter Glitch (`sqncr.loop` under CV);
  Rubber Clock (`clock.ext`); Generative Metal Kit (drum triggers from LFO/RAND/SEQ, `drum.pitch`).
- Latin (sound first): Orellana · Útiles Sonoros, Maiguashca · Espectros, Paraskevaídis · Montevideo Austera, Aponte-Ledée ·
  San Juan Vanguardia, Villalpando · La Paz Electrónica, Valcárcel · Laboratorio Lima, Quintanar · Laboratorio
  1970, LIPM · Recoleta ’86, Mendes · Música Nova Santos, São Paulo EBM ’88, Santiago Synth-Pop ’85, Lanza · Buenos
  Aires–Montreal, Estrada · Continuo Microtonal.
- Deviations from §4(c): Aharonián was replaced by Lanza and Estrada (one Uruguay preset is enough next to the
  existing Montevideo one); `delay.freeze` is not used — a preset that starts frozen holds an empty loop.

### B6 manual checklist (Firefox / Safari)
1. Click ▶ ten times: the readout goes up by exactly ten. 2. Click ▶ once, then press Space and Enter: the preset
does not change. 3. Hold → for two seconds: one step. 4. Reload the page: the same preset is shown in the menu and
in the info line, and ▶ continues from it. 5. On a phone, tap ▶ quickly: no zoom, one step per tap.
