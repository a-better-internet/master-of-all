/*
 * MASTER OF ALL — factory presets
 *
 * Compact format (see patch.js): p = knob overrides, c = cables, sq = drum
 * patterns (one char per step), sqg = gate-mode tracks, arp = latched notes.
 * keys: true marks presets that are meant to be PLAYED (touch plate, computer
 * keyboard or MIDI) — everything else runs on its own as soon as it loads.
 *
 * The "Latin Noise" bank pays homage to the Latin American electronic,
 * electroacoustic and underground noise scenes of the 1970s and 80s. These are
 * impressions of the techniques and textures of those scenes, made with this
 * rack. They do not reproduce any recording.
 */
(function (root) {
  'use strict';

  var LATIN = 'Latin Noise 70s/80s', WEST = 'West Coast', DIGI = 'Digital Machines', NOISE = 'Noise & Experimental';

  var P = [
    // ═══════════════════════════════ LATIN NOISE 70s/80s ═══════════════════════════════
    {
      name: 'Di Tella ’69 · Laboratorio', cat: LATIN,
      notes: 'Buenos Aires, CLAEM studio: ring-modulated sine generators stepping through whole tones under random voltage control, into tape echo.',
      p: {
        'clock.bpm': 72, 'clock.mult': 1,
        'rand.chg': 0.8, 'rand.walk': 0.55, 'rand.len': 7,
        'seq.quant': 7, 'seq.range': 2, 'seq.s1': 0.1, 'seq.s2': 0.62, 'seq.s3': 0.35, 'seq.s4': 0.9, 'seq.s5': 0.2, 'seq.s6': 0.75, 'seq.s7': 0.48, 'seq.s8': 0.05,
        'cplx.pfreq': 220, 'cplx.mfreq': 0.7, 'cplx.fm': 0.12, 'cplx.am': 0.3,
        'ring.freq': 331, 'ring.mix': 0.35, 'ring.level': 0.9,
        'func1.atk': 3, 'func1.rel': 700, 'func1.cA': 0.5,
        'lpg.m1': 1, 'lpg.r1': 0.35, 'lpg.v1': 0.45,
        'delay.time': 0.42, 'delay.fb': 0.55, 'delay.wow': 0.3, 'delay.mix': 0.45, 'delay.tone': 0.55,
        'verb.size': 0.7, 'verb.decay': 0.55, 'verb.mix': 0.3, 'out.level': 1.13
      },
      c: [['rand.step', 'seq.addr'], ['seq.cv', 'cplx.pitch'], ['cplx.sine', 'ring.a'], ['seq.trig', 'func1.trig'],
        ['func1.env', 'lpg.cv1'], ['ring.out', 'lpg.in1'], ['lpg.out1', 'delay.in'], ['delay.out', 'verb.inL'],
        ['verb.L', 'out.L'], ['verb.R', 'out.R']]
    },
    {
      name: 'Convertidor Gráfico · Reichenbach', cat: LATIN,
      notes: 'Hand-drawn curves as control voltage: slow smooth-random glissandi steer a complex oscillator drone whose timbre opens and closes like a pen line.',
      p: {
        'lfo1.wave': 3, 'lfo1.rate': 0.22, 'lfo1.smooth': 230,
        'lfo2.wave': 1, 'lfo2.rate': 0.07,
        'util.a1': 0.9, 'util.o1': -0.2,
        'cplx.pfreq': 196, 'cplx.mfreq': 98, 'cplx.mtrack': 1, 'cplx.fm': 0.32, 'cplx.timbre': 0.15, 'cplx.tAmt': 0.6, 'cplx.sym': 0.2,
        'rand.flux': 0.3,
        'lpg.o1': 0.62, 'lpg.a1': 0.35, 'lpg.m1': 1, 'lpg.r1': 0.3,
        'delay.time': 0.8, 'delay.fb': 0.35, 'delay.mix': 0.25, 'delay.wow': 0.4,
        'verb.size': 0.9, 'verb.decay': 0.72, 'verb.mix': 0.45, 'out.level': 0.53
      },
      c: [['lfo1.uni', 'util.in1'], ['util.out1', 'cplx.pitch'], ['lfo2.uni', 'cplx.timb'], ['rand.flux', 'lpg.cv1'],
        ['cplx.out', 'lpg.in1'], ['lpg.out1', 'delay.in'], ['delay.out', 'verb.inL'], ['verb.L', 'out.L'], ['verb.R', 'out.R']]
    },
    {
      name: 'COMDASUAR · Santiago ’78', cat: LATIN,
      notes: 'An early home-built computer music system: 8-bit wavetables made of XOR bit patterns, the pattern itself sequenced step by step, through a lo-fi DAC.',
      p: {
        'clock.bpm': 128, 'clock.mult': 2,
        'seq.dir': 3, 'seq.quant': 3, 'seq.range': 1, 'seq.s1': 0.0, 'seq.s2': 0.5, 'seq.s3': 0.25, 'seq.s4': 0.83, 'seq.s5': 0.58, 'seq.s6': 0.33, 'seq.s7': 1.0, 'seq.s8': 0.42,
        'lfo1.rate': 196, 'lfo1.wave': 0, 'lfo1.xor': 85, 'lfo1.res': 0,
        'bits.bits': 6, 'bits.rate': 11025, 'bits.mix': 1,
        'func1.atk': 1, 'func1.rel': 180,
        'lpg.m1': 0, 'lpg.v1': 0.05,
        'filt.cut': 5200, 'filt.res': 0.1,
        'delay.time': 0.234, 'delay.fb': 0.38, 'delay.mix': 0.3, 'delay.wow': 0.05,
        'verb.mix': 0.15, 'out.level': 0.97
      },
      c: [['seq.cv', 'lfo1.rate'], ['seq.raw', 'lfo1.xor'], ['lfo1.bi', 'bits.in'], ['bits.out', 'filt.in'], ['filt.lp', 'lpg.in1'],
        ['seq.trig', 'func1.trig'], ['func1.env', 'lpg.cv1'], ['lpg.out1', 'delay.in'], ['delay.out', 'verb.inL'],
        ['verb.L', 'out.L'], ['verb.R', 'out.R']]
    },
    {
      name: 'Nova · Creación de la Tierra', cat: LATIN,
      notes: 'Bogotá, 1972: chant-like resonant band-pass voices carved from pink noise over a subterranean complex drone, in a very large space.',
      p: {
        'clock.bpm': 60, 'clock.mult': 0,
        'seq.div': 3, 'seq.quant': 6, 'seq.range': 2, 'seq.slew': 0.35, 'seq.dir': 2,
        'filt.cut': 330, 'filt.res': 0.93, 'filt.amt': 0.25,
        'lfo1.wave': 3, 'lfo1.rate': 0.15, 'lfo1.smooth': 200,
        'cplx.pfreq': 55, 'cplx.mfreq': 27.6, 'cplx.fm': 0.25, 'cplx.timbre': 0.25, 'cplx.tAmt': 0.5,
        'lfo2.rate': 0.05,
        'lpg.o2': 0.55, 'lpg.m2': 1, 'lpg.r2': 0.4,
        'noise.dens': 6,
        'mix.l1': 1.0, 'mix.l2': 0.7, 'mix.l3': 0.15, 'mix.master': 1,
        'verb.size': 0.98, 'verb.decay': 0.86, 'verb.damp': 0.55, 'verb.mix': 0.5, 'out.level': 0.49
      },
      c: [['noise.pink', 'filt.in'], ['seq.cv', 'filt.voct'], ['lfo1.bi', 'filt.cv'], ['filt.bp', 'mix.in1'],
        ['cplx.out', 'lpg.in2'], ['lfo2.uni', 'cplx.timb'], ['lpg.out2', 'mix.in2'], ['noise.crack', 'mix.in3'],
        ['mix.out', 'verb.inL'], ['verb.L', 'out.L'], ['verb.R', 'out.R']]
    },
    {
      name: 'Antunes · Cromoplastofonia', cat: LATIN,
      notes: 'Brasília colour-music: inharmonic FM bells in a ping-pong scale, brightness falling with each strike, smeared by tape echo.',
      p: {
        'clock.bpm': 84, 'clock.mult': 1,
        'seq.dir': 2, 'seq.quant': 5, 'seq.range': 2, 'seq.steps': 7,
        'fmv.freq': 220, 'fmv.ratio': 3.5, 'fmv.index': 1.5, 'fmv.iAmt': 0.5, 'fmv.fb': 0.1,
        'func2.atk': 1, 'func2.rel': 1600, 'func2.cDR': 0.01,
        'lpg.m1': 1, 'lpg.v1': 0.65, 'lpg.r1': 0.15,
        'delay.time': 0.66, 'delay.fb': 0.5, 'delay.mix': 0.38, 'delay.tone': 0.5,
        'verb.size': 0.8, 'verb.decay': 0.65, 'verb.mix': 0.35, 'out.level': 0.61
      },
      c: [['seq.cv', 'fmv.pitch'], ['seq.trig', 'func2.trig'], ['func2.env', 'fmv.idx'], ['func2.env', 'lpg.cv1'],
        ['fmv.out', 'lpg.in1'], ['lpg.out1', 'delay.in'], ['delay.out', 'verb.inL'], ['verb.L', 'out.L'], ['verb.R', 'out.R']]
    },
    {
      name: 'Quanta · Electrónica en Vivo', cat: LATIN,
      notes: 'Mexico City live-electronics: a feedback network where the echo’s own energy rewrites the oscillator timbre while random gates strike the vactrol.',
      p: {
        'clock.bpm': 96,
        'rand.chg': 0.7, 'rand.walk': 0.5, 'rand.gprob': 0.6, 'rand.len': 11,
        'cplx.pfreq': 330, 'cplx.mfreq': 211, 'cplx.fm': 0.45, 'cplx.timbre': 0.3, 'cplx.tAmt': 0.8,
        'lpg.m1': 1, 'lpg.v1': 0.3, 'lpg.r1': 0.5,
        'slew.rise': 30, 'slew.fall': 600,
        'ring.freq': 87, 'ring.level': 0.6,
        'delay.time': 0.31, 'delay.fb': 0.72, 'delay.wow': 0.35, 'delay.mix': 0.5, 'delay.tone': 0.5,
        'mix.l1': 0.9, 'mix.l2': 0.45,
        'verb.mix': 0.3, 'verb.size': 0.7, 'out.level': 1.79
      },
      c: [['rand.step', 'cplx.pitch'], ['rand.gate', 'lpg.ping1'], ['cplx.out', 'lpg.in1'], ['lpg.out1', 'delay.in'],
        ['delay.wet', 'slew.in'], ['slew.env', 'cplx.timb'], ['delay.wet', 'ring.a'], ['delay.out', 'mix.in1'], ['ring.out', 'mix.in2'],
        ['mix.out', 'verb.inL'], ['verb.L', 'out.L'], ['verb.R', 'out.R']]
    },
    {
      name: 'Poeta del Ruido · DF 1980', cat: LATIN,
      notes: 'Mexican art-noise rock: an overdriven drum machine, a folded inharmonic bass that the TOM track triggers, crackle and a crushed DAC.',
      p: {
        'clock.bpm': 132,
        'drum.drive': 0.85, 'drum.kd': 0.45, 'drum.hd': 0.12, 'drum.sl': 0.8, 'drum.tl': 0,
        'cplx.pfreq': 55, 'cplx.mfreq': 41, 'cplx.fm': 0.55, 'cplx.tAmt': 0.9, 'cplx.sym': 0.4,
        'lfo1.wave': 2, 'lfo1.rate': 3,
        'fold.gain': 0.55,
        'func1.atk': 2, 'func1.rel': 260,
        'lpg.m1': 1, 'lpg.v1': 0.15, 'lpg.r1': 0.45,
        'noise.dens': 35,
        'mix.l1': 0.75, 'mix.l2': 0.7, 'mix.l3': 0.35,
        'bits.bits': 7, 'bits.rate': 12000, 'bits.mix': 0.6,
        'delay.time': 0.18, 'delay.fb': 0.3, 'delay.mix': 0.18, 'out.level': 0.66
      },
      sq: { k: 'x..x..x.x...x...', s: '....X.......X..o', h: '4.x.4.x.4.x.4.x.', c: '............x...', t: 'x.....x...x.x...', b: '................' },
      c: [['lfo1.uni', 'cplx.timb'], ['cplx.out', 'fold.in'], ['fold.out', 'lpg.in1'], ['sqncr.t5', 'func1.trig'], ['func1.env', 'lpg.cv1'],
        ['drum.mix', 'mix.in1'], ['lpg.out1', 'mix.in2'], ['noise.crack', 'mix.in3'], ['mix.out', 'bits.in'], ['bits.out', 'delay.in'],
        ['delay.out', 'out.L']]
    },
    {
      name: 'Electrodomésticos · Viva Chile ’86', cat: LATIN,
      notes: 'Santiago tape collage: drum machine with a son clave, a plucked FM bass, and short-wave radio hiss, all bounced through a wobbling tape echo.',
      p: {
        'clock.bpm': 104, 'clock.mult': 1,
        'drum.morph': 0, 'drum.bt': 0.45, 'drum.bl': 0.55, 'drum.hd': 0.15,
        'seq.quant': 3, 'seq.range': 1, 'seq.s1': 0, 'seq.s2': 0, 'seq.s3': 0.58, 'seq.s4': 0.25, 'seq.s5': 0, 'seq.s6': 0.83, 'seq.s7': 0.58, 'seq.s8': 0.42,
        'seq.g2': 0, 'seq.g6': 1,
        'fmv.freq': 55, 'fmv.ratio': 1, 'fmv.index': 1.6, 'fmv.fb': 0.25,
        'lpg.m2': 1, 'lpg.v2': 0.25, 'lpg.r2': 0.3,
        'filt.cut': 1800, 'filt.res': 0.75, 'filt.amt': 0.6,
        'lfo2.wave': 3, 'lfo2.rate': 0.4,
        'mix.l1': 0.75, 'mix.l2': 0.85, 'mix.l3': 0.22,
        'delay.time': 0.53, 'delay.fb': 0.6, 'delay.wow': 0.6, 'delay.tone': 0.45, 'delay.mix': 0.42, 'out.level': 0.93
      },
      sq: { k: 'x.......x.......', s: '....x.......x...', h: '..x...x...x...x.', b: 'x..x..x...x.x...' },
      c: [['seq.cv', 'fmv.pitch'], ['seq.trig', 'lpg.ping2'], ['fmv.out', 'lpg.in2'], ['noise.white', 'filt.in'], ['lfo2.bi', 'filt.cv'],
        ['drum.mix', 'mix.in1'], ['lpg.out2', 'mix.in2'], ['filt.bp', 'mix.in3'], ['mix.out', 'delay.in'], ['delay.out', 'out.L']]
    },
    {
      name: 'Akira S · São Paulo Industrial', cat: LATIN,
      notes: 'Paulista industrial post-punk: ring-modulated metallic bass in phrygian dominant, hammering hats, a snare thrown into a cold room.',
      p: {
        'clock.bpm': 118, 'clock.mult': 2,
        'drum.drive': 0.6, 'drum.ht': 0.8, 'drum.hd': 0.1, 'drum.sd': 0.55, 'drum.kt': 0.35,
        'seq.quant': 5, 'seq.range': 1, 'seq.s1': 0, 'seq.s2': 0, 'seq.s3': 0.09, 'seq.s4': 0, 'seq.s5': 0.42, 'seq.s6': 0, 'seq.s7': 0.33, 'seq.s8': 0.09,
        'cplx.pfreq': 41.2, 'cplx.mshape': 0.66, 'cplx.mfreq': 2, 'cplx.timbre': 0.35,
        'ring.freq': 77, 'ring.mix': 0.55,
        'func1.atk': 1, 'func1.rel': 160,
        'lpg.m1': 1, 'lpg.v1': 0.1, 'lpg.r1': 0.55,
        'mix.l1': 0.75, 'mix.l2': 0.8,
        'verb.size': 0.55, 'verb.decay': 0.4, 'verb.damp': 0.2, 'verb.mix': 0.22, 'out.level': 0.8
      },
      sq: { k: 'X...x...X...x.x.', s: '....X.......X...', h: 'x.xxx.xxx.xxx.x.', c: '....x.......x..x' },
      c: [['seq.cv', 'cplx.pitch'], ['cplx.sine', 'ring.a'], ['ring.out', 'lpg.in1'], ['seq.trig', 'func1.trig'], ['func1.env', 'lpg.cv1'],
        ['drum.mix', 'mix.in1'], ['lpg.out1', 'mix.in2'], ['mix.out', 'verb.inL'], ['verb.L', 'out.L'], ['verb.R', 'out.R']]
    },
    {
      name: 'Toque de Queda', cat: LATIN,
      notes: 'Curfew-era underground: a distant siren glide, a heart-slow kick, a 13-step tom out of phase, and wind made of filtered noise.',
      p: {
        'clock.bpm': 64,
        'lfo1.rate': 0.08, 'lfo1.wave': 1,
        'cplx.pfreq': 440, 'cplx.timbre': 0.18, 'cplx.mfreq': 5.5, 'cplx.fm': 0.08,
        'lpg.o1': 0.32, 'lpg.a1': 0, 'lpg.m1': 1,
        'drum.kt': 0.15, 'drum.kd': 0.95, 'drum.kl': 1, 'drum.tt': 0.2, 'drum.td': 0.8, 'drum.tl': 0.6, 'drum.drive': 0.3,
        'filt.cut': 520, 'filt.res': 0.5, 'filt.amt': 0.7,
        'rand.flux': 0.12,
        'mix.l1': 0.35, 'mix.l2': 0.8, 'mix.l3': 0.7,
        'verb.size': 0.92, 'verb.decay': 0.8, 'verb.mix': 0.52, 'out.level': 0.87
      },
      sq: { k: 'x...............', t: '......x......' },
      c: [['lfo1.uni', 'cplx.pitch'], ['cplx.out', 'lpg.in1'], ['noise.pink', 'filt.in'], ['rand.flux', 'filt.cv'],
        ['lpg.out1', 'mix.in1'], ['drum.mix', 'mix.in2'], ['filt.lp', 'mix.in3'], ['mix.out', 'verb.inL'], ['verb.L', 'out.L'], ['verb.R', 'out.R']]
    },
    {
      name: 'Lima Subterráneo ’85', cat: LATIN,
      notes: 'Lima’s underground punk: a fast, blown-out beat with a folded “guitar” built from a complex oscillator at full FM, pushed through a driven filter.',
      p: {
        'clock.bpm': 176, 'clock.mult': 1,
        'drum.drive': 1, 'drum.hd': 0.08, 'drum.sl': 0.85, 'drum.kd': 0.35,
        'seq.steps': 4, 'seq.quant': 3, 'seq.range': 1, 'seq.s1': 0, 'seq.s2': 0, 'seq.s3': 0.25, 'seq.s4': 0.42,
        'cplx.pfreq': 82.4, 'cplx.mfreq': 82.4, 'cplx.mtrack': 1, 'cplx.mshape': 0.7, 'cplx.fm': 0.6, 'cplx.timbre': 0.7,
        'fold.gain': 0.5,
        'filt.cut': 2400, 'filt.res': 0.25, 'filt.drive': 0.9,
        'lpg.m1': 2, 'lpg.o1': 0.6, 'lpg.a1': 0.4,
        'mix.l1': 0.75, 'mix.l2': 0.55,
        'bits.bits': 10, 'bits.rate': 22050, 'bits.mix': 0.5, 'out.level': 0.65
      },
      sq: { k: 'x.x...x.x.x...x.', s: '....x.......x...', h: 'xxxxxxxxxxxxxxxx', c: '....x.......x...' },
      c: [['seq.cv', 'cplx.pitch'], ['cplx.out', 'fold.in'], ['fold.out', 'filt.in'], ['filt.lp', 'lpg.in1'], ['clock.mult', 'lpg.cv1'],
        ['drum.mix', 'mix.in1'], ['lpg.out1', 'mix.in2'], ['mix.out', 'bits.in'], ['bits.out', 'out.L']]
    },
    {
      name: 'Chicha Psicodélica ’72', cat: LATIN,
      notes: 'Amazonian/Lima cumbia psicodélica: güiro-scrape hats, conga and son clave under a wobbly echo-drenched arpeggio played on the complex oscillator.',
      p: {
        'clock.bpm': 96, 'clock.swing': 14, 'clock.mult': 2,
        'drum.ht': 0.35, 'drum.hd': 0.3, 'drum.hl': 0.4, 'drum.tt': 0.55, 'drum.td': 0.35, 'drum.tl': 0.75, 'drum.morph': 0.85, 'drum.bt': 0.5, 'drum.bl': 0.35, 'drum.kl': 0.75,
        'arp.algo': 2, 'arp.latch': 1, 'arp.gate': 0.4,
        'cplx.pfreq': 261.6, 'cplx.fm': 0.15, 'cplx.mfreq': 523, 'cplx.timbre': 0.22,
        'lpg.m1': 1, 'lpg.v1': 0.3, 'lpg.r1': 0.25,
        'delay.time': 0.47, 'delay.fb': 0.45, 'delay.wow': 0.55, 'delay.mix': 0.4,
        'mix.l1': 0.75, 'mix.l2': 0.8,
        'verb.mix': 0.25, 'out.level': 0.52
      },
      arp: [57, 60, 64, 65, 67, 64],
      sq: { k: 'x.......x.......', h: '2.x.2.x.2.x.2.x.', t: '..x...xx..x...x.', b: 'x.x.x.x.x.x.x.x.' },
      c: [['arp.pitch', 'cplx.pitch'], ['arp.trig', 'lpg.ping1'], ['cplx.out', 'lpg.in1'], ['lpg.out1', 'delay.in'],
        ['drum.mix', 'mix.in1'], ['delay.out', 'mix.in2'], ['mix.out', 'verb.inL'], ['verb.L', 'out.L'], ['verb.R', 'out.R']]
    },
    {
      name: 'Russek · Concreta DF', cat: LATIN,
      notes: 'Mexican musique concrète: crackle grains and struck metal recirculating in a tape loop whose speed drifts under smooth random control.',
      p: {
        'clock.bpm': 90,
        'noise.dens': 110,
        'cplx.pfreq': 610, 'cplx.mfreq': 0.9, 'cplx.fm': 0.7, 'cplx.timbre': 0.6,
        'lpg.m2': 1, 'lpg.v2': 0.2, 'lpg.r2': 0.7,
        'lfo1.wave': 3, 'lfo1.rate': 0.18, 'lfo1.smooth': 240,
        'delay.time': 0.12, 'delay.fb': 0.88, 'delay.tone': 0.4, 'delay.wow': 0.85, 'delay.mix': 0.55,
        'mix.l1': 0.5, 'mix.l2': 0.8,
        'verb.size': 0.75, 'verb.mix': 0.35, 'out.level': 2.0
      },
      sq: { b: 'x..x.x...x..x' },
      c: [['noise.crack', 'mix.in1'], ['cplx.out', 'lpg.in2'], ['sqncr.t6', 'lpg.ping2'], ['lpg.out2', 'mix.in2'],
        ['mix.out', 'delay.in'], ['lfo1.bi', 'delay.time'], ['delay.out', 'verb.inL'], ['verb.L', 'out.L'], ['verb.R', 'out.R']]
    },
    {
      name: 'Brnčić · Tape Splice', cat: LATIN,
      notes: 'Splicing-block music: two sources chopped by gate-mode sequencer tracks through VCA gates, like razor-cut tape joined end to end.',
      p: {
        'clock.bpm': 90,
        'cplx.pfreq': 180, 'cplx.mfreq': 72, 'cplx.fm': 0.4, 'cplx.timbre': 0.45,
        'rand.chg': 0.6, 'rand.walk': 0.7,
        'lpg.m1': 0, 'lpg.v1': 0, 'lpg.m2': 0, 'lpg.v2': 0,
        'ring.freq': 1250, 'ring.mix': 0.2,
        'mix.l1': 0.8, 'mix.l2': 0.6,
        'delay.time': 0.25, 'delay.fb': 0.2, 'delay.mix': 0.2,
        'verb.mix': 0.2, 'out.level': 1.67
      },
      sqg: 'ks',
      sq: { k: 'xxxx..xx.x..xxx.', s: '....xx..x.xx...x' },
      c: [['rand.step', 'cplx.pitch'], ['cplx.out', 'lpg.in1'], ['sqncr.t1', 'lpg.cv1'], ['noise.pink', 'ring.a'], ['ring.out', 'lpg.in2'], ['sqncr.t2', 'lpg.cv2'],
        ['lpg.out1', 'mix.in1'], ['lpg.out2', 'mix.in2'], ['mix.out', 'delay.in'], ['delay.out', 'verb.inL'], ['verb.L', 'out.L'], ['verb.R', 'out.R']]
    },
    {
      name: 'Bolaños · Intensidad y Altura', cat: LATIN,
      notes: 'Lima/Buenos Aires, 1964 and after: a study of intensity and pitch — sine glissandi whose loudness and height are drawn by two slow function generators.',
      p: {
        'func1.atk': 2200, 'func1.dec': 10, 'func1.rel': 3100, 'func1.loop': 1, 'func1.cA': 2,
        'func2.atk': 700, 'func2.rel': 5200, 'func2.loop': 1, 'func2.cA': 0.05,
        'util.a1': 1, 'util.o1': -0.3,
        'cplx.pfreq': 330, 'cplx.mfreq': 4.4, 'cplx.fm': 0.05, 'cplx.am': 0.55,
        'lpg.m1': 0,
        'delay.time': 0.95, 'delay.fb': 0.45, 'delay.mix': 0.3,
        'verb.size': 0.85, 'verb.decay': 0.7, 'verb.mix': 0.45, 'out.level': 1.48
      },
      c: [['func2.env', 'util.in1'], ['util.out1', 'cplx.pitch'], ['func1.env', 'lpg.cv1'], ['cplx.sine', 'lpg.in1'],
        ['lpg.out1', 'delay.in'], ['delay.out', 'verb.inL'], ['verb.L', 'out.L'], ['verb.R', 'out.R']]
    },

    {
      name: 'Size · Synth-Punk DF ’81', cat: LATIN,
      notes: 'Mexico City no-wave synth punk: a buzzing square-wave bassline at punk tempo over a blown-out drum machine, through a crushed converter.',
      p: {
        'clock.bpm': 168, 'clock.mult': 2,
        'seq.quant': 1, 'seq.range': 1, 'seq.s1': 0, 'seq.s2': 0, 'seq.s3': 0.58, 'seq.s4': 0, 'seq.s5': 0.5, 'seq.s6': 0, 'seq.s7': 0.83, 'seq.s8': 0.25,
        'cplx.pfreq': 55, 'cplx.mfreq': 55, 'cplx.mtrack': 1, 'cplx.mshape': 1,
        'fold.gain': 0.3, 'fold.mix': 0.8,
        'func1.atk': 1, 'func1.rel': 120,
        'lpg.m1': 1, 'lpg.v1': 0.05, 'lpg.r1': 0.6,
        'drum.drive': 0.9, 'drum.kd': 0.3, 'drum.hd': 0.06, 'drum.sl': 0.8,
        'mix.l1': 0.7, 'mix.l2': 0.7,
        'bits.bits': 9, 'bits.rate': 14000, 'bits.mix': 0.5, 'out.level': 0.76
      },
      sq: { k: 'x.x.x.x.x.x.x.x.', s: '....X.......X...', h: 'x.x.x.x.x.x.x.x.', c: '....x.......x...' },
      c: [['seq.cv', 'cplx.pitch'], ['cplx.mod', 'fold.in'], ['fold.out', 'lpg.in1'], ['seq.trig', 'func1.trig'], ['func1.env', 'lpg.cv1'],
        ['drum.mix', 'mix.in1'], ['lpg.out1', 'mix.in2'], ['mix.out', 'bits.in'], ['bits.out', 'out.L']]
    },
    {
      name: 'Reyes · Ritual Prehispánico ’85', cat: LATIN,
      notes: 'Mexican pre-Hispanic electronic ritual: polyrhythmic drums and seed rattles (12 against 16 against 10), a tuned drum walking at random, a folded drone and crackle in a huge space.',
      p: {
        'clock.bpm': 84,
        'drum.kl': 0.8, 'drum.kt': 0.2, 'drum.kd': 0.7, 'drum.tt': 0.3, 'drum.td': 0.6, 'drum.tl': 0.9,
        'drum.ht': 0.3, 'drum.hd': 0.35, 'drum.hl': 0.45, 'drum.morph': 0, 'drum.bt': 0.35, 'drum.bl': 0.5, 'drum.drive': 0.3,
        'rand.walk': 0.35, 'rand.chg': 0.6,
        'cplx.pfreq': 55, 'cplx.mfreq': 82.5, 'cplx.fm': 0.3, 'cplx.tAmt': 0.6,
        'lfo1.wave': 3, 'lfo1.rate': 0.06, 'lfo1.smooth': 220,
        'lpg.o2': 0.45, 'lpg.a2': 0, 'lpg.m2': 1, 'lpg.r2': 0.3,
        'noise.dens': 25,
        'mix.l1': 0.8, 'mix.l2': 0.6, 'mix.l3': 0.2,
        'verb.size': 0.95, 'verb.decay': 0.8, 'verb.mix': 0.45, 'out.level': 1.12
      },
      sq: { k: 'x.....x...x.....', t: 'x..x.xx..x.x', h: '2.x2.x2.x2.x2.x.', b: 'x..x..x..x' },
      c: [['rand.step', 'drum.pitch'], ['drum.mix', 'mix.in1'], ['cplx.out', 'lpg.in2'], ['lfo1.uni', 'cplx.timb'], ['lpg.out2', 'mix.in2'],
        ['noise.crack', 'mix.in3'], ['mix.out', 'verb.inL'], ['verb.L', 'out.L'], ['verb.R', 'out.R']]
    },
    {
      name: 'Smetak · Plásticas Sonoras', cat: LATIN,
      notes: 'Bahia’s microtonal instrument-sculptures: unquantized random pitches strike inharmonic FM gongs and a second struck body; nothing lands on a tempered note.',
      p: {
        'clock.bpm': 60,
        'rand.walk': 0.6, 'rand.chg': 0.8, 'rand.gprob': 0.45,
        'fmv.freq': 130, 'fmv.ratio': 2.76, 'fmv.snap': 0, 'fmv.index': 1.5, 'fmv.iAmt': 0.5, 'fmv.fb': 0.15,
        'func2.atk': 2, 'func2.rel': 4000, 'func2.cDR': 0.01,
        'lpg.m1': 1, 'lpg.v1': 0.8, 'lpg.r1': 0.2,
        'cplx.pfreq': 97, 'cplx.mfreq': 263.3, 'cplx.fm': 0.5, 'cplx.timbre': 0.2,
        'lpg.m2': 1, 'lpg.v2': 0.7, 'lpg.r2': 0.35,
        'mix.l1': 0.8, 'mix.l2': 0.6,
        'delay.time': 0.9, 'delay.fb': 0.35, 'delay.mix': 0.3,
        'verb.size': 0.9, 'verb.decay': 0.75, 'verb.mix': 0.45, 'out.level': 0.84
      },
      sq: { b: 'x....x...x.' },
      c: [['rand.step', 'fmv.pitch'], ['rand.gate', 'func2.trig'], ['func2.env', 'fmv.idx'], ['func2.env', 'lpg.cv1'], ['fmv.out', 'lpg.in1'],
        ['cplx.out', 'lpg.in2'], ['sqncr.t6', 'lpg.ping2'], ['lpg.out1', 'mix.in1'], ['lpg.out2', 'mix.in2'],
        ['mix.out', 'delay.in'], ['delay.out', 'verb.inL'], ['verb.L', 'out.L'], ['verb.R', 'out.R']]
    },
    {
      name: 'Juan Blanco · Habana Electroacústica', cat: LATIN,
      notes: 'Havana’s electroacoustic studio: ring-modulated sine bursts struck on the son clave, a conga tumbao, and a tape echo looping it all back.',
      p: {
        'clock.bpm': 100,
        'rand.walk': 0.5,
        'cplx.pfreq': 440, 'cplx.mfreq': 6.6, 'cplx.fm': 0.1,
        'ring.freq': 613, 'ring.mix': 0.2, 'ring.level': 1,
        'lpg.m1': 1, 'lpg.v1': 0.55, 'lpg.r1': 0.4,
        'drum.morph': 0, 'drum.bl': 0.4, 'drum.tt': 0.55, 'drum.tl': 0.7, 'drum.td': 0.35,
        'mix.l1': 0.6, 'mix.l2': 1, 'mix.master': 1.5,
        'delay.time': 0.375, 'delay.fb': 0.7, 'delay.wow': 0.5, 'delay.mix': 0.4,
        'verb.mix': 0.25, 'out.level': 1.0
      },
      sq: { b: 'x..x..x...x.x...', t: '..x...xx..x...x.' },
      c: [['rand.step', 'cplx.pitch'], ['cplx.sine', 'ring.a'], ['ring.out', 'lpg.in1'], ['sqncr.t6', 'lpg.ping1'],
        ['drum.mix', 'mix.in1'], ['lpg.out1', 'mix.in2'], ['mix.out', 'delay.in'], ['delay.out', 'verb.inL'], ['verb.L', 'out.L'], ['verb.R', 'out.R']]
    },
    {
      name: 'Medellín Punk ’86', cat: LATIN,
      notes: 'Colombian hardcore: a d-beat at 190, a “guitar” of distorted noise bands tuned by the sequencer, and a folded complex oscillator screaming underneath.',
      p: {
        'clock.bpm': 190, 'clock.mult': 1,
        'drum.drive': 1, 'drum.hd': 0.05, 'drum.kd': 0.3, 'drum.sl': 0.85,
        'seq.steps': 4, 'seq.quant': 3, 'seq.range': 1, 'seq.s1': 0, 'seq.s2': 0, 'seq.s3': 0.25, 'seq.s4': 0.42,
        'filt.cut': 900, 'filt.res': 0.6, 'filt.drive': 1,
        'cplx.pfreq': 82.4, 'cplx.mfreq': 123.5, 'cplx.fm': 0.7, 'cplx.timbre': 0.8,
        'fold.gain': 0.7,
        'mix.l1': 0.75, 'mix.l2': 0.6, 'mix.l3': 0.45,
        'bits.bits': 8, 'bits.rate': 18000, 'bits.mix': 0.6, 'out.level': 0.5
      },
      sq: { k: 'x..xx...x..xx...', s: '....x.......x...', h: 'xxxxxxxxxxxxxxxx' },
      c: [['seq.cv', 'filt.voct'], ['noise.white', 'filt.in'], ['filt.bp', 'mix.in2'], ['seq.cv', 'cplx.pitch'], ['cplx.out', 'fold.in'], ['fold.out', 'mix.in3'],
        ['drum.mix', 'mix.in1'], ['mix.out', 'bits.in'], ['bits.out', 'out.L']]
    },
    {
      name: 'Brenner · Moog Caraqueño ’73', cat: LATIN,
      notes: 'Caracas synth-folk: a gliding sawtooth lead arpeggiates in 3/4 over joropo maracas and drum, with a filter envelope on every note.',
      p: {
        'clock.bpm': 132, 'clock.mult': 2,
        'arp.algo': 2, 'arp.latch': 1, 'arp.gate': 0.6,
        'slew.rise': 25, 'slew.fall': 25, 'slew.mode': 1,
        'cplx.pfreq': 261.6, 'cplx.mshape': 0.66, 'cplx.mfreq': 261.6, 'cplx.mtrack': 1,
        'filt.cut': 1200, 'filt.res': 0.55, 'filt.amt': 0.6,
        'func1.atk': 3, 'func1.rel': 300,
        'lpg.m1': 1, 'lpg.o1': 0.2, 'lpg.v1': 0.2,
        'drum.ht': 0.6, 'drum.hd': 0.12, 'drum.hl': 0.5, 'drum.tt': 0.6, 'drum.kl': 0.7,
        'mix.l1': 0.65, 'mix.l2': 0.8,
        'delay.time': 0.34, 'delay.fb': 0.35, 'delay.mix': 0.25,
        'verb.mix': 0.2, 'out.level': 0.53
      },
      arp: [62, 65, 69, 72, 74],
      sq: { k: 'x.....x.....', h: 'x.xx.xx.xx.x', t: '..x..x..x..x' },
      c: [['arp.pitch', 'slew.in'], ['slew.out', 'cplx.pitch'], ['cplx.mod', 'filt.in'], ['arp.trig', 'func1.trig'], ['func1.env', 'filt.cv'],
        ['filt.lp', 'lpg.in1'], ['func1.env', 'lpg.cv1'], ['drum.mix', 'mix.in1'], ['lpg.out1', 'mix.in2'],
        ['mix.out', 'delay.in'], ['delay.out', 'verb.inL'], ['verb.L', 'out.L'], ['verb.R', 'out.R']]
    },
    {
      name: 'Barnabé · Vanguarda Paulista ’80', cat: LATIN,
      notes: 'São Paulo’s atonal pop vanguard: jagged chromatic lines in random order on a brassy FM voice, over a lurching 15-step beat.',
      p: {
        'clock.bpm': 126, 'clock.mult': 1,
        'seq.quant': 1, 'seq.range': 2, 'seq.dir': 3, 'seq.s1': 0.04, 'seq.s2': 0.46, 'seq.s3': 0.21, 'seq.s4': 0.96, 'seq.s5': 0.33, 'seq.s6': 0.71, 'seq.s7': 0.13, 'seq.s8': 0.58,
        'fmv.freq': 196, 'fmv.ratio': 1, 'fmv.index': 1, 'fmv.iAmt': 0.5, 'fmv.fb': 0.4,
        'func2.atk': 6, 'func2.rel': 260,
        'lpg.m1': 1, 'lpg.v1': 0.15, 'lpg.r1': 0.3,
        'drum.drive': 0.4,
        'mix.l1': 0.7, 'mix.l2': 0.8,
        'verb.mix': 0.22, 'out.level': 0.61
      },
      sq: { k: 'x..x.x..x...x.x', s: '...x..x....x..x.', h: 'x.xx.x.xx.x.xx.x' },
      c: [['seq.cv', 'fmv.pitch'], ['seq.trig', 'func2.trig'], ['func2.env', 'fmv.idx'], ['func2.env', 'lpg.cv1'], ['fmv.out', 'lpg.in1'],
        ['drum.mix', 'mix.in1'], ['lpg.out1', 'mix.in2'], ['mix.out', 'verb.inL'], ['verb.L', 'out.L'], ['verb.R', 'out.R']]
    },
    {
      name: 'Kröpfl · Fonología Musical', cat: LATIN,
      notes: 'Buenos Aires’ university phonology studio: serial pure sine tones against band-filtered noise, each with its own envelope, in a dry small room.',
      p: {
        'clock.bpm': 80, 'clock.mult': 1,
        'seq.quant': 1, 'seq.range': 3, 'seq.dir': 3, 'seq.div': 2,
        'func1.atk': 4, 'func1.rel': 900,
        'cplx.pfreq': 130.8,
        'lpg.m1': 1, 'lpg.v1': 0.3,
        'filt.cut': 260, 'filt.res': 0.9,
        'lpg.m2': 1, 'lpg.v2': 0.25, 'lpg.r2': 0.3,
        'rand.gprob': 0.5,
        'mix.l1': 0.8, 'mix.l2': 0.8,
        'delay.time': 0.12, 'delay.fb': 0.2, 'delay.mix': 0.2,
        'verb.size': 0.4, 'verb.mix': 0.25, 'out.level': 0.86
      },
      c: [['seq.cv', 'cplx.pitch'], ['seq.trig', 'func1.trig'], ['func1.env', 'lpg.cv1'], ['cplx.sine', 'lpg.in1'],
        ['noise.pink', 'filt.in'], ['seq.cv', 'filt.voct'], ['filt.bp', 'lpg.in2'], ['rand.gate', 'lpg.ping2'],
        ['lpg.out1', 'mix.in1'], ['lpg.out2', 'mix.in2'], ['mix.out', 'delay.in'], ['delay.out', 'verb.inL'], ['verb.L', 'out.L'], ['verb.R', 'out.R']]
    },
    {
      name: 'Cassette Culture · Santiago–Lima ’84', cat: LATIN,
      notes: 'Home-taped underground traded by mail: drum machine and plucked FM bass dubbed through a stretched cassette (wow), hiss, a lo-fi converter and a dull top end.',
      p: {
        'clock.bpm': 112, 'clock.mult': 1,
        'seq.quant': 3, 'seq.range': 1, 'seq.s1': 0, 'seq.s2': 0.25, 'seq.s3': 0, 'seq.s4': 0.58, 'seq.s5': 0, 'seq.s6': 0.42, 'seq.s7': 0.33, 'seq.s8': 0.25,
        'fmv.freq': 55, 'fmv.ratio': 1, 'fmv.index': 1.8, 'fmv.fb': 0.2,
        'lpg.m2': 1, 'lpg.v2': 0.2, 'lpg.r2': 0.3,
        'mix.l1': 0.7, 'mix.l2': 0.8, 'mix.l3': 0.06,
        'delay.time': 0.03, 'delay.fb': 0, 'delay.wow': 0.9, 'delay.mix': 0.7,
        'bits.bits': 11, 'bits.rate': 20000, 'bits.mix': 0.5,
        'filt.cut': 5500, 'filt.res': 0.1, 'out.level': 0.95
      },
      sq: { k: 'x...x...x...x...', s: '....x.......x...', h: '..x...x...x...x.' },
      c: [['seq.cv', 'fmv.pitch'], ['seq.trig', 'lpg.ping2'], ['fmv.out', 'lpg.in2'], ['drum.mix', 'mix.in1'], ['lpg.out2', 'mix.in2'], ['noise.pink', 'mix.in3'],
        ['mix.out', 'delay.in'], ['delay.out', 'bits.in'], ['bits.out', 'filt.in'], ['filt.lp', 'out.L']]
    },
    {
      name: 'Del Mónaco · Estudio Caracas', cat: LATIN,
      notes: 'Venezuela’s first electronic studio: an audio-rate digital oscillator whose XOR bits drift with smooth random, ring-modulated, struck by random gates into deep tape feedback.',
      p: {
        'clock.bpm': 70,
        'rand.chg': 0.6, 'rand.interp': 0.5, 'rand.gprob': 0.8,
        'lfo1.rate': 300, 'lfo1.wave': 1, 'lfo1.thres': 200, 'lfo1.tmode': 1,
        'lfo2.rate': 0.13, 'lfo2.wave': 0,
        'ring.freq': 59, 'ring.mix': 0.3, 'ring.level': 1,
        'lpg.o1': 0.1, 'lpg.m1': 1, 'lpg.v1': 0.75, 'lpg.r1': 0.5,
        'delay.time': 0.55, 'delay.fb': 0.8, 'delay.tone': 0.4, 'delay.mix': 0.45,
        'verb.size': 0.8, 'verb.mix': 0.35, 'out.level': 1.3
      },
      c: [['rand.smooth', 'lfo1.xor'], ['lfo2.bi', 'lfo1.rate'], ['lfo1.bi', 'ring.a'], ['ring.out', 'lpg.in1'], ['rand.gate', 'lpg.ping1'],
        ['lpg.out1', 'delay.in'], ['delay.out', 'verb.inL'], ['verb.L', 'out.L'], ['verb.R', 'out.R']]
    },

    {
      name: 'Andes Cósmicos ’75', cat: LATIN,
      notes: 'Andean cosmic prog: a breathy quena-like lead (sine plus filtered breath) gliding through the pentatonic scale, charango plucks and a bombo drum.',
      p: {
        'clock.bpm': 92, 'clock.mult': 1,
        'seq.quant': 6, 'seq.range': 2, 'seq.slew': 0.12, 'seq.dir': 2, 'seq.s1': 0.25, 'seq.s2': 0.42, 'seq.s3': 0.5, 'seq.s4': 0.67, 'seq.s5': 0.58, 'seq.s6': 0.42, 'seq.s7': 0.33, 'seq.s8': 0.5,
        'cplx.pfreq': 261.6, 'cplx.mfreq': 5.2, 'cplx.fm': 0.04, 'cplx.timbre': 0.08,
        'filt.cut': 2600, 'filt.res': 0.5, 'filt.amt': 0,
        'func1.atk': 60, 'func1.dec': 400, 'func1.sus': 0.7, 'func1.rel': 350, 'func1.hold': 120,
        'mix.l1': 0.9, 'mix.l2': 0.12, 'mix.l3': 0.6, 'mix.l4': 0.7,
        'lpg.m1': 1, 'lpg.r1': 0.2,
        'fmv.freq': 523, 'fmv.ratio': 3, 'fmv.index': 1.2,
        'lpg.m2': 1, 'lpg.v2': 0.15, 'lpg.r2': 0.3,
        'drum.kt': 0.25, 'drum.kd': 0.6, 'drum.kl': 0.9, 'drum.sl': 0, 'drum.hl': 0, 'drum.drive': 0.15,
        'delay.time': 0.49, 'delay.fb': 0.4, 'delay.mix': 0.3, 'delay.wow': 0.2,
        'verb.size': 0.9, 'verb.decay': 0.7, 'verb.mix': 0.4, 'out.level': 0.9
      },
      sq: { k: 'X.....x.X.....x.', b: '..x.x...x.x.x...' },
      c: [['seq.cv', 'cplx.pitch'], ['seq.gate', 'func1.gate'], ['cplx.sine', 'mix.in1'], ['noise.white', 'filt.in'], ['filt.bp', 'mix.in2'],
        ['mix.out', 'lpg.in1'], ['func1.env', 'lpg.cv1'], ['seq.cv', 'fmv.pitch'], ['fmv.out', 'lpg.in2'], ['sqncr.t6', 'lpg.ping2'],
        ['lpg.out1', 'util.in1'], ['lpg.out2', 'util.in2'], ['util.sum', 'delay.in'], ['delay.out', 'verb.inL'], ['drum.mix', 'verb.inR'],
        ['verb.L', 'out.L'], ['verb.R', 'out.R']]
    },
    {
      name: 'Tropicália Eletrônica', cat: LATIN,
      notes: 'São Paulo studio tropicalism: a samba-batucada kit (surdo, tamborim, agogô) under a warbling FM organ arpeggio and spliced tape echo.',
      p: {
        'clock.bpm': 104, 'clock.mult': 2, 'clock.swing': 12,
        'drum.kt': 0.2, 'drum.kd': 0.55, 'drum.kl': 0.85, 'drum.ht': 0.7, 'drum.hd': 0.08, 'drum.hl': 0.45,
        'drum.bt': 0.65, 'drum.bd': 0.35, 'drum.morph': 0.9, 'drum.bl': 0.4, 'drum.st': 0.8, 'drum.sd': 0.15, 'drum.sl': 0.45, 'drum.snap': 0.2,
        'arp.algo': 0, 'arp.latch': 1, 'arp.gate': 0.5, 'arp.oct': 2,
        'poly.src': 1, 'poly.wave': 0.6, 'poly.detune': 0.15, 'poly.atk': 3, 'poly.dec': 220, 'poly.sus': 0.3, 'poly.rel': 200, 'poly.cut': 4000, 'poly.res': 0.1, 'poly.level': 0.9,
        'mix.l1': 0.7, 'mix.l2': 0.7,
        'delay.time': 0.43, 'delay.fb': 0.45, 'delay.wow': 0.7, 'delay.mix': 0.35,
        'verb.mix': 0.2, 'out.level': 0.85
      },
      arp: [55, 59, 62, 66, 69],
      sq: { k: '....x.......x...', s: 'x.xx.x.x.xx.x.x.', h: 'x.x.x.x.x.x.x.x.', b: 'x..x..x...x..x..' },
      c: [['drum.mix', 'mix.in1'], ['poly.out', 'delay.in'], ['delay.out', 'mix.in2'], ['mix.out', 'verb.inL'], ['verb.L', 'out.L'], ['verb.R', 'out.R']]
    },
    {
      name: 'Montevideo · Cinta y Ruido ’74', cat: LATIN,
      notes: 'Uruguayan tape music: a held tape loop of ring-modulated crackle and struck metal turns over and over while new grains fall onto it.',
      p: {
        'clock.bpm': 72,
        'noise.dens': 45,
        'ring.freq': 420, 'ring.mix': 0.1, 'ring.level': 1,
        'drum.morph': 1, 'drum.bt': 0.3, 'drum.bd': 0.6, 'drum.bl': 0.8, 'drum.kl': 0, 'drum.sl': 0, 'drum.hl': 0, 'drum.cl': 0, 'drum.tl': 0,
        'lfo1.wave': 3, 'lfo1.rate': 0.09, 'lfo1.smooth': 240,
        'mix.l1': 1, 'mix.l2': 0.8,
        'delay.time': 1.6, 'delay.fb': 0.9, 'delay.tone': 0.45, 'delay.wow': 0.55, 'delay.mix': 0.6,
        'verb.size': 0.7, 'verb.mix': 0.35, 'out.level': 2.4
      },
      sq: { b: 'x......x....x..' },
      c: [['noise.crack', 'ring.a'], ['lfo1.bi', 'ring.pitch'], ['ring.out', 'mix.in1'], ['drum.bell', 'mix.in2'], ['mix.out', 'delay.in'],
        ['delay.out', 'verb.inL'], ['verb.L', 'out.L'], ['verb.R', 'out.R']]
    },
    {
      name: 'Rock Nacional · Sintes ’83', cat: LATIN,
      notes: 'Buenos Aires synth new wave: a sequenced poly-synth riff in dorian, a tight drum machine with clap and a chorusy echo.',
      p: {
        'clock.bpm': 120, 'clock.mult': 2,
        'arp.algo': 3, 'arp.latch': 1, 'arp.gate': 0.35, 'arp.oct': 2,
        'poly.src': 1, 'poly.wave': 0.75, 'poly.detune': 0.35, 'poly.atk': 2, 'poly.dec': 260, 'poly.sus': 0.35, 'poly.rel': 240, 'poly.cut': 2600, 'poly.res': 0.35, 'poly.level': 0.9,
        'lfo1.rate': 0.12, 'lfo1.wave': 1,
        'drum.kd': 0.4, 'drum.cl': 0.7, 'drum.hd': 0.1, 'drum.drive': 0.2,
        'mix.l1': 0.7, 'mix.l2': 0.75,
        'delay.time': 0.375, 'delay.fb': 0.35, 'delay.wow': 0.35, 'delay.mix': 0.3,
        'verb.mix': 0.2, 'out.level': 0.85
      },
      arp: [50, 57, 60, 62, 64, 69],
      sq: { k: 'x...x...x...x...', c: '....x.......x...', h: '..x...x...x...x.', s: '...............o' },
      c: [['lfo1.bi', 'poly.cut'], ['drum.mix', 'mix.in1'], ['poly.out', 'mix.in2'], ['mix.out', 'delay.in'], ['delay.out', 'verb.inL'], ['verb.L', 'out.L'], ['verb.R', 'out.R']]
    },
    {
      name: 'Chicha Fuzz Órgano ’79', cat: LATIN,
      notes: 'Peruvian chicha with a fuzz organ: a folded square-wave lead skipping through a minor melody over cumbia conga, güiro and cowbell.',
      p: {
        'clock.bpm': 98, 'clock.mult': 2, 'clock.swing': 10,
        'seq.quant': 3, 'seq.range': 1.5, 'seq.s1': 0.42, 'seq.s2': 0.5, 'seq.s3': 0.58, 'seq.s4': 0.5, 'seq.s5': 0.42, 'seq.s6': 0.33, 'seq.s7': 0.25, 'seq.s8': 0.33, 'seq.g4': 0, 'seq.g8': 0,
        'cplx.pfreq': 220, 'cplx.mfreq': 220, 'cplx.mtrack': 1, 'cplx.mshape': 1,
        'fold.gain': 0.45, 'fold.mix': 1,
        'func1.atk': 2, 'func1.dec': 200, 'func1.sus': 0.5, 'func1.rel': 120,
        'lpg.m1': 1, 'lpg.v1': 0.1, 'lpg.r1': 0.3,
        'drum.ht': 0.35, 'drum.hd': 0.3, 'drum.hl': 0.4, 'drum.tt': 0.55, 'drum.tl': 0.75, 'drum.morph': 0.85, 'drum.bl': 0.35, 'drum.kl': 0.7,
        'mix.l1': 0.7, 'mix.l2': 0.6,
        'delay.time': 0.31, 'delay.fb': 0.3, 'delay.wow': 0.4, 'delay.mix': 0.25,
        'verb.mix': 0.2, 'out.level': 0.8
      },
      sq: { k: 'x.......x.......', h: '2.x.2.x.2.x.2.x.', t: '..x...xx..x...x.', b: 'x.x.x.x.x.x.x.x.' },
      c: [['seq.cv', 'cplx.pitch'], ['seq.gate', 'func1.gate'], ['cplx.mod', 'fold.in'], ['fold.out', 'lpg.in1'], ['func1.env', 'lpg.cv1'],
        ['drum.mix', 'mix.in1'], ['lpg.out1', 'mix.in2'], ['mix.out', 'delay.in'], ['delay.out', 'verb.inL'], ['verb.L', 'out.L'], ['verb.R', 'out.R']]
    },
    {
      name: 'Tijuana Cassette Noise ’88', cat: LATIN,
      notes: 'Border-town industrial tapes: crackle and metal pushed through a resonant filter, a broken kick, everything overdriven onto a crushed cassette.',
      p: {
        'clock.bpm': 86,
        'noise.dens': 160,
        'filt.cut': 700, 'filt.res': 0.85, 'filt.drive': 1, 'filt.amt': 0.8,
        'lfo1.wave': 2, 'lfo1.rate': 0.7,
        'drum.drive': 1, 'drum.kt': 0.1, 'drum.kd': 0.5, 'drum.ht': 1, 'drum.hd': 0.25, 'drum.hl': 0.7, 'drum.morph': 1, 'drum.bt': 0.9, 'drum.bl': 0.6,
        'mix.l1': 0.7, 'mix.l2': 0.8,
        'bits.bits': 6, 'bits.rate': 9000, 'bits.mix': 0.7,
        'delay.time': 0.06, 'delay.fb': 0.2, 'delay.wow': 1, 'delay.mix': 0.5, 'out.level': 0.85
      },
      sq: { k: 'x..x......x..x..x.', h: '..2...4....2..x', b: '.....x.......x.' },
      c: [['noise.crack', 'filt.in'], ['lfo1.bi', 'filt.cv'], ['filt.bp', 'mix.in1'], ['drum.mix', 'mix.in2'], ['mix.out', 'bits.in'],
        ['bits.out', 'delay.in'], ['delay.out', 'out.L']]
    },
    {
      name: 'Paulista Pós-Punk ’84', cat: LATIN,
      notes: 'São Paulo post-punk: a chorused ring-mod bass drives the song, metallic hats tick and the snare cracks in a cold, short room.',
      p: {
        'clock.bpm': 138, 'clock.mult': 2,
        'seq.quant': 3, 'seq.range': 1, 'seq.s1': 0, 'seq.s2': 0, 'seq.s3': 0.58, 'seq.s4': 0, 'seq.s5': 0.42, 'seq.s6': 0.42, 'seq.s7': 0.25, 'seq.s8': 0.33,
        'fmv.freq': 82.4, 'fmv.ratio': 1, 'fmv.index': 1, 'fmv.fb': 0.3,
        'ring.freq': 3, 'ring.mix': 0.8, 'ring.level': 1,
        'lpg.m1': 1, 'lpg.v1': 0.2, 'lpg.r1': 0.35,
        'drum.ht': 0.85, 'drum.hd': 0.1, 'drum.sd': 0.5, 'drum.snap': 0.8, 'drum.drive': 0.4,
        'mix.l1': 0.75, 'mix.l2': 0.8,
        'delay.time': 0.022, 'delay.fb': 0.1, 'delay.wow': 0.9, 'delay.mix': 0.45,
        'verb.size': 0.35, 'verb.decay': 0.35, 'verb.mix': 0.2, 'out.level': 0.8
      },
      sq: { k: 'x.....x...x.....', s: '....x.......x...', h: 'x.x.x.x.x.x.x.xx' },
      c: [['seq.cv', 'fmv.pitch'], ['fmv.out', 'ring.a'], ['ring.out', 'lpg.in1'], ['seq.trig', 'lpg.ping1'], ['lpg.out1', 'delay.in'],
        ['drum.mix', 'mix.in1'], ['delay.out', 'mix.in2'], ['mix.out', 'verb.inL'], ['verb.L', 'out.L'], ['verb.R', 'out.R']]
    },
    {
      name: 'Habana · Experimentación Sonora ’72', cat: LATIN,
      notes: 'Havana’s film-institute sound workshop: a son montuno tumbao played on an FM piano, conga and clave, with the studio’s tape echo leaning on it.',
      p: {
        'clock.bpm': 112, 'clock.mult': 2,
        'seq.quant': 2, 'seq.range': 2, 'seq.s1': 0.29, 'seq.s2': 0.5, 'seq.s3': 0.63, 'seq.s4': 0.5, 'seq.s5': 0.29, 'seq.s6': 0.5, 'seq.s7': 0.71, 'seq.s8': 0.63,
        'seq.g2': 0, 'seq.g5': 1, 'seq.g7': 1,
        'fmv.freq': 130.8, 'fmv.ratio': 1, 'fmv.index': 1.5, 'fmv.iAmt': 0.5, 'fmv.fb': 0.05,
        'func2.atk': 1, 'func2.rel': 350,
        'lpg.m1': 1, 'lpg.v1': 0.25, 'lpg.r1': 0.2,
        'drum.tt': 0.5, 'drum.td': 0.35, 'drum.tl': 0.75, 'drum.morph': 0, 'drum.bl': 0.5, 'drum.kl': 0.6, 'drum.kt': 0.3,
        'mix.l1': 0.7, 'mix.l2': 0.8,
        'delay.time': 0.4, 'delay.fb': 0.4, 'delay.wow': 0.45, 'delay.mix': 0.28,
        'verb.mix': 0.2, 'out.level': 0.85
      },
      sq: { k: '...x.......x....', t: '..x...xx..x...x.', b: '..x.x...x..x..x.' },
      c: [['seq.cv', 'fmv.pitch'], ['seq.trig', 'func2.trig'], ['func2.env', 'fmv.idx'], ['func2.env', 'lpg.cv1'], ['fmv.out', 'lpg.in1'],
        ['drum.mix', 'mix.in1'], ['lpg.out1', 'mix.in2'], ['mix.out', 'delay.in'], ['delay.out', 'verb.inL'], ['verb.L', 'out.L'], ['verb.R', 'out.R']]
    },

    {
      name: 'Altiplano · Sikuris en Cinta', cat: LATIN,
      notes: 'Andean panpipe hocket: two voices split one pentatonic line between them, note by note, over a bombo, breath and a wide reverb.',
      p: {
        'clock.bpm': 100, 'clock.mult': 1,
        'seq.quant': 6, 'seq.range': 1.5, 'seq.s1': 0.33, 'seq.s2': 0.5, 'seq.s3': 0.61, 'seq.s4': 0.5, 'seq.s5': 0.39, 'seq.s6': 0.5, 'seq.s7': 0.28, 'seq.s8': 0.17,
        'cplx.pfreq': 293.7, 'cplx.mfreq': 4, 'cplx.fm': 0.03, 'cplx.timbre': 0.1,
        'fmv.freq': 293.7, 'fmv.ratio': 1, 'fmv.index': 0.4,
        'lpg.m1': 1, 'lpg.v1': 0.35, 'lpg.r1': 0.2, 'lpg.m2': 1, 'lpg.v2': 0.35, 'lpg.r2': 0.2,
        'drum.kt': 0.25, 'drum.kd': 0.6,
        'mix.l1': 0.8, 'mix.l2': 0.8, 'mix.l3': 0.7,
        'delay.time': 0.3, 'delay.fb': 0.3, 'delay.mix': 0.25,
        'verb.size': 0.85, 'verb.decay': 0.65, 'verb.mix': 0.4, 'out.level': 0.85
      },
      sq: { k: 'x.......x.......', t: 'x...x...x...x...', b: '..x...x...x...x.' },
      c: [['seq.cv', 'cplx.pitch'], ['seq.cv', 'fmv.pitch'], ['sqncr.t5', 'lpg.ping1'], ['sqncr.t6', 'lpg.ping2'], ['cplx.out', 'lpg.in1'], ['fmv.out', 'lpg.in2'],
        ['lpg.out1', 'mix.in1'], ['lpg.out2', 'mix.in2'], ['drum.kick', 'mix.in3'], ['mix.out', 'delay.in'], ['delay.out', 'verb.inL'], ['verb.L', 'out.L'], ['verb.R', 'out.R']]
    },
    {
      name: 'Candombe Eléctrico ’78', cat: LATIN,
      notes: 'Montevideo candombe: chico, repique and piano drums with the stick-on-shell madera, under a plucked arpeggio and tape echo.',
      p: {
        'clock.bpm': 118, 'clock.swing': 8, 'clock.mult': 2,
        'drum.ht': 0.4, 'drum.hd': 0.15, 'drum.hl': 0.5, 'drum.tt': 0.55, 'drum.td': 0.3, 'drum.tl': 0.75, 'drum.kt': 0.3, 'drum.kd': 0.45, 'drum.kl': 0.8,
        'drum.morph': 0, 'drum.bt': 0.3, 'drum.bl': 0.45,
        'arp.algo': 2, 'arp.latch': 1, 'arp.gate': 0.4,
        'cplx.pfreq': 261.6, 'cplx.mfreq': 523.2, 'cplx.mtrack': 1, 'cplx.fm': 0.12, 'cplx.timbre': 0.15,
        'lpg.m1': 1, 'lpg.v1': 0.3, 'lpg.r1': 0.3,
        'mix.l1': 0.75, 'mix.l2': 0.75,
        'delay.time': 0.38, 'delay.fb': 0.4, 'delay.wow': 0.35, 'delay.mix': 0.3,
        'verb.mix': 0.2, 'out.level': 0.52
      },
      arp: [57, 60, 64, 67],
      sq: { h: '.xx..xx..xx..xx.', t: 'f..x..x.x.f..x..', k: 'x...x.x.x...x.x.', b: 'x.x..x.x.x..x.x.' },
      c: [['arp.pitch', 'cplx.pitch'], ['arp.trig', 'lpg.ping1'], ['cplx.out', 'lpg.in1'], ['drum.mix', 'mix.in1'], ['lpg.out1', 'mix.in2'],
        ['mix.out', 'delay.in'], ['delay.out', 'verb.inL'], ['verb.L', 'out.L'], ['verb.R', 'out.R']]
    },
    {
      name: 'Merengue Sintetizado ’84', cat: LATIN,
      notes: 'Santo Domingo synth merengue: tambora and scraping güira at full speed, a bouncing FM bass outlining the chords.',
      p: {
        'clock.bpm': 150, 'clock.mult': 2,
        'drum.tt': 0.45, 'drum.td': 0.25, 'drum.tl': 0.8, 'drum.ht': 0.7, 'drum.hd': 0.07, 'drum.hl': 0.45, 'drum.kd': 0.35, 'drum.kl': 0.75,
        'seq.quant': 2, 'seq.range': 1.5, 'seq.s1': 0, 'seq.s2': 0.22, 'seq.s3': 0.39, 'seq.s4': 0.22, 'seq.s5': 0.28, 'seq.s6': 0.5, 'seq.s7': 0.39, 'seq.s8': 0.22,
        'fmv.freq': 65.4, 'fmv.ratio': 1, 'fmv.index': 1.4, 'fmv.fb': 0.15,
        'lpg.m1': 1, 'lpg.v1': 0.1, 'lpg.r1': 0.35,
        'mix.l1': 0.75, 'mix.l2': 0.8,
        'verb.mix': 0.15, 'out.level': 0.85
      },
      sq: { k: 'x...x...x...x...', t: 'x..x.xx.x..x.xx.', h: 'x.xxx.xxx.xxx.xx' },
      c: [['seq.cv', 'fmv.pitch'], ['seq.trig', 'lpg.ping1'], ['fmv.out', 'lpg.in1'], ['drum.mix', 'mix.in1'], ['lpg.out1', 'mix.in2'],
        ['mix.out', 'verb.inL'], ['verb.L', 'out.L'], ['verb.R', 'out.R']]
    },
    {
      name: 'Batucada Industrial ’87', cat: LATIN,
      notes: 'A samba school marching through a factory: surdo, caixa rolls, repinique and agogô, overdriven, ring-modulated into metal and crushed.',
      p: {
        'clock.bpm': 132,
        'drum.drive': 1, 'drum.kt': 0.15, 'drum.kd': 0.55, 'drum.kl': 1, 'drum.st': 0.7, 'drum.sd': 0.2, 'drum.snap': 0.9,
        'drum.tt': 0.6, 'drum.td': 0.25, 'drum.morph': 1, 'drum.bt': 0.6, 'drum.bl': 0.55,
        'ring.freq': 97, 'ring.mix': 0.5, 'ring.level': 1,
        'mix.l1': 0.7, 'mix.l2': 0.5,
        'bits.bits': 9, 'bits.rate': 16000, 'bits.mix': 0.6,
        'verb.size': 0.6, 'verb.mix': 0.25, 'out.level': 0.75
      },
      sq: { k: 'x.......x.x.....', s: '2.x.2.xx2.x.2.x2', t: 'x..x..x.....x.x.', b: 'x.x..x.x.x..x.x.' },
      c: [['drum.mix', 'mix.in1'], ['drum.mix', 'ring.a'], ['ring.out', 'mix.in2'], ['mix.out', 'bits.in'], ['bits.out', 'verb.inL'], ['verb.L', 'out.L'], ['verb.R', 'out.R']]
    },
    {
      name: 'Tango Fantasma ’77', cat: LATIN,
      notes: 'A ghost bandoneón: reedy square-wave voices swell and overlap with vibrato over a faint habanera, through a stretched tape.',
      p: {
        'clock.bpm': 66, 'clock.mult': 1,
        'arp.algo': 3, 'arp.latch': 1, 'arp.gate': 1, 'arp.oct': 1,
        'poly.src': 1, 'poly.wave': 0.6, 'poly.detune': 0.3, 'poly.atk': 140, 'poly.dec': 900, 'poly.sus': 0.8, 'poly.rel': 1100, 'poly.cut': 2200, 'poly.res': 0.15, 'poly.level': 1,
        'lfo1.wave': 1, 'lfo1.rate': 5.2,
        'util.a1': 0.012,
        'drum.kt': 0.2, 'drum.kd': 0.5, 'drum.kl': 0.5, 'drum.tt': 0.25, 'drum.tl': 0.4,
        'mix.l1': 0.9, 'mix.l2': 0.45,
        'delay.time': 0.05, 'delay.fb': 0.1, 'delay.wow': 0.85, 'delay.mix': 0.45,
        'verb.size': 0.75, 'verb.mix': 0.35, 'out.level': 0.85
      },
      arp: [57, 60, 64, 69, 71],
      sq: { k: 'x..xx.x.', t: '....x...' },
      c: [['lfo1.bi', 'util.in1'], ['util.out1', 'poly.pitch'], ['poly.out', 'mix.in1'], ['drum.mix', 'mix.in2'], ['mix.out', 'delay.in'],
        ['delay.out', 'verb.inL'], ['verb.L', 'out.L'], ['verb.R', 'out.R']]
    },
    {
      name: 'Kultrún y Trutruka', cat: LATIN,
      notes: 'Mapuche ritual impressions: a steady kultrún drum, shaking bells, and a long natural-trumpet tone stepping through its harmonics with a folded, brassy swell.',
      p: {
        'clock.bpm': 96, 'clock.mult': 1,
        'drum.tt': 0.25, 'drum.td': 0.4, 'drum.tl': 0.9, 'drum.ht': 0.9, 'drum.hd': 0.2, 'drum.hl': 0.35, 'drum.kl': 0,
        'seq.steps': 4, 'seq.quant': 1, 'seq.range': 2, 'seq.div': 4, 'seq.s1': 0, 'seq.s2': 0.5, 'seq.s3': 0.79, 'seq.s4': 0.5,
        'cplx.pfreq': 110, 'cplx.mfreq': 2.5, 'cplx.fm': 0.05, 'cplx.timbre': 0.05, 'cplx.tAmt': 0.9, 'cplx.sym': 0.25,
        'func1.atk': 150, 'func1.dec': 600, 'func1.sus': 0.7, 'func1.rel': 500,
        'lpg.m1': 1, 'lpg.v1': 0.3, 'lpg.r1': 0.2,
        'mix.l1': 0.7, 'mix.l2': 0.8,
        'verb.size': 0.95, 'verb.decay': 0.75, 'verb.mix': 0.45, 'out.level': 0.78
      },
      sq: { t: 'X.x.x.x.X.x.x.x.', h: '2.2.2.2.2.2.2.2.' },
      c: [['seq.cv', 'cplx.pitch'], ['seq.gate', 'func1.gate'], ['func1.env', 'cplx.timb'], ['func1.env', 'lpg.cv1'], ['cplx.out', 'lpg.in1'],
        ['drum.mix', 'mix.in1'], ['lpg.out1', 'mix.in2'], ['mix.out', 'verb.inL'], ['verb.L', 'out.L'], ['verb.R', 'out.R']]
    },
    {
      name: 'Frevo Eletrônico ’82', cat: LATIN,
      notes: 'Recife carnival at full tilt: frevo snare rolls and surdo, with brassy FM stabs leaping around a major scale.',
      p: {
        'clock.bpm': 152, 'clock.mult': 2,
        'drum.st': 0.65, 'drum.sd': 0.25, 'drum.sl': 0.75, 'drum.snap': 0.75, 'drum.kt': 0.2, 'drum.kd': 0.5, 'drum.hl': 0.3,
        'seq.quant': 2, 'seq.range': 2, 'seq.dir': 3, 'seq.g3': 0, 'seq.g6': 0,
        'fmv.freq': 261.6, 'fmv.ratio': 1, 'fmv.index': 0.8, 'fmv.iAmt': 0.6, 'fmv.fb': 0.35,
        'func2.atk': 4, 'func2.rel': 180,
        'lpg.m1': 1, 'lpg.v1': 0.12, 'lpg.r1': 0.25,
        'mix.l1': 0.7, 'mix.l2': 0.75,
        'verb.size': 0.5, 'verb.mix': 0.2, 'out.level': 0.8
      },
      sq: { k: 'x.......x.......', s: 'x.xxx.xx.xxx.x.x', h: '..x...x...x...x.' },
      c: [['seq.cv', 'fmv.pitch'], ['seq.trig', 'func2.trig'], ['func2.env', 'fmv.idx'], ['func2.env', 'lpg.cv1'], ['fmv.out', 'lpg.in1'],
        ['drum.mix', 'mix.in1'], ['lpg.out1', 'mix.in2'], ['mix.out', 'verb.inL'], ['verb.L', 'out.L'], ['verb.R', 'out.R']]
    },
    {
      name: 'Tecnopop Chilango ’86', cat: LATIN,
      notes: 'Mexico City techno-pop: a bright sorted poly arpeggio, a minor FM bassline and a clean drum machine, with a quarter-note echo.',
      p: {
        'clock.bpm': 124, 'clock.mult': 2,
        'arp.algo': 0, 'arp.oct': 2, 'arp.latch': 1, 'arp.gate': 0.45,
        'poly.src': 1, 'poly.wave': 0.3, 'poly.detune': 0.25, 'poly.atk': 2, 'poly.dec': 300, 'poly.sus': 0.3, 'poly.rel': 250, 'poly.cut': 3800, 'poly.res': 0.3, 'poly.level': 0.9,
        'seq.quant': 3, 'seq.range': 1, 'seq.div': 2, 'seq.s1': 0, 'seq.s2': 0, 'seq.s3': 0.25, 'seq.s4': 0.42, 'seq.s5': 0, 'seq.s6': 0, 'seq.s7': 0.58, 'seq.s8': 0.42,
        'fmv.freq': 55, 'fmv.ratio': 1, 'fmv.index': 1.2,
        'lpg.m1': 1, 'lpg.v1': 0.1,
        'mix.l1': 0.7, 'mix.l2': 0.7, 'mix.l3': 0.75,
        'delay.time': 0.484, 'delay.fb': 0.35, 'delay.mix': 0.25,
        'verb.mix': 0.2, 'out.level': 0.8
      },
      arp: [57, 60, 64, 67, 72],
      sq: { k: 'x...x...x...x...', s: '....x.......x...', h: 'x.x.x.x.x.x.x.x.' },
      c: [['seq.cv', 'fmv.pitch'], ['seq.trig', 'lpg.ping1'], ['fmv.out', 'lpg.in1'], ['drum.mix', 'mix.in1'], ['poly.out', 'mix.in2'], ['lpg.out1', 'mix.in3'],
        ['mix.out', 'delay.in'], ['delay.out', 'verb.inL'], ['verb.L', 'out.L'], ['verb.R', 'out.R']]
    },
    {
      name: 'Huayno Sintético', cat: LATIN,
      notes: 'Andean huayno pulse (long-short-short) on a bombo, a strummed shaker, and a bright charango-like arpeggio plucked through a quick gate.',
      p: {
        'clock.bpm': 116, 'clock.mult': 2,
        'drum.tt': 0.2, 'drum.td': 0.3, 'drum.tl': 0.85, 'drum.ht': 0.5, 'drum.hd': 0.18, 'drum.hl': 0.4, 'drum.kl': 0,
        'arp.algo': 2, 'arp.oct': 2, 'arp.latch': 1, 'arp.gate': 0.3,
        'cplx.pfreq': 261.6, 'cplx.mfreq': 784.8, 'cplx.mtrack': 1, 'cplx.fm': 0.22, 'cplx.timbre': 0.25,
        'lpg.m1': 1, 'lpg.v1': 0.08, 'lpg.r1': 0.35,
        'mix.l1': 0.75, 'mix.l2': 0.8,
        'delay.time': 0.13, 'delay.fb': 0.25, 'delay.mix': 0.2,
        'verb.mix': 0.25, 'out.level': 0.85
      },
      arp: [57, 60, 62, 64, 67],
      sq: { t: 'x.xxx.xxx.xxx.xx', h: 'x.x.x.x.x.x.x.x.' },
      c: [['arp.pitch', 'cplx.pitch'], ['arp.trig', 'lpg.ping1'], ['cplx.out', 'lpg.in1'], ['drum.mix', 'mix.in1'], ['lpg.out1', 'mix.in2'],
        ['mix.out', 'delay.in'], ['delay.out', 'verb.inL'], ['verb.L', 'out.L'], ['verb.R', 'out.R']]
    },
    {
      name: 'Bossa Eletrônica ’69', cat: LATIN,
      notes: 'Early electronic bossa: soft major-seventh chords rolled by the arpeggiator, brushed hats, a rim-click bossa clave and a gentle kick.',
      p: {
        'clock.bpm': 128, 'clock.swing': 15, 'clock.mult': 2,
        'arp.algo': 3, 'arp.latch': 1, 'arp.gate': 0.9,
        'poly.src': 1, 'poly.wave': 0.1, 'poly.detune': 0.2, 'poly.atk': 20, 'poly.dec': 900, 'poly.sus': 0.4, 'poly.rel': 800, 'poly.cut': 1800, 'poly.res': 0.1, 'poly.level': 1,
        'drum.morph': 0, 'drum.bt': 0.45, 'drum.bd': 0.15, 'drum.bl': 0.35, 'drum.hl': 0.3, 'drum.hd': 0.25, 'drum.ht': 0.4, 'drum.kl': 0.5, 'drum.kt': 0.3, 'drum.kd': 0.4,
        'mix.l1': 0.8, 'mix.l2': 0.6,
        'delay.time': 0.47, 'delay.fb': 0.3, 'delay.mix': 0.2,
        'verb.size': 0.6, 'verb.mix': 0.3, 'out.level': 1.84
      },
      arp: [53, 57, 60, 64, 67],
      sq: { k: 'x..x....x..x....', h: 'oooooooooooooooo', b: 'x..x..x...x..x..' },
      c: [['poly.out', 'mix.in1'], ['drum.mix', 'mix.in2'], ['mix.out', 'delay.in'], ['delay.out', 'verb.inL'], ['verb.L', 'out.L'], ['verb.R', 'out.R']]
    },
    {
      name: 'Valparaíso · Zona Portuaria', cat: LATIN,
      notes: 'A Chilean port at night as industrial noise: metal clanks on a 13-step cycle, a foghorn swelling on its own, waves of filtered noise.',
      p: {
        'clock.bpm': 70,
        'drum.morph': 1, 'drum.bt': 0.2, 'drum.bd': 0.7, 'drum.bl': 0.6, 'drum.ht': 0.2, 'drum.hd': 0.5, 'drum.hl': 0.4, 'drum.kl': 0, 'drum.sl': 0,
        'cplx.pfreq': 55, 'cplx.mfreq': 55, 'cplx.mtrack': 1, 'cplx.mshape': 0.66,
        'fold.gain': 0.25,
        'func1.atk': 900, 'func1.dec': 10, 'func1.rel': 3500, 'func1.hold': 1500, 'func1.loop': 1, 'func1.cA': 1,
        'lpg.m1': 1, 'lpg.r1': 0.3,
        'filt.cut': 380, 'filt.res': 0.4, 'filt.amt': 0.6,
        'lfo1.wave': 3, 'lfo1.rate': 0.12, 'lfo1.smooth': 230,
        'mix.l1': 0.6, 'mix.l2': 0.8, 'mix.l3': 0.9,
        'verb.size': 0.9, 'verb.decay': 0.7, 'verb.mix': 0.4, 'out.level': 0.45
      },
      sq: { b: 'x....x..x....', h: '..x.......x..x.' },
      c: [['drum.mix', 'mix.in1'], ['cplx.mod', 'fold.in'], ['fold.out', 'lpg.in1'], ['func1.env', 'lpg.cv1'], ['lpg.out1', 'mix.in2'],
        ['noise.pink', 'filt.in'], ['lfo1.bi', 'filt.cv'], ['filt.lp', 'mix.in3'], ['mix.out', 'verb.inL'], ['verb.L', 'out.L'], ['verb.R', 'out.R']]
    },
    {
      name: 'Psicodelia Limeña ’70', cat: LATIN,
      notes: 'Lima garage psych: a fuzz riff in minor pentatonic through an LFO-swept wah, a loose beat and a splashy room.',
      p: {
        'clock.bpm': 118, 'clock.mult': 2,
        'seq.quant': 6, 'seq.range': 1, 'seq.s1': 0, 'seq.s2': 0, 'seq.s3': 0.25, 'seq.s4': 0.42, 'seq.s5': 0.58, 'seq.s6': 0.42, 'seq.s7': 0.25, 'seq.s8': 0.83,
        'cplx.pfreq': 110, 'cplx.mfreq': 110, 'cplx.mtrack': 1, 'cplx.mshape': 1,
        'fold.gain': 0.6,
        'filt.cut': 900, 'filt.res': 0.72, 'filt.amt': 0.55, 'filt.drive': 0.5,
        'lfo1.wave': 1, 'lfo1.rate': 1.6,
        'func1.atk': 2, 'func1.dec': 250, 'func1.sus': 0.6, 'func1.rel': 150,
        'lpg.m1': 0, 'lpg.v1': 0.05,
        'drum.drive': 0.35, 'drum.hd': 0.15,
        'mix.l1': 0.7, 'mix.l2': 0.7,
        'verb.size': 0.45, 'verb.mix': 0.25, 'out.level': 1.02
      },
      sq: { k: 'x.....x.x.......', s: '....x.......x...', h: 'x.x.x.x.x.x.x.x.' },
      c: [['seq.cv', 'cplx.pitch'], ['seq.gate', 'func1.gate'], ['cplx.mod', 'fold.in'], ['fold.out', 'filt.in'], ['lfo1.bi', 'filt.cv'], ['filt.bp', 'lpg.in1'],
        ['func1.env', 'lpg.cv1'], ['drum.mix', 'mix.in1'], ['lpg.out1', 'mix.in2'], ['mix.out', 'verb.inL'], ['verb.L', 'out.L'], ['verb.R', 'out.R']]
    },

    {
      name: 'Orellana · Útiles Sonoros', cat: LATIN,
      notes: 'Guatemalan invented instruments: marimba-like bars with a metallic FM edge, buzzing like gourd resonators, over struck metal on an uneven cycle.',
      p: {
        'clock.bpm': 96, 'clock.mult': 2,
        'seq.quant': 2, 'seq.range': 2, 'seq.dir': 3,
        'cplx.pfreq': 261.6, 'cplx.mfreq': 1046.5, 'cplx.mtrack': 1, 'cplx.fm': 0.25, 'cplx.timbre': 0.1,
        'lpg.m1': 1, 'lpg.v1': 0.35, 'lpg.r1': 0.3,
        'ring.freq': 31, 'ring.mix': 0.85, 'ring.level': 1,
        'drum.morph': 0.7, 'drum.bt': 0.6, 'drum.bd': 0.4, 'drum.bl': 0.7, 'drum.kl': 0, 'drum.sl': 0, 'drum.hl': 0, 'drum.cl': 0, 'drum.tl': 0,
        'mix.l1': 0.85, 'mix.l2': 0.45,
        'verb.size': 0.6, 'verb.mix': 0.3, 'out.level': 0.67
      },
      sq: { b: 'x..x.x....x.x..x.' },
      c: [['seq.cv', 'cplx.pitch'], ['seq.trig', 'lpg.ping1'], ['cplx.out', 'lpg.in1'], ['lpg.out1', 'ring.a'], ['ring.out', 'mix.in1'], ['drum.bell', 'mix.in2'],
        ['mix.out', 'verb.inL'], ['verb.L', 'out.L'], ['verb.R', 'out.R']]
    },
    {
      name: 'Maiguashca · Espectros', cat: LATIN,
      notes: 'Ecuadorian spectral electronics: an inharmonic FM spectrum ring-modulated against a pure tone, its partials slowly re-tuning, breathing in long cycles.',
      p: {
        'fmv.freq': 55, 'fmv.ratio': 1.414, 'fmv.snap': 0, 'fmv.index': 0.9,
        'lfo1.wave': 3, 'lfo1.rate': 0.07, 'lfo1.smooth': 240,
        'util.a1': 0.06,
        'cplx.pfreq': 110,
        'ring.mix': 0.2, 'ring.level': 1,
        'func1.atk': 4000, 'func1.dec': 10, 'func1.rel': 5000, 'func1.loop': 1, 'func1.cA': 1,
        'lpg.m1': 1, 'lpg.r1': 0.3, 'lpg.o2': 0.35, 'lpg.a2': 0, 'lpg.m2': 1,
        'mix.l1': 0.85, 'mix.l2': 0.5,
        'verb.size': 0.95, 'verb.decay': 0.85, 'verb.mix': 0.5, 'out.level': 1.54
      },
      c: [['lfo1.bi', 'util.in1'], ['util.out1', 'fmv.pitch'], ['fmv.out', 'ring.a'], ['cplx.sine', 'ring.b'], ['ring.out', 'lpg.in1'], ['func1.env', 'lpg.cv1'],
        ['cplx.sine', 'lpg.in2'], ['lpg.out1', 'mix.in1'], ['lpg.out2', 'mix.in2'], ['mix.out', 'verb.inL'], ['verb.L', 'out.L'], ['verb.R', 'out.R']]
    },
    {
      name: 'Paraskevaídis · Montevideo Austera', cat: LATIN,
      notes: 'Montevideo austerity: a stubborn three-note semitone cell struck on a dense, beating FM cluster over an unchanging drum pulse. No reverb, no relief.',
      p: {
        'clock.bpm': 88, 'clock.mult': 1,
        'seq.steps': 3, 'seq.quant': 1, 'seq.range': 2, 'seq.s1': 0, 'seq.s2': 0.042, 'seq.s3': 0.084,
        'fmv.freq': 73.4, 'fmv.ratio': 1.06, 'fmv.snap': 0, 'fmv.index': 3, 'fmv.fb': 0.2,
        'lpg.m1': 1, 'lpg.v1': 0.5, 'lpg.r1': 0.2,
        'drum.tt': 0.2, 'drum.td': 0.3, 'drum.tl': 0.8, 'drum.kl': 0,
        'mix.l1': 0.8, 'mix.l2': 0.7,
        'delay.time': 0.17, 'delay.fb': 0.2, 'delay.mix': 0.15, 'out.level': 0.52
      },
      sq: { t: 'x.x.x.x.x.x.x.x.' },
      c: [['seq.cv', 'fmv.pitch'], ['seq.trig', 'lpg.ping1'], ['fmv.out', 'lpg.in1'], ['lpg.out1', 'mix.in1'], ['drum.mix', 'mix.in2'], ['mix.out', 'delay.in'], ['delay.out', 'out.L']]
    },
    {
      name: 'Aponte-Ledée · San Juan Vanguardia', cat: LATIN,
      notes: 'Puerto Rican avant-garde: pointillist strikes scattered across an octave, unquantized, over the interlocking hand-drum pulse of plena.',
      p: {
        'clock.bpm': 104, 'clock.mult': 2,
        'rand.chg': 0.9, 'rand.walk': 0.8, 'rand.gprob': 0.5,
        'cplx.pfreq': 392, 'cplx.mfreq': 1176, 'cplx.mtrack': 1, 'cplx.fm': 0.3, 'cplx.timbre': 0.2,
        'lpg.m1': 1, 'lpg.v1': 0.15, 'lpg.r1': 0.4,
        'drum.tt': 0.75, 'drum.td': 0.25, 'drum.tl': 0.8, 'drum.ht': 0.5, 'drum.hd': 0.15, 'drum.hl': 0.45, 'drum.kl': 0.6, 'drum.kt': 0.3,
        'mix.l1': 0.8, 'mix.l2': 0.7,
        'delay.time': 0.29, 'delay.fb': 0.35, 'delay.mix': 0.25,
        'verb.mix': 0.25, 'out.level': 0.74
      },
      sq: { t: 'x.xxx.x.x.xxx.x.', h: '..x...x...x...x.', k: 'x.......x.......' },
      c: [['rand.step', 'cplx.pitch'], ['clock.mult', 'rand.clk'], ['rand.gate', 'lpg.ping1'], ['cplx.out', 'lpg.in1'], ['lpg.out1', 'mix.in1'], ['drum.mix', 'mix.in2'],
        ['mix.out', 'delay.in'], ['delay.out', 'verb.inL'], ['verb.L', 'out.L'], ['verb.R', 'out.R']]
    },
    {
      name: 'Villalpando · La Paz Electrónica', cat: LATIN,
      notes: 'Bolivian electronics: an Andean pentatonic line refracted through a ring modulator that follows the melody, answered by itself in a long echo canon.',
      p: {
        'clock.bpm': 80, 'clock.mult': 1,
        'seq.quant': 6, 'seq.range': 1.5, 'seq.div': 2, 'seq.slew': 0.1, 'seq.s1': 0.33, 'seq.s2': 0.5, 'seq.s3': 0.67, 'seq.s4': 0.5, 'seq.s5': 0.39, 'seq.s6': 0.28, 'seq.s7': 0.39, 'seq.s8': 0.17,
        'cplx.pfreq': 293.7, 'cplx.timbre': 0.05,
        'ring.freq': 440, 'ring.mix': 0.45, 'ring.level': 1,
        'func1.atk': 30, 'func1.dec': 500, 'func1.sus': 0.5, 'func1.rel': 600,
        'lpg.m1': 1, 'lpg.r1': 0.2,
        'drum.kt': 0.2, 'drum.kd': 0.7, 'drum.kl': 0.7,
        'mix.l1': 0.8, 'mix.l2': 0.5,
        'delay.time': 0.75, 'delay.fb': 0.55, 'delay.mix': 0.45,
        'verb.size': 0.85, 'verb.mix': 0.35, 'out.level': 1.47
      },
      sq: { k: 'x.......' },
      c: [['seq.cv', 'cplx.pitch'], ['seq.cv', 'ring.pitch'], ['seq.gate', 'func1.gate'], ['cplx.sine', 'ring.a'], ['ring.out', 'lpg.in1'], ['func1.env', 'lpg.cv1'],
        ['lpg.out1', 'mix.in1'], ['drum.kick', 'mix.in2'], ['mix.out', 'delay.in'], ['delay.out', 'verb.inL'], ['verb.L', 'out.L'], ['verb.R', 'out.R']]
    },
    {
      name: 'Valcárcel · Laboratorio Lima', cat: LATIN,
      notes: 'Peruvian studio invention: an oscillator sweeping up and down under a cycling envelope, answered by bursts of noise struck at random.',
      p: {
        'clock.bpm': 100,
        'func1.atk': 1200, 'func1.dec': 10, 'func1.rel': 1800, 'func1.loop': 1, 'func1.cA': 2,
        'util.a1': 1, 'util.o1': -0.3,
        'cplx.pfreq': 330, 'cplx.mfreq': 7, 'cplx.fm': 0.1, 'cplx.timbre': 0.3,
        'lpg.o1': 0.5, 'lpg.a1': 0, 'lpg.m1': 1, 'lpg.r1': 0.3,
        'rand.gprob': 0.35,
        'lpg.m2': 1, 'lpg.v2': 0.1, 'lpg.r2': 0.6,
        'mix.l1': 0.7, 'mix.l2': 0.8,
        'delay.time': 0.4, 'delay.fb': 0.35, 'delay.mix': 0.25,
        'verb.size': 0.75, 'verb.mix': 0.35, 'out.level': 1.75
      },
      c: [['func1.env', 'util.in1'], ['util.out1', 'cplx.pitch'], ['cplx.out', 'lpg.in1'], ['noise.white', 'lpg.in2'], ['rand.gate', 'lpg.ping2'],
        ['lpg.out1', 'mix.in1'], ['lpg.out2', 'mix.in2'], ['mix.out', 'delay.in'], ['delay.out', 'verb.inL'], ['verb.L', 'out.L'], ['verb.R', 'out.R']]
    },
    {
      name: 'Quintanar · Laboratorio 1970', cat: LATIN,
      notes: 'Mexico City’s first electronic music laboratory: square-wave tones through a resonant filter swept by hand, gated and spliced into a tape loop.',
      p: {
        'clock.bpm': 92, 'clock.mult': 1,
        'seq.quant': 1, 'seq.range': 2, 'seq.dir': 3,
        'cplx.pfreq': 130.8, 'cplx.mfreq': 130.8, 'cplx.mtrack': 1, 'cplx.mshape': 1,
        'filt.cut': 800, 'filt.res': 0.85, 'filt.amt': 0.7,
        'lfo1.wave': 1, 'lfo1.rate': 0.2,
        'func1.atk': 2, 'func1.rel': 300,
        'lpg.m1': 0, 'lpg.v1': 0.05,
        'delay.time': 0.61, 'delay.fb': 0.7, 'delay.wow': 0.4, 'delay.tone': 0.45, 'delay.mix': 0.45,
        'verb.mix': 0.2, 'out.level': 0.68
      },
      c: [['seq.cv', 'cplx.pitch'], ['cplx.mod', 'filt.in'], ['lfo1.bi', 'filt.cv'], ['filt.lp', 'lpg.in1'], ['seq.trig', 'func1.trig'], ['func1.env', 'lpg.cv1'],
        ['lpg.out1', 'delay.in'], ['delay.out', 'verb.inL'], ['verb.L', 'out.L'], ['verb.R', 'out.R']]
    },
    {
      name: 'LIPM · Recoleta ’86', cat: LATIN,
      notes: 'Buenos Aires computer music in the mid-80s: crisp digital FM bells and brass picked at random from a chord, through an early 12-bit converter.',
      p: {
        'clock.bpm': 100, 'clock.mult': 2,
        'arp.algo': 4, 'arp.win': 5, 'arp.oct': 2, 'arp.latch': 1, 'arp.gate': 0.5,
        'fmv.freq': 261.6, 'fmv.ratio': 3.5, 'fmv.index': 2.2,
        'cplx.pfreq': 261.6, 'cplx.mfreq': 261.6, 'cplx.mtrack': 1, 'cplx.fm': 0.45, 'cplx.timbre': 0.1,
        'func2.atk': 20, 'func2.rel': 320,
        'lpg.m1': 1, 'lpg.v1': 0.35, 'lpg.r1': 0.1, 'lpg.m2': 1, 'lpg.r2': 0.2,
        'mix.l1': 0.75, 'mix.l2': 0.6,
        'bits.bits': 12, 'bits.rate': 32000, 'bits.mix': 0.6,
        'delay.time': 0.45, 'delay.fb': 0.35, 'delay.mix': 0.25,
        'verb.mix': 0.25, 'out.level': 0.61
      },
      arp: [50, 57, 60, 62, 65, 69, 72, 74],
      c: [['arp.pitch', 'fmv.pitch'], ['arp.pitch', 'cplx.pitch'], ['arp.trig', 'lpg.ping1'], ['fmv.out', 'lpg.in1'], ['arp.trig', 'func2.trig'], ['func2.env', 'lpg.cv2'], ['cplx.out', 'lpg.in2'],
        ['lpg.out1', 'mix.in1'], ['lpg.out2', 'mix.in2'], ['mix.out', 'bits.in'], ['bits.out', 'delay.in'], ['delay.out', 'verb.inL'], ['verb.L', 'out.L'], ['verb.R', 'out.R']]
    },
    {
      name: 'Mendes · Música Nova Santos', cat: LATIN,
      notes: 'Santos new-music playfulness: a toy square-wave tune rocking back and forth, claps on an 11-step cycle, and sudden bursts of hiss.',
      p: {
        'clock.bpm': 120, 'clock.mult': 2,
        'seq.quant': 2, 'seq.range': 1, 'seq.dir': 2, 'seq.steps': 6,
        'cplx.pfreq': 523.3, 'cplx.mfreq': 523.3, 'cplx.mtrack': 1, 'cplx.mshape': 1,
        'func1.atk': 1, 'func1.rel': 90,
        'lpg.m1': 0, 'lpg.v1': 0,
        'rand.gprob': 0.2,
        'lpg.m2': 0, 'lpg.v2': 0.05,
        'drum.cl': 0.7, 'drum.ct': 0.6, 'drum.kl': 0,
        'mix.l1': 0.6, 'mix.l2': 0.35, 'mix.l3': 0.7,
        'delay.time': 0.25, 'delay.fb': 0.2, 'delay.mix': 0.2, 'out.level': 1.24
      },
      sq: { c: 'x..x...x.x.' },
      c: [['seq.cv', 'cplx.pitch'], ['seq.trig', 'func1.trig'], ['func1.env', 'lpg.cv1'], ['cplx.mod', 'lpg.in1'], ['noise.white', 'lpg.in2'], ['rand.gate', 'lpg.cv2'],
        ['lpg.out1', 'mix.in1'], ['lpg.out2', 'mix.in2'], ['drum.clap', 'mix.in3'], ['mix.out', 'delay.in'], ['delay.out', 'out.L']]
    },
    {
      name: 'São Paulo EBM ’88', cat: LATIN,
      notes: 'Late-80s Paulista electronic body music: a relentless 16th-note FM bass, four-on-the-floor kick, clap on two and four, metallic off-beat hats.',
      p: {
        'clock.bpm': 124, 'clock.mult': 2,
        'seq.quant': 3, 'seq.range': 1, 'seq.s1': 0, 'seq.s2': 0, 'seq.s3': 0.58, 'seq.s4': 0, 'seq.s5': 0, 'seq.s6': 0.42, 'seq.s7': 0, 'seq.s8': 0.25,
        'fmv.freq': 55, 'fmv.ratio': 1, 'fmv.index': 0.6, 'fmv.iAmt': 0.6, 'fmv.fb': 0.4,
        'func1.atk': 1, 'func1.rel': 110,
        'lpg.m1': 1, 'lpg.v1': 0.05, 'lpg.r1': 0.5,
        'drum.kt': 0.3, 'drum.kd': 0.4, 'drum.kl': 1, 'drum.drive': 0.8, 'drum.cl': 0.7, 'drum.ht': 0.85, 'drum.hd': 0.08, 'drum.hl': 0.4,
        'mix.l1': 0.7, 'mix.l2': 0.8,
        'delay.time': 0.12, 'delay.fb': 0.2, 'delay.mix': 0.12, 'out.level': 0.57
      },
      sq: { k: 'x...x...x...x...', c: '....x.......x...', h: '..x...x...x...x.' },
      c: [['seq.cv', 'fmv.pitch'], ['seq.trig', 'func1.trig'], ['func1.env', 'fmv.idx'], ['func1.env', 'lpg.cv1'], ['fmv.out', 'lpg.in1'],
        ['drum.mix', 'mix.in1'], ['lpg.out1', 'mix.in2'], ['mix.out', 'delay.in'], ['delay.out', 'out.L']]
    },
    {
      name: 'Santiago Synth-Pop ’85', cat: LATIN,
      notes: 'Santiago synth-pop of the mid-80s: a bright up-and-down poly arpeggio with chorus, a root-note FM bass and a dry drum machine.',
      p: {
        'clock.bpm': 118, 'clock.mult': 2,
        'arp.algo': 2, 'arp.oct': 2, 'arp.latch': 1, 'arp.gate': 0.45,
        'poly.src': 1, 'poly.wave': 0.4, 'poly.detune': 0.3, 'poly.atk': 2, 'poly.dec': 260, 'poly.sus': 0.35, 'poly.rel': 250, 'poly.cut': 4200, 'poly.res': 0.25, 'poly.level': 0.9,
        'seq.steps': 4, 'seq.div': 2, 'seq.quant': 3, 'seq.range': 1, 'seq.s1': 0, 'seq.s2': 0, 'seq.s3': 0.42, 'seq.s4': 0.25,
        'fmv.freq': 55, 'fmv.ratio': 1, 'fmv.index': 1.1,
        'lpg.m1': 1, 'lpg.v1': 0.1,
        'mix.l1': 0.7, 'mix.l2': 0.7, 'mix.l3': 0.75,
        'delay.time': 0.022, 'delay.fb': 0.05, 'delay.wow': 0.7, 'delay.mix': 0.4,
        'verb.mix': 0.2, 'out.level': 1.02
      },
      arp: [57, 60, 64, 67, 69],
      sq: { k: 'x...x...x...x...', s: '....x.......x...', h: 'x.x.x.x.x.x.x.x.' },
      c: [['seq.cv', 'fmv.pitch'], ['seq.trig', 'lpg.ping1'], ['fmv.out', 'lpg.in1'], ['poly.out', 'mix.in1'], ['drum.mix', 'mix.in2'], ['lpg.out1', 'mix.in3'],
        ['mix.out', 'delay.in'], ['delay.out', 'verb.inL'], ['verb.L', 'out.L'], ['verb.R', 'out.R']]
    },
    {
      name: 'Lanza · Buenos Aires–Montreal', cat: LATIN,
      notes: 'Electroacoustic gestures between two studios: a folded tone flung upward whenever a random gesture fires, over a faint crackle field.',
      p: {
        'clock.bpm': 70,
        'rand.gprob': 0.35,
        'func2.atk': 250, 'func2.dec': 10, 'func2.rel': 1600, 'func2.cA': 0.05,
        'util.a1': 1, 'util.o1': -0.2,
        'cplx.pfreq': 196, 'cplx.mfreq': 3.5, 'cplx.fm': 0.15, 'cplx.timbre': 0.05, 'cplx.tAmt': 0.8,
        'lpg.m1': 1, 'lpg.r1': 0.3,
        'noise.dens': 12,
        'mix.l1': 0.85, 'mix.l2': 0.25,
        'delay.time': 0.55, 'delay.fb': 0.45, 'delay.mix': 0.3,
        'verb.size': 0.85, 'verb.decay': 0.7, 'verb.mix': 0.45, 'out.level': 1.36
      },
      c: [['rand.gate', 'func2.trig'], ['func2.env', 'util.in1'], ['util.out1', 'cplx.pitch'], ['func2.env', 'cplx.timb'], ['func2.env', 'lpg.cv1'], ['cplx.out', 'lpg.in1'],
        ['lpg.out1', 'mix.in1'], ['noise.crack', 'mix.in2'], ['mix.out', 'delay.in'], ['delay.out', 'verb.inL'], ['verb.L', 'out.L'], ['verb.R', 'out.R']]
    },
    {
      name: 'Estrada · Continuo Microtonal', cat: LATIN,
      notes: 'A Mexican continuum: two voices gliding without steps or scale, never landing, one following an interpolated random line, the other a slow fluctuation.',
      p: {
        'clock.bpm': 40,
        'rand.chg': 0.9, 'rand.walk': 0.6, 'rand.interp': 1, 'rand.smooth': 0.5, 'rand.flux': 0.15,
        'util.a1': 0.35,
        'cplx.pfreq': 220, 'cplx.timbre': 0.15,
        'fmv.freq': 330, 'fmv.ratio': 1, 'fmv.index': 0.6,
        'lpg.o1': 0.55, 'lpg.a1': 0, 'lpg.m1': 1, 'lpg.o2': 0.45, 'lpg.a2': 0, 'lpg.m2': 1,
        'mix.l1': 0.75, 'mix.l2': 0.7,
        'verb.size': 0.9, 'verb.decay': 0.75, 'verb.mix': 0.45, 'out.level': 0.75
      },
      c: [['rand.smooth', 'cplx.pitch'], ['rand.flux', 'util.in1'], ['util.out1', 'fmv.pitch'], ['cplx.out', 'lpg.in1'], ['fmv.out', 'lpg.in2'],
        ['lpg.out1', 'mix.in1'], ['lpg.out2', 'mix.in2'], ['mix.out', 'verb.inL'], ['verb.L', 'out.L'], ['verb.R', 'out.R']]
    },

    // ═══════════════════════════════ WEST COAST ═══════════════════════════════
    {
      name: 'Bongo Pings', cat: WEST,
      notes: 'The classic: a pentatonic sequence and random gates strike the low pass gate; the vactrol’s slow fall makes every note a wooden bongo.',
      p: {
        'clock.bpm': 108, 'clock.mult': 2,
        'seq.quant': 6, 'seq.range': 2, 'seq.dir': 3,
        'cplx.pfreq': 130.8, 'cplx.mfreq': 261.6, 'cplx.mtrack': 1, 'cplx.fm': 0.18, 'cplx.timbre': 0.2,
        'lpg.m1': 1, 'lpg.v1': 0.35, 'lpg.r1': 0.4,
        'rand.gprob': 0.7,
        'delay.time': 0.278, 'delay.fb': 0.4, 'delay.mix': 0.3,
        'verb.mix': 0.28, 'out.level': 0.49
      },
      c: [['seq.cv', 'cplx.pitch'], ['seq.trig', 'lpg.ping1'], ['cplx.out', 'lpg.in1'], ['lpg.out1', 'delay.in'],
        ['delay.out', 'verb.inL'], ['verb.L', 'out.L'], ['verb.R', 'out.R']]
    },
    {
      name: 'Timbre Lead · play me', cat: WEST, keys: true,
      notes: 'Keyboard voice: the function generator opens the gate and sweeps the wavefolder at once; glide on the touch plate. Play with the keys or MIDI.',
      p: {
        'touch.glide': 0.18,
        'cplx.pfreq': 261.6, 'cplx.mfreq': 1.5, 'cplx.mtrack': 1, 'cplx.fm': 0.2, 'cplx.timbre': 0.05, 'cplx.tAmt': 0.75, 'cplx.sym': 0.15,
        'func1.atk': 8, 'func1.dec': 600, 'func1.sus': 0.45, 'func1.rel': 450,
        'lpg.m1': 1, 'lpg.r1': 0.3, 'lpg.v1': 0.2,
        'delay.time': 0.36, 'delay.fb': 0.35, 'delay.mix': 0.25,
        'verb.mix': 0.25, 'out.level': 0.53
      },
      c: [['func1.env', 'cplx.timb'], ['func1.env', 'lpg.cv1'], ['cplx.out', 'lpg.in1'], ['lpg.out1', 'delay.in'],
        ['delay.out', 'verb.inL'], ['verb.L', 'out.L'], ['verb.R', 'out.R']]
    },
    {
      name: 'Easel Drone', cat: WEST,
      notes: 'Music-Easel style drone: the modulation oscillator crawls under the principal, timbre and symmetry breathe from two LFOs.',
      p: {
        'cplx.pfreq': 73.4, 'cplx.mfreq': 0.35, 'cplx.mshape': 0.4, 'cplx.fm': 0.28, 'cplx.timbre': 0.3, 'cplx.tAmt': 0.4,
        'lfo1.rate': 0.11, 'lfo1.wave': 1, 'lfo2.rate': 0.043, 'lfo2.wave': 3,
        'lpg.o1': 0.7, 'lpg.a1': 0, 'lpg.m1': 1, 'lpg.r1': 0.25,
        'delay.time': 1.1, 'delay.fb': 0.45, 'delay.mix': 0.3, 'delay.wow': 0.3,
        'verb.size': 0.85, 'verb.decay': 0.7, 'verb.mix': 0.4, 'out.level': 0.58
      },
      c: [['lfo1.uni', 'cplx.timb'], ['lfo2.bi', 'cplx.sym'], ['cplx.out', 'lpg.in1'], ['lpg.out1', 'delay.in'],
        ['delay.out', 'verb.inL'], ['verb.L', 'out.L'], ['verb.R', 'out.R']]
    },
    {
      name: 'Uncertainty Garden', cat: WEST,
      notes: 'Source of uncertainty: a looping-but-mutating random buffer addresses the sequencer, interpolated random steers a second voice.',
      p: {
        'clock.bpm': 100, 'clock.mult': 2,
        'rand.chg': 0.3, 'rand.walk': 0.4, 'rand.len': 8, 'rand.interp': 0.6, 'rand.smooth': 0.2,
        'seq.quant': 2, 'seq.range': 2,
        'cplx.pfreq': 196, 'cplx.mfreq': 392, 'cplx.mtrack': 1, 'cplx.fm': 0.12, 'cplx.timbre': 0.15,
        'fmv.freq': 392, 'fmv.ratio': 2, 'fmv.index': 1.2,
        'lpg.m1': 1, 'lpg.v1': 0.4, 'lpg.o2': 0.18, 'lpg.a2': 0.4, 'lpg.m2': 1,
        'mix.l1': 0.85, 'mix.l2': 0.5,
        'delay.time': 0.45, 'delay.fb': 0.45, 'delay.mix': 0.35,
        'verb.mix': 0.35, 'out.level': 0.52
      },
      c: [['rand.step', 'seq.addr'], ['seq.cv', 'cplx.pitch'], ['seq.trig', 'lpg.ping1'], ['cplx.out', 'lpg.in1'],
        ['rand.smooth', 'fmv.pitch'], ['fmv.out', 'lpg.in2'], ['rand.flux', 'lpg.cv2'],
        ['lpg.out1', 'mix.in1'], ['lpg.out2', 'mix.in2'], ['mix.out', 'delay.in'], ['delay.out', 'verb.inL'], ['verb.L', 'out.L'], ['verb.R', 'out.R']]
    },
    {
      name: 'Vactrol Rain', cat: WEST,
      notes: 'Both gates pinged by different random sources with high emphasis: resonant droplets of filtered pink noise and folded sine.',
      p: {
        'clock.bpm': 140, 'clock.mult': 3,
        'rand.gprob': 0.35,
        'lpg.m1': 2, 'lpg.r1': 0.9, 'lpg.v1': 0.15, 'lpg.m2': 1, 'lpg.r2': 0.8, 'lpg.v2': 0.5,
        'cplx.pfreq': 880, 'cplx.timbre': 0.4, 'cplx.mfreq': 1320, 'cplx.fm': 0.2,
        'sqncr.l6': 13,
        'mix.l1': 0.7, 'mix.l2': 0.7,
        'verb.size': 0.8, 'verb.decay': 0.6, 'verb.mix': 0.45, 'out.level': 0.86
      },
      sq: { b: 'x..x.xx..x.x.' },
      c: [['noise.pink', 'lpg.in1'], ['rand.gate', 'lpg.ping1'], ['rand.step', 'cplx.pitch'], ['cplx.out', 'lpg.in2'], ['sqncr.t6', 'lpg.ping2'],
        ['lpg.out1', 'mix.in1'], ['lpg.out2', 'mix.in2'], ['mix.out', 'verb.inL'], ['verb.L', 'out.L'], ['verb.R', 'out.R']]
    },
    {
      name: 'Mod Osc Growl · play me', cat: WEST, keys: true,
      notes: 'Bass for the keys: through-zero FM from a tracking sub-oscillator, folded, with the function generator on the gate.',
      p: {
        'touch.oct': -2,
        'cplx.pfreq': 261.6, 'cplx.mfreq': 0.5, 'cplx.mtrack': 1, 'cplx.mshape': 0.33, 'cplx.fm': 0.55, 'cplx.timbre': 0.35, 'cplx.tAmt': 0.4,
        'func1.atk': 2, 'func1.dec': 350, 'func1.sus': 0.6, 'func1.rel': 200,
        'lpg.m1': 1, 'lpg.r1': 0.5, 'lpg.v1': 0.1,
        'verb.mix': 0.12, 'out.level': 0.38
      },
      c: [['func1.env', 'cplx.timb'], ['func1.env', 'lpg.cv1'], ['cplx.out', 'lpg.in1'], ['lpg.out1', 'verb.inL'], ['verb.L', 'out.L'], ['verb.R', 'out.R']]
    },
    {
      name: 'Pressure Plate Pad · play me', cat: WEST, keys: true,
      notes: 'Four-voice pad on the POLY engine; touch pressure (vertical position on the pads) and a slow LFO open the filter.',
      p: {
        'poly.wave': 0.35, 'poly.detune': 0.55, 'poly.atk': 700, 'poly.dec': 1200, 'poly.sus': 0.8, 'poly.rel': 2600, 'poly.cut': 900, 'poly.res': 0.3, 'poly.level': 0.8,
        'lfo2.rate': 0.12,
        'mix.l1': 1, 'mix.l2': 0.3,
        'delay.time': 0.6, 'delay.fb': 0.4, 'delay.mix': 0.3, 'delay.wow': 0.25,
        'verb.size': 0.9, 'verb.decay': 0.75, 'verb.mix': 0.45, 'out.level': 2.0
      },
      c: [['touch.press', 'mix.in1'], ['lfo2.uni', 'mix.in2'], ['mix.out', 'poly.cut'], ['poly.out', 'delay.in'],
        ['delay.out', 'verb.inL'], ['verb.L', 'out.L'], ['verb.R', 'out.R']]
    },
    {
      name: 'Cross-Mod Bells', cat: WEST,
      notes: 'Two oscillators frequency-modulate each other at audio rate; a sequencer moves the pitch and the gates strike both.',
      p: {
        'clock.bpm': 92, 'clock.mult': 1,
        'seq.quant': 7, 'seq.range': 1.5, 'seq.dir': 2,
        'cplx.pfreq': 220, 'cplx.fmx': 0.35, 'cplx.timbre': 0.1,
        'fmv.freq': 329.6, 'fmv.ratio': 1.5, 'fmv.index': 0.5, 'fmv.iAmt': 0.3,
        'lpg.m1': 1, 'lpg.v1': 0.6, 'lpg.m2': 1, 'lpg.v2': 0.45,
        'mix.l1': 0.7, 'mix.l2': 0.55,
        'delay.time': 0.65, 'delay.fb': 0.4, 'delay.mix': 0.3,
        'verb.mix': 0.35, 'out.level': 0.72
      },
      c: [['seq.cv', 'cplx.pitch'], ['seq.cv', 'fmv.pitch'], ['fmv.out', 'cplx.fm'], ['cplx.out', 'fmv.idx'],
        ['seq.trig', 'lpg.ping1'], ['seq.gate', 'lpg.ping2'], ['cplx.out', 'lpg.in1'], ['fmv.out', 'lpg.in2'],
        ['lpg.out1', 'mix.in1'], ['lpg.out2', 'mix.in2'], ['mix.out', 'delay.in'], ['delay.out', 'verb.inL'], ['verb.L', 'out.L'], ['verb.R', 'out.R']]
    },

    {
      name: 'Bongos · Five Against Seven', cat: WEST,
      notes: 'Two vactrol gates struck by drum tracks of length 5 and 7: one voice tuned by the sequencer, one by the uncertainty source. The pattern only repeats every 35 steps.',
      p: {
        'clock.bpm': 116,
        'seq.quant': 6, 'seq.range': 2, 'seq.dir': 3,
        'cplx.pfreq': 196, 'cplx.mfreq': 392, 'cplx.mtrack': 1, 'cplx.fm': 0.15, 'cplx.timbre': 0.25,
        'fmv.freq': 293.7, 'fmv.ratio': 2, 'fmv.index': 1.4,
        'lpg.m1': 1, 'lpg.v1': 0.3, 'lpg.r1': 0.45, 'lpg.m2': 1, 'lpg.v2': 0.25, 'lpg.r2': 0.5,
        'rand.walk': 0.45,
        'mix.l1': 0.8, 'mix.l2': 0.7,
        'delay.time': 0.39, 'delay.fb': 0.35, 'delay.mix': 0.25,
        'verb.mix': 0.3, 'out.level': 0.85
      },
      sq: { t: 'x.x.x', b: 'x..x.x.' },
      c: [['seq.cv', 'cplx.pitch'], ['sqncr.t5', 'seq.clk'], ['sqncr.t5', 'lpg.ping1'], ['cplx.out', 'lpg.in1'], ['rand.step', 'fmv.pitch'], ['sqncr.t6', 'rand.clk'],
        ['sqncr.t6', 'lpg.ping2'], ['fmv.out', 'lpg.in2'], ['lpg.out1', 'mix.in1'], ['lpg.out2', 'mix.in2'], ['mix.out', 'delay.in'],
        ['delay.out', 'verb.inL'], ['verb.L', 'out.L'], ['verb.R', 'out.R']]
    },
    {
      name: 'Folded Brass · play me', cat: WEST, keys: true,
      notes: 'A brass-like keyboard voice: a slow function-generator swell pushes the wavefolder hard with asymmetric symmetry, and a gentle vibrato.',
      p: {
        'touch.glide': 0.08,
        'cplx.pfreq': 261.6, 'cplx.mfreq': 5.5, 'cplx.fm': 0.04, 'cplx.timbre': 0.1, 'cplx.tAmt': 0.85, 'cplx.sym': 0.35,
        'func1.atk': 90, 'func1.dec': 500, 'func1.sus': 0.6, 'func1.rel': 300, 'func1.cA': 1,
        'lpg.m1': 1, 'lpg.r1': 0.15, 'lpg.v1': 0.15,
        'verb.size': 0.6, 'verb.mix': 0.25, 'out.level': 0.5
      },
      c: [['func1.env', 'cplx.timb'], ['func1.env', 'lpg.cv1'], ['cplx.out', 'lpg.in1'], ['lpg.out1', 'verb.inL'], ['verb.L', 'out.L'], ['verb.R', 'out.R']]
    },
    {
      name: 'Through-Zero Choir', cat: WEST,
      notes: 'The modulation oscillator sits a few hertz from the principal, so through-zero FM beats slowly into vowel-like formants; two LFOs keep it singing.',
      p: {
        'cplx.pfreq': 220, 'cplx.mfreq': 221.7, 'cplx.mtrack': 0, 'cplx.fm': 0.42, 'cplx.timbre': 0.15, 'cplx.tAmt': 0.35,
        'lfo1.wave': 3, 'lfo1.rate': 0.15, 'lfo1.smooth': 230, 'lfo2.wave': 1, 'lfo2.rate': 0.05,
        'util.a1': 0.25,
        'lpg.o1': 0.7, 'lpg.a1': 0.3, 'lpg.m1': 1, 'lpg.r1': 0.25,
        'delay.time': 0.7, 'delay.fb': 0.4, 'delay.wow': 0.3, 'delay.mix': 0.3,
        'verb.size': 0.95, 'verb.decay': 0.8, 'verb.mix': 0.5, 'out.level': 0.7
      },
      c: [['lfo1.bi', 'util.in1'], ['util.out1', 'cplx.mpitch'], ['lfo2.uni', 'cplx.timb'], ['lfo2.inv', 'lpg.cv1'], ['cplx.out', 'lpg.in1'],
        ['lpg.out1', 'delay.in'], ['delay.out', 'verb.inL'], ['verb.L', 'out.L'], ['verb.R', 'out.R']]
    },
    {
      name: 'LPG Marimba · play me', cat: WEST, keys: true,
      notes: 'Every key strikes the vactrol directly: a soft, woody marimba from a nearly pure sine with a little FM, decaying the way only a low pass gate can.',
      p: {
        'cplx.pfreq': 261.6, 'cplx.mfreq': 1046.5, 'cplx.mtrack': 1, 'cplx.fm': 0.12, 'cplx.timbre': 0.05,
        'lpg.m1': 1, 'lpg.v1': 0.35, 'lpg.r1': 0.25,
        'delay.time': 0.3, 'delay.fb': 0.25, 'delay.mix': 0.15,
        'verb.size': 0.55, 'verb.mix': 0.25, 'out.level': 0.9
      },
      c: [['touch.gate', 'lpg.ping1'], ['cplx.out', 'lpg.in1'], ['lpg.out1', 'delay.in'], ['delay.out', 'verb.inL'], ['verb.L', 'out.L'], ['verb.R', 'out.R']]
    },
    {
      name: 'Voltage-Addressed Canon', cat: WEST,
      notes: 'A triangle LFO sweeps up and down the sequencer’s addresses; a second voice answers through the echo a beat later, like a canon.',
      p: {
        'clock.bpm': 96, 'clock.mult': 1,
        'lfo1.wave': 1, 'lfo1.rate': 0.2, 'lfo1.res': 0,
        'seq.quant': 2, 'seq.range': 2, 'seq.s1': 0, 'seq.s2': 0.17, 'seq.s3': 0.29, 'seq.s4': 0.42, 'seq.s5': 0.58, 'seq.s6': 0.71, 'seq.s7': 0.88, 'seq.s8': 1,
        'cplx.pfreq': 196, 'cplx.mfreq': 392, 'cplx.mtrack': 1, 'cplx.fm': 0.2, 'cplx.timbre': 0.25,
        'lpg.m1': 1, 'lpg.v1': 0.4, 'lpg.r1': 0.3,
        'delay.time': 0.625, 'delay.fb': 0.55, 'delay.tone': 0.5, 'delay.mix': 0.45,
        'verb.mix': 0.3, 'out.level': 0.85
      },
      c: [['lfo1.uni', 'seq.addr'], ['seq.cv', 'cplx.pitch'], ['seq.trig', 'lpg.ping1'], ['cplx.out', 'lpg.in1'], ['lpg.out1', 'delay.in'],
        ['delay.out', 'verb.inL'], ['verb.L', 'out.L'], ['verb.R', 'out.R']]
    },
    {
      name: 'Function Cycle Swells', cat: WEST,
      notes: 'Both function generators cycle on their own at different rates (7 s and 11 s), opening the two gates of a fifth-apart drone in slowly drifting swells.',
      p: {
        'func1.atk': 3000, 'func1.rel': 4000, 'func1.loop': 1, 'func1.cA': 1,
        'func2.atk': 5000, 'func2.rel': 6000, 'func2.loop': 1, 'func2.cA': 1,
        'cplx.pfreq': 110, 'cplx.mfreq': 0.3, 'cplx.fm': 0.2, 'cplx.timbre': 0.3, 'cplx.tAmt': 0.4,
        'fmv.freq': 164.8, 'fmv.ratio': 1, 'fmv.index': 1.5, 'fmv.iAmt': 0.4,
        'lpg.m1': 1, 'lpg.r1': 0.3, 'lpg.m2': 1, 'lpg.r2': 0.3,
        'mix.l1': 0.75, 'mix.l2': 0.7,
        'delay.time': 1.2, 'delay.fb': 0.45, 'delay.mix': 0.3,
        'verb.size': 0.9, 'verb.decay': 0.75, 'verb.mix': 0.45, 'out.level': 0.98
      },
      c: [['func1.env', 'lpg.cv1'], ['func1.env', 'cplx.timb'], ['cplx.out', 'lpg.in1'], ['func2.env', 'lpg.cv2'], ['func2.env', 'fmv.idx'], ['fmv.out', 'lpg.in2'],
        ['lpg.out1', 'mix.in1'], ['lpg.out2', 'mix.in2'], ['mix.out', 'delay.in'], ['delay.out', 'verb.inL'], ['verb.L', 'out.L'], ['verb.R', 'out.R']]
    },

    {
      name: 'Timbre Sequencer', cat: WEST,
      notes: 'The pitch never moves: the sequencer plays the wavefolder instead, so the melody is made of timbres on one note.',
      p: {
        'clock.bpm': 104, 'clock.mult': 1,
        'seq.dir': 2, 'seq.s1': 0.05, 'seq.s2': 0.35, 'seq.s3': 0.7, 'seq.s4': 0.2, 'seq.s5': 0.9, 'seq.s6': 0.5, 'seq.s7': 0.15, 'seq.s8': 0.6,
        'cplx.pfreq': 110, 'cplx.mfreq': 220, 'cplx.mtrack': 1, 'cplx.fm': 0.1, 'cplx.timbre': 0, 'cplx.tAmt': 0.95, 'cplx.sym': 0.2,
        'lpg.m1': 1, 'lpg.v1': 0.35, 'lpg.r1': 0.3,
        'delay.time': 0.43, 'delay.fb': 0.4, 'delay.mix': 0.3,
        'verb.mix': 0.3, 'out.level': 0.65
      },
      c: [['seq.raw', 'cplx.timb'], ['seq.trig', 'lpg.ping1'], ['cplx.out', 'lpg.in1'], ['lpg.out1', 'delay.in'], ['delay.out', 'verb.inL'], ['verb.L', 'out.L'], ['verb.R', 'out.R']]
    },
    {
      name: 'Pressure Expression · play me', cat: WEST, keys: true,
      notes: 'Press lower on the touch pads (or send MIDI CC1) to push harder: pressure opens the gate and drives the wavefolder at the same time.',
      p: {
        'touch.glide': 0.1,
        'cplx.pfreq': 261.6, 'cplx.mfreq': 2, 'cplx.mtrack': 1, 'cplx.fm': 0.1, 'cplx.timbre': 0, 'cplx.tAmt': 0.8, 'cplx.sym': 0.2,
        'lpg.m1': 1, 'lpg.a1': 1, 'lpg.v1': 0.15, 'lpg.r1': 0.3,
        'delay.time': 0.42, 'delay.fb': 0.3, 'delay.mix': 0.2,
        'verb.mix': 0.3, 'out.level': 0.6
      },
      c: [['touch.press', 'cplx.timb'], ['touch.press', 'lpg.cv1'], ['cplx.out', 'lpg.in1'], ['lpg.out1', 'delay.in'], ['delay.out', 'verb.inL'], ['verb.L', 'out.L'], ['verb.R', 'out.R']]
    },
    {
      name: 'Bouncing Ball', cat: WEST,
      notes: 'Every bar a ball is dropped: one function generator speeds up an LFO whose end-of-cycle pulses strike the gate faster and faster as the pitch falls.',
      p: {
        'clock.bpm': 60,
        'func2.atk': 0.5, 'func2.dec': 10, 'func2.rel': 3600, 'func2.cDR': 0.3,
        'lfo1.rate': 1.5, 'lfo1.wave': 0,
        'util.a1': 0.8, 'util.o1': -0.2,
        'cplx.pfreq': 330, 'cplx.mfreq': 660, 'cplx.mtrack': 1, 'cplx.fm': 0.12, 'cplx.timbre': 0.1,
        'lpg.m1': 1, 'lpg.v1': 0.12, 'lpg.r1': 0.3,
        'verb.size': 0.5, 'verb.mix': 0.25, 'out.level': 0.61
      },
      c: [['clock.bar', 'func2.trig'], ['clock.bar', 'lfo1.reset'], ['func2.inv', 'lfo1.rate'], ['lfo1.eoc', 'lpg.ping1'], ['func2.env', 'util.in1'],
        ['util.out1', 'cplx.pitch'], ['cplx.out', 'lpg.in1'], ['lpg.out1', 'verb.inL'], ['verb.L', 'out.L'], ['verb.R', 'out.R']]
    },
    {
      name: 'Harmonic Ladder', cat: WEST,
      notes: 'The principal holds one note while the sequencer moves the modulation oscillator up the harmonic series (1, 2, 3, 4, 5, 6×): FM timbres climb a ladder.',
      p: {
        'clock.bpm': 92, 'clock.mult': 1,
        'seq.steps': 6, 'seq.quant': 1, 'seq.range': 3, 'seq.s1': 0, 'seq.s2': 0.333, 'seq.s3': 0.528, 'seq.s4': 0.667, 'seq.s5': 0.778, 'seq.s6': 0.861,
        'cplx.pfreq': 130.8, 'cplx.mfreq': 130.8, 'cplx.mtrack': 0, 'cplx.fm': 0.5, 'cplx.timbre': 0.1,
        'lpg.m1': 1, 'lpg.v1': 0.45, 'lpg.r1': 0.25,
        'delay.time': 0.65, 'delay.fb': 0.4, 'delay.mix': 0.3,
        'verb.size': 0.8, 'verb.mix': 0.35, 'out.level': 0.75
      },
      c: [['seq.cv', 'cplx.mpitch'], ['seq.trig', 'lpg.ping1'], ['cplx.out', 'lpg.in1'], ['lpg.out1', 'delay.in'], ['delay.out', 'verb.inL'], ['verb.L', 'out.L'], ['verb.R', 'out.R']]
    },
    {
      name: 'Stereo Pings', cat: WEST,
      notes: 'Two gate channels kept apart: the left plays the sequencer on the complex oscillator, the right plays random notes on the FM voice; the reverb keeps them in two places.',
      p: {
        'clock.bpm': 108, 'clock.mult': 2,
        'seq.quant': 6, 'seq.range': 2,
        'rand.walk': 0.5, 'rand.gprob': 0.55,
        'cplx.pfreq': 196, 'cplx.mfreq': 392, 'cplx.mtrack': 1, 'cplx.fm': 0.15, 'cplx.timbre': 0.2,
        'fmv.freq': 392, 'fmv.ratio': 3, 'fmv.index': 1.2,
        'lpg.m1': 1, 'lpg.v1': 0.3, 'lpg.r1': 0.35, 'lpg.m2': 1, 'lpg.v2': 0.25, 'lpg.r2': 0.4,
        'verb.size': 0.7, 'verb.decay': 0.55, 'verb.mix': 0.35, 'out.level': 0.54
      },
      c: [['seq.cv', 'cplx.pitch'], ['seq.trig', 'lpg.ping1'], ['cplx.out', 'lpg.in1'], ['rand.step', 'fmv.pitch'], ['rand.gate', 'lpg.ping2'], ['fmv.out', 'lpg.in2'],
        ['lpg.out1', 'verb.inL'], ['lpg.out2', 'verb.inR'], ['verb.L', 'out.L'], ['verb.R', 'out.R']]
    },
    {
      name: 'Wavefolder Bassline', cat: WEST,
      notes: 'A 16th-note bassline whose every note starts folded and bright and decays to a pure sine, with only hats for company.',
      p: {
        'clock.bpm': 118, 'clock.mult': 2,
        'seq.quant': 3, 'seq.range': 1, 'seq.s1': 0, 'seq.s2': 0, 'seq.s3': 0.58, 'seq.s4': 0, 'seq.s5': 0.25, 'seq.s6': 0, 'seq.s7': 0.42, 'seq.s8': 0.83, 'seq.g6': 0,
        'cplx.pfreq': 55, 'cplx.mfreq': 110, 'cplx.mtrack': 1, 'cplx.fm': 0.1, 'cplx.timbre': 0.05, 'cplx.tAmt': 0.9, 'cplx.sym': 0.3,
        'func2.atk': 1, 'func2.rel': 220,
        'lpg.m1': 1, 'lpg.v1': 0.1, 'lpg.r1': 0.4,
        'drum.hl': 0.4, 'drum.hd': 0.12,
        'mix.l1': 0.8, 'mix.l2': 0.5,
        'verb.mix': 0.12, 'out.level': 0.7
      },
      sq: { h: '..x...x...x...xx' },
      c: [['seq.cv', 'cplx.pitch'], ['seq.trig', 'func2.trig'], ['func2.env', 'cplx.timb'], ['seq.trig', 'lpg.ping1'], ['cplx.out', 'lpg.in1'],
        ['lpg.out1', 'mix.in1'], ['drum.hat', 'mix.in2'], ['mix.out', 'verb.inL'], ['verb.L', 'out.L'], ['verb.R', 'out.R']]
    },

    {
      name: 'Follower-Folded Bass', cat: WEST,
      notes: 'The drums play the wavefolder: a SLEW envelope follower turns every hit into extra folds (with offset symmetry) on a sequenced sine bass.',
      p: {
        'clock.bpm': 108, 'clock.mult': 1,
        'seq.quant': 3, 'seq.range': 1, 'seq.s1': 0, 'seq.s2': 0, 'seq.s3': 0.25, 'seq.s4': 0, 'seq.s5': 0.58, 'seq.s6': 0, 'seq.s7': 0.42, 'seq.s8': 0.25,
        'cplx.pfreq': 55,
        'slew.rise': 5, 'slew.fall': 250,
        'fold.gain': 0.15, 'fold.amt': 0.8, 'fold.sym': 0.4,
        'lpg.o1': 0.65, 'lpg.a1': 0, 'lpg.m1': 1, 'lpg.r1': 0.3,
        'drum.drive': 0.3, 'drum.kl': 0.8,
        'mix.l1': 0.7, 'mix.l2': 0.75,
        'verb.mix': 0.15, 'out.level': 0.48
      },
      sq: { k: 'x...x...x...x...', s: '....x.......x...', h: '..x...x...x...x.' },
      c: [['seq.cv', 'cplx.pitch'], ['drum.mix', 'slew.in'], ['slew.env', 'fold.cv'], ['cplx.sine', 'fold.in'], ['fold.out', 'lpg.in1'],
        ['drum.mix', 'mix.in1'], ['lpg.out1', 'mix.in2'], ['mix.out', 'verb.inL'], ['verb.L', 'out.L'], ['verb.R', 'out.R']]
    },
    {
      name: 'Velocity Plate · play me', cat: WEST, keys: true,
      notes: 'Touch-plate expression: how hard you strike sets the brightness, and where you strike (pad position) sets the folder symmetry.',
      p: {
        'touch.glide': 0.05,
        'cplx.pfreq': 261.6, 'cplx.mfreq': 2, 'cplx.mtrack': 1, 'cplx.fm': 0.12, 'cplx.timbre': 0.1, 'cplx.tAmt': 0.8,
        'func1.atk': 3, 'func1.dec': 500, 'func1.sus': 0.4, 'func1.rel': 400,
        'lpg.m1': 1, 'lpg.r1': 0.3, 'lpg.v1': 0.2,
        'delay.time': 0.33, 'delay.fb': 0.3, 'delay.mix': 0.2,
        'verb.mix': 0.25, 'out.level': 0.59
      },
      c: [['touch.vel', 'cplx.timb'], ['touch.pos', 'cplx.sym'], ['func1.env', 'lpg.cv1'], ['cplx.out', 'lpg.in1'], ['lpg.out1', 'delay.in'],
        ['delay.out', 'verb.inL'], ['verb.L', 'out.L'], ['verb.R', 'out.R']]
    },
    {
      name: 'Self-Cycling Functions', cat: WEST,
      notes: 'Two function generators chained end to start: function 1’s end-of-rise fires function 2, whose end-of-cycle fires function 1 again. One reset pulse starts it; after that it is a clockless, breathing loop.',
      p: {
        'func1.atk': 400, 'func1.dec': 10, 'func1.rel': 900, 'func1.cA': 1,
        'func2.atk': 60, 'func2.dec': 10, 'func2.rel': 1500, 'func2.cDR': 0.05,
        'cplx.pfreq': 98, 'cplx.mfreq': 196, 'cplx.mtrack': 1, 'cplx.fm': 0.2, 'cplx.tAmt': 0.7,
        'fmv.freq': 392, 'fmv.ratio': 2.5, 'fmv.snap': 0, 'fmv.index': 0.5, 'fmv.iAmt': 0.6,
        'lpg.m1': 1, 'lpg.r1': 0.3, 'lpg.m2': 1, 'lpg.r2': 0.2, 'lpg.v2': 0.4,
        'mix.l1': 0.75, 'mix.l2': 0.6,
        'delay.time': 0.7, 'delay.fb': 0.4, 'delay.mix': 0.3,
        'verb.size': 0.8, 'verb.mix': 0.35, 'out.level': 1.13
      },
      c: [['clock.rst', 'func2.gate'], ['func2.eoc', 'func1.trig'], ['func1.eor', 'func2.trig'], ['func1.env', 'cplx.timb'], ['func1.env', 'lpg.cv1'], ['cplx.out', 'lpg.in1'],
        ['func2.env', 'fmv.idx'], ['func2.env', 'lpg.cv2'], ['fmv.out', 'lpg.in2'], ['lpg.out1', 'mix.in1'], ['lpg.out2', 'mix.in2'],
        ['mix.out', 'delay.in'], ['delay.out', 'verb.inL'], ['verb.L', 'out.L'], ['verb.R', 'out.R']]
    },
    {
      name: 'Key-Changing Sequence', cat: WEST,
      notes: 'The sequence stays the same, but a slow stepped LFO moves it into a new key every few bars through the sequencer’s TRANSPOSE input.',
      p: {
        'clock.bpm': 112, 'clock.mult': 2,
        'seq.quant': 6, 'seq.range': 1.5,
        'lfo2.wave': 0, 'lfo2.rate': 0.06, 'lfo2.res': 4,
        'util.a1': 0.667,
        'cplx.pfreq': 196, 'cplx.mfreq': 392, 'cplx.mtrack': 1, 'cplx.fm': 0.15, 'cplx.timbre': 0.2,
        'lpg.m1': 1, 'lpg.v1': 0.3, 'lpg.r1': 0.35,
        'delay.time': 0.268, 'delay.fb': 0.4, 'delay.mix': 0.3,
        'verb.mix': 0.3, 'out.level': 0.44
      },
      c: [['lfo2.uni', 'util.in1'], ['util.out1', 'seq.trans'], ['seq.cv', 'cplx.pitch'], ['seq.trig', 'lpg.ping1'], ['cplx.out', 'lpg.in1'],
        ['lpg.out1', 'delay.in'], ['delay.out', 'verb.inL'], ['verb.L', 'out.L'], ['verb.R', 'out.R']]
    },

    // ═══════════════════════════════ DIGITAL MACHINES ═══════════════════════════════
    {
      name: 'DRUM · Basic Beat', cat: DIGI,
      notes: 'The DRUM engine played by the SQNCR: accents, soft notes, 64th ratchets and swing.',
      p: { 'clock.bpm': 112, 'clock.swing': 20, 'drum.drive': 0.25, 'verb.mix': 0.12, 'out.level': 1.16 },
      sq: { k: 'X.....x...X..o..', s: '....X.......X..2', h: 'x.o.x.ox.ox.x.o4', c: '............x...', t: '..........x..x..', b: '.......o........' },
      c: [['drum.mix', 'verb.inL'], ['verb.L', 'out.L'], ['verb.R', 'out.R']]
    },
    {
      name: 'SQNCR · Ratchets & Skips', cat: DIGI,
      notes: 'Polymeter from per-instrument lengths (16/12/10/7/5/13), skipped steps, flams, late 32nds and ratchets ×2/×3/×4.',
      p: { 'clock.bpm': 104, 'drum.morph': 0.4, 'drum.tt': 0.65, 'drum.drive': 0.3, 'delay.time': 0.21, 'delay.fb': 0.3, 'delay.mix': 0.15, 'out.level': 0.9 },
      sq: { k: 'x...x..-x...x.2.', s: '..f...X.l..3', h: '4.x.2x.x-x', c: '..x.L..', t: 'x.l.o', b: 'x..d..x.-..x.' },
      c: [['drum.mix', 'delay.in'], ['delay.out', 'out.L']]
    },
    {
      name: 'MONO FM · Acid Bass', cat: DIGI,
      notes: 'The MONO FM engine as a bassline: index swept by the function generator, feedback for grit, with a light beat.',
      p: {
        'clock.bpm': 124, 'clock.mult': 2,
        'seq.quant': 3, 'seq.range': 1, 'seq.s1': 0, 'seq.s2': 0, 'seq.s3': 0.58, 'seq.s4': 0, 'seq.s5': 0.25, 'seq.s6': 0.83, 'seq.s7': 0, 'seq.s8': 0.42,
        'seq.g4': 0, 'seq.g7': 0,
        'fmv.freq': 55, 'fmv.ratio': 1, 'fmv.index': 0.8, 'fmv.iAmt': 0.6, 'fmv.fb': 0.35,
        'func1.atk': 1, 'func1.rel': 220, 'func2.atk': 1, 'func2.rel': 160,
        'lpg.m1': 1, 'lpg.v1': 0.05, 'lpg.r1': 0.6,
        'drum.kl': 0.85, 'drum.hl': 0.35,
        'mix.l1': 0.65, 'mix.l2': 0.85,
        'delay.time': 0.363, 'delay.fb': 0.3, 'delay.mix': 0.15, 'out.level': 0.62
      },
      sq: { k: 'x...x...x...x...', h: '..x...x...x...x.', s: '....x.......x...' },
      c: [['seq.cv', 'fmv.pitch'], ['seq.trig', 'func1.trig'], ['seq.trig', 'func2.trig'], ['func2.env', 'fmv.idx'], ['func1.env', 'lpg.cv1'], ['fmv.out', 'lpg.in1'],
        ['drum.mix', 'mix.in1'], ['lpg.out1', 'mix.in2'], ['mix.out', 'delay.in'], ['delay.out', 'out.L']]
    },
    {
      name: 'POLY · Arp Strings', cat: DIGI,
      notes: 'A latched chord in the ARP (SORTED order, two octaves) plays the 4-voice POLY engine directly.',
      p: {
        'clock.bpm': 96, 'clock.mult': 2,
        'arp.algo': 3, 'arp.oct': 2, 'arp.latch': 1, 'arp.gate': 0.7,
        'poly.src': 1, 'poly.wave': 0.1, 'poly.detune': 0.45, 'poly.atk': 25, 'poly.dec': 500, 'poly.sus': 0.6, 'poly.rel': 900, 'poly.cut': 3200, 'poly.res': 0.25, 'poly.level': 1,
        'lfo1.rate': 0.15, 'lfo1.wave': 1,
        'delay.time': 0.47, 'delay.fb': 0.42, 'delay.mix': 0.3,
        'verb.size': 0.8, 'verb.mix': 0.35, 'out.level': 2.0
      },
      arp: [62, 57, 65, 69, 64],
      c: [['lfo1.bi', 'poly.cut'], ['poly.out', 'delay.in'], ['delay.out', 'verb.inL'], ['verb.L', 'out.L'], ['verb.R', 'out.R']]
    },
    {
      name: 'LFO · XOR Glitch', cat: DIGI,
      notes: 'The LFO at audio rate: XOR bits swept by a second LFO, resolution steps and fold threshold make shifting 8-bit waveforms.',
      p: {
        'lfo1.rate': 110, 'lfo1.wave': 1, 'lfo1.thres': 190, 'lfo1.tmode': 0, 'lfo1.res': 24,
        'lfo2.rate': 0.21, 'lfo2.wave': 2,
        'filt.cut': 3500, 'filt.res': 0.35,
        'lpg.o1': 0.55, 'lpg.a1': 0.4, 'lpg.m1': 1,
        'func2.atk': 400, 'func2.rel': 1300, 'func2.loop': 1,
        'delay.time': 0.3, 'delay.fb': 0.4, 'delay.mix': 0.25,
        'verb.mix': 0.2, 'out.level': 0.37
      },
      c: [['lfo2.uni', 'lfo1.xor'], ['lfo1.bi', 'filt.in'], ['filt.lp', 'lpg.in1'], ['func2.env', 'lpg.cv1'],
        ['lpg.out1', 'delay.in'], ['delay.out', 'verb.inL'], ['verb.L', 'out.L'], ['verb.R', 'out.R']]
    },
    {
      name: 'LFO · Flop Rhythms', cat: DIGI,
      notes: 'FLOP bits zero the LFO on chosen steps, turning one LFO into a rhythm of gates that strikes the LPG; the beat keeps time underneath.',
      p: {
        'clock.bpm': 110,
        'lfo1.rate': 0.458, 'lfo1.wave': 0, 'lfo1.flop': 36,
        'lfo2.rate': 0.229, 'lfo2.wave': 1, 'lfo2.flop': 9,
        'cplx.pfreq': 98, 'cplx.mfreq': 196, 'cplx.fm': 0.3, 'cplx.timbre': 0.3,
        'lpg.m1': 1, 'lpg.v1': 0.15, 'lpg.r1': 0.45,
        'drum.kl': 0.8, 'drum.hl': 0.4,
        'mix.l1': 0.6, 'mix.l2': 0.9,
        'delay.time': 0.273, 'delay.fb': 0.35, 'delay.mix': 0.2, 'out.level': 0.93
      },
      sq: { k: 'x.......x.......', h: '..x...x...x...x.' },
      c: [['clock.bar', 'lfo1.reset'], ['clock.bar', 'lfo2.reset'], ['lfo1.uni', 'lpg.cv1'], ['lfo2.uni', 'cplx.timb'], ['cplx.out', 'lpg.in1'],
        ['drum.mix', 'mix.in1'], ['lpg.out1', 'mix.in2'], ['mix.out', 'delay.in'], ['delay.out', 'out.L']]
    },
    {
      name: 'Tap Tempo Dub', cat: DIGI,
      notes: 'Tap the tempo (TAP button or Enter): the clock averages your last taps, and the dub stabs and echoes follow.',
      p: {
        'clock.bpm': 76, 'clock.mult': 1,
        'drum.kt': 0.3, 'drum.kd': 0.6, 'drum.sd': 0.6, 'drum.hl': 0.3,
        'seq.steps': 4, 'seq.quant': 3, 'seq.range': 1, 'seq.s1': 0.25, 'seq.s2': 0.25, 'seq.s3': 0.42, 'seq.s4': 0.17, 'seq.div': 2,
        'fmv.freq': 220, 'fmv.ratio': 2, 'fmv.index': 1.2,
        'lpg.m1': 1, 'lpg.v1': 0.05, 'lpg.r1': 0.3,
        'mix.l1': 0.7, 'mix.l2': 0.7,
        'delay.time': 0.59, 'delay.fb': 0.7, 'delay.tone': 0.35, 'delay.wow': 0.3, 'delay.mix': 0.45,
        'verb.mix': 0.25, 'out.level': 2.0
      },
      sq: { k: 'x.........x.....', s: '........x.......', h: '..x...x...x...x.' },
      c: [['seq.cv', 'fmv.pitch'], ['clock.q', 'lpg.ping1'], ['fmv.out', 'lpg.in1'],
        ['drum.mix', 'mix.in1'], ['lpg.out1', 'mix.in2'], ['mix.out', 'delay.in'], ['delay.out', 'verb.inL'], ['verb.L', 'out.L'], ['verb.R', 'out.R']]
    },
    {
      name: '8-bit Chip', cat: DIGI,
      notes: 'Square-wave arpeggios through a 16384 Hz, 4-bit converter, with a crunchy kit.',
      p: {
        'clock.bpm': 140, 'clock.mult': 2,
        'arp.algo': 0, 'arp.oct': 2, 'arp.latch': 1, 'arp.gate': 0.6,
        'cplx.pfreq': 261.6, 'cplx.mshape': 1, 'cplx.mfreq': 261.6, 'cplx.mtrack': 1,
        'func1.atk': 1, 'func1.rel': 120,
        'lpg.m1': 0, 'lpg.v1': 0,
        'mix.l1': 0.6, 'mix.l2': 0.6,
        'bits.bits': 4, 'bits.rate': 16384,
        'out.level': 0.76
      },
      arp: [60, 64, 67, 71],
      sq: { k: 'x...x...x...x...', s: '....x.......x...', h: 'x.x.x.x.x.x.x.xx' },
      c: [['arp.pitch', 'cplx.pitch'], ['arp.trig', 'func1.trig'], ['func1.env', 'lpg.cv1'], ['cplx.mod', 'lpg.in1'],
        ['lpg.out1', 'mix.in1'], ['drum.mix', 'mix.in2'], ['mix.out', 'bits.in'], ['bits.out', 'out.L']]
    },

    {
      name: 'SQNCR · Gate Tracks Techno', cat: DIGI,
      notes: 'GATE-mode tracks open and close the low pass gate on a stabby FM chord; the drums keep a four-on-the-floor with ratcheted hats.',
      p: {
        'clock.bpm': 128,
        'drum.kt': 0.35, 'drum.kd': 0.45, 'drum.kl': 1, 'drum.drive': 0.4, 'drum.hd': 0.1, 'drum.cl': 0.6,
        'fmv.freq': 130.8, 'fmv.ratio': 1.5, 'fmv.index': 2.2, 'fmv.fb': 0.2,
        'lpg.m1': 0, 'lpg.v1': 0.02,
        'mix.l1': 0.75, 'mix.l2': 0.55,
        'delay.time': 0.351, 'delay.fb': 0.35, 'delay.mix': 0.2,
        'verb.mix': 0.15, 'out.level': 0.8
      },
      sqg: 't',
      sq: { k: 'x...x...x...x...', h: '..x...x2..x...x4', c: '....x.......x...', t: '..xx...x..xx..x.' },
      c: [['sqncr.t5', 'lpg.cv1'], ['fmv.out', 'lpg.in1'], ['drum.kick', 'mix.in1'], ['drum.hat', 'mix.in3'], ['drum.clap', 'mix.in4'],
        ['lpg.out1', 'mix.in2'], ['mix.out', 'delay.in'], ['delay.out', 'verb.inL'], ['verb.L', 'out.L'], ['verb.R', 'out.R']]
    },
    {
      name: 'POLY · Electric Piano · play me', cat: DIGI, keys: true,
      notes: 'Four-voice electric-piano keys: a bright, quickly decaying pulse wave with tremolo, chorus echo and a little room.',
      p: {
        'poly.wave': 0.55, 'poly.detune': 0.1, 'poly.atk': 2, 'poly.dec': 900, 'poly.sus': 0.15, 'poly.rel': 450, 'poly.cut': 3500, 'poly.res': 0.1, 'poly.level': 1,
        'lfo2.rate': 4.5, 'lfo2.wave': 1,
        'ring.mix': 1, 'ring.level': 1,
        'delay.time': 0.025, 'delay.fb': 0.05, 'delay.wow': 0.6, 'delay.mix': 0.4,
        'verb.size': 0.5, 'verb.mix': 0.25, 'out.level': 1.1
      },
      c: [['poly.out', 'ring.a'], ['lfo2.uni', 'ring.b'], ['ring.out', 'delay.in'], ['delay.out', 'verb.inL'], ['verb.L', 'out.L'], ['verb.R', 'out.R']]
    },
    {
      name: 'ARP · Random Window', cat: DIGI,
      notes: 'Eight latched notes, but the ARP’s window only plays the last three added, in RANDOM order over three octaves; FM plucks through the gate.',
      p: {
        'clock.bpm': 132, 'clock.mult': 2,
        'arp.algo': 4, 'arp.win': 3, 'arp.oct': 3, 'arp.latch': 1, 'arp.gate': 0.4,
        'fmv.freq': 261.6, 'fmv.ratio': 2, 'fmv.index': 2.5, 'fmv.iAmt': 0.5,
        'func2.atk': 1, 'func2.rel': 200,
        'lpg.m1': 1, 'lpg.v1': 0.15, 'lpg.r1': 0.3,
        'delay.time': 0.341, 'delay.fb': 0.45, 'delay.mix': 0.3,
        'verb.mix': 0.25, 'out.level': 0.8
      },
      arp: [48, 55, 58, 60, 63, 65, 67, 70],
      c: [['arp.pitch', 'fmv.pitch'], ['arp.trig', 'func2.trig'], ['func2.env', 'fmv.idx'], ['arp.trig', 'lpg.ping1'], ['fmv.out', 'lpg.in1'],
        ['lpg.out1', 'delay.in'], ['delay.out', 'verb.inL'], ['verb.L', 'out.L'], ['verb.R', 'out.R']]
    },
    {
      name: 'LFO · Resolution Melody', cat: DIGI,
      notes: 'A slow saw LFO with RESOLUTION 8 becomes an 8-step staircase; scaled and quantized by the sequencer’s scale it plays a rising melody, with flop gaps.',
      p: {
        'clock.bpm': 100, 'clock.mult': 2,
        'lfo1.wave': 0, 'lfo1.rate': 0.4167, 'lfo1.res': 8, 'lfo1.flop': 0,
        'lfo2.wave': 0, 'lfo2.rate': 3.333, 'lfo2.flop': 64,
        'seq.quant': 2, 'seq.range': 2, 'seq.s1': 0, 'seq.s2': 0.14, 'seq.s3': 0.29, 'seq.s4': 0.43, 'seq.s5': 0.57, 'seq.s6': 0.71, 'seq.s7': 0.86, 'seq.s8': 1,
        'cplx.pfreq': 220, 'cplx.mshape': 0.4, 'cplx.mfreq': 440, 'cplx.mtrack': 1, 'cplx.fm': 0.25, 'cplx.timbre': 0.2,
        'lpg.m1': 1, 'lpg.v1': 0.2, 'lpg.r1': 0.3,
        'delay.time': 0.3, 'delay.fb': 0.4, 'delay.mix': 0.3,
        'verb.mix': 0.25, 'out.level': 0.8
      },
      c: [['clock.bar', 'lfo1.reset'], ['lfo1.uni', 'seq.addr'], ['seq.cv', 'cplx.pitch'], ['lfo2.sq', 'lpg.ping1'], ['cplx.out', 'lpg.in1'],
        ['lpg.out1', 'delay.in'], ['delay.out', 'verb.inL'], ['verb.L', 'out.L'], ['verb.R', 'out.R']]
    },
    {
      name: 'Uncertain Breakbeat', cat: DIGI,
      notes: 'Four different drum patterns; the uncertainty source picks which one plays each bar through the SQNCR’s PATTERN input.',
      p: {
        'clock.bpm': 168,
        'rand.chg': 0.7, 'rand.walk': 0.8,
        'util.a1': 0.49, 'util.o1': 0,
        'drum.drive': 0.45, 'drum.sd': 0.45, 'drum.snap': 0.7, 'drum.hd': 0.12, 'drum.kt': 0.4,
        'delay.time': 0.089, 'delay.fb': 0.25, 'delay.mix': 0.12,
        'verb.size': 0.4, 'verb.mix': 0.15, 'out.level': 0.85
      },
      sq: [
        { k: 'x.........x.....', s: '....x.......x...', h: 'x.x.x.x.x.x.x.x.' },
        { k: 'x.x.......x..x..', s: '....x..x.x..x...', h: 'x.x.x.x.x.x.x.x.' },
        { k: 'x.........xx....', s: '....x.o.o..ox..o', h: 'x.xxx.x.x.xxx.x.' },
        { k: 'x..x..x...x.....', s: '....X.....2.x.4.', h: '4.x.x.2.x.x.4.x.', c: '...............x' }
      ],
      c: [['clock.bar', 'rand.clk'], ['rand.step', 'util.in1'], ['util.out1', 'sqncr.pat'], ['drum.mix', 'delay.in'], ['delay.out', 'verb.inL'], ['verb.L', 'out.L'], ['verb.R', 'out.R']]
    },

    {
      name: 'SQNCR · Live Record Kit', cat: DIGI,
      notes: 'A recording template: only a kick is laid down and REC is armed at 1/16. Tap the pads or keys 1–6 to record snare, hats, claps, toms and bells into the loop.',
      p: { 'clock.bpm': 100, 'sqncr.rec': 1, 'sqncr.quant': 2, 'drum.drive': 0.25, 'verb.mix': 0.12, 'out.level': 1.1 },
      sq: { k: 'x...x...x...x...' },
      c: [['drum.mix', 'verb.inL'], ['verb.L', 'out.L'], ['verb.R', 'out.R']]
    },
    {
      name: 'Polymeter Kit 3·4·5·7·11·16', cat: DIGI,
      notes: 'Six tracks, six lengths: 3, 4, 5, 7, 11 and 16 steps. The full cycle takes 18,480 steps, about 41 minutes at this tempo.',
      p: { 'clock.bpm': 112, 'drum.morph': 0.5, 'drum.tt': 0.6, 'drum.drive': 0.3, 'delay.time': 0.134, 'delay.fb': 0.25, 'delay.mix': 0.15, 'out.level': 0.95 },
      sq: { k: 'x..', s: '...x', h: 'x.xx.', c: '....x..', t: 'x....x.x...', b: 'x.....o.........' },
      c: [['drum.mix', 'delay.in'], ['delay.out', 'out.L']]
    },
    {
      name: 'ARP · Four-Octave Lead', cat: DIGI,
      notes: 'A minor-seventh chord run up through four octaves by the ARP on the FM voice, each note opening its own index envelope.',
      p: {
        'clock.bpm': 126, 'clock.mult': 2,
        'arp.algo': 0, 'arp.oct': 4, 'arp.latch': 1, 'arp.gate': 0.7,
        'fmv.freq': 130.8, 'fmv.ratio': 1, 'fmv.index': 0.6, 'fmv.iAmt': 0.5, 'fmv.fb': 0.25,
        'func2.atk': 2, 'func2.rel': 220,
        'lpg.m1': 1, 'lpg.v1': 0.15, 'lpg.r1': 0.3,
        'delay.time': 0.357, 'delay.fb': 0.45, 'delay.mix': 0.3,
        'verb.mix': 0.25, 'out.level': 0.75
      },
      arp: [57, 60, 64, 67],
      c: [['arp.pitch', 'fmv.pitch'], ['arp.trig', 'func2.trig'], ['func2.env', 'fmv.idx'], ['arp.trig', 'lpg.ping1'], ['fmv.out', 'lpg.in1'],
        ['lpg.out1', 'delay.in'], ['delay.out', 'verb.inL'], ['verb.L', 'out.L'], ['verb.R', 'out.R']]
    },
    {
      name: 'Chip Drums & Bass', cat: DIGI,
      notes: 'A square-wave bass and the whole kit forced through a 5-bit, 11 kHz converter: a handheld console from another timeline.',
      p: {
        'clock.bpm': 150, 'clock.mult': 2,
        'seq.quant': 3, 'seq.range': 1, 'seq.s1': 0, 'seq.s2': 0.58, 'seq.s3': 0, 'seq.s4': 0.42, 'seq.s5': 0, 'seq.s6': 0.83, 'seq.s7': 0.58, 'seq.s8': 0.25,
        'cplx.pfreq': 55, 'cplx.mfreq': 55, 'cplx.mtrack': 1, 'cplx.mshape': 1,
        'func1.atk': 1, 'func1.rel': 110,
        'lpg.m1': 0, 'lpg.v1': 0,
        'mix.l1': 0.6, 'mix.l2': 0.65,
        'bits.bits': 5, 'bits.rate': 11025, 'bits.mix': 1,
        'out.level': 0.6
      },
      sq: { k: 'x...x...x..xx...', s: '....x.......x..x', h: 'x.x.x.x.x.x.x.x.' },
      c: [['seq.cv', 'cplx.pitch'], ['seq.trig', 'func1.trig'], ['func1.env', 'lpg.cv1'], ['cplx.mod', 'lpg.in1'], ['lpg.out1', 'mix.in1'], ['drum.mix', 'mix.in2'],
        ['mix.out', 'bits.in'], ['bits.out', 'out.L']]
    },
    {
      name: 'Shuffle House', cat: DIGI,
      notes: 'Heavy swing on a four-on-the-floor kit with open off-beat hats, and short organ-like FM stabs gated by the sequencer.',
      p: {
        'clock.bpm': 122, 'clock.swing': 32, 'clock.mult': 2,
        'drum.kt': 0.35, 'drum.kd': 0.45, 'drum.hd': 0.25, 'drum.hl': 0.5, 'drum.cl': 0.6,
        'seq.quant': 4, 'seq.range': 1, 'seq.s1': 0.58, 'seq.s2': 0.58, 'seq.s3': 0.5, 'seq.s4': 0.58, 'seq.s5': 0.42, 'seq.s6': 0.42, 'seq.s7': 0.5, 'seq.s8': 0.33,
        'seq.g1': 0, 'seq.g3': 1, 'seq.g4': 0, 'seq.g5': 0, 'seq.g7': 1, 'seq.g8': 0,
        'fmv.freq': 261.6, 'fmv.ratio': 2, 'fmv.index': 1.8, 'fmv.fb': 0.1,
        'func1.atk': 2, 'func1.rel': 140,
        'lpg.m1': 0, 'lpg.v1': 0.03,
        'mix.l1': 0.75, 'mix.l2': 0.6,
        'delay.time': 0.369, 'delay.fb': 0.35, 'delay.mix': 0.2,
        'verb.mix': 0.15, 'out.level': 1.6
      },
      sq: { k: 'x...x...x...x...', h: '..x...x...x...x.', c: '....x.......x...' },
      c: [['seq.cv', 'fmv.pitch'], ['seq.trig', 'func1.trig'], ['func1.env', 'lpg.cv1'], ['fmv.out', 'lpg.in1'], ['drum.mix', 'mix.in1'], ['lpg.out1', 'mix.in2'],
        ['mix.out', 'delay.in'], ['delay.out', 'verb.inL'], ['verb.L', 'out.L'], ['verb.R', 'out.R']]
    },
    {
      name: 'XOR Arpeggio', cat: DIGI,
      notes: 'An audio-rate LFO played in tune by the ARP (through the attenuverter for exact pitch), while the sequencer rewrites its XOR bits every beat.',
      p: {
        'clock.bpm': 120, 'clock.mult': 2,
        'arp.algo': 2, 'arp.latch': 1, 'arp.oct': 2, 'arp.gate': 0.6,
        'util.a1': 0.5,
        'lfo1.rate': 261.6, 'lfo1.wave': 1,
        'seq.s1': 0.0, 'seq.s2': 0.2, 'seq.s3': 0.33, 'seq.s4': 0.66, 'seq.s5': 0.1, 'seq.s6': 0.5, 'seq.s7': 0.8, 'seq.s8': 0.25, 'seq.div': 2,
        'filt.cut': 4000, 'filt.res': 0.2,
        'lpg.m1': 1, 'lpg.v1': 0.15, 'lpg.r1': 0.3,
        'delay.time': 0.375, 'delay.fb': 0.35, 'delay.mix': 0.25,
        'verb.mix': 0.2, 'out.level': 0.55
      },
      arp: [60, 63, 67, 70],
      c: [['arp.pitch', 'util.in1'], ['util.out1', 'lfo1.rate'], ['seq.raw', 'lfo1.xor'], ['lfo1.bi', 'filt.in'], ['filt.lp', 'lpg.in1'], ['arp.trig', 'lpg.ping1'],
        ['lpg.out1', 'delay.in'], ['delay.out', 'verb.inL'], ['verb.L', 'out.L'], ['verb.R', 'out.R']]
    },

    {
      name: 'SQNCR · Song Mode', cat: DIGI,
      notes: 'A four-part song: the sequential voltage source, clocked once per bar, steps the SQNCR’s PATTERN input through intro, verse, chorus and break.',
      p: {
        'clock.bpm': 120,
        'seq.steps': 4, 'seq.quant': 0, 'seq.range': 0, 'seq.s1': 0, 'seq.s2': 0.13, 'seq.s3': 0.26, 'seq.s4': 0.38,
        'drum.drive': 0.3, 'drum.morph': 0.6, 'drum.bl': 0.5,
        'verb.mix': 0.15, 'out.level': 1.33
      },
      sq: [
        { k: 'x.......x.......', h: '..x...x...x...x.' },
        { k: 'x...x...x...x...', s: '....x.......x...', h: 'x.x.x.x.x.x.x.x.' },
        { k: 'x...x...x..xx...', s: '....X.......X..o', h: 'x.xxx.xxx.xxx.x.', c: '....x.......x...', b: 'x..x..x...x.x...' },
        { k: 'x...............', s: '2.2.2.2.4.4.4.44', h: '....x.......x...' }
      ],
      c: [['clock.bar', 'seq.clk'], ['seq.raw', 'sqncr.pat'], ['drum.mix', 'verb.inL'], ['verb.L', 'out.L'], ['verb.R', 'out.R']]
    },
    {
      name: 'MONO FM Velocity Keys · play me', cat: DIGI, keys: true,
      notes: 'Play softly for a round tone, harder for a brassy one: key velocity drives the MONO FM modulation index.',
      p: {
        'fmv.freq': 261.6, 'fmv.ratio': 2, 'fmv.index': 0.4, 'fmv.iAmt': 0.6, 'fmv.fb': 0.15,
        'func1.atk': 3, 'func1.dec': 700, 'func1.sus': 0.4, 'func1.rel': 400,
        'lpg.m1': 1, 'lpg.r1': 0.2, 'lpg.v1': 0.15,
        'delay.time': 0.38, 'delay.fb': 0.3, 'delay.mix': 0.2,
        'verb.mix': 0.2, 'out.level': 0.64
      },
      c: [['touch.vel', 'fmv.idx'], ['func1.env', 'lpg.cv1'], ['fmv.out', 'lpg.in1'], ['lpg.out1', 'delay.in'], ['delay.out', 'verb.inL'], ['verb.L', 'out.L'], ['verb.R', 'out.R']]
    },
    {
      name: 'LFO 2 · XOR Organ', cat: DIGI,
      notes: 'LFO 2 as an audio oscillator played in tune by the sequencer; a slow saw on its XOR input keeps rewriting the organ’s waveform.',
      p: {
        'clock.bpm': 96, 'clock.mult': 1,
        'seq.quant': 2, 'seq.range': 1, 'seq.s1': 0, 'seq.s2': 0.29, 'seq.s3': 0.58, 'seq.s4': 0.42, 'seq.s5': 0.17, 'seq.s6': 0.71, 'seq.s7': 0.58, 'seq.s8': 0.29,
        'util.a1': 0.5,
        'lfo2.rate': 130.8, 'lfo2.wave': 1,
        'lfo1.wave': 0, 'lfo1.rate': 0.05,
        'func1.atk': 15, 'func1.dec': 300, 'func1.sus': 0.6, 'func1.rel': 250,
        'lpg.m1': 0, 'lpg.v1': 0.05,
        'filt.cut': 3200, 'filt.res': 0.2,
        'delay.time': 0.31, 'delay.fb': 0.35, 'delay.mix': 0.25,
        'verb.mix': 0.25, 'out.level': 0.85
      },
      c: [['seq.cv', 'util.in1'], ['util.out1', 'lfo2.rate'], ['lfo1.uni', 'lfo2.xor'], ['lfo2.bi', 'filt.in'], ['filt.lp', 'lpg.in1'], ['seq.gate', 'func1.gate'], ['func1.env', 'lpg.cv1'],
        ['lpg.out1', 'delay.in'], ['delay.out', 'verb.inL'], ['verb.L', 'out.L'], ['verb.R', 'out.R']]
    },
    {
      name: 'POLY · Wide Shimmer · play me', cat: DIGI, keys: true,
      notes: 'POLY transposed up an octave; the mixer’s inverted output feeds the reverb’s right input, so the pad spreads wide around you.',
      p: {
        'poly.trans': 12, 'poly.wave': 0.2, 'poly.detune': 0.6, 'poly.atk': 300, 'poly.dec': 1500, 'poly.sus': 0.7, 'poly.rel': 2000, 'poly.cut': 3500, 'poly.res': 0.15, 'poly.level': 1,
        'mix.l1': 1, 'mix.master': 1,
        'delay.time': 0.43, 'delay.fb': 0.45, 'delay.wow': 0.35, 'delay.mix': 0.5,
        'verb.size': 0.9, 'verb.decay': 0.75, 'verb.mix': 0.5, 'out.level': 3
      },
      c: [['poly.out', 'mix.in1'], ['mix.out', 'delay.in'], ['delay.out', 'verb.inL'], ['mix.inv', 'verb.inR'], ['verb.L', 'out.L'], ['verb.R', 'out.R']]
    },

    // ═══════════════════════════════ NOISE & EXPERIMENTAL ═══════════════════════════════
    {
      name: 'Xorshift Choir', cat: NOISE,
      notes: 'The DIGI noise is a 16-bit xorshift with a short cycle — at audio rates it sings. Resonant filters pick out a slow chord.',
      p: {
        'clock.bpm': 50, 'clock.mult': 0,
        'noise.rate': 9000,
        'seq.div': 2, 'seq.quant': 2, 'seq.range': 1.5, 'seq.slew': 0.5,
        'filt.cut': 440, 'filt.res': 0.95,
        'lpg.o1': 0.5, 'lpg.a1': 0.5, 'lpg.m1': 2, 'lpg.r1': 0.6,
        'lfo1.wave': 3, 'lfo1.rate': 0.3,
        'mix.l1': 0.9, 'mix.l2': 0.4,
        'verb.size': 0.9, 'verb.decay': 0.75, 'verb.mix': 0.45, 'out.level': 0.47
      },
      c: [['noise.digi', 'filt.in'], ['seq.cv', 'filt.voct'], ['filt.bp', 'mix.in1'], ['noise.digi', 'lpg.in1'], ['lfo1.uni', 'lpg.cv1'], ['lpg.out1', 'mix.in2'],
        ['mix.out', 'verb.inL'], ['verb.L', 'out.L'], ['verb.R', 'out.R']]
    },
    {
      name: 'Feedback Cathedral', cat: NOISE,
      notes: 'Tape echo past unity gain: the soft-saturating loop sustains forever without clipping; a slow folder drone feeds it.',
      p: {
        'cplx.pfreq': 110, 'cplx.mfreq': 0.21, 'cplx.fm': 0.2, 'cplx.timbre': 0.25, 'cplx.tAmt': 0.5,
        'lfo1.rate': 0.05, 'lfo1.wave': 3,
        'lpg.o1': 0.25, 'lpg.a1': 0.45, 'lpg.m1': 1,
        'delay.time': 1.7, 'delay.fb': 1.04, 'delay.tone': 0.35, 'delay.wow': 0.45, 'delay.mix': 0.55,
        'verb.size': 1, 'verb.decay': 0.9, 'verb.damp': 0.6, 'verb.mix': 0.55, 'out.level': 1.62
      },
      c: [['lfo1.uni', 'cplx.timb'], ['lfo1.uni', 'lpg.cv1'], ['cplx.out', 'lpg.in1'], ['lpg.out1', 'delay.in'],
        ['delay.out', 'verb.inL'], ['verb.L', 'out.L'], ['verb.R', 'out.R']]
    },
    {
      name: 'Metal Rain', cat: NOISE,
      notes: 'Six-square hats and cowbells in 64th ratchets, ring-modulated against a slowly wandering carrier.',
      p: {
        'clock.bpm': 92,
        'drum.ht': 0.75, 'drum.hd': 0.35, 'drum.hl': 0.8, 'drum.morph': 1, 'drum.bt': 0.7, 'drum.bd': 0.5, 'drum.bl': 0.6, 'drum.kl': 0, 'drum.sl': 0,
        'ring.freq': 140, 'ring.mix': 0.4,
        'lfo1.wave': 3, 'lfo1.rate': 0.1,
        'mix.l1': 1, 'mix.l2': 1, 'mix.master': 1.3,
        'verb.size': 0.7, 'verb.decay': 0.6, 'verb.mix': 0.45, 'out.level': 2.0
      },
      sq: { h: '4.2.4..34.2.4.d4', b: '..x2..4..x...3..', c: '.......x.......' },
      c: [['drum.mix', 'ring.a'], ['lfo1.bi', 'ring.pitch'], ['drum.mix', 'mix.in1'], ['ring.out', 'mix.in2'], ['mix.out', 'verb.inL'], ['verb.L', 'out.L'], ['verb.R', 'out.R']]
    },
    {
      name: 'Crackle Field', cat: NOISE,
      notes: 'Crackle impulses ring a high-emphasis gate and a resonant filter; the uncertainty source keeps nudging the tuning.',
      p: {
        'noise.dens': 85,
        'filt.cut': 1400, 'filt.res': 0.97, 'filt.amt': 0.8,
        'rand.flux': 0.25,
        'lpg.m1': 2, 'lpg.r1': 0.95, 'lpg.v1': 0.2,
        'mix.l1': 0.6, 'mix.l2': 0.8,
        'delay.time': 0.75, 'delay.fb': 0.5, 'delay.mix': 0.35,
        'verb.mix': 0.4, 'out.level': 1.51
      },
      c: [['noise.crack', 'filt.in'], ['rand.flux', 'filt.cv'], ['filt.bp', 'mix.in1'], ['noise.crack', 'lpg.in1'], ['noise.crack', 'lpg.ping1'],
        ['lpg.out1', 'mix.in2'], ['mix.out', 'delay.in'], ['delay.out', 'verb.inL'], ['verb.L', 'out.L'], ['verb.R', 'out.R']]
    },
    {
      name: 'Shortwave Numbers', cat: NOISE,
      notes: 'Tuning across a dead band: filtered noise and a lone sine beacon drift with smooth random, ring-modulated and crushed like a distant AM transmitter.',
      p: {
        'clock.bpm': 60,
        'filt.cut': 1300, 'filt.res': 0.8, 'filt.amt': 0.5,
        'rand.flux': 0.2,
        'cplx.pfreq': 880,
        'lpg.o1': 0.2, 'lpg.a1': 0.8, 'lpg.m1': 0, 'lpg.v1': 0.1,
        'ring.freq': 1.3, 'ring.mix': 1, 'ring.level': 1,
        'mix.l1': 0.8, 'mix.l2': 0.5,
        'bits.bits': 7, 'bits.rate': 6000, 'bits.mix': 0.7,
        'verb.size': 0.5, 'verb.mix': 0.25, 'out.level': 0.9
      },
      c: [['noise.white', 'filt.in'], ['rand.flux', 'filt.cv'], ['filt.bp', 'ring.a'], ['ring.out', 'mix.in1'], ['cplx.sine', 'lpg.in1'], ['rand.gate', 'lpg.cv1'],
        ['lpg.out1', 'mix.in2'], ['mix.out', 'bits.in'], ['bits.out', 'verb.inL'], ['verb.L', 'out.L'], ['verb.R', 'out.R']]
    },
    {
      name: 'Geiger Counter', cat: NOISE,
      notes: 'Irregular crackle clicks, each one striking a tuned drum at a random pitch, with high-emphasis gates ringing in the dark.',
      p: {
        'noise.dens': 9,
        'drum.tt': 0.6, 'drum.td': 0.2, 'drum.tl': 0.8, 'drum.kl': 0, 'drum.sl': 0, 'drum.hl': 0, 'drum.cl': 0, 'drum.bl': 0,
        'lpg.m1': 2, 'lpg.r1': 0.9, 'lpg.v1': 0.1,
        'mix.l1': 0.6, 'mix.l2': 0.8,
        'delay.time': 0.21, 'delay.fb': 0.3, 'delay.mix': 0.2,
        'verb.mix': 0.35, 'out.level': 1.6
      },
      c: [['noise.crack', 'drum.t5'], ['rand.flux', 'drum.pitch'], ['noise.crack', 'lpg.in1'], ['noise.crack', 'lpg.ping1'],
        ['lpg.out1', 'mix.in1'], ['drum.tom', 'mix.in2'], ['mix.out', 'delay.in'], ['delay.out', 'verb.inL'], ['verb.L', 'out.L'], ['verb.R', 'out.R']]
    },
    {
      name: 'Bit Rot Drone', cat: NOISE,
      notes: 'A folded drone fed into the lo-fi stage whose sample rate is dragged down and up by a slow LFO: the aliasing becomes the melody.',
      p: {
        'cplx.pfreq': 82.4, 'cplx.mfreq': 0.8, 'cplx.fm': 0.25, 'cplx.timbre': 0.4,
        'lfo1.wave': 1, 'lfo1.rate': 0.04,
        'lfo2.wave': 3, 'lfo2.rate': 0.3,
        'bits.bits': 5, 'bits.rate': 3000, 'bits.mix': 0.85,
        'filt.cut': 5000, 'filt.res': 0.3,
        'delay.time': 0.9, 'delay.fb': 0.4, 'delay.mix': 0.3,
        'verb.size': 0.8, 'verb.mix': 0.35, 'out.level': 0.6
      },
      c: [['lfo2.uni', 'cplx.timb'], ['cplx.out', 'bits.in'], ['lfo1.bi', 'bits.rate'], ['bits.out', 'filt.in'], ['filt.lp', 'delay.in'],
        ['delay.out', 'verb.inL'], ['verb.L', 'out.L'], ['verb.R', 'out.R']]
    },
    {
      name: 'Insect Swarm', cat: NOISE,
      notes: 'Two audio-rate 8-bit LFOs with drifting XOR bits buzz against each other through a wandering band-pass, like a cloud of insects passing by.',
      p: {
        'lfo1.rate': 180, 'lfo1.wave': 1, 'lfo1.flop': 0, 'lfo1.thres': 150, 'lfo1.tmode': 0,
        'lfo2.rate': 0.35, 'lfo2.wave': 2,
        'rand.flux': 3,
        'ring.freq': 233, 'ring.mix': 0.4, 'ring.level': 1,
        'filt.cut': 2200, 'filt.res': 0.75, 'filt.amt': 0.7,
        'lpg.o1': 0.75, 'lpg.a1': 0.25, 'lpg.m1': 1,
        'verb.size': 0.7, 'verb.mix': 0.35, 'out.level': 1.2
      },
      c: [['rand.flux', 'lfo1.xor'], ['lfo2.bi', 'lfo1.rate'], ['lfo1.bi', 'ring.a'], ['ring.out', 'filt.in'], ['lfo2.uni', 'filt.cv'], ['filt.bp', 'lpg.in1'],
        ['rand.flux', 'lpg.cv1'], ['lpg.out1', 'verb.inL'], ['verb.L', 'out.L'], ['verb.R', 'out.R']]
    },
    {
      name: 'Cross-Feedback Network', cat: NOISE,
      notes: 'The echo’s wet signal frequency-modulates the oscillator that feeds it, and its envelope opens the folder: a self-playing feedback organism that never clips.',
      p: {
        'cplx.pfreq': 146.8, 'cplx.mfreq': 0.6, 'cplx.fm': 0.15, 'cplx.fmx': 0.45, 'cplx.timbre': 0.2,
        'fold.gain': 0.3, 'fold.amt': 0.7,
        'slew.rise': 20, 'slew.fall': 900,
        'lpg.o1': 0.35, 'lpg.a1': 0.6, 'lpg.m1': 1, 'lpg.r1': 0.5,
        'rand.flux': 0.4,
        'delay.time': 0.43, 'delay.fb': 0.82, 'delay.tone': 0.45, 'delay.wow': 0.4, 'delay.mix': 0.5,
        'verb.size': 0.75, 'verb.mix': 0.35, 'out.level': 0.7
      },
      c: [['cplx.out', 'fold.in'], ['fold.out', 'lpg.in1'], ['rand.flux', 'lpg.cv1'], ['lpg.out1', 'delay.in'], ['delay.wet', 'cplx.fm'],
        ['delay.wet', 'slew.in'], ['slew.env', 'fold.cv'], ['delay.out', 'verb.inL'], ['verb.L', 'out.L'], ['verb.R', 'out.R']]
    },

    {
      name: 'Dial-Up Handshake', cat: NOISE,
      notes: 'Modem negotiation: pure tones hopping at random, a ring-modulated carrier and bursts of white noise switched by a flopped LFO, all through a phone-line converter.',
      p: {
        'lfo1.wave': 2, 'lfo1.rate': 7,
        'util.a1': 1, 'util.o1': 0.5,
        'fmv.freq': 600, 'fmv.ratio': 1, 'fmv.index': 0, 'fmv.snap': 1,
        'ring.freq': 2100, 'ring.mix': 0.5, 'ring.level': 1,
        'lfo2.rate': 3, 'lfo2.wave': 0, 'lfo2.flop': 34,
        'lpg.m2': 0, 'lpg.v2': 0,
        'mix.l1': 0.6, 'mix.l2': 0.35,
        'bits.bits': 8, 'bits.rate': 8000, 'bits.mix': 1,
        'filt.cut': 3400, 'filt.res': 0.1, 'out.level': 1.01
      },
      c: [['lfo1.uni', 'util.in1'], ['util.out1', 'fmv.pitch'], ['fmv.out', 'ring.a'], ['ring.out', 'mix.in1'], ['noise.white', 'lpg.in2'], ['lfo2.uni', 'lpg.cv2'],
        ['lpg.out2', 'mix.in2'], ['mix.out', 'bits.in'], ['bits.out', 'filt.in'], ['filt.lp', 'out.L']]
    },
    {
      name: 'Rain on Corrugated Roof', cat: NOISE,
      notes: 'Dense crackle as rain, hissing through a high-pass, with some drops ringing the metal of a cowbell tuned high.',
      p: {
        'noise.dens': 420,
        'filt.cut': 2800, 'filt.res': 0.3,
        'drum.morph': 0.8, 'drum.bt': 0.95, 'drum.bd': 0.08, 'drum.bl': 0.4, 'drum.kl': 0, 'drum.sl': 0, 'drum.hl': 0, 'drum.cl': 0, 'drum.tl': 0,
        'mix.l1': 0.7, 'mix.l2': 0.5,
        'verb.size': 0.6, 'verb.mix': 0.35, 'out.level': 1
      },
      c: [['noise.crack', 'filt.in'], ['filt.hp', 'mix.in1'], ['noise.crack', 'drum.t6'], ['drum.bell', 'mix.in2'], ['mix.out', 'verb.inL'], ['verb.L', 'out.L'], ['verb.R', 'out.R']]
    },
    {
      name: 'Subway Brakes', cat: NOISE,
      notes: 'Rumble of a tunnel under a high-resonance band-pass that screeches whenever a random brake envelope fires.',
      p: {
        'clock.bpm': 80,
        'rand.gprob': 0.25,
        'func2.atk': 300, 'func2.dec': 10, 'func2.rel': 1800, 'func2.hold': 400,
        'filt.cut': 1800, 'filt.res': 0.96, 'filt.amt': 0.4,
        'lpg.o2': 0.3, 'lpg.a2': 0, 'lpg.m2': 2, 'lpg.r2': 0.3,
        'mix.l1': 0.35, 'mix.l2': 0.9,
        'verb.size': 0.75, 'verb.mix': 0.35, 'out.level': 0.8
      },
      c: [['rand.gate', 'func2.trig'], ['noise.white', 'filt.in'], ['func2.env', 'filt.cv'], ['filt.bp', 'mix.in1'], ['noise.pink', 'lpg.in2'], ['lpg.out2', 'mix.in2'],
        ['mix.out', 'verb.inL'], ['verb.L', 'out.L'], ['verb.R', 'out.R']]
    },
    {
      name: 'Glass Harmonica', cat: NOISE,
      notes: 'High, glassy FM tones glide slowly through a major scale and ring on in a bright, long echo, like wet fingers on spinning glass.',
      p: {
        'clock.bpm': 72, 'clock.mult': 1,
        'seq.div': 4, 'seq.quant': 2, 'seq.range': 1, 'seq.slew': 0.5,
        'fmv.freq': 880, 'fmv.ratio': 2, 'fmv.index': 0.3,
        'lfo2.rate': 0.15, 'lfo2.wave': 1,
        'lpg.o1': 0.5, 'lpg.a1': 0.4, 'lpg.m1': 1,
        'delay.time': 0.8, 'delay.fb': 0.8, 'delay.tone': 0.9, 'delay.mix': 0.4,
        'verb.size': 1, 'verb.decay': 0.85, 'verb.mix': 0.5, 'out.level': 0.6
      },
      c: [['seq.cv', 'fmv.pitch'], ['fmv.out', 'lpg.in1'], ['lfo2.uni', 'lpg.cv1'], ['lpg.out1', 'delay.in'], ['delay.out', 'verb.inL'], ['verb.L', 'out.L'], ['verb.R', 'out.R']]
    },
    {
      name: 'Pájaros Digitales', cat: NOISE,
      notes: 'Digital birds: quick upward FM chirps fired at random, over insects made from pitched digital noise, in an open space.',
      p: {
        'clock.bpm': 120, 'clock.mult': 3,
        'rand.gprob': 0.18,
        'func2.atk': 25, 'func2.dec': 10, 'func2.rel': 70,
        'util.a1': 0.9,
        'fmv.freq': 1700, 'fmv.ratio': 2, 'fmv.index': 0.8,
        'lpg.m1': 1, 'lpg.v1': 0.05, 'lpg.r1': 0.2,
        'noise.rate': 3000,
        'filt.cut': 5000, 'filt.res': 0.85, 'filt.amt': 0.4,
        'lfo1.wave': 2, 'lfo1.rate': 0.5,
        'mix.l1': 0.8, 'mix.l2': 0.25,
        'verb.size': 0.8, 'verb.mix': 0.4, 'out.level': 1.65
      },
      c: [['clock.mult', 'rand.clk'], ['rand.gate', 'func2.trig'], ['func2.env', 'util.in1'], ['util.out1', 'fmv.pitch'], ['rand.gate', 'lpg.ping1'], ['fmv.out', 'lpg.in1'],
        ['noise.digi', 'filt.in'], ['lfo1.bi', 'filt.cv'], ['lpg.out1', 'mix.in1'], ['filt.bp', 'mix.in2'], ['mix.out', 'verb.inL'], ['verb.L', 'out.L'], ['verb.R', 'out.R']]
    },
    {
      name: 'Power Station Hum', cat: NOISE,
      notes: 'A 60 Hz transformer buzz folded into harmonics, slowly breathing, with occasional high-voltage arcs ringing a resonant gate.',
      p: {
        'cplx.pfreq': 60, 'cplx.mfreq': 120, 'cplx.mtrack': 1, 'cplx.fm': 0.1, 'cplx.timbre': 0.35, 'cplx.tAmt': 0.3,
        'lfo1.wave': 3, 'lfo1.rate': 0.1,
        'lpg.o1': 0.55, 'lpg.a1': 0, 'lpg.m1': 2, 'lpg.r1': 0.2,
        'noise.dens': 4,
        'lpg.m2': 2, 'lpg.r2': 0.92, 'lpg.v2': 0.15,
        'mix.l1': 0.7, 'mix.l2': 0.8,
        'verb.size': 0.45, 'verb.mix': 0.25, 'out.level': 0.5
      },
      c: [['lfo1.uni', 'cplx.timb'], ['cplx.out', 'lpg.in1'], ['noise.crack', 'lpg.in2'], ['noise.crack', 'lpg.ping2'], ['lpg.out1', 'mix.in1'], ['lpg.out2', 'mix.in2'],
        ['mix.out', 'verb.inL'], ['verb.L', 'out.L'], ['verb.R', 'out.R']]
    },

    {
      name: 'Crackle-Following Wind', cat: NOISE,
      notes: 'A SLEW envelope follower listens to sparse crackle and turns each burst into a gust that sweeps a resonant filter on pink noise.',
      p: {
        'noise.dens': 8,
        'slew.rise': 3, 'slew.fall': 900,
        'filt.cut': 500, 'filt.res': 0.85, 'filt.amt': 0.9,
        'mix.l1': 0.9, 'mix.l2': 0.2,
        'verb.size': 0.85, 'verb.decay': 0.7, 'verb.mix': 0.4, 'out.level': 0.96
      },
      c: [['noise.crack', 'slew.in'], ['slew.env', 'filt.cv'], ['noise.pink', 'filt.in'], ['filt.bp', 'mix.in1'], ['noise.crack', 'mix.in2'],
        ['mix.out', 'verb.inL'], ['verb.L', 'out.L'], ['verb.R', 'out.R']]
    },
    {
      name: 'Random Stutter Glitch', cat: NOISE,
      notes: 'Random gates hold the SQNCR’s LOOP input, so the beat suddenly stutters on whatever step it was on, then lets go; crushed for grit.',
      p: {
        'clock.bpm': 132, 'clock.mult': 2,
        'rand.gprob': 0.22,
        'drum.drive': 0.6, 'drum.hd': 0.1, 'drum.sd': 0.35,
        'bits.bits': 7, 'bits.rate': 14000, 'bits.mix': 0.6,
        'delay.time': 0.11, 'delay.fb': 0.3, 'delay.mix': 0.15, 'out.level': 0.8
      },
      sq: { k: 'x..x..x...x..x..', s: '....x.......x..o', h: 'x.xxx.x2x.xxx.x4', c: '..........x.....', b: '.......x......x.' },
      c: [['clock.mult', 'rand.clk'], ['rand.gate', 'sqncr.loop'], ['drum.mix', 'bits.in'], ['bits.out', 'delay.in'], ['delay.out', 'out.L']]
    },
    {
      name: 'Rubber Clock', cat: NOISE,
      notes: 'The CLOCK follows an external pulse from an LFO whose own rate is swept by a second LFO: the whole kit speeds up and slows down like stretched tape.',
      p: {
        'lfo1.rate': 7, 'lfo1.wave': 0,
        'lfo2.rate': 0.08, 'lfo2.wave': 1,
        'util.a1': 0.6,
        'drum.drive': 0.4, 'drum.morph': 0.8, 'drum.bl': 0.5,
        'bits.bits': 9, 'bits.rate': 20000, 'bits.mix': 0.4,
        'delay.time': 0.2, 'delay.fb': 0.3, 'delay.mix': 0.2,
        'verb.mix': 0.15, 'out.level': 1.2
      },
      sq: { k: 'x...x...x...x...', s: '....x.......x...', h: 'x.x.x.x.x.x.x.x.', b: '..x.....x.x.....' },
      c: [['lfo2.bi', 'util.in1'], ['util.out1', 'lfo1.rate'], ['lfo1.sq', 'clock.ext'], ['drum.mix', 'bits.in'], ['bits.out', 'delay.in'],
        ['delay.out', 'verb.inL'], ['verb.L', 'out.L'], ['verb.R', 'out.R']]
    },
    {
      name: 'Generative Metal Kit', cat: NOISE,
      notes: 'No drum pattern at all: an LFO, random gates, a stepped sequence and crackle each trigger a different drum voice, the sequence also tuning the tom.',
      p: {
        'clock.bpm': 100, 'clock.mult': 2,
        'lfo1.rate': 1.7, 'lfo2.rate': 5.3, 'lfo2.wave': 0,
        'rand.gprob': 0.4,
        'seq.quant': 6, 'seq.range': 1, 'seq.dir': 3,
        'noise.dens': 3,
        'drum.morph': 1, 'drum.bt': 0.7, 'drum.ht': 0.9, 'drum.hd': 0.12, 'drum.tt': 0.45, 'drum.td': 0.3, 'drum.drive': 0.4,
        'ring.freq': 180, 'ring.mix': 0.5,
        'mix.l1': 0.8, 'mix.l2': 0.4,
        'verb.size': 0.6, 'verb.mix': 0.3, 'out.level': 1.21
      },
      c: [['lfo1.eoc', 'drum.t1'], ['rand.gate', 'drum.t2'], ['lfo2.sq', 'drum.t3'], ['seq.trig', 'drum.t5'], ['seq.cv', 'drum.pitch'], ['noise.crack', 'drum.t6'],
        ['drum.mix', 'mix.in1'], ['drum.mix', 'ring.a'], ['ring.out', 'mix.in2'], ['mix.out', 'verb.inL'], ['verb.L', 'out.L'], ['verb.R', 'out.R']]
    },

    {
      name: 'Init · Keys Voice', cat: NOISE, keys: true,
      notes: 'Starting point: touch plate → complex oscillator → low pass gate opened by function 1. Everything else is free to patch.',
      p: { 'cplx.pfreq': 261.6, 'func1.atk': 5, 'func1.dec': 300, 'func1.sus': 0.6, 'func1.rel': 400, 'lpg.m1': 1, 'out.level': 0.28 },
      c: [['cplx.out', 'lpg.in1'], ['func1.env', 'lpg.cv1'], ['lpg.out1', 'out.L']]
    }
  ];

  root.MASTER_PRESETS = P;
})(typeof globalThis !== 'undefined' ? globalThis : this);
