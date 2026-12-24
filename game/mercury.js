// Mercury: little stones, then the alien octopus. Change numbers in "rocks" to make it easier or harder (what they mean: moon.js).
// Stephen's: little stones, black void, the alien octopus, alien-head bombs out of his tentacles, tentacles that grab Roby and try to eat him, 4 hits.
// Suggested (ours): baby octopuses, stones that float up and down (move), the giant sun, tapping keys to break free, knocking a bomb back at him.

window.PLANET = { id: 'mercury', title: 'Mercury', next: 'pluto.html', tune: 'mercury', edge: 10, first: 6,
  look: { seed: 23, sky: false, hills: 0.85, cobble: 0.8, dust: [[0.19, 0.16, 0.132], [0.32, 0.268, 0.215]], sun: 0xfff0d6, sunPower: 12.5, above: 0x33271f, below: 0x9c7a57, fill: 0.6, rim: 0xffa24a, rimPower: 1.7 },
  foe: () => BabyOctopus(), foeShot: () => AlienBomb(), boss: kit => Octopus(kit), extras: kit => MercurySky(kit),
  rocks: [
    { gap: 3, w: 7, up: 0.2, n: 2 },
    { gap: 2.2, w: 3.2, up: 0.5, n: 1, view: 'low' }, { gap: 2.2, w: 3.2, up: 0.5, n: 1 }, { gap: 2.2, w: 3.2, up: 0.5, n: 1 },
    { gap: 2.4, w: 9, up: 0.3, cage: 0.65, n: 3, view: 'side' },
    { gap: 2.6, w: 3.4, up: 1.6, breaks: 0.9, n: 1 }, { gap: 2.4, w: 3.4, up: 1.8, breaks: 0.9, n: 1 },
    { gap: 3, w: 11, up: 0.4, foe: [0.65], n: 2, sign: 'X', rain: 1 },
    { gap: 3, w: 8, up: 0.4, cage: 0.62, n: 3 },
    { gap: 2.8, w: 3.6, up: 0.6, move: 0.9 }, { gap: 2.8, w: 3.6, up: 0.4, move: 1 },
    { gap: 3, w: 9, up: 0.5, cage: 0.65, heart: 0.25, n: 1, view: 'wide' },
    { gap: 6.5, w: 8, up: -2.4, arc: 4, n: 1, zip: 1 },
    { gap: 27.6, w: 9, up: 1.1, cage: 0.65, n: 3, line: 8 },
    { gap: 3.2, w: 12, up: -0.8, foe: [0.4, 0.8], n: 3, sign: 'B', ufo: 'laser' },
    { gap: 3, w: 9, up: 0.8, secret: 'water', n: 1, sign: 'A 1' },
    { gap: 3, w: 8, up: 0.6, cage: 0.62, n: 3, view: 'high' },
    { gap: 2.6, w: 3.4, up: 4.2, n: 1 }, { gap: 2.2, w: 3.4, up: 4.2, n: 1 }, { gap: 2.2, w: 3.4, up: 4.4, n: 1 },
    { gap: 2.8, w: 9, up: 1, cage: 0.62, n: 3, vista: 1 },
    { gap: 7, w: 9, up: -8, arc: 4, cage: 0.65 },
    { gap: 3, w: 12, up: 0.4, boulder: 0.62, heart: 0.25, n: 3, sign: 'F', view: 'back' },
    { gap: 3, w: 8, up: -1.6, cage: 0.62, n: 3, chase: 4, heart: 0.2 },
    { gap: 3, w: 3.8, up: 0.5, move: 1.2 }, { gap: 3, w: 3.8, up: 0.6, move: 1.2 }, { gap: 3, w: 3.8, up: 0.5, move: 1.2 },
    { gap: 3.2, w: 9, up: -2.2, cage: 0.65, n: 3 },
    { gap: 3, w: 9, up: 0.4, secret: 'lava', n: 1, sign: 'A 2' },
    { gap: 3, w: 12, up: -3.4, foe: [0.35, 0.75], n: 2, rain: 1 },
    { gap: 3, w: 9, up: 6.4, cage: 0.62, n: 3, sign: 'J J J', view: 'wide' },
    { gap: 6.5, w: 9, up: -5, arc: 3, cage: 0.65, heart: 0.25, zip: 1 },
    { gap: 22.7, w: 9, up: -2.4, cage: 0.65, n: 3, line: 7 },
    { gap: 3, w: 12, up: -1, foe: [0.5], cage: 0.85, n: 3, ufo: 'laser' },
    { gap: 3, w: 9, up: -1, cage: 0.65, n: 3, rain: 1 },
    { gap: 2.4, w: 3.2, up: -0.6, n: 1 }, { gap: 2.2, w: 3.2, up: -0.6, n: 1 },
    { gap: 3, w: 9, up: -0.5, cage: 0.65, heart: 0.25, n: 3, view: 'high' },
    { gap: 3, w: 8, up: -0.6, n: 3, twist: 0.55 },
  ] };

