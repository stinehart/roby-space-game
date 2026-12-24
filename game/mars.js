// Mars: little realistic red rocks, then Dot the robot. Change numbers in "rocks" to make it easier or harder (what they mean: moon.js).
// Stephen's: red rocks, black void, Dot with a glass dome and tentacles, 4 hits. Suggested: whirlwinds that throw Roby up (whirl, twist: see adventure.js), little dome robots,
// rocks that float up and down (move), Mars's two moons, the blue glow round the sun (real Mars has that), Dot's steel balls and spin.

window.PLANET = { id: 'mars', title: 'Mars', next: 'mercury.html', tune: 'mars', edge: 10, first: 6,
  look: { seed: 11, sky: false, hills: 1.05, dust: [[0.27, 0.098, 0.046], [0.43, 0.185, 0.088]], sun: 0xffead2, sunPower: 9.5, haze: [0.36, 0.165, 0.085], hazeSun: [0.2, 0.42, 0.85], hazeThick: 0.0065, above: 0x6b3f2c, below: 0xa8613f, fill: 0.75, rim: 0xffb27a, rimPower: 0.7 },
  foe: () => DomeBot(), foeShot: () => SteelBall(), boss: kit => Dot(kit), extras: kit => MarsThings(kit),
  rocks: [
    { gap: 3, w: 8, up: 0.3, n: 2, whirl: 0.6 },
    { gap: 3, w: 5, up: 0.6, n: 1 }, { gap: 3, w: 5, up: 0.7, breaks: 0.95, n: 1 },
    { gap: 3, w: 9, up: 0.4, cage: 0.65, n: 3 },
    { gap: 3.5, w: 11, up: -0.6, foe: [0.65], n: 2, sign: 'X', view: 'side' },
    { gap: 3.5, w: 5, up: 0.8, move: 0.9 },
    { gap: 3.5, w: 9, up: 0.4, cage: 0.65, n: 3 },
    { gap: 3, w: 9, up: 0.3, whirl: 0.62, n: 1, twist: 0.62 },
    { gap: 3, w: 9, up: 11, cage: 0.62, n: 4, vista: 1 },
    { gap: 6, w: 9, up: -5.6, arc: 3, cage: 0.62, n: 2 },
    { gap: 3, w: 4.2, up: 1.4, breaks: 0.8, n: 1 }, { gap: 2.8, w: 4.2, up: 0.5, breaks: 0.8, n: 1, view: 'high' }, { gap: 2.8, w: 4.2, up: 0.5, breaks: 0.8, n: 1 },
    { gap: 3, w: 12, up: 0.2, boulder: 0.62, heart: 0.25, n: 3, sign: 'B', view: 'back' },
    { gap: 3.5, w: 9, up: -1, secret: 'water', cage: 0.75, n: 2, sign: 'A 1' },
    { gap: 3.5, w: 12, up: 0.5, n: 2, rain: 1, foe: [0.8] },
    { gap: 3, w: 5, up: 3.2, n: 1 }, { gap: 3, w: 5, up: 3.2, breaks: 0.95, n: 1, view: 'low' },
    { gap: 3, w: 9, up: 3.2, cage: 0.62, n: 3 },
    { gap: 7, w: 9, up: -8, arc: 4, cage: 0.62, n: 2, ufo: 'laser' },
    { gap: 3.5, w: 5, up: 0.6, move: 1.1 }, { gap: 3.5, w: 5, up: 0.4, move: 1.1 },
    { gap: 3.5, w: 10, up: 0.3, cage: 0.7, heart: 0.3, n: 3, ufo: 'look' },
    { gap: 3, w: 9, up: 0, whirl: 0.62, n: 1, twist: 0.62 },
    { gap: 3, w: 11, up: 12.5, foe: [0.7], n: 2, view: 'wide' },
    { gap: 3.5, w: 9, up: 0.5, cage: 0.62, n: 4, chase: 6 },
    { gap: 3, w: 4, up: -4.4, breaks: 0.7, n: 1, bridge: 1 }, { gap: 0.12, w: 4, up: -0.1, breaks: 0.7, bridge: 1 }, { gap: 0.12, w: 4, up: 0.05, breaks: 0.7, n: 1, bridge: 1 }, { gap: 0.12, w: 4, up: -0.05, breaks: 0.7, bridge: 1 }, { gap: 0.12, w: 4, up: 0, breaks: 0.7, n: 1, bridge: 1 },
    { gap: 2.8, w: 9, up: -3.2, cage: 0.65, n: 3 },
    { gap: 3.5, w: 9, up: -3.4, secret: 'lava', cage: 0.75, n: 2, sign: 'A 2', view: 'far' },
    { gap: 6.5, w: 10, up: -5, arc: 3, cage: 0.7, heart: 0.35, n: 2 },
    { gap: 3.5, w: 13, up: -1, foe: [0.35, 0.75], n: 3, sign: 'F', rain: 1 },
    { gap: 3, w: 9, up: -1.5, cage: 0.62, n: 3 },
    { gap: 3, w: 5, up: -3, breaks: 0.95, n: 1, view: 'side' },
    { gap: 3, w: 9, up: -1.5, cage: 0.62, n: 3 },
    { gap: 3.5, w: 10, up: -1, cage: 0.75, heart: 0.35, n: 3 },
    { gap: 3.5, w: 8, up: -0.6, n: 3, twist: 0.5 },
  ] };

