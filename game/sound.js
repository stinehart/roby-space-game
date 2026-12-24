// Music, voices and sound effects. The music and voices are recordings in the music folder; music-studio holds the notes and the tools that made them.
const Sound = (() => {
  const LEVEL = { music: 0.95, fx: 0.52, sting: 0.42, voice: 1 }, NEXT = { news: ['launch'], launch: ['crash'], moon: ['prezi'], mars: ['dot'], mercury: ['octopus'], pluto: ['genius'], wake: ['hurry', 'home'], home: ['twist'], twist: ['credits'] };
  let ac, out, music, fx, sting, voice, noiseBuf, tune = '', playing = null, muted = false, hush = false, talking = null; const clips = {}, asked = {}, waiting = {};
  const hz = n => 440 * 2 ** ((n - 69) / 12);
  const file = f => { if (asked[f]) return; asked[f] = 1; const s = document.createElement('script'); s.src = 'music/' + f + '.js'; s.onerror = () => { delete asked[f]; }; document.head.appendChild(s); };
  // a recording arrives: kept packed until the sound is on, then unpacked away from the game's own work
  const open = async n => { const c = clips[n]; if (!ac || !c || c.buf || c.busy || (window.TOUCH?.on && n.startsWith('say ') && !waiting[n])) return; /* phones have less memory: a spoken line is unpacked when it is needed */ c.busy = true; try { const r = await fetch('data:audio/aac;base64,' + c.data); c.buf = await ac.decodeAudioData(await r.arrayBuffer()); c.data = null; waiting[n]?.(); delete waiting[n]; } catch { c.busy = false; } };
  const got = (n, info, data) => { clips[n] = { ...info, data }; open(n); };

  const stopMusic = s => { if (!playing) return; const p = playing, t = ac.currentTime; playing = null; p.g.gain.cancelScheduledValues(t); p.g.gain.setTargetAtTime(0, t, s / 3); p.src.stop(t + s * 2); };
  const playTune = () => { const n = tune, c = clips[n]; if (!ac || !n || playing?.n === n) return; if (!c?.buf) { waiting[n] = playTune; file(n); open(n); return; }
    const src = ac.createBufferSource(), g = ac.createGain(), t = ac.currentTime, first = !playing; stopMusic(1.1); src.buffer = c.buf; if (c.loop) { src.loop = true; src.loopStart = c.at; src.loopEnd = c.at + c.len; } g.gain.setValueAtTime(first ? 0.6 : 0.0001, t); g.gain.linearRampToValueAtTime(1, t + (first ? 0.1 : 0.35)); src.connect(g).connect(music); src.start(t, c.at); playing = { n, src, g }; (NEXT[n] || []).forEach(file); };
  const level = () => { if (music) music.gain.setTargetAtTime(LEVEL.music * (hush ? 0.6 : 1) * (talking ? 0.4 : 1), ac.currentTime, talking ? 0.08 : 0.35); };
  const once = (n, dest, v = 1) => { const c = clips[n]; if (!c?.buf) return null; const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = c.buf; g.gain.value = v; s.connect(g).connect(dest); s.start(ac.currentTime, c.at); s.g = g; return s; };

  const tone = (f, t, d, { type = 'sine', v = 0.2, to = f, cut = 0, dest = fx, a = 0.008 } = {}) => {
    const o = ac.createOscillator(), g = ac.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t); if (to !== f) o.frequency.exponentialRampToValueAtTime(Math.max(20, to), t + d);
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    if (cut) { const q = ac.createBiquadFilter(); q.type = 'lowpass'; q.frequency.setValueAtTime(cut, t); q.frequency.exponentialRampToValueAtTime(Math.max(80, cut * 0.35), t + d); o.connect(q).connect(g); } else o.connect(g);
    g.connect(dest); o.start(t); o.stop(t + d + 0.03);
  };
  const hiss = (t, d, { v = 0.2, type = 'highpass', f = 6000, to = f, dest = fx, a = 0 } = {}) => {
    const s = ac.createBufferSource(), q = ac.createBiquadFilter(), g = ac.createGain();
    s.buffer = noiseBuf; s.loop = true; q.type = type; q.frequency.setValueAtTime(f, t); if (to !== f) q.frequency.exponentialRampToValueAtTime(to, t + d);
    g.gain.setValueAtTime(a ? 0.0001 : v, t); if (a) g.gain.linearRampToValueAtTime(v, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    s.connect(q).connect(g).connect(dest); s.start(t, Math.random()); s.stop(t + d + 0.02);
  };

  const start = () => {
    if (ac) { ac.resume(); return; }
    try {
      ac = new (window.AudioContext || window.webkitAudioContext)();
      const gain = (v, to) => { const g = ac.createGain(); g.gain.value = v; g.connect(to); return g; };
      out = ac.createGain(); out.gain.value = muted ? 0 : 0.95; const c = ac.createDynamicsCompressor(); c.threshold.value = -8; c.ratio.value = 6; c.attack.value = 0.004; c.release.value = 0.2; out.connect(c).connect(ac.destination);
      music = gain(LEVEL.music, out); fx = gain(LEVEL.fx, out); sting = gain(LEVEL.sting, out); voice = gain(LEVEL.voice, out);
      noiseBuf = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      Object.keys(clips).forEach(open); playTune();
    } catch { ac = null; }
  };

  // soft, natural effects; the musical ones are played by the orchestra
  const FX = {
    jump: (t, n = 0) => { tone(210 + n * 80, t, 0.2 + n * 0.05, { type: 'triangle', v: 0.26, to: 430 + n * 170 }); hiss(t, 0.16, { v: 0.12, type: 'bandpass', f: 900, to: 2200, a: 0.02 }); },
    laser: t => { tone(1300, t, 0.3, { v: 0.2, to: 240 }); tone(652, t, 0.34, { type: 'triangle', v: 0.16, to: 120 }); hiss(t, 0.22, { v: 0.1, type: 'bandpass', f: 4200, to: 900 }); },
    punch: t => { hiss(t, 0.1, { v: 0.4, type: 'lowpass', f: 1400, to: 200 }); tone(170, t, 0.15, { v: 0.6, to: 55 }); },
    flip: t => hiss(t, 0.4, { v: 1.1, type: 'bandpass', f: 500, to: 2600, a: 0.1 }),
    hurt: t => { tone(230, t, 0.28, { type: 'triangle', v: 0.4, to: 90 }); hiss(t, 0.18, { v: 0.3, type: 'lowpass', f: 900, to: 200 }); },
    pop: t => { hiss(t, 0.5, { v: 0.3, type: 'bandpass', f: 1500, to: 380 }); tone(300, t, 0.14, { v: 0.4, to: 80 }); },
    clang: t => { [523, 1408, 2217, 3080].forEach((f, i) => tone(f, t, 0.5 - i * 0.08, { v: 0.13 - i * 0.025, a: 0.002 })); hiss(t, 0.05, { v: 0.2, type: 'bandpass', f: 2600 }); },
    switch: t => { tone(520, t, 0.1, { v: 0.25 }); tone(780, t + 0.08, 0.16, { v: 0.25 }); },
    water: t => { hiss(t, 0.45, { v: 0.3, type: 'bandpass', f: 700, to: 2400, a: 0.05 }); [420, 560, 700].forEach((f, i) => tone(f, t + i * 0.07, 0.12, { v: 0.14, to: f * 1.5 })); },
    lava: t => { hiss(t, 0.7, { v: 0.45, type: 'lowpass', f: 600, to: 130 }); tone(80, t, 0.5, { v: 0.4, to: 45 }); },
    throw: t => hiss(t, 0.3, { v: 1.1, type: 'bandpass', f: 600, to: 2000, a: 0.06 }),
    thud: t => { tone(90, t, 0.28, { v: 0.8, to: 36 }); hiss(t, 0.3, { v: 0.28, type: 'lowpass', f: 650, to: 160 }); },
    crack: t => { for (let i = 0; i < 6; i++) hiss(t + i * 0.04 + Math.random() * 0.03, 0.05, { v: 1.2, type: 'bandpass', f: 700 + Math.random() * 1500 }); },
    crumble: t => { hiss(t, 1.6, { v: 0.75, type: 'lowpass', f: 520, to: 70 }); tone(58, t, 0.9, { v: 0.6, to: 28 }); for (let i = 0; i < 14; i++) hiss(t + Math.random(), 0.06, { v: 0.24, type: 'bandpass', f: 400 + Math.random() * 1300 }); hiss(t + 0.5, 1.4, { v: 0.12, type: 'bandpass', f: 2600, to: 900, a: 0.4 }); },
    fall: t => { hiss(t, 1, { v: 0.35, type: 'bandpass', f: 1600, to: 250, a: 0.1 }); tone(420, t, 0.9, { type: 'triangle', v: 0.16, to: 70 }); },
    rocket: t => { hiss(t, 3.6, { v: 0.6, type: 'lowpass', f: 260, to: 1300, a: 0.5 }); tone(42, t, 3.2, { v: 0.6, to: 70, a: 0.4 }); },
    whizz: t => { hiss(t, 0.9, { v: 0.5, type: 'bandpass', f: 500, to: 3200, a: 0.35 }); tone(520, t, 0.9, { type: 'triangle', v: 0.09, to: 190, a: 0.3 }); },
    boom: t => { tone(76, t, 0.7, { v: 1, to: 26 }); hiss(t, 0.8, { v: 0.7, type: 'lowpass', f: 900, to: 90 }); for (let i = 0; i < 5; i++) hiss(t + 0.1 + Math.random() * 0.4, 0.06, { v: 0.4, type: 'bandpass', f: 500 + Math.random() * 1200 }); },
    rumble: t => { hiss(t, 2.6, { v: 0.7, type: 'lowpass', f: 160, to: 90, a: 0.6 }); tone(38, t, 2.4, { v: 0.6, to: 30, a: 0.5 }); },
    chute: t => { hiss(t, 0.35, { v: 0.9, type: 'lowpass', f: 1800, to: 300, a: 0.03 }); hiss(t + 0.3, 2, { v: 0.12, type: 'bandpass', f: 700, to: 500, a: 0.5 }); },
    zip: (t, n = 2) => { hiss(t, n, { v: 0.4, type: 'bandpass', f: 1500, to: 3600, a: 0.2 }); tone(330, t, n, { type: 'triangle', v: 0.1, to: 760, a: 0.2 }); },
    whoa: t => { for (let i = 0; i < 5; i++) tone(i % 2 ? 420 : 560, t + i * 0.13, 0.12, { type: 'triangle', v: 0.26, to: i % 2 ? 520 : 440 }); },
    aah: t => { tone(720, t, 1.5, { type: 'triangle', v: 0.26, to: 190, a: 0.05 }); tone(1080, t, 1.5, { v: 0.1, to: 285, a: 0.05 }); },
    beeps: (t, n = 1) => { const m = [[72, 79], [76, 79, 84], [79, 76, 79], [84, 81, 84, 88], [76, 76, 72], [48, 45, 41]][(n - 1) % 6] || [72]; m.forEach((k, i) => { tone(hz(k), t + i * 0.12, 0.11, { type: 'triangle', v: 0.34 }); tone(hz(k + 12), t + i * 0.12, 0.08, { v: 0.09 }); }); },
    zap: t => { tone(900, t, 0.35, { v: 0.24, to: 110 }); hiss(t, 0.3, { v: 0.35, type: 'bandpass', f: 2600, to: 500 }); },
    ufo: t => { for (let i = 0; i < 12; i++) tone(i % 2 ? 500 : 640, t + i * 0.14, 0.17, { v: 0.12, to: i % 2 ? 640 : 500, a: 0.04 }); },
    // dust drifting away
    dust: t => { hiss(t, 1.3, { v: 0.16, type: 'bandpass', f: 3000, to: 1100, a: 0.35 }); },
  };
  file('voices'); file('stings');
  document.addEventListener('visibilitychange', () => { if (ac) document.hidden ? ac.suspend() : ac.resume(); });

  return {
    got, start, tools: { tone, hiss, hz }, fx: (n, f) => { FX[n] = f; }, levels: LEVEL,
    play: (name, n) => { if (!ac || ac.state !== 'running') return; if (clips['fx ' + name]) once('fx ' + name, sting); else FX[name]?.(ac.currentTime + 0.005, n); },
    tune: t => { if (t === tune) return; tune = t; if (ac) playTune(); else file(t); },
    quiet: q => { hush = q; if (ac) level(); },
    mute: m => { muted = m; if (out) out.gain.value = m ? 0 : 0.95; },
    // spoken lines; the music steps back while someone talks
    speak: text => { const n = 'say ' + text; if (!ac || muted || !clips[n]) return; if (!clips[n].buf) { waiting[n] = () => Sound.speak(text); open(n); return; } if (talking) { talking.g.gain.setTargetAtTime(0, ac.currentTime, 0.04); try { talking.stop(ac.currentTime + 0.25); } catch { } } const s = once(n, voice); talking = s; level(); setTimeout(() => { if (talking === s) { talking = null; level(); } }, (clips[n].talk + 0.15) * 1000); },
    pause: p => { if (ac) p ? ac.suspend() : ac.resume(); },
    get state() { return { on: ac?.state, tune, playing: playing?.n, ready: Object.keys(clips).filter(k => clips[k].buf).length, clips: Object.keys(clips).length, talking: !!talking }; }, get out() { return { ac, out, music, fx, sting, voice }; },
  };
})();