// ---------- bodies ----------
const octoSkin = () => M.tools.once('octoSkin', () => { const T = THREE, c = document.createElement('canvas'); c.width = 1024; c.height = 512; const g = c.getContext('2d'), r = M.rng(31), q = g.createLinearGradient(0, 0, 0, 512); q.addColorStop(0, '#4a1690'); q.addColorStop(0.55, '#6d1f98'); q.addColorStop(1, '#a8327e'); g.fillStyle = q; g.fillRect(0, 0, 1024, 512);
  for (let i = 0; i < 210; i++) { const x = r() * 1024, y = r() * 330, s = 5 + 26 * r() ** 2; for (const d of [-1024, 0, 1024]) { g.fillStyle = r() < 0.35 ? 'rgba(126,230,90,.55)' : 'rgba(62,10,104,.5)'; g.beginPath(); g.ellipse(x + d, y, s * 0.75, s, 0, 0, 7); g.fill(); } }
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.wrapS = T.RepeatWrapping; t.anisotropy = 8; return new T.MeshStandardMaterial({ map: t, roughness: 0.3, emissive: 0xff5a7a, emissiveIntensity: 0 }); });
// a little alien head with a fuse: what the octopus throws
const AlienBomb = () => { const T = THREE, { single, merge, once } = M.tools; return single(once('abomb', () => { const b = new T.SphereGeometry(1, 24, 18), c = new T.CylinderGeometry(1, 1, 1, 16), l = [[b, 0x4fae36, 0, 0, 0, 0, 0, 0, [0.36, 0.34, 0.32]], [c, 0x30343c, 0, 0.34, 0, 0, 0, 0, [0.11, 0.1, 0.11]], [c, 0xe8d9a0, 0.03, 0.44, 0, 0, 0, -0.35, [0.025, 0.16, 0.025]], [b, 0xffb020, 0.07, 0.54, 0, 0, 0, 0, 0.075], [b, 0x3a0a18, 0, -0.17, 0.27, 0, 0, 0, [0.08, 0.045, 0.04]]]; for (const s of [-1, 1]) l.push([b, 0x07080c, s * 0.15, 0.02, 0.25, 0, s * 0.35, s * 0.3, [0.11, 0.15, 0.07]], [b, 0xffffff, s * 0.15 - 0.03, 0.08, 0.315, 0, 0, 0, 0.03], [c, 0x4fae36, s * 0.24, 0.36, 0, 0, 0, -s * 0.5, [0.022, 0.2, 0.022]], [b, 0x7ee65a, s * 0.29, 0.46, 0, 0, 0, 0, 0.05]); return merge(l); }), once('abombM', () => new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.32 }))); };
// a baby octopus that walks about (suggested)
const BabyOctopus = () => { const T = THREE, { mesh, std, once, angryEyes, single, merge } = M.tools, root = new T.Group(), ball = new T.Group(); root.add(ball); ball.position.y = 1.15;
  const skin = once('babySkin', () => std(0x8c2aa0, { roughness: 0.3 })), h = mesh(new T.SphereGeometry(0.92, 36, 28), skin, 0, 0.12, 0, ball); h.scale.set(1, 1.08, 0.95);
  const legs = single(once('babyLegs', () => merge([0, 1, 2, 3, 4, 5, 6, 7].map(i => { const a = (i + 0.5) / 8 * Math.PI * 2, x = Math.sin(a), z = Math.cos(a), c = new T.CatmullRomCurve3([[0.45, 0.62], [0.95, 0.5], [1.18, 0.14], [1.42, 0.12], [1.5, 0.32]].map(([d, y]) => new T.Vector3(x * d * 0.86, y, z * d * 0.86))); return [new T.TubeGeometry(c, 14, 0.15, 9), 0x8c2aa0]; }))), once('babyLegM', () => new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.32 }))); root.add(legs);
  for (const s of [-1, 1]) { const st = mesh(new T.CylinderGeometry(0.03, 0.045, 0.42, 10), skin, s * 0.34, 1.2, 0, ball); st.rotation.z = -s * 0.4; mesh(new T.SphereGeometry(0.1, 16, 12), std(0x7ee65a, { emissive: 0x2c7a18 }), s * 0.43, 1.42, 0, ball); }
  angryEyes(ball, 0.22, 0.78, 0.33, 0.27, skin); const mo = mesh(new T.TorusGeometry(0.2, 0.05, 10, 24, Math.PI), std(0x1a0510), 0, -0.34, 0.8, ball); mo.rotation.x = 0.3; return { root, ball, feet: [] }; };

