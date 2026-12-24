// The original score. Notes only: orchestra.js plays them with real recorded instruments.
// Pitches are semitones above the piece's home note, in minor; major pieces are translated by MAJ. Lengths are in beats.
const SCORE = (() => {
  // ---- the hero theme (Roby and Stephen): a leap up, a sigh, a higher leap ----
  const THEME = [[0, 1.5], [7, .5], [7, 2], [8, 1], [7, .5], [5, .5], [7, 2], [0, 1.5], [7, .5], [10, 2], [8, 1], [7, 1], [3, 1], [5, 1], [3, 1.5], [10, .5], [10, 1.5], [12, .5], [13, 1], [12, .5], [10, .5], [12, 2], [5, 1], [8, 1], [12, 1], [15, 1], [14, 2], [11, 1], [7, 1]];
  const THEME_CH = ['i', 'iv', 'III', 'VI', 'III', 'bII', 'iv', 'V'];
  const SOAR = [[15, 3], [14, 1], [17, 2], [14, 1], [10, 1], [15, 1.5], [14, .5], [12, 2], [19, 4], [20, 2], [19, 1], [17, 1], [17, 1.5], [15, .5], [14, 1], [10, 1], [15, 2], [19, 2], [19, 2], [17, 1], [14, 1]];
  const SOAR_CH = ['VI', 'VII', 'i', 'i', 'VI', 'VII', 'III', 'V'];
  // ---- every planet and boss has its own idea ----
  const MARS = [[0, .5], [0, .5], [3, 1], [0, .5], [7, 1.5], [6, .5], [6, .5], [5, 1], [3, 2], [0, .5], [0, .5], [3, 1], [5, .5], [8, 1.5], [7, 3], [3, .5], [5, .5], [8, .5], [8, .5], [10, 1], [8, .5], [12, 1.5], [11, .5], [11, .5], [8, 1], [7, 2], [5, 1], [8, 1], [11, 1], [14, 1], [12, 4]];
  const MARS_CH = ['i', 'bII', 'i', 'VI', 'iv', 'V', 'iv', 'i'];
  const MERC = [[12, 1], [10, .5], [7, .5], [8, 1], [7, .5], [3, .5], [5, 1.5], [3, .5], [2, 1], [-2, 1], [0, 1], [3, .5], [7, .5], [12, 1], [14, .5], [15, .5], [14, 3], [11, 1], [12, 1], [15, .5], [12, .5], [8, 1], [12, .5], [8, .5], [10, 1], [14, .5], [10, .5], [5, 1], [10, .5], [5, .5], [8, 1], [7, 1], [5, 1], [3, 1], [2, 2], [7, 2]];
  const MERC_CH = ['i', 'VII', 'i', 'V', 'VI', 'VII', 'iv', 'V'];
  const PLUT = [[0, 3], [1, 1], [0, 2], [-4, 2], [0, 3], [3, 1], [7, 4], [8, 3], [7, 1], [6, 2], [3, 2], [5, 2], [1, 2], [2, 4]];
  const PLUT_CH = ['i', 'VI', 'i', 'III', 'VI', 'biii', 'bII', 'V'];
  const PREZ = [[0, .5], [null, .5], [1, .5], [0, .5], [6, 1], [5, .5], [3, .5], [1, .5], [null, .5], [3, .5], [1, .5], [0, 2], [0, .5], [null, .5], [1, .5], [0, .5], [7, 1], [6, .5], [3, .5], [8, .5], [7, .5], [6, .5], [5, .5], [4, 2], [12, .5], [null, .5], [11, .5], [10, .5], [9, .5], [8, .5], [7, .5], [6, .5], [5, 1], [8, 1], [1, 2], [0, .5], [3, .5], [6, .5], [9, .5], [12, .5], [9, .5], [6, .5], [3, .5], [7, 2], [11, 2]];
  const PREZ_CH = ['i', 'bII', 'i', 'V', 'i', 'bII', 'dim', 'V'];
  const DOT = [[0, .25], [0, .25], [0, .5], [7, .5], [6, .5], [0, .25], [0, .25], [0, .5], [3, 1], [1, .25], [1, .25], [1, .5], [8, .5], [7, .5], [6, 1], [5, 1], [0, .25], [0, .25], [0, .5], [7, .5], [6, .5], [12, 1], [11, 1], [8, .5], [8, .5], [7, .5], [7, .5], [6, .5], [5, .5], [3, .5], [1, .5]];
  const DOT_CH = ['i', 'bII', 'i', 'V'];
  const OCTO = [[0, 2], [6, 1], [5, 1], [3, .5], [1, .5], [0, 1], [-1, 2], [1, 2], [7, 1], [8, 1], [6, 1.5], [5, .5], [3, 2], [12, 1], [11, 1], [10, 1], [9, 1], [8, 1], [6, 1], [5, 1], [3, 1], [1, 1.5], [3, .5], [5, 1], [8, 1], [7, 2], [11, 2]];
  const OCTO_CH = ['i', 'V', 'bII', 'iv', 'dim', 'iv', 'bII', 'V'];
  // the Evil Genius takes the hero theme and turns it upside down
  const GENI = [[0, 1.5], [-5, .5], [-5, 2], [-4, 1], [-5, .5], [-7, .5], [-5, 2], [0, 1.5], [6, .5], [6, 2], [8, 1], [7, 1], [3, 1], [1, 1], [12, 1.5], [7, .5], [7, 1.5], [6, .5], [8, 1], [7, .5], [3, .5], [1, 2], [0, 1], [3, 1], [6, 1], [9, 1], [11, 2], [8, 1], [7, 1]];
  const GENI_CH = ['i', 'VI', 'dim', 'bII', 'i', 'bII', 'dim', 'V'];

  // a section: s(chords, options). Layers name an instrument group or pattern; dyn is 0 to 1; up lifts everything by semitones.
  const s = (ch, o) => ({ ch, dyn: 0.7, up: 0, ...o });
  const P = {};
  const piece = (name, bpm, home, secs, o = {}) => { P[name] = { name, bpm, home, secs, loop: true, ...o }; };

  // The news: bright brass fanfare, then the launch
  piece('news', 126, 62, [
    s(['i', 'VII', 'VI', 'VII'], { fan: 1, ost: 'run', perc: 'march', dyn: .7 }), s(THEME_CH, { mel: [['trumpets', THEME, 0]], pad: 'strings', ost: 'run', low: 'pulse', perc: 'march', dyn: .75 }),
    s(SOAR_CH, { mel: [['violins', SOAR, 12], ['horns', SOAR, 0]], pad: 'strings', brass: 'long', ost: 'run', low: 'pulse', perc: 'march', roll: 1, dyn: .85 })], { major: true });
  piece('launch', 144, 62, [
    s(['i', 'i', 'VI', 'VII'], { ost: 'drive', low: 'gallop', perc: 'war', brass: 'stab', roll: 1, dyn: .8 }), s(THEME_CH, { mel: [['horns', THEME, 0], ['trumpets', THEME, 12]], choir: 1, ost: 'drive', low: 'gallop', perc: 'war', brass: 'long', dyn: 1, roll: 1 }), s(SOAR_CH, { mel: [['violins', SOAR, 12], ['trumpets', SOAR, 0], ['horns', SOAR, 0]], choir: 1, ost: 'drive', low: 'gallop', brass: 'long', perc: 'war', dyn: 1, roll: 1 })]);
  piece('crash', 72, 60, [s(['i', 'dim', 'bII', 'V'], { pad: 'trem', low: 'drone', perc: 'doom', dyn: .55 }), s(['i', 'VI', 'iv', 'V'], { pad: 'strings', low: 'drone', mel: [['horn', THEME.slice(0, 14), 0]], dyn: .5 })]);
  // Moon: lonely wonder that wakes up and marches
  piece('moon', 112, 62, [
    s(THEME_CH, { ost: 'soft', pad: 'strings', low: 'long', harp: 1, mel: [['horn', THEME, 0]], dyn: .5 }), s(THEME_CH, { ost: 'soft', low: 'pulse', pad: 'strings', mel: [['violins', THEME, 12], ['celli', THEME, -12]], perc: 'light', roll: 1, dyn: .62 }),
    s(SOAR_CH, { mel: [['violins', SOAR, 12], ['horns', SOAR, 0]], choir: 1, ost: 'drive', low: 'gallop', brass: 'long', perc: 'war', roll: 1, dyn: .85 }), s(THEME_CH, { mel: [['trumpets', THEME, 12], ['horns', THEME, 0]], choir: 1, brass: 'long', ost: 'drive', low: 'gallop', perc: 'war', dyn: .92 }), s(['i', 'VI', 'iv', 'V'], { ost: 'soft', harp: 1, pad: 'strings', low: 'long', dyn: .48 })]);
  piece('prezi', 152, 62, [ // a wind-up toy box gone wrong: plucked strings and bells, then the whole band
    s(PREZ_CH, { mel: [['pizz', PREZ, 12], ['glock', PREZ, 12]], low: 'oompah', perc: 'light', dyn: .7 }), s(PREZ_CH, { mel: [['trombones', PREZ, -12], ['pizz', PREZ, 12]], low: 'gallop', ost: 'drive', brass: 'stab', perc: 'war', roll: 1, dyn: .88 }), s(['iv', 'i', 'bII', 'V', 'iv', 'i', 'dim', 'V'], { ost: 'drive', low: 'gallop', brass: 'stab', choir: 1, perc: 'war', roll: 1, dyn: .92 })]);
  // Mars: war drums and iron brass
  piece('mars', 132, 64, [
    s(['i', 'i', 'bII', 'i'], { low: 'gallop', perc: 'war', dyn: .66 }), s(MARS_CH, { mel: [['horns', MARS, 0], ['celli', MARS, -12]], low: 'gallop', ost: 'stomp', perc: 'war', roll: 1, dyn: .75 }), s(MARS_CH, { mel: [['trumpets', MARS, 0], ['violins', MARS, 12]], low: 'gallop', ost: 'stomp', brass: 'stab', perc: 'war', choir: 1, roll: 1, dyn: .9 }),
    s(SOAR_CH, { mel: [['violins', SOAR, 12], ['horns', SOAR, 0]], pad: 'strings', low: 'pulse', ost: 'drive', perc: 'light', dyn: .72 }), s(MARS_CH, { mel: [['trombones', MARS, -12], ['horns', MARS, 0]], low: 'gallop', ost: 'stomp', brass: 'stab', perc: 'war', roll: 1, dyn: .92 })]);
  piece('dot', 156, 64, [ // a machine: short, sharp and exact
    s(DOT_CH, { mel: [['stacBrass', DOT, 0]], low: 'pulse', perc: 'machine', dyn: .72 }), s(DOT_CH, { mel: [['stacBrass', DOT, 0], ['spicc', DOT, 12]], low: 'gallop', ost: 'stomp', perc: 'machine', roll: 1, dyn: .85 }), s(MARS_CH, { mel: [['trumpets', MARS, 0], ['trombones', MARS, -12]], low: 'gallop', ost: 'drive', brass: 'stab', choir: 1, perc: 'war', roll: 1, dyn: .95 }), s(DOT_CH, { mel: [['stacBrass', DOT, 0], ['spicc', DOT, 12]], up: 1, low: 'gallop', ost: 'drive', perc: 'war', roll: 1, dyn: .92 })]);
  // Mercury: racing the sun
  piece('mercury', 144, 55, [
    s(MERC_CH, { ost: 'swirl', low: 'long', pad: 'strings', harp: 1, dyn: .58 }), s(MERC_CH, { mel: [['violins', MERC, 12], ['flutes', MERC, 24]], ost: 'swirl', low: 'pulse', perc: 'light', roll: 1, dyn: .7 }), s(MERC_CH, { mel: [['horns', MERC, 12], ['violins', MERC, 24]], ost: 'swirl', low: 'gallop', brass: 'long', perc: 'war', choir: 1, roll: 1, dyn: .88 }),
    s(THEME_CH, { mel: [['horns', THEME, 7]], ost: 'swirl', low: 'pulse', pad: 'strings', perc: 'light', dyn: .7 }), s(SOAR_CH, { mel: [['violins', SOAR, 12], ['trumpets', SOAR, 12]], ost: 'drive', low: 'gallop', brass: 'long', choir: 1, perc: 'war', roll: 1, dyn: .94 })]);
  piece('octopus', 138, 55, [ // heavy, slippery and hungry
    s(OCTO_CH, { mel: [['tubas', OCTO, 0], ['celli', OCTO, 0]], pad: 'trem', perc: 'doom', low: 'drone', dyn: .7 }), s(OCTO_CH, { mel: [['trombones', OCTO, 0], ['violas', OCTO, 12]], ost: 'swirl', low: 'gallop', perc: 'war', roll: 1, dyn: .88 }), s(OCTO_CH, { mel: [['trumpets', OCTO, 12], ['horns', OCTO, 0]], ost: 'drive', low: 'gallop', brass: 'stab', choir: 1, perc: 'war', roll: 1, dyn: .97 })]);
  // Pluto: a frozen cathedral
  piece('pluto', 88, 60, [
    s(PLUT_CH, { choir: 1, low: 'drone', perc: 'doom', dyn: .6 }), s(PLUT_CH, { mel: [['celli', PLUT, 0], ['horn', PLUT, 0]], ost: 'soft', low: 'long', pad: 'trem', dyn: .62 }), s(PLUT_CH, { mel: [['horns', PLUT, 0], ['violins', PLUT, 24]], choir: 1, ost: 'drive', low: 'pulse', brass: 'long', perc: 'war', roll: 1, dyn: .9 }), s(THEME_CH, { mel: [['violins', THEME, 12]], pad: 'strings', harp: 1, low: 'long', dyn: .55 })]);
  piece('genius', 160, 60, [
    s(['i', 'bII', 'i', 'dim'], { choir: 1, low: 'gallop', brass: 'stab', perc: 'war', ost: 'drive', dyn: .85 }), s(GENI_CH, { mel: [['trombones', GENI, 0], ['tubas', GENI, -12]], choir: 1, ost: 'drive', low: 'gallop', perc: 'war', roll: 1, dyn: .95 }), s(PLUT_CH, { mel: [['trumpets', PLUT, 12], ['horns', PLUT, 0]], choir: 1, ost: 'drive', low: 'gallop', brass: 'long', perc: 'war', roll: 1, dyn: 1 }), s(THEME_CH, { mel: [['horns', THEME, 0], ['violins', THEME, 12]], ost: 'drive', low: 'gallop', perc: 'war', roll: 1, dyn: .9 }), s(GENI_CH, { mel: [['trumpets', GENI, 12], ['trombones', GENI, 0]], up: 1, choir: 1, ost: 'drive', low: 'gallop', brass: 'stab', perc: 'war', roll: 1, dyn: 1 })]);
  // The ending
  piece('wake', 76, 62, [s(['i', 'VI', 'III', 'VII'], { pad: 'strings', harp: 1, low: 'long', mel: [['flutes', THEME.slice(0, 14), 12]], dyn: .5 }), s(SOAR_CH, { mel: [['violins', SOAR, 0]], choir: 1, pad: 'strings', harp: 1, low: 'long', roll: 1, dyn: .7 })], { major: true });
  piece('hurry', 152, 62, [s(['i', 'i', 'VI', 'VII'], { ost: 'drive', low: 'pulse', perc: 'light', dyn: .7 }), s(THEME_CH, { mel: [['horns', THEME, 0]], ost: 'drive', low: 'gallop', brass: 'stab', perc: 'war', roll: 1, dyn: .85 }), s(SOAR_CH, { mel: [['violins', SOAR, 12], ['trumpets', SOAR, 0]], ost: 'drive', low: 'gallop', brass: 'long', choir: 1, perc: 'war', roll: 1, dyn: .95 })]);
  piece('home', 96, 62, [s(SOAR_CH, { mel: [['violins', SOAR, 12], ['horns', SOAR, 0]], choir: 1, pad: 'strings', brass: 'long', harp: 1, low: 'long', perc: 'light', dyn: .85 }), s(THEME_CH, { mel: [['trumpets', THEME, 0], ['violins', THEME, 12]], choir: 1, pad: 'strings', brass: 'long', ost: 'soft', low: 'pulse', perc: 'march', roll: 1, dyn: .9 })], { major: true });
  piece('twist', 66, 57, [s(['i', 'bII', 'i', 'dim'], { choir: 1, low: 'drone', pad: 'trem', perc: 'doom', mel: [['tubas', PLUT.slice(0, 7), -12]], dyn: .85 }), s(['i', 'bII', 'dim', 'V'], { choir: 1, low: 'drone', brass: 'long', pad: 'trem', perc: 'doom', roll: 1, dyn: 1 })]);
  piece('credits', 104, 62, [
    s(THEME_CH, { mel: [['horn', THEME, 0]], harp: 1, pad: 'strings', low: 'long', dyn: .55 }), s(THEME_CH, { mel: [['trumpets', THEME, 0], ['horns', THEME, 0], ['violins', THEME, 12]], choir: 1, brass: 'long', ost: 'drive', low: 'pulse', perc: 'march', roll: 1, dyn: .92 }),
    s(SOAR_CH, { mel: [['violins', SOAR, 12], ['horns', SOAR, 0]], choir: 1, brass: 'long', ost: 'run', low: 'gallop', perc: 'war', roll: 1, dyn: 1 }), s(['VI', 'VII', 'i', 'i'], { mel: [['trumpets', [[8, 1], [10, 1], [12, 2], [14, 1], [15, 1], [17, 2], [19, 8]], 0]], choir: 1, brass: 'long', pad: 'strings', low: 'long', perc: 'finale', roll: 1, dyn: 1 })], { major: true, loop: false });
  return P;
})();
