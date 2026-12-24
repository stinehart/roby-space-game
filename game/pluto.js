// Pluto, the 4th planet: iron plates over the black void, 15 caged aliens, then the Evil Genius. See moon.js for what each word means.
// Suggested, not Stephen's: where each plate and remote is, the two plates that ride up and down (move), the grumpy ornaments,
// the round moon Charon in the sky, the floating iron far away, the two tunes.

const PlutoSky = ({ T, scene, sky, FAR }) => {
  const charon = new T.Mesh(new T.SphereGeometry(30, 64, 48), new T.MeshStandardMaterial({ color: 0x6a626c, roughness: 1, bumpMap: Iron.make().orm, bumpScale: 5 })); charon.position.set(82, 66, -300); sky.add(charon);
  // old iron drifting far away
  const N = 46, r = M.rng(77), bits = new T.InstancedMesh(new T.BoxGeometry(1, 0.22, 0.7), Iron.flat(1, 1, { color: 0x8890a0 }), N), m = new T.Matrix4(), q = new T.Quaternion(), e = new T.Euler(), list = Array.from({ length: N }, () => ({ p: new T.Vector3(-20 + r() * (FAR + 80), -26 + r() * 50, -28 - r() * 60), s: 1.5 + r() * 6, a: r() * 6, b: r() * 6, w: (r() - 0.5) * 0.25 }));
  bits.frustumCulled = false; scene.add(bits); let t = 0; const put = () => { list.forEach((o, i) => bits.setMatrixAt(i, m.compose(o.p, q.setFromEuler(e.set(o.a + t * o.w, o.b, t * o.w * 0.6)), new T.Vector3(o.s, o.s, o.s)))); bits.instanceMatrix.needsUpdate = true; }; put();
  return { step(dt) { t += dt; put(); } };
};

window.PLANET = { id: 'pluto', title: 'Pluto', next: 'ending.html', tune: 'pluto', edge: 10, first: 6, cost: 0,
  look: { ground: false, sky: false, seed: 9, sun: 0xf2f4ff, sunPower: 8.5, rim: 0x8f6cff, rimPower: 1.1, above: 0x2a2f55, below: 0x3a2a4a, fill: 0.7 },
  slab: () => Iron.slab(), foe: i => M.goon([0x7a2be0, 0xd0481a, 0x0f8f5a][i % 3]), extras: kit => PlutoSky(kit), boss: kit => Genius(kit), rocks: [
  { gap: 3, w: 9, up: 0.3, n: 3, twist: 0.55 },
  { gap: 3.5, w: 6, up: 7, breaks: 0.9, n: 2 },
  { gap: 4, w: 9, up: 3.8, cage: 0.62, n: 2, view: 'side' },
  { gap: 4, w: 12, up: 0, n: 3, rain: 1, foe: [0.8] },
  { gap: 6, w: 9, up: -6, arc: 3, cage: 0.62 },
  { gap: 3, w: 6, up: 4.6, breaks: 0.95, n: 1, view: 'low' },
  { gap: 3.5, w: 11, up: 1, cage: 0.72, heart: 0.3, n: 2, zip: 1 },
  { gap: 24.18, w: 11, up: 0.0, cage: 0.72, n: 3, line: 8 },
  { gap: 3.5, w: 13, up: -1, boulder: 0.62, n: 3, ufo: 'laser' },
  { gap: 4, w: 9, up: 1, secret: 'lava', n: 2, sign: 'A 2', view: 'back' },
  { gap: 3.5, w: 10, up: -1, cage: 0.65, n: 2 },
  { gap: 4.5, w: 6, up: 0.6, move: 0.9, view: 'far' },
  { gap: 4.5, w: 10, up: 0.6, cage: 0.65, n: 2 },
  { gap: 4, w: 14, up: -1, n: 3, rain: 1, foe: [0.75] },
  { gap: 3.5, w: 9, up: 0.5, heart: 0.4, n: 2, sign: 'J J J', twist: 0.6 },
  { gap: 3, w: 9, up: 12.5, cage: 0.62, n: 3, vista: 1 },
  { gap: 6.5, w: 10, up: -6.5, arc: 3, cage: 0.65, chase: 3 },
  { gap: 3.5, w: 6, up: 2.5, breaks: 0.9, n: 2 }, { gap: 3.5, w: 6, up: 2.5, breaks: 0.9, n: 2 },
  { gap: 4, w: 11, up: -4, cage: 0.72, n: 2 },
  { gap: 4, w: 9, up: -4.6, secret: 'water', n: 2, sign: 'A 1', view: 'high' },
  { gap: 3.5, w: 13, up: -2, foe: [0.35], cage: 0.82, n: 2, rain: 1 },
  { gap: 7, w: 10, up: -5, arc: 4, cage: 0.7, heart: 0.35, view: 'wide' },
  { gap: 4.5, w: 6, up: 0.4, move: 1.1, ufo: 'laser' },
  { gap: 4.5, w: 9, up: 0.6, cage: 0.65, n: 2, chase: 5 },
  { gap: 2.6, w: 3.7, up: 0, breaks: 0.6, n: 1, bridge: 2 }, { gap: 0.12, w: 3.7, up: 0, breaks: 0.6, bridge: 2 }, { gap: 0.12, w: 3.7, up: 0.05, breaks: 0.6, n: 1, bridge: 2 }, { gap: 0.12, w: 3.7, up: 0, breaks: 0.6, bridge: 2 },
  { gap: 2.6, w: 10, up: -0.6, cage: 0.68, n: 2 },
  { gap: 4, w: 14, up: -0.8, foe: [0.45], cage: 0.85, n: 3, rain: 1 },
  { gap: 4, w: 10, up: -0.6, cage: 0.65, n: 2 },
  { gap: 3.5, w: 9, up: -0.5, heart: 0.7, n: 3, twist: 0.5 },
] };