// ---------- the alien octopus: throws alien-head bombs, grabs Roby and tries to eat him. 4 hits. ----------
const Octopus = kit => {
  const { T, M, Sound, scene, P, R, G, FAR, cl, puff, glow, tone, ground, hurt, hitBoss, shake, touch, time, say, mode, ctl } = kit, { mesh, std, angryEyes } = M.tools, V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z), ss = (a, b, x) => { const t = cl((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
  const K = 1.38, root = new T.Group(), head = new T.Group(); root.scale.setScalar(K); root.add(head); const skin = octoSkin().clone(), dark = std(0x24041c, { roughness: 0.5 });
  { const pts = [[0, 0.05], [0.72, 0.1], [1.02, 0.42], [1.08, 0.85], [1.0, 1.25], [1.12, 1.7], [1.36, 2.2], [1.4, 2.65], [1.16, 3.15], [0.7, 3.48], [0, 3.62]].map(p => new T.Vector2(...p)), g = new T.LatheGeometry(new T.SplineCurve(pts).getPoints(60).map(p => new T.Vector2(Math.max(0, p.x), p.y)), 56, Math.PI), q = g.attributes.position; for (let i = 0; i < q.count; i++) { const y = q.getY(i); q.setZ(i, q.getZ(i) * 0.94 - 0.16 * Math.max(0, y - 1.5) ** 1.4); } g.computeVertexNormals(); mesh(g, skin, 0, 0, 0, head); }
  angryEyes(head, 1.5, 0.88, 0.44, 0.36, std(0x451280, { roughness: 0.3 }));
  const green = std(0x7ee65a, { emissive: 0x3a9a20, emissiveIntensity: 1, roughness: 0.25 }); for (const s of [-1, 1]) { const c = new T.CatmullRomCurve3([V(s * 0.4, 3.3, -0.35), V(s * 0.6, 3.8, -0.35), V(s * 1.0, 4.05, -0.2)]); mesh(new T.TubeGeometry(c, 16, 0.065, 10), skin, 0, 0, 0, head); mesh(new T.SphereGeometry(0.17, 22, 16), green, s * 1.06, 4.08, -0.18, head); }
  const jaw = new T.Group(); jaw.position.set(0, 0.72, 0.97); head.add(jaw); mesh(new T.SphereGeometry(0.5, 32, 22), dark, 0, 0, 0, jaw).scale.z = 0.34; { const tooth = new T.ConeGeometry(0.075, 0.2, 12), ivory = std(0xfff4dc, { roughness: 0.2 }); for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2, t = mesh(tooth, ivory, Math.cos(a) * 0.42, Math.sin(a) * 0.42, 0.13, jaw); t.rotation.z = a + Math.PI / 2; } }
  tone(root); skin.envMapIntensity = 0.8; skin.color.setScalar(0.8);

  // Eight tentacles. Each is one soft tube, bent afresh for every picture. Pink underneath, with suckers.
  const N = 22, S = 10, A = V(), B = V(), C = V(), D = V(), tan = V(), side = V(), nor = V(), prev = V(), out = V(), hor = V(), UP = V(0, 1, 0), m4 = new T.Matrix4(), q4 = new T.Quaternion(), one = V();
  const legMat = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.32, envMapIntensity: 0.8, emissive: 0xff5a7a, emissiveIntensity: 0 }), cupMat = std(0xe58ab4, { roughness: 0.4 }); cupMat.userData.toned = 1;
  const legs = Array.from({ length: 8 }, (_, i) => { const a = (i + 0.5) / 8 * Math.PI * 2, g = new T.BufferGeometry(), n = (N + 1) * (S + 1), pos = new Float32Array(n * 3), nr = new Float32Array(n * 3), col = new Float32Array(n * 3), idx = [], c = new T.Color();
    for (let k = 0; k <= N; k++) for (let j = 0; j <= S; j++) { const u = Math.sin(j / S * Math.PI * 2); c.set(0x5c1c96).lerp(new T.Color(0xd96aa6), ss(-0.25, -0.75, u)); if (u > 0 && (k * 7 + i * 3) % 5 === 0) c.lerp(new T.Color(0x4c0f78), 0.6); col.set([c.r, c.g, c.b], (k * (S + 1) + j) * 3); if (k < N && j < S) { const q = k * (S + 1) + j; idx.push(q, q + 1, q + S + 1, q + 1, q + S + 2, q + S + 1); } }
    g.setAttribute('position', new T.BufferAttribute(pos, 3)); g.setAttribute('normal', new T.BufferAttribute(nr, 3)); g.setAttribute('color', new T.BufferAttribute(col, 3)); g.setIndex(idx); const m = new T.Mesh(g, legMat); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; root.add(m);
    const cups = new T.InstancedMesh(M.tools.once('cup', () => { const s = new T.SphereGeometry(1, 12, 8); s.scale(1, 0.45, 1); return s; }), cupMat, 9); cups.frustumCulled = false; root.add(cups);
    return { a, dir: V(Math.sin(a), 0, Math.cos(a)), g, pos, nr, cups, tip: V(Math.sin(a) * 2.4, 0.1, Math.cos(a) * 2.4), to: V(), lift: 0.9, fat: 1, job: null }; });
  const bend = L => { // a smooth curve from the body to the tip
    A.copy(L.dir).multiplyScalar(0.62).setY(0.72); D.copy(L.tip); hor.copy(D).sub(A).setY(0); out.copy(hor).addScaledVector(L.dir, 0.5).setY(0).normalize(); side.crossVectors(UP, out); const len = hor.length();
    B.copy(A).addScaledVector(L.dir, 0.55).addScaledVector(out, len * 0.18).setY(A.y + L.lift); C.copy(D).addScaledVector(out, -Math.min(1.1, len * 0.35)).setY(D.y + (L.job ? 0.75 : 0.05)); prev.copy(A).addScaledVector(L.dir, -0.1);
    for (let k = 0; k <= N; k++) { const t = k / N, u = 1 - t, w0 = u * u * u, w1 = 3 * u * u * t, w2 = 3 * u * t * t, w3 = t * t * t, x = A.x * w0 + B.x * w1 + C.x * w2 + D.x * w3, z = A.z * w0 + B.z * w1 + C.z * w2 + D.z * w3; let y = A.y * w0 + B.y * w1 + C.y * w2 + D.y * w3; const r = (0.34 * u ** 0.75 + 0.055) * L.fat, cu = ss(0.72, 1, t); if (!L.job) y += cu * cu * 0.42; y = Math.max(y, r * 0.8);
      one.set(x, y, z); tan.copy(one).sub(prev).normalize(); if (!k) tan.copy(L.dir); prev.copy(one); D.copy(L.tip); hor.copy(side).addScaledVector(tan, -side.dot(tan)).normalize(); nor.crossVectors(tan, hor);
      for (let j = 0; j <= S; j++) { const a = j / S * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), q = (k * (S + 1) + j) * 3, nx = hor.x * c + nor.x * s, ny = hor.y * c + nor.y * s, nz = hor.z * c + nor.z * s; L.pos[q] = x + nx * r; L.pos[q + 1] = y + ny * r; L.pos[q + 2] = z + nz * r; L.nr[q] = nx; L.nr[q + 1] = ny; L.nr[q + 2] = nz; }
      if (k % 2 && k > 3 && k < 22) { const i = (k - 5) / 2; if (i >= 0 && i < 9) { q4.setFromUnitVectors(UP, B.copy(nor).negate()); L.cups.setMatrixAt(i, m4.compose(one.addScaledVector(nor, -r * 0.93), q4, C.set(r * 0.5, r * 0.5, r * 0.5))); B.copy(A).addScaledVector(L.dir, 0.55).addScaledVector(out, len * 0.18).setY(A.y + L.lift); C.copy(D).addScaledVector(out, -Math.min(1.1, len * 0.35)).setY(D.y + (L.job ? 0.75 : 0.05)); } } }
    L.g.attributes.position.needsUpdate = L.g.attributes.normal.needsUpdate = true; L.cups.instanceMatrix.needsUpdate = true; };

  // bombs
  const bombs = Array.from({ length: 10 }, () => { const m = AlienBomb(); m.scale.setScalar(1.45); m.visible = false; m.material.userData.toned = 1; scene.add(m); const f = glow(new T.Color(7, 3, 0.8), 1); f.visible = false; scene.add(f); return { m, f, v: V(), t: 0, on: false, boom: 0, back: false }; });
  const mark = new T.Mesh(new T.RingGeometry(0.75, 1.25, 48), new T.MeshBasicMaterial({ color: new T.Color(5, 0.6, 0.9), transparent: true, opacity: 0.8, depthWrite: false })); mark.rotation.x = -Math.PI / 2; mark.visible = false; scene.add(mark);
  const fire = (x, y, lead) => { const b = bombs.find(q => !q.on && !q.boom); if (!b) return; const t = 1.2; b.on = true; b.back = false; b.t = 0; b.down = false; b.m.visible = true; b.m.position.set(x, y, 0); const tx = cl(R.x + lead, FAR + 1, FAR + 41); b.v.set((tx - x) / t, (ground(tx, 0) + 0.45 - y) / t + 0.5 * G * t, 0); Sound.play('throw', 0, P); for (let i = 0; i < 8; i++) puff(x, y, 0, (Math.random() - 0.5) * 3, Math.random() * 3, (Math.random() - 0.5) * 3); };
  const burst = (b, hit = true) => { const p = b.m.position; b.on = false; b.m.visible = false; b.boom = 0.35; b.f.visible = true; b.f.position.copy(p).setZ(0.6); shake(0.18); Sound.play('pop', 0, p); Sound.play('punch'); for (let i = 0; i < 34; i++) puff(p.x, p.y, 0, Math.cos(i * 2.4) * (2 + i % 5), 1 + (i % 7), Math.sin(i * 2.4) * (2 + i % 4)); if (hit && !R.held && Math.hypot(p.x - R.x, p.y - R.y - 0.7) < 2.1) hurt(p.x); };
  const bombsStep = dt => { for (const b of bombs) { if (b.boom > 0) { b.boom -= dt; b.f.scale.setScalar(2 + (0.35 - b.boom) * 13); b.f.material.opacity = cl(b.boom * 4, 0, 1); if (b.boom <= 0) b.f.visible = false; } if (!b.on) continue; b.t += dt; const p = b.m.position;
      if (!b.down) { b.v.y -= G * dt; p.addScaledVector(b.v, dt); b.m.rotation.z -= dt * 5 * Math.sign(b.v.x || 1); const g = ground(p.x, 0) + 0.45; if (p.y < g && b.v.y < 0) { p.y = g; b.down = true; b.t = 0; b.m.rotation.z = 0; Sound.play('thud', 0, p); } } else { const k = b.t / 1.05; b.m.scale.setScalar(1.45 * (1 + Math.max(0, Math.sin(k * k * 34)) * 0.22)); if (k >= 1) { b.m.scale.setScalar(1.45); burst(b); continue; } }
      const d = Math.hypot(p.x - R.x, p.y - R.y - 0.8); if (!b.back && d < 2 && (R.punch > 0 || R.flip > 0)) { b.back = true; b.down = false; b.t = 0; const t = 0.7; b.v.set((P.x - p.x) / t, (P.y + 2.4 - p.y) / t + 0.5 * G * t, 0); Sound.play('clang'); } // knock it back at him (suggested)
      else if (b.back && Math.hypot(p.x - P.x, p.y - P.y - 2.4) < 2.4) { burst(b, false); if (P.st === 'wait') hitBoss(Math.sign(b.v.x) || 1, 1); } else if (!b.back && !b.down && d < 0.95) burst(b); else if (b.t > 3) burst(b, false); } };

  // Roby in his grip: tap J, X, B or F to get out
  let act = 'rest', t = 0, turn = 0, n = 0, arm = null, tx = 0, taps = 0, gape = 0, walk = 0, vx = 0, wob = 0, flat = 0, told = 0;
  addEventListener('keydown', e => { if (R.held && !e.repeat && 'jxbf'.includes(e.key.toLowerCase())) { taps++; Sound.play('pop'); wob = 0.3; } });
  const free = (dir, v) => { R.held = null; R.air = true; R.on = null; R.jumps = 1; R.vx = dir * v; R.vy = 6; R.knock = 0.35; }, go = (a, s = 0) => { act = a; t = s; }, letGo = () => { for (const L of legs) L.job = null; arm = null; mark.visible = false; };
  const grab = () => { taps = 0; mark.visible = false; go('hold'); Sound.play('hurt'); Sound.speak('Got you!', 0.5, 0.95); say('<kbd>J</kbd> <kbd>J</kbd> <kbd>J</kbd>', 2300); const x0 = R.x, y0 = R.y; Object.assign(R, { air: true, on: null, vx: 0, vy: 0, auto: null, spin: 0, flip: 0, punch: 0, laser: 0 });
    R.held = () => { const u = ss(0, 2.4, t), d = Math.sign(x0 - P.x) || -1; R.vx = R.vy = 0; R.x = x0 + (P.x + d * 2.15 - x0) * u + Math.sin(time() * 30) * wob * 0.4; R.y = y0 + (P.y + 1.15 - y0) * u + Math.sin(u * Math.PI) * 2.6; }; };

  return { name: 'Octopus', tune: 'octopus', root, h: 2.6, icon: 'radial-gradient(circle at 34% 45%,#07080c 0 15%,#0000 16%),radial-gradient(circle at 66% 45%,#07080c 0 15%,#0000 16%),#9a2ba6',
    start() { go('rest'); turn = 0; }, hurt() { flat = 0.3; if (act === 'rest' || act === 'walk') go('rest', Math.min(t, 0.4)); },
    reset() { letGo(); go('rest'); R.held = null; root.scale.setScalar(K); head.rotation.set(0, 0, 0); for (const b of bombs) { b.on = false; b.boom = 0; b.m.visible = b.f.visible = false; } mark.visible = false; gape = 0; legMat.emissiveIntensity = skin.emissiveIntensity = 0; },
    dying(k, dt) { if (R.held) free(-1, 5); letGo(); bombsStep(dt); const s = Math.max(0.02, 1 - ss(0.5, 1.5, k)); root.scale.setScalar(K); root.scale.multiply(V(s * (1 + Math.sin(k * 38) * 0.05), s, s)); head.rotation.z = Math.sin(k * 26) * 0.25; head.rotation.y += dt * 9; legs.forEach((L, i) => { L.tip.set(L.dir.x * (2 + Math.sin(k * 22 + i)), 1.1 + Math.sin(k * 26 + i * 2), L.dir.z * (2 + Math.cos(k * 24 + i))); bend(L); }); for (let i = 0; i < 4; i++) puff(P.x + (Math.random() - 0.5) * 2, P.y + 1 + Math.random() * 2, 0, (Math.random() - 0.5) * 7, 2 + Math.random() * 6, (Math.random() - 0.5) * 5); return k > 1.6; },
    step(dt) {
      const T0 = time(), g = ground(P.x, 0), d = R.x - P.x, dir = Math.sign(d) || -1; t += dt; wob = Math.max(0, wob - dt); flat += (0 - flat) * Math.min(1, dt * 7); vx = 0;
      if (P.st === 'air') { P.vy -= G * dt; P.y += P.vy * dt; if (P.y <= g) { P.y = g; P.st = 'wait'; go('rest', 0); flat = 0.4; shake(0.32); Sound.play('thud', 0, P); for (let i = 0; i < 60; i++) puff(P.x + Math.cos(i) * 2, g + 0.1, Math.sin(i) * 1.6, Math.cos(i) * 4, 1 + (i % 5) * 0.4, Math.sin(i) * 3); } }
      else { P.y = g; const calm = mode() !== 'play' || (ctl() === 'guy' && kit.form() !== 'normal');
        if (act === 'rest') { if (t > 1.1 && !calm) { turn++; n = P.hp > 3 ? 2 : P.hp > 1 ? 3 : 4; letGo(); if (turn % 3 === 0 && Math.abs(d) < 11) { arm = legs.reduce((a, b) => b.dir.x * dir - b.dir.z * 0.1 > a.dir.x * dir - a.dir.z * 0.1 ? b : a); arm.job = 'reach'; Sound.play('water', 0, P); go('reach'); } else { legs.filter(L => L.dir.z > -0.2).slice(0, n).forEach((L, i) => { L.job = 'blast'; L.i = i; L.shot = false; }); go('blast'); } } }
        else if (act === 'blast') { for (const L of legs) if (L.job === 'blast' && !L.shot && t > 0.75 + L.i * 0.26) { L.shot = true; L.kick = 0.3; fire(P.x + L.tip.x * K, P.y + L.tip.y * K + 0.2, (L.i - (n - 1) / 2) * 3.4); } if (t > 1.1 + n * 0.26) { letGo(); go('walk'); } }
        else if (act === 'reach') { if (t < 0.85) tx = cl(R.x, P.x - 11, P.x + 11); mark.visible = t < 1.25 && !R.held; mark.position.set(tx, ground(tx, 0) + 0.12, 0); mark.scale.setScalar(1 + Math.sin(T0 * 16) * 0.1); if (t >= 1.2 && !arm.hit) { arm.hit = true; kit.wave(tx); shake(0.2); Sound.play('thud', 0, { x: tx }); for (let i = 0; i < 26; i++) puff(tx, ground(tx, 0) + 0.1, 0, Math.cos(i * 2.4) * 3, 1 + i % 4, Math.sin(i * 2.4) * 3); if (Math.abs(R.x - tx) < 1.45 && R.y - ground(R.x, 0) < 1.5 && !(R.hat > 0) && !(R.inv > 0) && mode() === 'play' && ctl() !== 'guy' && !kit.cover()) grab(); } if (t > 2.3 && act === 'reach') { arm.hit = false; letGo(); go('walk'); } }
        else if (act === 'hold') { if (!R.held) { arm.hit = false; letGo(); go('rest'); } else if (taps >= 5) { arm.hit = false; free(dir, 9); Sound.play('flip'); say('Free!', 900); flat = 0.3; letGo(); go('rest', -1.2); } else if (t > 2.6) { arm.hit = false; free(dir, 10); Sound.play('punch'); const k = R.knock; hurt(P.x); R.vx = dir * 10; R.vy = 7; R.knock = k; letGo(); go('rest', -0.6); } }
        else if (act === 'walk') { const far = Math.abs(d); vx = far > 7 ? dir * 4.2 : far < 4.5 ? -dir * 3.4 : 0; P.x = cl(P.x + vx * dt, FAR + 8, FAR + 40); if (t > 1.1) go('rest', 0.3); }
        if (act !== 'hold') touch(); }
      gape += ((act === 'hold' ? 1 : act === 'reach' ? 0.7 : 0.25 + Math.max(0, Math.sin(T0 * 2.3)) * 0.12) - gape) * Math.min(1, dt * 8); jaw.scale.set(0.8 + gape * 0.35, 0.3 + gape * 0.95, 1);
      walk += Math.abs(vx) * dt * 2.4; root.position.set(P.x, P.y, 0); head.position.y = 0.62 + Math.sin(T0 * 2.2) * 0.07; head.rotation.y += (cl(d * 0.3, -0.95, 0.95) - head.rotation.y) * Math.min(1, dt * 6); head.rotation.z = Math.sin(T0 * 1.7) * 0.04 - vx * 0.02; head.scale.set(1 + flat * 0.5 + Math.sin(T0 * 2.2) * 0.012, 1 - flat, 1 + flat * 0.5);
      const hit = P.inv > 0 && P.hp > 0 && T0 * 10 % 1 < 0.5 ? 0.55 : 0; legMat.emissiveIntensity = skin.emissiveIntensity = hit;
      legs.forEach((L, i) => { L.kick = Math.max(0, (L.kick || 0) - dt); let q = 7; L.fat = 1;
        if (L.job === 'blast') { const s = L.i - (n - 1) / 2; L.to.set(dir * (1.5 + Math.abs(s) * 0.5) + s * 0.9, 3.5 + Math.cos(s) * 0.7 - L.kick * 2.4 + Math.sin(T0 * 5 + i) * 0.12, 0.9 + (i % 2) * 0.3); L.lift = 2.2; L.fat = 1.05; }
        else if (L.job === 'reach') { const a = (tx - P.x) / K, y = (ground(tx, 0) - P.y) / K; if (act === 'hold') { L.to.set((R.x - P.x) / K, (R.y - P.y + 1.15) / K, -0.42); L.lift = 2.6; q = 30; } else if (t < 1) { L.to.set(a * 0.35 + dir * 0.6, 5.2 + Math.sin(T0 * 9) * 0.15, 0.5); L.lift = 3; } else { L.to.set(a, y + 0.15, 0); L.lift = 3.2; q = 22; } L.fat = 1.15; }
        else if (P.wave > 0 && L === legs.reduce((a, b) => b.dir.x - b.dir.z * -0.2 > a.dir.x - a.dir.z * -0.2 ? b : a)) { L.to.set(2.1 + Math.sin(T0 * 12) * 0.5, 4.1, 0.8); L.lift = 2.4; } // hello!
        else { const f = walk * 2 + i * 2.4, up = vx ? Math.max(0, Math.sin(f)) * 0.55 : 0, w = 2.35 + Math.sin(T0 * 1.6 + i * 1.9) * 0.22; L.to.set(L.dir.x * w + (vx ? Math.cos(f) * 0.4 * Math.sign(vx) : Math.sin(T0 * 1.3 + i) * 0.15), 0.08 + up + (P.st === 'air' ? 1.2 : 0), L.dir.z * w * 0.85); L.lift = 0.75 + Math.sin(T0 * 1.9 + i) * 0.12; }
        L.tip.lerp(L.to, Math.min(1, dt * q)); bend(L); });
      bombsStep(dt); },
  };
};

