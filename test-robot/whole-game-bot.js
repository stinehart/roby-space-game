// A robot player that plays the whole game by itself, page after page. Only used by watch-them-play, never by the real game.
// How the robot player fights: keep away, dodge, run in while the boss rests, strike, run out again. slow: how late it reacts, in seconds (a child is about 0.35).
const BossBot = (key, slow = 0.15) => { let seen = 0, was = '', hit = 0, jumpAt = 0, t = 0;
  return dt => { const R = moon.R, B = moon.P, k = moon.keys, d = B.x - R.x, D = Math.abs(d), dir = Math.sign(d) || 1, z = moon.adv.danger(); t += dt; delete k.ArrowLeft; delete k.ArrowRight; const go = s => { k[s > 0 ? 'ArrowRight' : 'ArrowLeft'] = 1; };
    if (R.held) { if (t > hit) { hit = t + 0.2; key('j'); } return; } const open = B.st === 'wait' && !(B.fury > 0) && !moon.boss.guard?.() && !(B.inv > 0.6), state = open + '' + (B.fury > 0); if (state !== was) { was = state; seen = 0; } seen += dt;
    if (!R.air && z.waves.some(w => { const q = (R.x - w.x) * w.d; return q > -0.5 && q < w.v * 0.3 + 0.6; }) && t > jumpAt) { key('j'); jumpAt = t + 0.4 + slow; }
    if (!R.air && B.st === 'air' && D < 4.5 && B.y < 2 && (B.vx || 0) * -d > 0 && t > jumpAt) { key('j'); jumpAt = t + 0.4; }
    const ball = moon.kit.bows.some(b => b.m.visible && Math.hypot(b.m.position.x - R.x, b.m.position.y - R.y - 1) < 2.1), rock = z.boulders.find(b => Math.abs(b.x - R.x) < 2.2); if (ball && t > hit) { key('b'); hit = t + 0.35; }
    if (rock) { go(R.x >= rock.x ? 1 : -1); return; }
    if (open && seen > slow) { if (D > 2.9) go(dir); else if (Math.sin(R.a) * d < 0) go(dir); if (D < 3.3 && t > hit) { key('b'); hit = t + 0.36 + slow / 2; } }
    else if (seen > slow && D < 8) { const edge = d > 0 ? R.x < moon.FAR + 3 : R.x > moon.FAR + 40; if (!edge) go(-dir); else if (D < 5 && !R.air) { key('j'); go(dir); } } }; };
(() => {
  const page = location.pathname.split('/').pop().replace('.html', ''), key = k => { const o = { key: k, bubbles: true }; dispatchEvent(new KeyboardEvent('keydown', o)); dispatchEvent(new KeyboardEvent('keyup', o)); };
  const say = (...a) => fetch('/log?' + encodeURIComponent('WHOLE ' + page + ' ' + a.join(' '))); addEventListener('error', e => say('ERROR', e.message, (e.filename || '').split('/').pop(), e.lineno));
  const T = []; let last = 0, tot = 0; const clock = t => { requestAnimationFrame(clock); if (last && !document.hidden) { const v = t - last; T.push([v, tot += v]); } last = t; }; requestAnimationFrame(clock);
  const speed = () => { const v = T.slice(20).map(a => a[0]), s = v.reduce((a, b) => a + b, 0); return `s ${(s / 1000).toFixed(0)} fps ${(1000 * v.length / s).toFixed(1)} late ${v.filter(x => x > 25).length}/${v.length} hitches ${T.slice(20).filter(a => a[0] > 90).map(a => (a[1] / 1000).toFixed(0) + ':' + a[0].toFixed(0)).join(' ') || 'none'}`; };
  if (page === 'opening' || page === 'ending') {
    const w = setInterval(() => { if (!window[page]) return; clearInterval(w); setTimeout(() => key('j'), page === 'opening' ? 1200 : 1e9); }, 200);
    addEventListener('pagehide', () => navigator.sendBeacon('/log?' + encodeURIComponent('WHOLE ' + page + ' over ' + speed())));
    if (page === 'ending') setTimeout(() => say('played through', speed(), 't', ending.t.toFixed(0), 'save', JSON.stringify(Object.entries(Save.data.planets).map(([k, p]) => k + ' ' + p.cages.reduce((a, b) => a + b, 0))), 'credits', Credits.t, 'music', Sound.state.playing), 72000);
    return;
  }
  const w = setInterval(() => { if (!window.moon || !moon.loadMs || document.getElementById('title').hidden) return; clearInterval(w); setTimeout(() => {
    key('j'); const R = moon.R, P = moon.plats, B = moon.P, k = moon.keys; let L = 0, cool = 0, n = 0, over = 0, was = 'play', deaths = 0, low = 4, stuck = 0, far = 0, m0 = moon.money; const fight = BossBot(key);
    const f = () => { if (over) return; requestAnimationFrame(f); n++; cool--; delete k.ArrowRight; delete k.ArrowLeft; low = Math.min(low, moon.hearts || 9);
      if (moon.won) { if (moon.won > 6.6) { over = 1; say('finished saved', moon.saved, 'money', m0, '>', moon.money, 'deaths', deaths, 'lowest hearts', low, speed(), 'load', moon.loadMs, JSON.stringify(moon.stats())); setTimeout(() => key('j'), 300); } return; }
      if (moon.mode !== 'play') { if (was === 'play') { deaths++; say(moon.mode, 'at x', R.x.toFixed(0), 'boss', B.st, B.hp); L = 0; } was = moon.mode; return; } was = 'play';
      if (R.held) { if (n % 8 === 0) key('j'); return; }
      if (R.x > far + 1) { far = R.x; stuck = 0; } else if (++stuck === 3600 && B.st === 'off') say('stuck at x', R.x.toFixed(0));
      const near = o => o.x > R.x && o.x - R.x < 9 && Math.abs(o.y - R.y) < 2;
      if (R.x > moon.FAR + 3) {
        if (B.st === 'off') k.ArrowRight = 1;
        else if (B.st !== 'gone') fight(1 / 60);
        else { const d = moon.END - R.x; if (Math.abs(d) > 0.5) k[d > 0 ? 'ArrowRight' : 'ArrowLeft'] = 1; else if (n % 600 === 0) say('waiting on the pad, saved', moon.saved, 'money', moon.money); }
        return; }
      const g = R.on; if (g) L = P.indexOf(g); const q = P[L + 1], o = P[L];
      if ((moon.foes.some(e => !e.dead && near(e)) || (g?.rock?.state === 'rest' && g.rock.x > R.x && g.rock.x - R.x < 6)) && cool < 0) { key('x'); cool = 35; }
      if (g && q && g.x1 - R.x < 0.9 && q.x0 - g.x1 > 0.5) key('j'); if (!g && q && R.vy < 0 && R.jumps < 3 && R.y < q.y + 0.6 && R.x < q.x0 + 1) key('j');
      const under = !g && q && o && q.y - o.y > 4 && R.y < q.y && R.x > q.x0 - 1, past = !g && q && R.y > q.y && R.x > q.x0 + 1.2 && R.x < q.x1, c = moon.cages.some(c => !c.free && moon.money >= 4 && Math.abs(c.x - R.x) < 0.6 && Math.abs(c.y - R.y) < 1); if (!under && !past && !c) k.ArrowRight = 1; };
    requestAnimationFrame(f); }, 1200); }, 200);
})();