// ---------- bodies ----------
const steelMat = () => M.tools.once('steelM', () => M.tools.std(0x9fb0c4, { metalness: 0.75, roughness: 0.26 }));
const glassMat = () => M.tools.once('glassM', () => new THREE.MeshPhysicalMaterial({ color: 0xd6f2ff, transparent: true, opacity: 0.22, roughness: 0.02, clearcoat: 1, metalness: 0, depthWrite: false }));
const SteelBall = () => { const T = THREE, { single, merge, once, std } = M.tools; return single(once('sball', () => merge([[new T.SphereGeometry(0.3, 24, 18), 0x5a6a80], [new T.TorusGeometry(0.3, 0.05, 10, 32), 0xffb020, 0, 0, 0, Math.PI / 2], [new T.SphereGeometry(0.1, 14, 10), 0xff3020, 0, 0, 0.26]])), once('sballm', () => new T.MeshStandardMaterial({ vertexColors: true, metalness: 0.5, roughness: 0.25 }))); };
// a little robot ball with a dome, Dot's helper (suggested)
const DomeBot = () => {
  const T = THREE, { mesh, std, rbox, angryEyes, BLACK } = M.tools, root = new T.Group(), ball = new T.Group(); root.add(ball); ball.position.y = 1.1;
  const red = std(0xc7421a, { roughness: 0.3, metalness: 0.3 }), b = mesh(new T.SphereGeometry(0.95, 40, 28), red, 0, 0, 0, ball); b.scale.y = 0.86;
  const band = mesh(new T.TorusGeometry(0.93, 0.07, 12, 48), steelMat(), 0, -0.12, 0, ball); band.rotation.x = Math.PI / 2;
  const d = mesh(new T.SphereGeometry(0.6, 32, 16, 0, 6.2832, 0, 1.5708), glassMat(), 0, 0.62, 0, ball); d.castShadow = false;
  mesh(new T.CylinderGeometry(0.03, 0.03, 0.3, 10), steelMat(), 0, 0.85, 0, ball); mesh(new T.SphereGeometry(0.1, 16, 12), new T.MeshBasicMaterial({ color: new T.Color(5, 1.2, 0.3) }), 0, 1.03, 0, ball);
  angryEyes(ball, 0.18, 0.8, 0.32, 0.24, red);
  const feet = [-1, 1].map(s => mesh(rbox(0.42, 0.26, 0.62, 0.12), BLACK, s * 0.4, 0.13, 0.12, root));
  return { root, ball, feet };
};