// ---------- the sky: the sun is three times as wide as from Earth ----------
const MercurySky = ({ T, M, sky, glow, NOISE, time }) => { const u = { t: { value: 0 } }, at = new T.Group(); at.position.set(-34, 40, -345); sky.add(at);
  const s = new T.Mesh(new T.SphereGeometry(21, 64, 48), new T.ShaderMaterial({ uniforms: u, vertexShader: 'varying vec3 p,n,w;void main(){p=position;n=normalize(normalMatrix*normal);vec4 q=modelViewMatrix*vec4(position,1.);w=normalize(-q.xyz);gl_Position=projectionMatrix*q;}', fragmentShader: NOISE + 'uniform float t;varying vec3 p,n,w;void main(){float m=max(0.,dot(n,w)),k=fbm(p*.55+vec3(0.,0.,t*.05)),c=fbm(p*.16+vec3(t*.02));vec3 a=mix(vec3(5.,1.25,.14),vec3(8.,4.9,1.7),pow(m,.7));a*=.62+.75*k;a*=1.-.65*smoothstep(.62,.72,c);gl_FragColor=vec4(a,1.);}' }));
  const halo = new T.Mesh(new T.PlaneGeometry(420, 420), new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: T.AdditiveBlending, vertexShader: 'varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec2 u;void main(){float r=length(u),e=max(0.,1.-r);gl_FragColor=vec4(vec3(1.5,.62,.17)*(pow(e,9.)*2.2+pow(e,3.)*.16),1.);}' })); halo.position.z = -8; at.add(halo, s);
  const far = [[90, 62, 0x9fc4ff, 3.4], [97, 59, 0xc9c9c9, 1.6], [-150, 72, 0xfff2cc, 5]].map(([x, y, c, k]) => { const d = glow(new T.Color(c).multiplyScalar(3), k); d.position.set(x, y, -330); sky.add(d); return d; }); // Earth with its moon, and Venus
  return { step() { u.t.value = time(); s.rotation.y = time() * 0.02; }, reset() { }, far }; };
