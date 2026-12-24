// Pluto's people: the Evil Genius (the only blocky one, on purpose), the superstar, alien-head bombs,
// the astronauts, the new rocket and the aliens' scary form. Needs three.js and models.js.
// Everything faces +z and stands on y = 0, like models.js.
const PlutoModels = (() => {
  const T = THREE, P = {};
  const std = (color, o = {}) => new T.MeshStandardMaterial({ color, roughness: 0.5, metalness: 0, envMapIntensity: 0.85, ...o });
  const add = (parent, geo, mat, x = 0, y = 0, z = 0) => { const m = new T.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; parent.add(m); return m; };
  const group = (parent, x = 0, y = 0, z = 0) => { const g = new T.Group(); g.position.set(x, y, z); parent.add(g); return g; };
  const glow = (color, size) => { const s = new T.Sprite(new T.SpriteMaterial({ map: M.glowTex(), color, transparent: true, blending: T.AdditiveBlending, depthWrite: false })); s.scale.setScalar(size); return s; };
  P.glow = glow;

  // A block with a thin cut edge, so its corners still catch the light like a real painted block.
  const block = (w, h, d, e = 0.035) => {
    const s = new T.Shape(), x = w / 2 - e, y = h / 2 - e; s.moveTo(-x, -y); s.lineTo(x, -y); s.lineTo(x, y); s.lineTo(-x, y); s.closePath();
    const g = new T.ExtrudeGeometry(s, { depth: d - 2 * e, bevelThickness: e, bevelSize: e, bevelSegments: 1, curveSegments: 1 }); g.translate(0, 0, -d / 2 + e);
    const f = g.index ? g.toNonIndexed() : g, p = f.attributes.position, n = f.attributes.normal, uv = f.attributes.uv; f.computeVertexNormals();
    for (let i = 0; i < p.count; i++) { const a = Math.abs(n.getX(i)), b = Math.abs(n.getY(i)), c = Math.abs(n.getZ(i)); const q = a > b && a > c ? [p.getZ(i), p.getY(i)] : b > c ? [p.getX(i), p.getZ(i)] : [p.getX(i), p.getY(i)]; uv.setXY(i, q[0] * 0.5 + 0.5, q[1] * 0.5 + 0.5); }
    return f;
  };
  // Big square pixels with small colour changes, like a blocky video game skin.
  const pixels = (base, spread, seed) => {
    const N = 16, c = document.createElement('canvas'); c.width = c.height = N; const g = c.getContext('2d'), r = M.rng(seed), k = new T.Color(base);
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const v = 1 + (r() - 0.5) * spread; g.fillStyle = '#' + new T.Color(Math.min(1, k.r * v), Math.min(1, k.g * v), Math.min(1, k.b * v)).getHexString(); g.fillRect(x, y, 1, 1); }
    const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.magFilter = T.NearestFilter; t.wrapS = t.wrapT = T.RepeatWrapping; return t;
  };

  // ---------- the Evil Genius ----------
  // From Stephen: blocky green head, blocky nose, blue eyes, two things sticking out of his head, brown pants, gray shoes.
  // His dark coat, eyebrows and block tentacles are suggested.
  P.genius = () => {
    const root = new T.Group(), body = group(root);
    const skin = std(0xffffff, { map: pixels(0x3f8f2c, 0.35, 11), roughness: 0.55 }), nose = std(0xffffff, { map: pixels(0x2f7421, 0.3, 12), roughness: 0.55 });
    const pants = std(0xffffff, { map: pixels(0x5a3417, 0.35, 13), roughness: 0.8 }), shoe = std(0xffffff, { map: pixels(0x6d7078, 0.25, 14), roughness: 0.6 });
    const coat = std(0xffffff, { map: pixels(0x2a1838, 0.35, 15), roughness: 0.7 }), dark = std(0x0b0d0a, { roughness: 0.5 });
    const legs = [-1, 1].map(s => { const g = group(body, s * 0.36, 1.25, 0); add(g, block(0.62, 0.95, 0.66), pants, 0, -0.48, 0); add(g, block(0.68, 0.34, 0.95), shoe, 0, -1.08, 0.12); return g; });
    const chest = group(body, 0, 1.25, 0); add(chest, block(1.42, 1.25, 0.8), coat, 0, 0.62, 0); add(chest, block(1.46, 0.2, 0.84), pants, 0, 0.06, 0);
    for (const s of [-1, 1]) { const l = add(chest, block(0.3, 0.9, 0.06, 0.015), std(0x4a2b63, { roughness: 0.6 }), s * 0.24, 0.72, 0.41); l.rotation.z = -s * 0.2; }
    const arms = [-1, 1].map(s => { const g = group(chest, s * 0.94, 1.08, 0); add(g, block(0.44, 0.95, 0.5), coat, 0, -0.36, 0); add(g, block(0.42, 0.36, 0.48), skin, 0, -0.98, 0); return g; });
    const head = group(chest, 0, 1.3, 0); add(head, block(1.34, 1.5, 1.26, 0.04), skin, 0, 0.75, 0);
    add(head, block(0.34, 0.62, 0.36), nose, 0, 0.52, 0.76);
    const blue = std(0x1238c8, { roughness: 0.2, emissive: 0x1f6bff, emissiveIntensity: 1.6 }), white = std(0xb9bdc4, { roughness: 0.3 }), eyeWhite = std(0x5f636c, { roughness: 0.5 }), iris = std(0x0a2cc8, { roughness: 0.4, emissive: 0x0a3cff, emissiveIntensity: 0.7 });
    const eyes = [-1, 1].map(s => { const e = group(head, s * 0.36, 0.86, 0.63); add(e, block(0.4, 0.26, 0.06, 0.012), eyeWhite); add(e, block(0.24, 0.26, 0.08, 0.012), iris, -s * 0.07, 0, 0.01); return e; });
    const brows = [-1, 1].map(s => { const b = add(head, block(0.52, 0.13, 0.14, 0.02), dark, s * 0.34, 1.1, 0.66); b.rotation.z = s * 0.28; return b; });
    const mouth = group(head, 0, 0.14, 0.64); add(mouth, block(0.84, 0.18, 0.05, 0.01), dark); for (let i = 0; i < 6; i++) add(mouth, block(0.1, 0.09, 0.06, 0.01), white, -0.33 + i * 0.132, i % 2 ? 0.045 : -0.045, 0.01);
    const horns = [-1, 1].map(s => { const h = group(head, s * 0.42, 1.5, 0); add(h, block(0.15, 0.42, 0.15, 0.02), dark, 0, 0.21, 0); const k = add(h, block(0.3, 0.3, 0.3, 0.03), blue, 0, 0.56, 0); h.rotation.z = -s * 0.2; h.userData.tip = k; return h; });
    // four block tentacles folded behind his back; reach(i, k) stretches one toward a point beside him
    const tentM = std(0xffffff, { map: pixels(0x55218a, 0.4, 16), roughness: 0.4 }), tentG = block(1, 1, 1, 0.08), tents = [0, 1, 2, 3].map(i => { const s = i % 2 ? 1 : -1, g = group(chest, s * 0.45, i < 2 ? 1.0 : 0.45, -0.45); const parts = Array.from({ length: 9 }, () => add(g, tentG, tentM)); return { g, parts, s, up: i < 2 ? 1 : 0 }; });
    const a = new T.Vector3(), b = new T.Vector3(), inv = new T.Matrix4();
    const swing = (time, aim, reach = 0, who = 0) => tents.forEach((t, i) => {
      const s = t.s, wob = Math.sin(time * 2.2 + i * 1.7) * 0.18; b.set(s * (1.55 + wob * 0.4), t.up ? 1.25 + wob : 0.1 + wob * 0.6, 0.25);
      if (aim && reach > 0 && i === who) { t.g.updateWorldMatrix(true, false); a.copy(aim).applyMatrix4(inv.copy(t.g.matrixWorld).invert()); b.lerp(a, reach); }
      const fat = Math.max(1, b.length() * 0.3); t.parts.forEach((m, j) => { const u = (j + 1) / t.parts.length, q = 4 * u * (1 - u) * (t.up ? 0.75 : 0.35); m.position.set(b.x * u, b.y * u + q, b.z * u - q * 0.5); m.scale.setScalar((0.36 - 0.18 * u) * fat); m.rotation.set(u * 1.2, u * s, u * s * 1.3); }); });
    swing(0);
    const shield = add(root, new T.SphereGeometry(2.5, 36, 24), new T.MeshBasicMaterial({ color: 0x6a4bff, transparent: true, opacity: 0.16, blending: T.AdditiveBlending, depthWrite: false }), 0, 2.2, 0); shield.castShadow = shield.receiveShadow = false; shield.visible = false;
    const aura = glow(0xffc21a, 9); aura.position.set(0, 2.3, -0.8); aura.visible = false; root.add(aura);
    // after the superstar: gold light runs through his skin
    const power = k => { for (const m of [skin, nose, coat, tentM]) { m.emissive.set(0xffa000); m.emissiveIntensity = k * 0.05; } blue.emissiveIntensity = 0.9 + k * 0.5; aura.visible = k > 0; aura.material.opacity = k * 0.5; };
    // little walk, talk and throw poses. o: walk 0-1, throwing 0-1, mouthOpen 0-1, angry 0-1
    const pose = (time, o = {}) => { const w = Math.sin(time * 9) * (o.walk || 0); legs.forEach((l, i) => { l.rotation.x = (i ? 1 : -1) * w * 0.7; }); arms.forEach((m, i) => { const t = o.throwing || 0; m.rotation.x = (i ? -1 : 1) * w * 0.5 - t * 2.6; m.rotation.z = (i ? 1 : -1) * (0.08 + t * 0.15); });
      mouth.scale.y = 1 + (o.mouthOpen || 0) * 2.6; brows.forEach((m, i) => { m.rotation.z = (i ? 1 : -1) * (0.28 + (o.angry || 0) * 0.2); }); const bl = time % 3.9 < 0.12 ? 0.1 : 1; eyes.forEach(e => { e.scale.y = bl; }); head.rotation.z = Math.sin(time * 1.3) * 0.03; horns.forEach((h, i) => { h.rotation.x = Math.sin(time * 3 + i) * 0.1; }); };
    return { root, body, chest, head, eyes, brows, mouth, arms, legs, horns, tents, shield, aura, swing, power, pose };
  };

  // ---------- the yellow superstar ----------
  P.superstar = () => {
    const root = new T.Group(), s = new T.Shape(); for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 + Math.PI / 2, r = i % 2 ? 0.44 : 0.95; i ? s.lineTo(Math.cos(a) * r, Math.sin(a) * r) : s.moveTo(Math.cos(a) * r, Math.sin(a) * r); }
    const g = new T.ExtrudeGeometry(s, { depth: 0.16, bevelThickness: 0.2, bevelSize: 0.14, bevelSegments: 6 }); g.translate(0, 0, -0.08);
    const star = add(root, g, std(0xffb800, { roughness: 0.18, metalness: 0.35, emissive: 0xff9a00, emissiveIntensity: 0.9 })); root.add(glow(0xffc21a, 5));
    return { root, star };
  };

  // ---------- alien-head bomb (the octopus's power, borrowed) ----------
  P.headBomb = () => {
    const root = new T.Group(), skin = std(0x3f9a2a, { roughness: 0.35, emissive: 0xff2010, emissiveIntensity: 0 });
    const h = add(root, new T.SphereGeometry(0.5, 28, 20), skin); h.scale.set(1.08, 0.94, 0.95); const eye = std(0x07080c, { roughness: 0.08 });
    for (const s of [-1, 1]) { const e = add(root, new T.SphereGeometry(0.19, 20, 14), eye, s * 0.2, 0.02, 0.37); e.scale.set(0.85, 1.2, 0.5); e.rotation.z = s * 0.35; }
    add(root, new T.CylinderGeometry(0.07, 0.09, 0.16, 14), std(0x3a3d44, { metalness: 0.7, roughness: 0.35 }), 0, 0.5, 0);
    const spark = glow(0xffa030, 0.9); spark.position.y = 0.66; root.add(spark);
    return { root, spark, hot: k => { skin.emissiveIntensity = k * 1.4; } };
  };

  // ---------- astronaut in a white suit ----------
  P.astronaut = (stripe = 0x1f5fd0) => {
    const root = new T.Group(), body = group(root), suit = std(0x9a9ca2, { roughness: 0.75 }), trim = std(stripe, { roughness: 0.5 }), gray = std(0x4a4e57, { roughness: 0.5, metalness: 0.3 });
    const caps = (r, l) => new T.CapsuleGeometry(r, l, 8, 24), ring = (p, r, y, m = gray, t = 0.05) => { const o = add(p, new T.TorusGeometry(r, t, 12, 40), m, 0, y, 0); o.rotation.x = Math.PI / 2; return o; };
    const torso = add(body, caps(0.47, 0.42), suit, 0, 1.42, 0); torso.scale.z = 0.82; ring(body, 0.43, 1.06, trim); add(body, caps(0.26, 0.5), suit, 0, 1.55, -0.5).scale.set(1.6, 1, 0.8);
    const pack = add(body, new T.BoxGeometry(0.42, 0.26, 0.1), gray, 0, 1.45, 0.4); for (const [x, c] of [[-0.12, 0xd0202a], [0, 0xd8a010], [0.12, 0x2a8ad8]]) add(pack, new T.SphereGeometry(0.035, 12, 10), std(c, { emissive: c, emissiveIntensity: 0.5 }), x, 0.02, 0.06);
    const head = group(body, 0, 2.2, 0); add(head, new T.SphereGeometry(0.46, 40, 28), suit); const v = add(head, new T.SphereGeometry(0.4, 40, 28), std(0xd89a2a, { metalness: 1, roughness: 0.08, envMapIntensity: 1.6 }), 0, 0.02, 0.13); v.scale.set(0.98, 0.8, 0.92); ring(head, 0.36, -0.4);
    const limb = (x, y, r, l, foot) => { const g = group(body, x, y, 0); add(g, caps(r, l), suit, 0, -l / 2 - 0.05, 0); const low = group(g, 0, -l - 0.12, 0); add(low, caps(r * 0.94, l), suit, 0, -l / 2, 0); ring(low, r * 1.02, -l * 0.7, foot ? gray : trim, 0.03); if (foot) { const b = add(low, caps(r * 1.05, 0.2), gray, 0, -l - 0.12, 0.1); b.rotation.x = Math.PI / 2; } else add(low, new T.SphereGeometry(r * 1.1, 20, 16), gray, 0, -l - 0.1, 0); g.userData.low = low; return g; };
    const arms = [-1, 1].map(s => limb(s * 0.58, 1.78, 0.155, 0.26, false)), legs = [-1, 1].map(s => limb(s * 0.24, 0.98, 0.19, 0.24, true));
    const pose = (time, o = {}) => { const w = Math.sin(time * 10) * (o.run || 0); legs.forEach((l, i) => { const k = (i ? 1 : -1) * w; l.rotation.x = k * 0.9; l.userData.low.rotation.x = Math.max(0, -k) * 1.1 + (o.run || 0) * 0.2; });
      arms.forEach((a, i) => { const s = i ? 1 : -1; a.rotation.x = -s * w * 0.9 - (o.work || 0) * (1.3 + Math.sin(time * 8 + i * 2) * 0.35); a.rotation.z = s * (0.16 + (o.wave || 0) * (2.5 + Math.sin(time * 9 + i) * 0.3)); a.userData.low.rotation.x = -(o.run || 0) * 1.2 - (o.work || 0) * 0.5; }); body.position.y = Math.abs(w) * 0.08; };
    pose(0); return { root, body, head, arms, legs, pose };
  };

  // ---------- the new rocket: bigger than the old one, with a door, and a chrome pearl on the tip ----------
  P.newRocket = () => {
    const root = new T.Group(), parts = [], part = (y, from) => { const g = group(root, 0, y, 0); g.userData = { home: g.position.clone(), from }; parts.push(g); return g; };
    const white = std(0x8f9198, { roughness: 0.3 }), red = std(0xb01a24, { roughness: 0.3 }), blue = std(0x1c4fae, { roughness: 0.3 }), dark = std(0x23262d, { metalness: 0.7, roughness: 0.35 });
    const lathe = (g, pts, m) => add(g, new T.LatheGeometry(new T.SplineCurve(pts.map(p => new T.Vector2(...p))).getPoints(24), 64), m);
    const ring = (g, r, y, m, t = 0.09) => { const o = add(g, new T.TorusGeometry(r, t, 14, 64), m, 0, y, 0); o.rotation.x = Math.PI / 2; };
    const base = part(0, [-9, 5, 3]); add(base, new T.CylinderGeometry(0.85, 1.25, 0.95, 40, 1, true), std(0x23262d, { metalness: 0.7, roughness: 0.35, side: T.DoubleSide }), 0, 0.5, 0); lathe(base, [[1.0, 0.85], [1.5, 1.1], [1.75, 1.9], [1.85, 2.8]], white); ring(base, 1.84, 2.78, red);
    const f = new T.Shape(); f.moveTo(1.4, 3); f.quadraticCurveTo(3.3, 2.2, 3.4, -0.1); f.quadraticCurveTo(2.5, 0.9, 1.3, 0.95); const fin = new T.ExtrudeGeometry(f, { depth: 0.14, bevelThickness: 0.08, bevelSize: 0.08, bevelSegments: 4, curveSegments: 18 }); fin.translate(0, 0, -0.07); for (let i = 0; i < 4; i++) add(base, fin, red).rotation.y = i * Math.PI / 2 + Math.PI / 4;
    const mid = part(2.8, [10, 8, -2]); lathe(mid, [[1.85, 0], [1.9, 1], [1.88, 2], [1.78, 3]], white); ring(mid, 1.78, 3, blue);
    // the doorway: a rounded hole, really a dark warm-lit panel, and a ramp door that folds down
    const pill = (w, h) => { const s = new T.Shape(), r = w / 2, y = h / 2 - r; s.absarc(0, y, r, 0, Math.PI); s.absarc(0, -y, r, Math.PI, Math.PI * 2); return s; }, bend = (g, R) => { const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const a = p.getX(i) / R, r = R + p.getZ(i); p.setX(i, Math.sin(a) * r); p.setZ(i, Math.cos(a) * r); } g.computeVertexNormals(); return g; };
    add(mid, bend(new T.ExtrudeGeometry(pill(1.5, 2.3), { depth: 0.03, bevelEnabled: false, curveSegments: 24 }), 1.89), new T.MeshBasicMaterial({ color: new T.Color(2.2, 1.25, 0.45) }), 0, 1.2, 0).castShadow = false;
    const door = group(mid, 0, 0.05, 1.9); add(door, new T.ExtrudeGeometry(pill(1.5, 2.3), { depth: 0.08, bevelThickness: 0.04, bevelSize: 0.03, bevelSegments: 3, curveSegments: 24 }), white, 0, 1.15, 0); add(door, new T.TorusGeometry(0.3, 0.05, 12, 36), blue, 0, 1.45, 0.12);
    const top = part(5.8, [-8, 12, -3]); lathe(top, [[1.78, 0], [1.6, 1.2], [1.2, 2.5], [0.62, 3.6], [0.14, 4.25]], white); ring(top, 1.6, 1.2, red); for (const s of [-1, 0, 1]) { const a = s * 0.62, w = group(top, 0, 0.62, 0); w.rotation.y = a; add(w, new T.TorusGeometry(0.34, 0.08, 14, 40), dark, 0, 0, 1.72); add(w, new T.CircleGeometry(0.33, 36), std(0x2f86c8, { roughness: 0.05, emissive: 0x2a8ad0, emissiveIntensity: 0.6 }), 0, 0, 1.75); }
    const tip = part(10.05, [6, 14, 4]); add(tip, new T.SphereGeometry(0.34, 48, 32), new T.MeshPhysicalMaterial({ color: 0xf4eefc, metalness: 1, roughness: 0.04, clearcoat: 1, clearcoatRoughness: 0.02, iridescence: 1, iridescenceIOR: 1.7, iridescenceThicknessRange: [180, 420], envMapIntensity: 1.25 }), 0, 0.2, 0);
    const flame = group(root, 0, 0.1, 0), cone = (r, l, c) => { const m = add(flame, new T.ConeGeometry(r, l, 32, 1, true), new T.MeshBasicMaterial({ color: c, transparent: true, opacity: 0.75, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide }), 0, -l / 2, 0); m.rotation.x = Math.PI; m.castShadow = m.receiveShadow = false; }; cone(0.95, 5.2, new T.Color(5, 1.6, 0.3)); cone(0.55, 3.4, new T.Color(6, 4, 1.8)); const fg = glow(new T.Color(4, 1.8, 0.6), 7); fg.position.y = -1; flame.add(fg); flame.visible = false;
    // build(k): 0 = pieces far apart, 1 = finished. The pieces land one after another.
    const build = k => parts.forEach((g, i) => { const u = Math.min(1, Math.max(0, k * parts.length - i)), e = 1 - (1 - u) ** 3, h = g.userData.home, q = g.userData.from; g.visible = u > 0; g.position.set(h.x + q[0] * (1 - e), h.y + q[1] * (1 - e), h.z + q[2] * (1 - e)); g.rotation.set((1 - e) * 1.6, (1 - e) * 4, (1 - e) * -1.2); });
    return { root, parts, door, flame, build, openDoor: k => { door.rotation.x = k * 1.95; }, fire: (on, time = 0) => { flame.visible = on; flame.scale.set(1, 0.85 + Math.sin(time * 47) * 0.12 + Math.sin(time * 31) * 0.08, 1); } };
  };

  // ---------- the twist: a cute alien that turns scary ----------
  // From Stephen: red horns, red teeth, strong bodies and red lines on them. set(0) is cute, set(1) is scary.
  P.scaryAlien = () => {
    const root = new T.Group(), cute = M.alien(), bad = new T.Group(); root.add(cute.root, bad);
    const tex = document.createElement('canvas'); tex.width = tex.height = 512; { const g = tex.getContext('2d'), r = M.rng(5); g.fillStyle = '#000'; g.fillRect(0, 0, 512, 512); g.lineCap = 'round'; for (let i = 0; i < 26; i++) { let x = r() * 512, y = r() * 512, a = r() * 6.28; g.strokeStyle = '#fff'; for (let k = 0; k < 9; k++) { g.lineWidth = 10 - k; g.beginPath(); g.moveTo(x, y); a += (r() - 0.5) * 1.5; x += Math.cos(a) * 26; y += Math.sin(a) * 26; g.lineTo(x, y); g.stroke(); } } }
    const lines = new T.CanvasTexture(tex); lines.wrapS = lines.wrapT = T.RepeatWrapping;
    const skin = std(0x1c5a16, { roughness: 0.4, emissive: 0xff1408, emissiveMap: lines, emissiveIntensity: 1.8 }), horn = std(0x9c0a0c, { roughness: 0.25, emissive: 0x5a0000 }), tooth = std(0xb01014, { roughness: 0.2, emissive: 0x700000 }), black = std(0x060406, { roughness: 0.4 }), eyeM = new T.MeshBasicMaterial({ color: new T.Color(3.4, 0.5, 0.12) });
    const S = (p, r, x, y, z, sx = 1, sy = 1, sz = 1) => { const m = add(p, new T.SphereGeometry(r, 32, 24), skin, x, y, z); m.scale.set(sx, sy, sz); return m; }, cap = (p, r, l, x, y, z, rz = 0) => { const m = add(p, new T.CapsuleGeometry(r, l, 8, 20), skin, x, y, z); m.rotation.z = rz; return m; };
    S(bad, 0.62, 0, 1.75, 0, 1.35, 1, 0.8); S(bad, 0.45, 0, 1.2, 0, 1.05, 1, 0.8); for (const s of [-1, 1]) S(bad, 0.34, s * 0.32, 1.86, 0.3, 1, 0.8, 0.6);
    const legs = [-1, 1].map(s => { const g = group(bad, s * 0.34, 0.95, 0); cap(g, 0.24, 0.34, 0, -0.3, 0); S(g, 0.26, 0, -0.8, 0.1, 1, 0.55, 1.5); return g; });
    const arms = [-1, 1].map(s => { const g = group(bad, s * 0.86, 2.0, 0); S(g, 0.36, 0, 0, 0); cap(g, 0.24, 0.35, s * 0.16, -0.42, 0, s * 0.3); const f = group(g, s * 0.3, -0.78, 0.05); cap(f, 0.23, 0.3, 0, -0.25, 0.12); S(f, 0.27, 0, -0.62, 0.2); for (const c of [-1, 0, 1]) { const k = add(f, new T.ConeGeometry(0.06, 0.24, 12), horn, c * 0.14, -0.84, 0.32); k.rotation.x = Math.PI - 0.5; } return g; });
    const head = group(bad, 0, 2.62, 0.12); S(head, 0.56, 0, 0, 0, 1.12, 0.9, 0.95); S(head, 0.4, 0, -0.28, 0.16, 1.1, 0.7, 1);
    const eyes = [-1, 1].map(s => { const e = add(head, new T.SphereGeometry(0.17, 24, 16), eyeM, s * 0.25, 0.08, 0.45); e.scale.set(1.15, 0.55, 0.4); e.rotation.z = s * 0.45; const b = add(head, new T.CapsuleGeometry(0.07, 0.26, 6, 14), skin, s * 0.26, 0.22, 0.5); b.rotation.z = Math.PI / 2 + s * 0.45; e.castShadow = false; return e; });
    const jaw = add(head, new T.SphereGeometry(0.34, 28, 16), black, 0, -0.26, 0.33); jaw.scale.set(1.05, 0.55, 0.75); for (let i = 0; i < 7; i++) { const x = (i - 3) * 0.095, z = 0.33 + Math.sqrt(Math.max(0, 0.065 - x * x * 0.55)); for (const u of [1, -1]) { const t = add(head, new T.ConeGeometry(0.05, 0.17, 14), tooth, x, -0.26 + u * 0.1, z); if (u > 0) t.rotation.x = Math.PI; } }
    for (const s of [-1, 1]) { const c = new T.CatmullRomCurve3([[0, 0, 0], [0.22, 0.18, 0], [0.32, 0.48, 0.04], [0.2, 0.8, 0.12]].map(q => new T.Vector3(q[0] * s, q[1], q[2]))), g = new T.TubeGeometry(c, 28, 1, 18), p = g.attributes.position; for (let i = 0; i <= 28; i++) { const o = c.getPointAt(i / 28), k = 0.15 * (1 - i / 28) + 0.012; for (let j = 0; j <= 18; j++) { const n = i * 19 + j; p.setXYZ(n, o.x + (p.getX(n) - o.x) * k, o.y + (p.getY(n) - o.y) * k, o.z + (p.getZ(n) - o.z) * k); } } g.computeVertexNormals(); add(head, g, horn, s * 0.34, 0.34, 0); }
    const set = k => { cute.root.visible = k < 0.5; bad.visible = k >= 0.5; const a = 1 + Math.sin(Math.min(1, k * 2) * 9) * 0.06 * Math.min(1, k * 6); cute.root.scale.set(a + k * 0.7, a + k * 1.1, a + k * 0.7); const e = Math.min(1, Math.max(0, (k - 0.5) * 2)); bad.scale.setScalar(0.62 + 0.38 * (1 - (1 - e) ** 3) + Math.sin(e * Math.PI) * 0.1); skin.emissiveIntensity = 1.8 + (1 - e) * 5; };
    const pose = (time, o = {}) => { const l = o.laugh || 0; cute.arms.forEach((m, i) => { m.rotation.z = (i ? 1 : -1) * (2.4 + Math.sin(time * 8 + i) * 0.3); }); head.rotation.x = -l * (0.2 + Math.sin(time * 16) * 0.09); jaw.scale.y = 0.55 + l * (0.35 + Math.sin(time * 16) * 0.2); arms.forEach((g, i) => { const s = i ? 1 : -1; g.rotation.z = s * (0.12 + (o.flex || 0) * 1.1 + Math.sin(time * 2 + i) * 0.05); g.rotation.x = -(o.flex || 0) * 0.6; }); bad.position.y = Math.abs(Math.sin(time * 8)) * l * 0.07; };
    set(0); pose(0); return { root, cute, bad, head, arms, legs, eyes, set, pose };
  };
  return P;
})();