// Dot the robot: steel body, glass dome with a glowing brain light, six tentacles that hold him up and swing.
const Dot = ({ T, Sound, P, R, G, FAR, cl, puff, tone, toss, ground, shake, touch, time, wave }) => {
  const { mesh, std, rbox, angryEyes } = M.tools, root = new T.Group(), body = new T.Group(); root.add(body);
  const steel = steelMat(), paint = std(0x1f8f86, { roughness: 0.28, metalness: 0.35 }), dark = std(0x20262e, { roughness: 0.45 });
  const hull = mesh(new T.SphereGeometry(1.12, 48, 32), paint, 0, 0, 0, body); hull.scale.set(1.05, 0.82, 0.9);
  const skirt = mesh(new T.TorusGeometry(1.0, 0.17, 16, 56), steel, 0, -0.38, 0, body); skirt.rotation.x = Math.PI / 2; skirt.scale.y = 0.88;
  const collar = mesh(new T.TorusGeometry(0.78, 0.12, 14, 48), steel, 0, 0.72, 0, body); collar.rotation.x = Math.PI / 2;
  const dome = mesh(new T.SphereGeometry(0.84, 40, 20, 0, 6.2832, 0, 1.75), glassMat(), 0, 0.82, 0, body); dome.scale.y = 1.12; dome.castShadow = false; dome.renderOrder = 3;
  const lampM = new T.MeshBasicMaterial({ color: new T.Color(0.5, 3, 4) }), brain = new T.Group(); brain.position.y = 1.12; body.add(brain); // the light inside the dome tells what he will do next
  mesh(new T.SphereGeometry(0.3, 28, 20), lampM, 0, 0.08, 0, brain); mesh(new T.CylinderGeometry(0.16, 0.24, 0.34, 20), dark, 0, -0.26, 0, brain); for (const s of [-1, 1]) { const q = mesh(new T.TorusGeometry(0.42, 0.025, 8, 36), steel, 0, 0.08, 0, brain); q.rotation.set(1.2, s * 0.6, 0); }
  angryEyes(body, 0.16, 0.86, 0.4, 0.3, paint);
  const mouth = mesh(rbox(0.9, 0.26, 0.12, 0.06, 4), dark, 0, -0.32, 0.92, body); for (let i = -2; i <= 2; i++) mesh(rbox(0.1, 0.2, 0.06, 0.02, 2), steel, i * 0.17, 0, 0.06, mouth);
  for (let i = 0; i < 10; i++) { const a = i / 10 * 6.283; mesh(new T.SphereGeometry(0.06, 12, 8), steel, Math.cos(a) * 1.02, 0.3, Math.sin(a) * 0.86, body); }
  // tentacles: chains of rings, bent every frame
  const N = 9, ringG = new T.SphereGeometry(1, 18, 14), chain = new T.InstancedMesh(ringG, std(0x7f8ea2, { metalness: 0.7, roughness: 0.3 }), 6 * N), tipM = std(0xff8a1f, { roughness: 0.35 }), tips = [0, 1, 2, 3, 4, 5].map(() => mesh(new T.SphereGeometry(0.21, 20, 16), tipM, 0, 0, 0, root)); chain.castShadow = true; chain.frustumCulled = false; root.add(chain);
  tone(root); root.scale.setScalar(1.12);
  const m4 = new T.Matrix4(), q0 = new T.Quaternion(), a3 = new T.Vector3(), b3 = new T.Vector3(), c3 = new T.Vector3(), p3 = new T.Vector3(), s3 = new T.Vector3();
  let spin = 0, spread = 0, lean = 0, high = 1.9, shield;
  shield = mesh(new T.SphereGeometry(2.05, 32, 20), new T.MeshPhysicalMaterial({ color: 0x8fe9ff, transparent: true, opacity: 0.18, roughness: 0.05, emissive: 0x2090ff, emissiveIntensity: 0.3, depthWrite: false }), 0, 1.9, 0, root); shield.castShadow = false; shield.visible = false;
  const pose = dt => {
    const t = time(), wantHigh = P.do === 'dizzy' ? 1.35 : 1.95; high += (wantHigh - high) * Math.min(1, dt * 6); spread += ((P.do === 'spin' ? 1 : 0) - spread) * Math.min(1, dt * 7); lean += ((P.do === 'dizzy' ? Math.sin(t * 7) * 0.16 : 0) - lean) * Math.min(1, dt * 8);
    body.position.y = high + Math.sin(t * 3) * 0.06 - P.squash * 0.8; body.rotation.set(0, spin, lean); body.scale.set(1 + P.squash * 0.4, 1 - P.squash, 1 + P.squash * 0.4);
    for (let k = 0; k < 6; k++) { const a = k / 6 * 6.283 + 0.4 + spin, sway = Math.sin(t * 5 + k * 1.9), lift = P.do === 'throw' && k < 2 || P.wave > 0 && k === 1 ? 1 : 0, reach = 1.15 + spread * 1.35 + 0.1 * sway;
      a3.set(Math.cos(a) * 0.75, high - 0.5, Math.sin(a) * 0.62); c3.set(Math.cos(a) * reach * 1.35, 0.2 + spread * (1 + 0.2 * sway) + Math.max(0, sway) * 0.22 * (Math.abs(P.vx) > 0.1 ? 1 : 0.2), Math.sin(a) * reach * 0.9);
      if (lift) c3.set((k ? 1 : -1) * 1.9 + (P.wave > 0 ? Math.sin(t * 13) * 0.45 : 0), high + 1.5 + sway * 0.2, 0.7); b3.set(Math.cos(a) * (1.7 + spread * 0.5), lift ? high + 0.1 : high - 0.1 + spread * 0.2, Math.sin(a) * 1.2);
      for (let i = 0; i < N; i++) { const u = i / N, v = 1 - u, r = 0.2 - u * 0.075; p3.set(0, 0, 0).addScaledVector(a3, v * v).addScaledVector(b3, 2 * u * v).addScaledVector(c3, u * u); chain.setMatrixAt(k * N + i, m4.compose(p3, q0, s3.set(r, r, r))); } tips[k].position.copy(c3); }
    chain.instanceMatrix.needsUpdate = true;
    const hot = P.do === 'ready' || P.do === 'spin'; lampM.color.setRGB(...(hot ? [7, 0.7 + Math.sin(t * 30) * 0.5, 0.3] : P.do === 'dizzy' ? [4, 3.2, 0.4] : [0.5, 3, 4])); brain.rotation.y = t * 2;
    root.position.set(P.x, P.y, 0); shield.visible = P.inv > 0 && P.hp > 0;
  };
  const go = (what, t) => { P.do = what; P.t = t; P.st = what === 'spin' || what === 'drop' ? 'air' : 'wait'; };
  return { name: 'Dot', tune: 'dot', root, h: 2, icon: 'radial-gradient(circle at 50% 38%, #bff4ff 0 26%, #1f8f86 28% 60%, #20262e 62%)',
    start() { go('drop', 9); spin = 0; root.scale.setScalar(1.12); },
    reset() { P.do = 'drop'; spin = 0; root.scale.setScalar(1.12); root.rotation.set(0, 0, 0); },
    hurt(dir, dmg) { if (dmg === 1 || dmg === undefined) go('dizzy', Math.max(P.t, 0.9)); }, guard: () => P.do !== 'dizzy', // only a dizzy Dot can be hurt
    dying(t, dt) { P.do = 'dizzy'; spin += dt * (6 + t * 14); pose(dt); dome.position.y = 0.82 + t * 5; dome.rotation.z = t * 5; root.scale.setScalar(Math.max(0.01, 1.12 - Math.max(0, t - 0.9) * 2)); for (let i = 0; i < 4; i++) puff(P.x, P.y + 2, 0, (Math.random() - 0.5) * 7, 2 + Math.random() * 6, (Math.random() - 0.5) * 5); if (t > 1.45) { dome.position.y = 0.82; dome.rotation.z = 0; return true; } return false; },
    step(dt) {
      const g = ground(P.x, 0), d = R.x - P.x; P.t -= dt; const hard = 5 - Math.ceil(P.hp); // 1 at the start, 4 for the last block
      if (P.do === 'drop') { P.vy -= G * dt; P.y += P.vy * dt; if (P.y <= g) { P.y = g; P.squash = 0.3; shake(0.28); Sound.play('thud', 0, P); for (let i = 0; i < 50; i++) puff(P.x + Math.cos(i) * 1.6, g + 0.1, Math.sin(i) * 1.4, Math.cos(i) * 3, 1 + (i % 5) * 0.4, Math.sin(i) * 3); go('walk', 1); } }
      else {
        P.y = g;
        if (P.do === 'walk') { P.vx = cl(d, -1, 1) * 2; if (P.t <= 0) { go('throw', 0.8); P.shot = false; } }
        else if (P.do === 'throw') { P.vx = 0; if (P.t < 0.35 && !P.shot) { P.shot = true; const n = hard > 2 ? 3 : hard; for (let i = 0; i < n; i++) toss(P.x + (i % 2 ? 1.9 : -1.9), g + 3.9, (i - (n - 1) / 2) * 4.5); } if (P.t <= 0) go('ready', 0.85); }
        else if (P.do === 'ready') { P.vx = 0; spin += dt * 5; if (P.t <= 0) { P.dir = Math.sign(d) || 1; go('spin', 1.5); Sound.play('flip', 0, P); } }
        else if (P.do === 'spin') { P.vx = P.dir * (8.5 + hard * 0.7); spin += dt * 17; if (Math.random() < dt * 40) puff(P.x, g + 0.1, 0.8, -P.dir * 2, 1.5, Math.random() * 2); if (P.t <= 0 || P.x < FAR + 6 || P.x > FAR + 39) { P.x = cl(P.x, FAR + 6, FAR + 39); go('dizzy', 2.6); Sound.play('thud', 0, P); wave(P.x); } }
        else if (P.do === 'dizzy') { P.vx = 0; if (P.t <= 0) go('walk', 1.1 - hard * 0.15); }
        P.x = cl(P.x + P.vx * dt, FAR + 5, FAR + 40);
      }
      if (P.do !== 'spin' && P.do !== 'ready') { const face = cl(d * 0.12, -0.7, 0.7); spin = Math.atan2(Math.sin(spin - face), Math.cos(spin - face)) * (1 - Math.min(1, dt * 7)) + face; }
      touch(); pose(dt);
    } };
};

