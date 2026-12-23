# MASTER · OF · ALL

A west-coast patchable modular synthesizer that runs in the browser: a complex oscillator, vactrol low pass
gates, function generators, MONO FM and POLY voices, a 6-voice drum machine with a 6-track step sequencer,
bit-twisting LFOs, an arpeggiator, a tap-tempo clock, an uncertainty source, tape echo and reverb.

Open `index.html` in a current Chrome, Edge, Firefox or Safari and press **POWER**. Nothing needs installing
or building, and it works straight from disk (`file://`) or from any static host.

## Features

- **26 modules, fully patchable.** Drag from any output to any input. Cables can fan out from one output, feedback
  loops are allowed, and west-coast *normalled* connections stay active until you patch over them.
- **One clean signal chain.** The whole rack is evaluated sample by sample inside a single AudioWorklet, in
  topological order, with no allocations in the audio loop. Modules that don't reach the output are skipped.
  Measured load is about 4–8 % of one core.
- **Clean, alias-free tone.** Knob moves are smoothed. The complex oscillator, wavefolder and MONO FM run at 4×
  and POLY and the ring modulator at 2× the engine rate, decimated through 63-tap halfband FIR filters (more than
  90 dB of alias rejection). Oscillators use PolyBLEP, DC blockers are fitted throughout, and recursive filters have
  denormal guards. Measured with `tests/quality.js`, aliasing on bright folded and FM tones is about −90 dB
  (previously −28 to −53 dB).
- **No clipping, even after encoding.** The OUTPUT has a true-peak look-ahead limiter: a 4× polyphase
  interpolator estimates the waveform between samples and keeps it under about −1 dBTP. A dual release recovers
  fast after transients and slowly after sustained limiting, so heavy limiting pumps less. Across all 100 presets
  the worst true peak is −0.77 dBTP (an 8× reference meter); before, 9 presets reached up to +1.8 dBTP. A NaN
  guard resets the engine if a patch ever goes unstable, and preset changes fade out and back in.
- **Reverb:** 8-line FDN with every line slowly modulated (cubic interpolation), separate L/R input diffusion,
  early reflections, pre-delay scaled by SIZE, frequency-dependent decay and a low cut on the feed.
- **96 kHz HQ mode** renders the whole rack at double resolution (about twice the CPU: ~27% of one core in the
  worst preset). Recordings are made at the engine rate.
- **125 factory presets** in four banks: *Latin Noise 70s/80s* (58), *West Coast* (24), *Digital Machines* (23)
  and *Noise & Experimental* (20).
- **⚄ RANDOM** builds a new patch that is always routed to the output. It picks a voice and a pitch source, adds
  optional processors, a pinged or enveloped low pass gate and an optional second layer, then echo/reverb and
  2–5 modulation cables. Drum patterns and knobs are randomized within safe limits. **Shift-click** (or
  Shift+R) mutates the current patch instead (about 30% of knobs nudged). After either one, the OUTPUT module
  measures loudness for 2.5 s inside the engine and sets its level to about −16 dBFS RMS. Press SAVE to keep a
  result.
- **Your own presets.** SAVE stores a patch in the browser. EXPORT and IMPORT use `.json` files (all knobs,
  cables, the 8 SQNCR patterns and latched ARP notes). Your last session is restored automatically.
- **Recording.** ● REC captures the master output inside the audio thread, after the limiter, as a stereo WAV
  at the engine rate: 24-bit PCM with TPDF dither, or 32-bit float (bit-exact with the engine).
- **Preset browsing:** ◀ ▶ or the arrow keys (← → or ↑ ↓) step through the menu in order. After a RANDOM patch,
  stepping continues from the last preset you loaded.
- **Playing it:** the on-screen touch plate (with pressure), the computer keyboard, and Web MIDI (notes, CC1
  pressure, clock, start and stop).

## Modules

| Module | What it does |
|---|---|
| CLOCK | 16 internal steps per beat, ×1/×2/×4/×8 multiplication, swing, tap tempo (4-tap average, resets on a tempo change), external/MIDI clock that waits for the next pulse |
| SQNCR | 6 tracks × 8 patterns × 64 steps × 4 substeps; OFF/NORMAL/ACCENT/SOFT velocities, mute, skip, per-track length (polymeter), TRIGGER/GATE event type, trigger length, LOOP (stutter), momentary patterns, live record with 1/64–1/8 quantization |
| DRUM | kick, snare, 6-square hat, clap, tom/conga (pitch CV), clave↔cowbell |
| TOUCH PLATE | last-note-priority keys, glide, pressure, velocity, position |
| ARP | UP / DOWN / UP-DOWN in the order played, SORTED by pitch, RANDOM; window of last N notes, octaves, latch |
| POLY | 4 voices with voice stealing; a freed voice picks up an older held note; can be played by the ARP |
| MONO FM | 2-operator phase modulation with snap-to-ratio and feedback |
| LFO 1/2 | SAW/TRI/RANDOM-slope/SMOOTH-random in an 8-bit domain, FLOP bits, XOR bits (CV-able), resolution, fold/overflow threshold, reset |
| FUNCTION 1/2 | exponential ADSR with curve ratios, HOLD, CYCLE (loop), gate or trigger, time CV |
| UNCERTAINTY | 32-step random-walk / looping buffer, interpolation, smoothing, random gates, smooth flux |
| SLEW | expo / linear / weighted moving-average slew plus an envelope follower |
| NOISE | white, pink, DIGI (sample-rate xorshift noise whose short cycle sings), crackle |
| SEQUENTIAL VOLTAGE | 8 steps with gates, divider, FWD/REV/PING/RND, voltage addressing, scale quantizer |
| ATTENUVERT | two scale/offset channels and their sum |
| LO-FI | bit depth and sample-rate reduction (16384 Hz default) |
| COMPLEX OSC, DUAL LPG, WAVEFOLDER, FILTER, RING MOD, MIXER, TAPE ECHO, REVERB, OUTPUT | through-zero FM + AM + 2× oversampled folder, vactrol gates with ping, ZDF SVF, tape loop with wow/flutter/freeze, 8-line FDN, look-ahead limiter |

