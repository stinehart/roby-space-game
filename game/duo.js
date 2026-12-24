// One or two players (Brian's wish, 24 December 2026). With two, one is Roby and one is the remote control guy, at the same time on one screen.
// Who holds what: two controllers, a Joy-Con each, one controller and the keyboard, or one keyboard for both (W A S D side and arrows side, K water, L lava).
// This file only decides who is who. engine.js moves the remote guy with game.guyKey(); Roby keeps getting the ordinary key presses.
const DUO = window.DUO = (() => {
  const D = OPT.data; let pads = []; try { pads = JSON.parse(sessionStorage.duoPads) || []; } catch { } // the controllers that joined: [{ id, kind }], player one first
  const keep = () => { try { sessionStorage.duoPads = JSON.stringify(pads); } catch { } }, idx = id => parseInt(id), live = p => { try { return !!navigator.getGamepads()[idx(p.id)]; } catch { return false; } };
  const split = () => !pads.length && !TOUCH.on;
  const devs = () => pads.length > 1 ? pads.map(p => p.kind) : pads.length ? [TOUCH.on ? 'touch' : 'keys', pads[0].kind] : TOUCH.on ? ['touch', ''] : ['keysL', 'keysR'];
  const role = i => (i === 0) !== (!!D.trade && !split()) ? 'roby' : 'guy', dev = r => devs()[role(0) === r ? 0 : 1];
  const roleOf = id => { const i = pads.findIndex(p => p.id === id); return i < 0 ? null : role(pads.length > 1 ? i : 1); };
  const playing = () => { const g = window.game; return !!g && g.mode === 'play' && !g.won && !window.PAUSED && !OPT.open_; };
  const freeAll = () => { PAD.letGo(); window.game?.guyFree(); };
  const sync = () => { const g = window.game, r = document.documentElement; r.classList.toggle('duo', !!D.duo); if (g?.setDuo) g.setDuo(!!D.duo);
    for (const [q, w] of [['#keys', 'roby'], ['#keys2', 'guy']]) { const el = document.querySelector(q); if (!el) continue; if (D.duo) el.dataset.dev = dev(w); else delete el.dataset.dev; }
    for (const el of document.querySelectorAll('#signs .both')) if (D.duo) el.dataset.dev = dev('guy'); else delete el.dataset.dev;
    if (D.duo) TOUCH.force(dev('roby').replace(/[LR]$/, '')); PAD.hold(D.duo ? pads.find(p => roleOf(p.id) === 'roby') : null); TOUCH.dress(); if (OPT.open_) OPT.paint(); };
  const api = {
    get on() { return !!D.duo; }, dev, devs, role, roleOf, split, sync, playing, get pads() { return pads; },
    set(on) { if (!!D.duo === on) return; D.duo = on; D.trade = false; pads = []; if (on) { const p = PAD.mine(); if (p && TOUCH.by === p.kind) { pads = [p]; D.trade = true; } } keep(); OPT.save(); freeAll(); sync(); if (on && window.game?.mode === 'play') game.adv.news('duo'); }, // whoever switches it on stays Roby
    join(id, kind) { if (pads.length > 1) { const dead = pads.findIndex(p => !live(p)); if (dead < 0) return false; pads[dead] = { id, kind }; } else pads.unshift({ id, kind }); keep(); freeAll(); sync(); try { Sound.play('switch'); } catch { } return true; },
    leave(i) { const n = pads.length; pads = pads.filter(p => idx(p.id) !== i); if (pads.length === n) return false; keep(); freeAll(); sync(); return true; },
    forget() { pads = []; keep(); freeAll(); sync(); },
    trade() { if (split() || !D.duo) return; D.trade = !D.trade; OPT.save(); freeAll(); sync(); try { Sound.play('switch'); } catch { } },
    touchGuy: () => !!D.duo && TOUCH.on && dev('guy') === 'touch',
    // a real key press: true when it was for the remote guy
    route(e, raw, k) { if (!D.duo || !window.game?.guyKey) return false; const low = raw.length === 1 ? raw.toLowerCase() : raw, w = { k: '1', l: '2' }[low] || k, mine = w.startsWith('Arrow') || w === '1' || w === '2';
      if (e.type === 'keyup') { if (mine) game.guyKey(w, false); return false; } if (!playing() || e.ctrlKey || e.metaKey || e.altKey) return false;
      let r; if (w === '1' || w === '2') r = 'guy'; else if (split()) r = raw.startsWith('Arrow') ? 'guy' : 'roby'; else if (pads.length < 2) r = role(0); else { const gone = pads.findIndex(p => !live(p)); r = gone < 0 ? 'roby' : role(gone); }
      if (r === 'roby') return false; if (mine) { if (!e.repeat) game.guyKey(w, true); return true; } return ['j', 'x', 'b', 'f', ' '].includes(w); },
  };
  const wait = setInterval(() => { if (!window.game?.setDuo) return; clearInterval(wait); sync(); }, 100); if (D.duo) setTimeout(sync);
  return api;
})();