// ---------- things in the sky and dust whirls ----------
const MarsThings = ({ T, M, sky, scene, plats, R, puff, Sound, SUN, mode, time, rockGeo, ctl }) => {
  const S = SUN, moonM = (c, k) => { const m = new T.Mesh(rockGeo, new T.ShaderMaterial({ vertexShader: 'varying vec3 n,p;void main(){p=position;n=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.);}', fragmentShader: `varying vec3 n,p;float h(vec3 q){return fract(sin(dot(floor(q),vec3(12.9,78.2,37.7)))*43758.5);}void main(){float l=max(0.,dot(normalize(n),normalize(vec3(${S.x},${S.y},${S.z}))));gl_FragColor=vec4(vec3(${c})*(l*2.4+.05)*(.85+.3*h(p*9.)),1.);}` })); m.scale.setScalar(k); sky.add(m); return m; };
  const phobos = moonM('.62,.5,.42', 13), deimos = moonM('.7,.6,.52', 4.5); phobos.position.set(46, 50, -345); deimos.position.set(-52, 58, -350); phobos.rotation.set(0.4, 1, 0.3);
  const earth = new T.Sprite(new T.SpriteMaterial({ map: M.glowTex(), color: new T.Color(0.9, 1.9, 4), blending: T.AdditiveBlending, transparent: true, depthWrite: false })); earth.position.set(14, 66, -340); earth.scale.setScalar(4.5); sky.add(earth); // home is just a blue dot from here
  return { step(dt) { phobos.rotation.y += dt * 0.02; } };
};
