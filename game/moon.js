// The moon level, left to right. Change numbers here to make it easier or harder.
// Each line is one floating rock: gap before it, how wide it is, how much higher (+) or lower (-) it is.
//   breaks  seconds it holds once Roby lands      n     remotes lying on it      arc    remotes in the air over the gap
//   cage    a caged alien (0 left, 1 right)       foe   grumpy ornaments         heart  a heart bubble
//   secret  'water' or 'lava': a rock only the remote guy can open, 5 remotes inside
//   stone   picture stone (suggested)             mirror  bounces the laser to Earth (suggested)
//   sign    keys to show on this rock             line   remotes along a zip line
//   whirl, twist, zip, rain, chase, ufo, view, vista: the big adventure words, explained in adventure.js
// Suggested, not Stephen's: ornaments, picture stones, mirror, hammer and feather, the Big Dipper, the beam to the next planet.
window.PLANET = { id: 'moon', title: 'The Moon', next: 'mars.html', tune: 'moon', edge: 10, first: 6,
  look: { rocket: true, stars: true }, boss: kit => Prezi(kit), rocks: [
  { gap: 3, w: 9, up: 0.2, n: 2, stone: 0.3, sign: 'J' },
  { gap: 3.5, w: 6, up: 0.6, breaks: 0.95, n: 2 },
  { gap: 3.5, w: 9, up: 1, n: 2, cage: 0.62 },
  { gap: 4, w: 13, up: 0, n: 3, boulder: 0.62, sign: 'X', view: 'low' },
  { gap: 3, w: 11, up: 0.6, foe: [0.65], n: 2, sign: 'J J' },
  { gap: 3, w: 5.5, up: 4.4, breaks: 1, n: 1 },
  { gap: 4, w: 11, up: 0, cage: 0.72, stone: 0.3, n: 2, ufo: 'look' },
  { gap: 6.5, w: 8, up: -0.6, arc: 3, heart: 0.5, vista: 1 },
  { gap: 2.6, w: 3.7, up: 0, breaks: 0.6, n: 1, bridge: 1 }, { gap: 0.12, w: 3.7, up: 0.05, breaks: 0.6, bridge: 1 }, { gap: 0.12, w: 3.7, up: 0, breaks: 0.6, n: 1, bridge: 1 }, { gap: 0.12, w: 3.7, up: -0.05, breaks: 0.6, bridge: 1, view: 'side' }, { gap: 0.12, w: 3.7, up: 0, breaks: 0.6, n: 1, bridge: 1 },
  { gap: 2.6, w: 11, up: 0.2, cage: 0.72, stone: 0.3, n: 2 },
  { gap: 3.5, w: 12, up: 0.5, foe: [0.65], n: 2, sign: 'B' },
  { gap: 4, w: 9, up: 1.2, secret: 'water', n: 2, sign: 'A 1' },
  { gap: 3.5, w: 9, up: -1, cage: 0.62, n: 2 },
  { gap: 6, w: 6, up: 0, arc: 3, breaks: 0.95 },
  { gap: 3, w: 9, up: 4.6, cage: 0.62, n: 2 },
  { gap: 3.5, w: 13, up: -1, mirror: 0.55, stone: 0.2, cage: 0.82, n: 2, sign: 'X', view: 'wide' },
  { gap: 4, w: 14, up: -1, n: 3, sign: 'F', rain: 1, foe: [0.8] },
  { gap: 3, w: 9, up: 1.6, heart: 0.4, n: 2, sign: 'J J J', view: 'high' },
  { gap: 3, w: 9, up: 6.6, cage: 0.62, n: 3, view: 'wide', vista: 1 },
  { gap: 6.5, w: 9, up: -6, arc: 3, cage: 0.62 },
  { gap: 3.5, w: 9, up: 0.5, secret: 'lava', n: 2, sign: 'A 2', view: 'back' },
  { gap: 3.5, w: 6, up: 0.8, breaks: 0.95, n: 1 }, { gap: 3.5, w: 6, up: 1.8, breaks: 0.95, n: 1 },
  { gap: 4, w: 14, up: 0, stone: 0.16, drop: 0.45, cage: 0.82, n: 2, rain: 1 },
  { gap: 4, w: 13, up: -6.2, foe: [0.3, 0.75], n: 2 },
  { gap: 3, w: 9, up: -2, cage: 0.62, n: 2, chase: 5 },
  { gap: 2.6, w: 3.7, up: 0, breaks: 0.6, n: 1, bridge: 2 }, { gap: 0.12, w: 3.7, up: 0.05, breaks: 0.6, bridge: 2 }, { gap: 0.12, w: 3.7, up: 0, breaks: 0.6, n: 1, bridge: 2 }, { gap: 0.12, w: 3.7, up: 0, breaks: 0.6, bridge: 2 },
  { gap: 2.6, w: 9, up: -1.5, cage: 0.7, heart: 0.3, n: 2 },
  { gap: 7, w: 10, up: -1, arc: 4, cage: 0.75, stone: 0.3, ufo: 'laser' },
  { gap: 4, w: 14, up: -1, foe: [0.5], cage: 0.85, n: 2 },
  { gap: 3.5, w: 9, up: -1, cage: 0.62, n: 2, view: 'side' },
  { gap: 4, w: 9, up: 0, cage: 0.65, heart: 0.25, n: 2, whirl: 0.85 },
  { gap: 3.5, w: 9, up: -1.1, stone: 0.4, heart: 0.75, n: 3 },
] };