## Signal conventions

Audio is ±1. CV is 0…1 or ±1. Pitch is 1.0 per octave, with 0 = middle C. A gate counts as on above 0.4, and its
amplitude carries velocity. Jack colours: amber = audio, cyan = CV, pink = gate, green = pitch.

## The Latin Noise 70s/80s bank

These presets are homages to the techniques and textures of Latin American electronic, electroacoustic and
underground noise scenes. They don't recreate any recording.

- **Argentina:** CLAEM / Di Tella (Buenos Aires), Fernando von Reichenbach's graphic converter, Francisco
  Kröpfl's university phonology studio.
- **Chile:** José Vicente Asuar's COMDASUAR (Santiago), Electrodomésticos, the curfew-era underground, Gabriel
  Brnčić.
- **Mexico:** Quanta's live electronics, Antonio Russek, Decibel's *El Poeta del Ruido*, the synth-punk of Size,
  Jorge Reyes' pre-Hispanic electronic ritual.
- **Brazil:** Jorge Antunes (Brasília), Akira S (São Paulo), Walter Smetak's microtonal *plásticas sonoras*
  (Bahia), Arrigo Barnabé and the Vanguarda Paulista.
- **Peru:** Lima's *subterráneo* and *chicha* scenes, César Bolaños.
- **Elsewhere:** Jacqueline Nova (Bogotá), Medellín's 80s punk, Juan Blanco's electroacoustic studio (Havana),
  Vytas Brenner's Moog folk (Caracas), Alfredo del Mónaco's studio (Caracas), and the cassette culture that
  carried all of it by mail.
- **Scenes and styles:** Andean cosmic prog, Brazilian tropicália studio work, Uruguayan tape music, Buenos Aires
  *rock nacional* synths, chicha fuzz organ, Tijuana cassette industrial, Paulista post-punk, and the Havana film
  institute's sound workshop, Altiplano sikuris hocket, Montevideo candombe, Dominican synth merengue, industrial
  batucada, ghost-bandoneón tango, Mapuche kultrún and trutruka, Recife frevo, Mexico City techno-pop, huayno,
  early electronic bossa, the port of Valparaíso, and Lima garage psychedelia.
- **Composers and studios (newest):** Joaquín Orellana (Guatemala), Mesías Maiguashca (Ecuador), Graciela
  Paraskevaídis (Uruguay), Rafael Aponte-Ledée (Puerto Rico), Alberto Villalpando (Bolivia), Edgar Valcárcel
  (Peru), Héctor Quintanar's 1970 laboratory and Julio Estrada (Mexico), LIPM Recoleta and Alcides Lanza
  (Argentina), Gilberto Mendes' Música Nova and late-80s São Paulo EBM (Brazil), and Santiago synth-pop (Chile).

## Tests

```bash
node tests/render-presets.js 8 --random 40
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

`render-presets.js` renders every preset offline through the real DSP engine. With `--random 40` it also renders
40 random patches and a mutation of each. It fails on NaN, on any sample
above the ceiling, on silence, on DC offset, on a pinned limiter, or on slow rendering.

`quality.js` measures aliasing (energy off the harmonic series on bright test tones) and the true peak of every
preset; run it with `SR=96000` to measure the HQ mode.

`browser-smoke.js` drives headless Chromium with Playwright. It powers on, cycles every preset, drag-patches a
cable (with auto-scroll), turns a knob, edits the SQNCR, saves and exports a preset, records 2 s, and checks
that the downloaded WAV is 24-bit stereo with no sample above the ceiling.

## Files

```
index.html          page shell and help
css/master.css      rack styling
js/specs.js         module definitions (params, jacks, normals), shared by UI and DSP
js/dsp.js           the AudioWorklet engine (all modules, routing, limiter, recorder tap)
js/patch.js         patch state, compact preset format, (de)serialization
js/presets.js       factory presets
js/ui.js            rack UI: knobs, jacks, cables, sequencer, touch plate
js/app.js           audio boot, preset browser, recording, MIDI, keyboard
js/wav.js           24-bit WAV encoder with TPDF dither
tests/              offline render test and browser end-to-end test
```

## License

Shared under [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/). See [NOTICE.md](NOTICE.md) for
third-party credits.