// Prezi the present: hops about and throws bow balls. 4 hits.
const Prezi = ({ T, M, Sound, P, R, G, FAR, cl, puff, tone, toss, ground, hurt, shake, touch, time, wave }) => {
  const prezi = M.prezi(), root = prezi.root; tone(root); { const seen = new Set(); root.traverse(o => { const m = o.material; if (o.isMesh && m.isMeshStandardMaterial && !m.transparent && !seen.has(m)) { seen.add(m); m.color.multiplyScalar(m.color.g > 0.3 && m.color.b < 0.2 ? 0.4 : 0.7); m.envMapIntensity = 0.6; } }); } root.scale.setScalar(1.12);
  return { name: 'Prezi', tune: 'prezi', root, h: 1.7,
    reset() { prezi.body.scale.setScalar(1); prezi.lid.rotation.x = 0; prezi.lid.position.set(0, 1.5, -0.85); },
    dying(t) { prezi.lid.position.y = 1.5 + t * 7 - t * t * 5; prezi.lid.rotation.x = -t * 5; prezi.body.scale.setScalar(Math.max(0.01, 1 + Math.sin(t * 40) * 0.04 - Math.max(0, t - 0.7) * 2.4)); for (let i = 0; i < 4; i++) puff(P.x, P.y + 1.8, 0, (Math.random() - 0.5) * 6, 3 + Math.random() * 6, (Math.random() - 0.5) * 5); return t > 1.1; },
    step(dt) {
      const g = ground(P.x, 0);
      if (P.st === 'air') { P.vy -= G * dt; P.x += P.vx * dt; P.y += P.vy * dt; if (P.y <= g && P.vy < 0) { P.y = g; P.st = 'wait'; P.t = P.hp > 2 ? 2 : 1.7; wave(P.x); P.shot = false; P.squash = 0.3; shake(0.28); Sound.play('thud', 0, P); for (let i = 0; i < 50; i++) puff(P.x + Math.cos(i) * 1.6, g + 0.1, Math.sin(i) * 1.4, Math.cos(i) * 3, 1 + (i % 5) * 0.4, Math.sin(i) * 3); } }
      else { P.t -= dt; if (P.t < 0.75 && !P.shot) { P.shot = true; const n = P.hp > 3 ? 1 : P.hp > 1 ? 2 : 3; for (let i = 0; i < n; i++) toss(P.x, P.y + 2.6, (i - (n - 1) / 2) * 4.5); }
        if (P.t <= 0) { const far = Math.abs(P.x - R.x) > 9, to = cl(far ? R.x + Math.sign(P.x - R.x) * 5 : P.x + (P.x > R.x ? 7 : -7) * (Math.random() < 0.25 ? -1 : 1), FAR + 9, FAR + 39), T1 = 1.25; P.vx = (to - P.x) / T1; P.vy = 0.5 * G * T1; P.st = 'air'; Sound.play('jump', 0, P); } }
      touch(); const d = P.x - R.x;
      root.position.set(P.x, P.y, 0); root.rotation.y += (cl(-d * 0.35, -0.95, 0.95) - root.rotation.y) * Math.min(1, dt * 6); root.scale.set(1.12 + P.squash * 0.4, 1.12 - P.squash, 1.12 + P.squash * 0.4);
      prezi.shield.visible = P.inv > 0 && P.hp > 0; prezi.lid.rotation.x = P.st === 'wait' && P.t < 1.05 && P.t > 0.55 ? -0.75 : prezi.lid.rotation.x * (1 - Math.min(1, dt * 9)); prezi.arms.forEach((a, i) => { a.rotation.z = Math.sin(time() * 6 + i * 3) * 0.3 + (P.wave > 0 && i ? 2.3 + Math.sin(time() * 14) * 0.4 : 0); });
    } };
};
