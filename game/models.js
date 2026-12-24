// Every character and object in the game, built from smooth rounded shapes.
// Models face +z (toward the camera) and stand on y = 0.
const M = {};
{
  const T = THREE;

  // ---------- helpers ----------
  const std = (color, o = {}) => new T.MeshStandardMaterial({ color, roughness: 0.45, metalness: 0, ...o });
  const mesh = (geo, mat, x = 0, y = 0, z = 0, parent) => {
    const m = new T.Mesh(geo, mat);
    m.position.set(x, y, z);
    m.castShadow = m.receiveShadow = true;
    if (parent) parent.add(m);
    return m;
  };

  // A box with properly rounded corners.
  const rbox = (w, h, d, r = 0.1, s = 7) => {
    const g = new T.BoxGeometry(1, 1, 1, s, s, s);
    const p = g.attributes.position, n = g.attributes.normal, uv = g.attributes.uv;
    const v = new T.Vector3(), q = new T.Vector3();
    const bx = w / 2 - r, by = h / 2 - r, bz = d / 2 - r;
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i);
      q.copy(v).normalize();
      const x = bx * Math.sign(v.x) + q.x * r, y = by * Math.sign(v.y) + q.y * r, z = bz * Math.sign(v.z) + q.z * r;
      p.setXYZ(i, x, y, z);
      const flat = Math.abs(n.getX(i)) > 0.5 ? [z / d, y / h] : Math.abs(n.getY(i)) > 0.5 ? [x / w, z / d] : [x / w, y / h];
      uv.setXY(i, flat[0] + 0.5, flat[1] + 0.5);
      n.setXYZ(i, q.x, q.y, q.z);
    }
    return g;
  };

  // Join many coloured pieces into one mesh, so 90 remotes stay fast.
  const merge = parts => {
    const pos = [], nor = [], col = [], c = new T.Color();
    for (const [geo, color, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, s = 1] of parts) {
      const g = (geo.index ? geo.toNonIndexed() : geo.clone());
      const sc = Array.isArray(s) ? new T.Vector3(...s) : new T.Vector3(s, s, s);
      g.applyMatrix4(new T.Matrix4().compose(new T.Vector3(x, y, z), new T.Quaternion().setFromEuler(new T.Euler(rx, ry, rz)), sc));
      c.set(color);
      const P = g.attributes.position, N = g.attributes.normal;
      for (let i = 0; i < P.count; i++) {
        pos.push(P.getX(i), P.getY(i), P.getZ(i));
        nor.push(N.getX(i), N.getY(i), N.getZ(i));
        col.push(c.r, c.g, c.b);
      }
    }
    const out = new T.BufferGeometry();
    out.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
    out.setAttribute('normal', new T.Float32BufferAttribute(nor, 3));
    out.setAttribute('color', new T.Float32BufferAttribute(col, 3));
    return out;
  };

  const canvasTex = (w, h, draw, srgb = true) => {
    const c = document.createElement('canvas');
    c.width = w; c.height = h;
    draw(c.getContext('2d'), w, h);
    const t = new T.CanvasTexture(c);
    if (srgb) t.colorSpace = T.SRGBColorSpace;
    t.anisotropy = 4;
    return t;
  };

  // Seeded random and smooth noise.
  const rng = seed => () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
  const hash = (x, y, z) => { const s = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453; return s - Math.floor(s); };
  const noise = (x, y, z) => {
    const X = Math.floor(x), Y = Math.floor(y), Z = Math.floor(z);
    const f = t => t * t * (3 - 2 * t), l = (a, b, t) => a + (b - a) * t;
    const u = f(x - X), v = f(y - Y), w = f(z - Z);
    const e = k => l(l(hash(X, Y, Z + k), hash(X + 1, Y, Z + k), u), l(hash(X, Y + 1, Z + k), hash(X + 1, Y + 1, Z + k), u), v);
    return l(e(0), e(1), w);
  };
  const fbm = (x, y, z) => noise(x, y, z) * 0.55 + noise(x * 2.1, y * 2.1, z * 2.1) * 0.28 + noise(x * 4.3, y * 4.3, z * 4.3) * 0.17;

  const BLACK = std(0x15161a, { roughness: 0.5 });
  const GRAY = std(0x9aa0a8, { roughness: 0.5, metalness: 0.3 });
  const WHITE = std(0xf1f1f4, { roughness: 0.35 });

  // ---------- Roby ----------
  M.roby = () => {
    const blue = std(0x3a70ca, { roughness: 0.38 });
    const root = new T.Group(), yaw = new T.Group(), flip = new T.Group(), body = new T.Group();
    root.add(yaw); yaw.add(flip); flip.position.y = 1; flip.add(body); body.position.y = -1;

    // body, chest panel lines and robot-face badge
    const chest = rbox(1.02, 0.92, 0.84, 0.17);
    const cp = chest.attributes.position;
    for (let i = 0; i < cp.count; i++) cp.setX(i, cp.getX(i) * (0.93 + 0.16 * (cp.getY(i) + 0.3)));
    mesh(chest, blue, 0, 0.72, 0, body);
    const lines = canvasTex(512, 512, g => {
      g.strokeStyle = '#123a80'; g.lineWidth = 7; g.lineJoin = 'round';
      const L = (...p) => { g.beginPath(); p.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.stroke(); };
      L([60, 20], [110, 150], [130, 500]); L([452, 20], [402, 150], [382, 500]);
      L([170, 500], [170, 170], [130, 90]); L([342, 500], [342, 170], [382, 90]);
      L([170, 260], [342, 260]); L([170, 345], [342, 345]); L([170, 430], [342, 430]);
      g.beginPath(); g.arc(256, -20, 130, 0.25, Math.PI - 0.25); g.stroke();
      g.strokeStyle = g.fillStyle = '#0c1c3c'; g.lineWidth = 6;
      g.beginPath(); g.roundRect(208, 158, 96, 62, 28); g.stroke();
      g.beginPath(); g.roundRect(222, 170, 68, 38, 18); g.stroke();
      g.beginPath(); g.arc(243, 189, 6, 0, 7); g.arc(269, 189, 6, 0, 7); g.fill();
      L([256, 158], [256, 142]); g.beginPath(); g.arc(256, 137, 7, 0, 7); g.fill();
    });
    const decal = mesh(new T.PlaneGeometry(0.84, 0.76), new T.MeshStandardMaterial({ map: lines, transparent: true, roughness: 0.4, polygonOffset: true, polygonOffsetFactor: -2 }), 0, 0.74, 0.424, body);
    decal.castShadow = false;

    // neck
    mesh(new T.CylinderGeometry(0.25, 0.31, 0.32, 32), blue, 0, 1.25, 0, body);
    for (const [y, r] of [[1.17, 0.31], [1.27, 0.28]]) mesh(new T.TorusGeometry(r, 0.025, 10, 36), blue, 0, y, 0, body).rotation.x = Math.PI / 2;

    // head: wide rounded blue shell, black face, two glowing eyes
    const head = new T.Group(); head.position.set(0, 1.62, 0.02); body.add(head);
    const pill = (w, h, r, C = T.Shape) => { const s = new C(), x = w / 2 - r, y = h / 2 - r; s.absarc(x, y, r, 0, Math.PI / 2); s.absarc(-x, y, r, Math.PI / 2, Math.PI); s.absarc(-x, -y, r, Math.PI, Math.PI * 1.5); s.absarc(x, -y, r, Math.PI * 1.5, Math.PI * 2); return s; };
    mesh(rbox(1.34, 0.76, 0.66, 0.28, 11), blue, 0, 0, -0.08, head);
    const rim = pill(1.34, 0.76, 0.29); rim.holes.push(pill(1.24, 0.66, 0.24, T.Path));
    const shell = new T.ExtrudeGeometry(rim, { depth: 0.42, bevelThickness: 0.025, bevelSize: 0.018, bevelSegments: 4, curveSegments: 20 });
    { const p = shell.attributes.position; for (let i = 0; i < p.count; i++) if (p.getZ(i) > 0.2) p.setZ(i, p.getZ(i) + p.getY(i) * 0.2); shell.computeVertexNormals(); } // the top sticks out like a cap
    mesh(shell, blue, 0, 0, 0.0, head);
    const face = new T.ExtrudeGeometry(pill(1.16, 0.58, 0.22), { depth: 0.3, bevelThickness: 0.04, bevelSize: 0.04, bevelSegments: 5, curveSegments: 20 });
    mesh(face, std(0x0d0e11, { roughness: 0.4 }), 0, 0, 0.04, head);
    const glow = canvasTex(128, 128, g => {
      const r = g.createRadialGradient(60, 58, 4, 64, 64, 64);
      r.addColorStop(0, '#9fe6ff'); r.addColorStop(0.28, '#2f8cff'); r.addColorStop(0.62, '#1030ff'); r.addColorStop(1, '#0610a8');
      g.fillStyle = r; g.fillRect(0, 0, 128, 128);
    });
    const eyes = [];
    for (const s of [-1, 1]) {
      mesh(new T.TorusGeometry(0.205, 0.035, 12, 36), std(0x24262c, { roughness: 0.35 }), s * 0.29, -0.02, 0.385, head);
      const e = new T.Group(); e.position.set(s * 0.29, -0.02, 0.385); head.add(e);
      const lens = mesh(new T.CircleGeometry(0.195, 40), new T.MeshBasicMaterial({ map: glow, toneMapped: false }), 0, 0, 0.012, e); lens.castShadow = false;
      const dome = mesh(new T.SphereGeometry(0.195, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), new T.MeshPhysicalMaterial({ color: 0x3a70ff, transparent: true, opacity: 0.22, roughness: 0.05, clearcoat: 1 }), 0, 0, 0.012, e);
      dome.rotation.x = Math.PI / 2; dome.scale.y = 0.5; dome.castShadow = false;
      const glint = mesh(new T.CircleGeometry(0.036, 16), new T.MeshBasicMaterial({ color: 0xffffff }), -0.05, 0.08, 0.115, e); glint.castShadow = false;
      eyes.push(e);
      const ear = mesh(new T.CylinderGeometry(0.15, 0.15, 0.1, 28), BLACK, s * 0.69, 0, -0.02, head); ear.rotation.z = Math.PI / 2;
      mesh(new T.CylinderGeometry(0.085, 0.085, 0.13, 24), GRAY, s * 0.69, 0, -0.02, head).rotation.z = Math.PI / 2;
    }
    const lamp = new T.PointLight(0x3a78ff, 2.2, 4, 1.6); lamp.position.set(0, 0, 0.9); head.add(lamp);

    // small black arms
    const arms = [-1, 1].map(s => {
      const a = new T.Group(); a.position.set(s * 0.58, 0.98, 0.1); body.add(a);
      const up = mesh(new T.CapsuleGeometry(0.075, 0.26, 6, 14), BLACK, s * 0.03, -0.02, 0.16, a); up.rotation.x = Math.PI / 2;
      mesh(new T.SphereGeometry(0.105, 18, 14), BLACK, 0, 0, 0, a);
      mesh(rbox(0.2, 0.2, 0.16, 0.05), BLACK, s * 0.03, 0.02, 0.38, a);
      for (const t of [-1, 1]) mesh(rbox(0.06, 0.13, 0.17, 0.028), BLACK, s * 0.03 + t * 0.07, 0.03, 0.5, a);
      return a;
    });

    // chunky black treads with little gray spots
    const R = 0.31, H = 0.23, per = 4 * H + 2 * Math.PI * R, RIBS = 17;
    const at = u => { // point along the belt: [z, y, angle]
      u = ((u % 1) + 1) % 1 * per;
      if (u < 2 * H) return [-H + u, R, 0];
      u -= 2 * H; if (u < Math.PI * R) { const a = u / R; return [H + Math.sin(a) * R, Math.cos(a) * R, a]; }
      u -= Math.PI * R; if (u < 2 * H) return [H - u, -R, Math.PI];
      u -= 2 * H; const a = u / R; return [-H - Math.sin(a) * R, -Math.cos(a) * R, Math.PI + a];
    };
    const sh = new T.Shape(); sh.absarc(H, 0, R - 0.02, -Math.PI / 2, Math.PI / 2, false); sh.absarc(-H, 0, R - 0.02, Math.PI / 2, Math.PI * 1.5, false);
    const belt = new T.ExtrudeGeometry(sh, { depth: 0.34, bevelThickness: 0.04, bevelSize: 0.03, bevelSegments: 3, curveSegments: 20 }); belt.translate(0, 0, -0.17); belt.rotateY(-Math.PI / 2);
    const ribGeo = rbox(0.45, 0.075, 0.105, 0.025, 3), treads = [];
    for (const s of [-1, 1]) {
      const t = new T.Group(); t.position.set(s * 0.76, R + 0.055, 0); body.add(t);
      mesh(belt, std(0x1b1c20, { roughness: 0.75 }), 0, 0, 0, t);
      const ribs = new T.InstancedMesh(ribGeo, std(0x232429, { roughness: 0.55 }), RIBS); ribs.castShadow = true; ribs.frustumCulled = false; t.add(ribs);
      for (const side of [-1, 1]) for (const z of [-0.24, 0, 0.24]) {
        const spot = mesh(new T.CylinderGeometry(z ? 0.075 : 0.05, z ? 0.075 : 0.05, 0.04, 20), GRAY, side * 0.205, 0, z, t); spot.rotation.z = Math.PI / 2;
      }
      treads.push(ribs);
    }
    const m4 = new T.Matrix4(), e3 = new T.Euler(), qq = new T.Quaternion(), one = new T.Vector3(1, 1, 1);
    const roll = off => { for (const r of treads) { for (let i = 0; i < RIBS; i++) { const [z, y, a] = at(i / RIBS + off / per); r.setMatrixAt(i, m4.compose(new T.Vector3(0, y, z), qq.setFromEuler(e3.set(a, 0, 0)), one)); } r.instanceMatrix.needsUpdate = true; } };
    roll(0);

    // elf hat
    const hat = new T.Group(); hat.position.set(0, 0.36, -0.04); head.add(hat);
    const green = std(0x1f9a3c, { roughness: 0.8 }), red = std(0xd8222c, { roughness: 0.8 });
    const curve = new T.CatmullRomCurve3([[0, 0, 0], [0, 0.3, 0], [0.1, 0.56, 0], [0.34, 0.7, 0], [0.54, 0.6, 0]].map(a => new T.Vector3(...a)));
    const cone = new T.TubeGeometry(curve, 30, 1, 24, false), P = cone.attributes.position;
    for (let i = 0; i <= 30; i++) { const c = curve.getPointAt(i / 30), k = 0.4 * (1 - i / 30) + 0.03; for (let j = 0; j <= 24; j++) { const n = i * 25 + j; P.setXYZ(n, c.x + (P.getX(n) - c.x) * k, c.y + (P.getY(n) - c.y) * k, c.z + (P.getZ(n) - c.z) * k); } }
    cone.computeVertexNormals();
    mesh(cone, green, 0, 0, 0, hat);
    const brim = mesh(new T.TorusGeometry(0.4, 0.085, 14, 40), red, 0, 0.03, 0, hat); brim.rotation.x = Math.PI / 2;
    mesh(new T.SphereGeometry(0.1, 20, 16), std(0xffc93a, { metalness: 0.7, roughness: 0.25 }), 0.56, 0.54, 0, hat);
    hat.visible = false;

    return { root, yaw, flip, body, head, eyes, arms, hat, roll, lamp };
  };

  // ---------- the remote control guy ----------
  const lavaTex = () => canvasTex(256, 256, (g, w, h) => {
    const d = g.createImageData(w, h);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const n = Math.abs(fbm(x / 26, y / 26, 3) - 0.5) * 5, k = Math.max(0, 1 - n), i = (y * w + x) * 4;
      d.data[i] = 70 + 185 * k; d.data[i + 1] = 8 + 150 * k * k; d.data[i + 2] = 4 + 40 * k * k * k; d.data[i + 3] = 255;
    }
    g.putImageData(d, 0, 0);
  });
  const padShape = () => {
    const s = new T.Shape();
    s.moveTo(-0.52, 0.42); s.bezierCurveTo(-0.28, 0.42, -0.24, 0.33, 0, 0.33); s.bezierCurveTo(0.24, 0.33, 0.28, 0.42, 0.52, 0.42);
    s.absarc(0.52, 0, 0.42, Math.PI / 2, -Math.PI / 2, true);
    s.bezierCurveTo(0.3, -0.42, 0.24, -0.25, 0, -0.25); s.bezierCurveTo(-0.24, -0.25, -0.3, -0.42, -0.52, -0.42);
    s.absarc(-0.52, 0, 0.42, -Math.PI / 2, Math.PI / 2, true);
    const pts = s.getPoints(16).filter((p, i, a) => !i || p.distanceTo(a[i - 1]) > 0.004); // no doubled points, or the edge gets a notch
    if (pts[0].distanceTo(pts[pts.length - 1]) < 0.004) pts.pop();
    return new T.Shape(pts);
  };
  M.guy = () => {
    const root = new T.Group(), g = new T.Group(); root.add(g);
    const tex = lavaTex();
    const skins = {
      normal: std(0xf3f2f8, { roughness: 0.3 }),
      water: new T.MeshPhysicalMaterial({ color: 0x35b4ff, transparent: true, opacity: 0.62, roughness: 0.04, clearcoat: 1, emissive: 0x0a4a90, emissiveIntensity: 0.6 }),
      lava: std(0x5a1206, { roughness: 0.7, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: 1.5, map: tex }),
    };
    const shell = [];
    const S = (geo, x, y, z) => { const m = mesh(geo, skins.normal, x, y, z, g); shell.push(m); return m; };
    const pad = new T.ExtrudeGeometry(padShape(), { depth: 0.16, bevelThickness: 0.1, bevelSize: 0.08, bevelSegments: 6, curveSegments: 24 }); pad.translate(0, 0, -0.08);
    S(pad, 0, 0, 0);
    S(rbox(0.5, 0.36, 0.26, 0.09), 0, 0.48, 0);
    S(new T.CylinderGeometry(0.075, 0.085, 0.2, 20), 0, 0.72, 0);
    const eyes = [];
    [-1, 1].forEach((s, i) => {
      S(new T.TorusGeometry(0.31, 0.05, 12, 40), s * 0.54, 0.02, 0.17);
      const e = new T.Group(); e.position.set(s * 0.54, 0.02, 0.18); g.add(e);
      const disc = mesh(new T.SphereGeometry(0.265, 32, 20), std(0x0c0d10, { roughness: 0.22 }), 0, 0, 0, e); disc.scale.z = 0.38;
      const groove = mesh(rbox(0.5, 0.03, 0.03, 0.012, 3), std(0x565a63), 0, 0, 0.095, e); if (i) groove.rotation.z = Math.PI / 2;
      mesh(new T.CircleGeometry(0.06, 18), new T.MeshBasicMaterial({ color: 0xffffff }), -0.08, 0.11, 0.108, e).castShadow = false;
      const ring = mesh(new T.TorusGeometry(0.265, 0.022, 10, 40), new T.MeshBasicMaterial({ color: i ? 0xff5a1f : 0x36b6ff, toneMapped: false }), 0, 0, 0.02, e); ring.castShadow = false;
      eyes.push(e);
      for (const k of [-1, 1]) { const b = mesh(new T.CapsuleGeometry(0.04, 0.1, 4, 10), BLACK, s * 0.54 + k * 0.12, -0.385 + (k * s < 0 ? 0.03 : 0), 0.17, g); b.rotation.z = Math.PI / 2 + k * 0.25; }
    });
    mesh(new T.CylinderGeometry(0.1, 0.1, 0.05, 24), BLACK, 0, 0.02, 0.18, g).rotation.x = Math.PI / 2;
    const led = mesh(new T.SphereGeometry(0.055, 18, 14), new T.MeshBasicMaterial({ color: 0xff3a28, toneMapped: false }), 0, 0.27, 0.17, g); led.castShadow = false;
    const halo = new T.Sprite(new T.SpriteMaterial({ map: M.glowTex(), color: 0xff3a20, transparent: true, blending: T.AdditiveBlending, depthWrite: false })); halo.scale.setScalar(0.5); halo.position.set(0, 0.27, 0.24); g.add(halo);

    // yellow arrow that shows Roby where to go
    const a = new T.Shape(); [[-0.42, 0.13], [0.05, 0.13], [0.05, 0.34], [0.5, 0], [0.05, -0.34], [0.05, -0.13], [-0.42, -0.13]].forEach(([x, y], i) => i ? a.lineTo(x, y) : a.moveTo(x, y));
    const arrow = mesh(new T.ExtrudeGeometry(a, { depth: 0.08, bevelThickness: 0.04, bevelSize: 0.04, bevelSegments: 3 }), new T.MeshBasicMaterial({ color: 0xffd21f }), 0, 1.45, 0, root);
    arrow.castShadow = false;
    const setForm = f => shell.forEach(m => { m.material = skins[f]; });
    return { root, g, eyes, arrow, halo, tex, setForm, skins };
  };

  let glowT;
  M.glowTex = () => glowT || (glowT = canvasTex(64, 64, g => {
    const r = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(0.3, 'rgba(255,255,255,.45)'); r.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = r; g.fillRect(0, 0, 64, 64);
  }));

  // ---------- small things that repeat ----------
  const shared = {};
  const once = (k, f) => shared[k] || (shared[k] = f());
  const VC = () => once('vc', () => new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.32 }));
  const single = (geo, mat) => { const m = new T.Mesh(geo, mat); m.castShadow = true; return m; };

  // money: a little remote control
  M.money = () => single(once('money', () => {
    const pad = new T.ExtrudeGeometry(padShape(), { depth: 0.16, bevelThickness: 0.08, bevelSize: 0.07, bevelSegments: 3, curveSegments: 10 }); pad.translate(0, 0, -0.08);
    const c = new T.CylinderGeometry(1, 1, 1, 18), parts = [[pad, 0xf4f4f8], [rbox(0.46, 0.34, 0.24, 0.08, 3), 0xf4f4f8, 0, 0.46, 0], [c, 0xf4f4f8, 0, 0.7, 0, 0, 0, 0, [0.08, 0.2, 0.08]]];
    for (const f of [-1, 1]) {
      for (const s of [-1, 1]) parts.push([c, 0x0c0d10, s * 0.53, 0.02, f * 0.16, Math.PI / 2, 0, 0, [0.26, 0.07, 0.26]]);
      parts.push([c, 0xff2a1a, 0, 0.24, f * 0.16, Math.PI / 2, 0, 0, [0.07, 0.07, 0.07]], [c, 0x0c0d10, 0, 0, f * 0.16, Math.PI / 2, 0, 0, [0.09, 0.07, 0.09]]);
    }
    return merge(parts);
  }), VC());

  // Prezi's bow balls
  M.bow = (color = 0xff3f9c) => single(once('bow' + color, () => {
    const loop = new T.TorusGeometry(0.2, 0.085, 10, 24), ball = new T.SphereGeometry(1, 24, 18), dark = new T.Color(color).multiplyScalar(0.6);
    return merge([
      [ball, color, 0, 0, 0, 0, 0, 0, 0.27],
      [loop, 0xffd23d, -0.26, 0.2, 0.08, 0, 0.5, 0.5, [1.25, 0.85, 1.7]], [loop, 0xffd23d, 0.26, 0.2, 0.08, 0, -0.5, -0.5, [1.25, 0.85, 1.7]],
      [ball, 0xffb400, 0, 0.17, 0.16, 0, 0, 0, 0.12],
      [rbox(0.13, 0.34, 0.06, 0.028, 3), dark, -0.14, -0.2, 0.18, 0.2, 0, -0.4], [rbox(0.13, 0.34, 0.06, 0.028, 3), dark, 0.14, -0.2, 0.18, 0.2, 0, 0.4],
    ]);
  }), VC());

  // little green alien with big eyes
  M.alien = () => {
    const root = new T.Group();
    const skin = once('skin', () => std(0x5fce3f, { roughness: 0.42 }));
    const body = mesh(once('ab', () => new T.CapsuleGeometry(0.2, 0.24, 8, 20)), skin, 0, 0.34, 0, root); body.scale.z = 0.85;
    const head = new T.Group(); head.position.y = 0.88; root.add(head);
    const sk = mesh(once('ah', () => { const g = new T.SphereGeometry(0.42, 32, 24), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i); const k = y < 0 ? 1 + y * 0.75 : 1; p.setX(i, p.getX(i) * k * 1.08); p.setZ(i, p.getZ(i) * k * 0.9); } g.computeVertexNormals(); return g; }), skin, 0, 0, 0, head); sk.scale.y = 0.92;
    const eyeM = once('ae', () => std(0x07080c, { roughness: 0.08 })), wh = once('wh', () => new T.MeshBasicMaterial({ color: 0xffffff }));
    const eyes = [-1, 1].map(s => {
      const e = new T.Group(); e.position.set(s * 0.18, 0.0, 0.31); e.rotation.set(0, s * 0.35, s * 0.3); head.add(e);
      const b = mesh(once('aeg', () => new T.SphereGeometry(0.16, 24, 18)), eyeM, 0, 0, 0, e); b.scale.set(0.86, 1.15, 0.5);
      mesh(once('ag', () => new T.SphereGeometry(0.04, 12, 10)), wh, -0.04, 0.07, 0.07, e).castShadow = false;
      const st = mesh(once('as', () => new T.CylinderGeometry(0.018, 0.022, 0.24, 8)), skin, s * 0.16, 0.45, 0, head); st.rotation.z = -s * 0.35;
      mesh(once('at', () => new T.SphereGeometry(0.06, 14, 12)), skin, s * 0.21, 0.58, 0, head);
      const arm = mesh(once('aa', () => new T.CapsuleGeometry(0.05, 0.22, 4, 10)), skin, s * 0.24, 0.5, 0.06, root); arm.rotation.z = s * 2.4; arm.userData.s = s;
      mesh(once('af', () => new T.SphereGeometry(0.09, 14, 10)), skin, s * 0.1, 0.06, 0.05, root).scale.set(1, 0.6, 1.3);
      return e;
    });
    const mouth = mesh(once('am', () => new T.SphereGeometry(0.055, 14, 10)), once('mm', () => std(0x5a1530)), 0, -0.2, 0.3, head); mouth.scale.z = 0.4;
    return { root, head, eyes, mouth, arms: root.children.filter(c => c.userData.s) };
  };
  M.cage = () => {
    const metal = once('cm', () => std(0xb9c2cf, { metalness: 0.85, roughness: 0.28 }));
    const root = new T.Group();
    const bars = single(once('bars', () => { const c = new T.CylinderGeometry(0.045, 0.045, 1.75, 10), l = []; for (let i = 0; i < 11; i++) { const a = i / 11 * Math.PI * 2 + 0.28; l.push([c, 0xffffff, Math.cos(a) * 0.82, 1.03, Math.sin(a) * 0.82]); } l.push([new T.TorusGeometry(0.82, 0.05, 8, 36), 0xffffff, 0, 1.05, 0, Math.PI / 2]); return merge(l); }), metal);
    const base = single(once('cb', () => new T.CylinderGeometry(0.95, 1.02, 0.18, 40)), metal); base.position.y = 0.09; base.receiveShadow = true;
    const top = single(once('ct', () => merge([[new T.SphereGeometry(0.9, 36, 12, 0, Math.PI * 2, 0, Math.PI / 2), 0xffffff, 0, 0, 0, 0, 0, 0, [1, 0.42, 1]], [new T.CylinderGeometry(0.92, 0.92, 0.1, 36), 0xffffff], [new T.TorusGeometry(0.15, 0.04, 8, 24), 0xffffff, 0, 0.5, 0]])), metal); top.position.y = 1.92;
    root.add(bars, base, top);
    return { root, bars, base, top };
  };

  // heart in a bubble
  M.heart = () => {
    const root = new T.Group();
    const h = single(once('heart', () => { const s = new T.Shape(); s.moveTo(0, -0.42); s.bezierCurveTo(-0.75, 0.08, -0.42, 0.55, 0, 0.2); s.bezierCurveTo(0.42, 0.55, 0.75, 0.08, 0, -0.42); const g = new T.ExtrudeGeometry(s, { depth: 0.12, bevelThickness: 0.09, bevelSize: 0.07, bevelSegments: 5, curveSegments: 18 }); g.translate(0, 0, -0.06); return g; }), once('hm', () => std(0xff1f3d, { roughness: 0.2, emissive: 0x7a0010 })));
    const b = single(once('bub', () => new T.SphereGeometry(0.85, 32, 24)), once('bm', () => new T.MeshPhysicalMaterial({ color: 0xcfeaff, transparent: true, opacity: 0.24, roughness: 0.02, clearcoat: 1, depthWrite: false }))); b.castShadow = false;
    root.add(h, b);
    return { root, h };
  };

  // ---------- bad guys ----------
  const angryEyes = (parent, y, z, gap, r, lid) => [-1, 1].map(s => {
    const e = new T.Group(); e.position.set(s * gap, y, z); parent.add(e);
    mesh(new T.SphereGeometry(r, 28, 20), std(0xffffff, { roughness: 0.15 }), 0, 0, 0, e).scale.z = 0.6;
    mesh(new T.SphereGeometry(r * 0.48, 20, 16), std(0x100808, { roughness: 0.1 }), -s * r * 0.18, -r * 0.1, r * 0.46, e).scale.z = 0.5;
    const l = mesh(new T.SphereGeometry(r * 1.1, 28, 14, 0, Math.PI * 2, 0, Math.PI / 2), lid, 0, r * 0.12, 0, e); l.scale.z = 0.68; l.rotation.z = s * 0.45;
    return e;
  });
  M.prezi = () => {
    const root = new T.Group(), body = new T.Group(); root.add(body); body.position.y = 0.42;
    const paper = canvasTex(256, 256, g => { g.fillStyle = '#c4121f'; g.fillRect(0, 0, 256, 256); g.fillStyle = '#ef5a5f'; for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) { const x = i * 44 + (j % 2) * 22 + 8, y = j * 44 + 18; g.beginPath(); for (let k = 0; k < 10; k++) { const a = k * Math.PI / 5 - Math.PI / 2, r = k % 2 ? 4 : 10; g.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); } g.fill(); } });
    const red = std(0xffffff, { map: paper, roughness: 0.3 }), gold = std(0xffc22e, { roughness: 0.25, metalness: 0.35 }), lidRed = std(0xa80d1a, { roughness: 0.3 });
    mesh(rbox(2.0, 1.55, 1.7, 0.16), red, 0, 0.78, 0, body);
    mesh(rbox(0.34, 1.5, 1.76, 0.03, 3), gold, 0, 0.77, -0.01, body); mesh(rbox(2.06, 1.5, 0.34, 0.03, 3), gold, 0, 0.77, 0, body);
    const lid = new T.Group(); lid.position.set(0, 1.5, -0.85); body.add(lid);
    mesh(rbox(2.24, 0.42, 1.94, 0.13), lidRed, 0, 0.16, 0.85, lid);
    mesh(rbox(0.36, 0.45, 1.98, 0.05, 3), gold, 0, 0.16, 0.85, lid); mesh(rbox(2.28, 0.45, 0.36, 0.05, 3), gold, 0, 0.16, 0.85, lid);
    for (const s of [-1, 1]) {
      const l = mesh(new T.TorusGeometry(0.3, 0.12, 14, 36), gold, s * 0.36, 0.62, 0.85, lid); l.scale.set(1.25, 0.85, 1.6); l.rotation.set(0, -s * 0.4, -s * 0.45);
      const t = mesh(rbox(0.2, 0.5, 0.08, 0.035, 3), gold, s * 0.24, 0.42, 1.2, lid); t.rotation.set(-0.9, 0, s * 0.5);
    }
    mesh(new T.SphereGeometry(0.17, 20, 16), gold, 0, 0.56, 0.9, lid);
    angryEyes(body, 1.02, 0.86, 0.42, 0.29, lidRed);
    // mouth with teeth
    const ms = new T.Shape(); ms.moveTo(-0.62, 0.12); ms.quadraticCurveTo(0, -0.12, 0.62, 0.12); ms.quadraticCurveTo(0.45, -0.36, 0, -0.38); ms.quadraticCurveTo(-0.45, -0.36, -0.62, 0.12);
    const mouth = mesh(new T.ExtrudeGeometry(ms, { depth: 0.03, bevelThickness: 0.02, bevelSize: 0.02, bevelSegments: 2, curveSegments: 20 }), std(0x2a0408), 0, 0.5, 0.86, body);
    for (let i = -3; i <= 3; i++) { const x = i * 0.16, t = mesh(new T.ConeGeometry(0.07, 0.17, 14), std(0xfff8e6, { roughness: 0.2 }), x, -0.05 + x * x * 0.32, 0.05, mouth); t.rotation.x = Math.PI; }
    const arms = [-1, 1].map(s => {
      const a = new T.Group(); a.position.set(s * 1.02, 0.85, 0.1); body.add(a);
      const c = new T.CatmullRomCurve3([new T.Vector3(0, 0, 0), new T.Vector3(s * 0.28, 0.06, 0.1), new T.Vector3(s * 0.42, -0.2, 0.3), new T.Vector3(s * 0.38, -0.32, 0.5)]);
      mesh(new T.TubeGeometry(c, 20, 0.085, 12), gold, 0, 0, 0, a);
      mesh(new T.SphereGeometry(0.21, 24, 18), WHITE, s * 0.38, -0.33, 0.56, a);
      return a;
    });
    const feet = [-1, 1].map(s => { const f = new T.Group(); f.position.set(s * 0.5, 0, 0.1); root.add(f); mesh(new T.CylinderGeometry(0.12, 0.12, 0.4, 16), gold, 0, 0.35, 0, f); mesh(rbox(0.44, 0.28, 0.66, 0.13), BLACK, 0, 0.14, 0.1, f); return f; });
    const shield = mesh(new T.SphereGeometry(2.05, 36, 24), new T.MeshPhysicalMaterial({ color: 0xffd95a, transparent: true, opacity: 0.2, roughness: 0.05, emissive: 0xffa000, emissiveIntensity: 0.35, depthWrite: false }), 0, 1.45, 0, root); shield.castShadow = false; shield.visible = false;
    return { root, body, lid, arms, feet, shield };
  };

  // Prezi's helper: a grumpy tree ornament (suggested)
  M.goon = color => {
    const root = new T.Group(), ball = new T.Group(); root.add(ball); ball.position.y = 1.16;
    const gold = once('gg', () => std(0xffc22e, { roughness: 0.2, metalness: 0.6 })), skin = std(color, { roughness: 0.12, metalness: 0.25 });
    mesh(new T.SphereGeometry(1, 40, 30), skin, 0, 0, 0, ball);
    const band = mesh(new T.TorusGeometry(0.93, 0.05, 10, 48), gold, 0, -0.38, 0, ball); band.rotation.x = Math.PI / 2;
    mesh(new T.CylinderGeometry(0.24, 0.28, 0.24, 24), gold, 0, 1.03, 0, ball);
    mesh(new T.TorusGeometry(0.13, 0.035, 10, 24), gold, 0, 1.26, 0, ball);
    angryEyes(ball, 0.2, 0.86, 0.33, 0.25, skin);
    const mo = mesh(new T.TorusGeometry(0.22, 0.05, 10, 24, Math.PI), std(0x1a0510), 0, -0.3, 0.92, ball); mo.rotation.x = 0.25;
    const feet = [-1, 1].map(s => mesh(rbox(0.42, 0.26, 0.62, 0.12), BLACK, s * 0.4, 0.13, 0.12, root));
    return { root, ball, feet };
  };

  // ---------- moon ----------
  const moonTex = () => once('moon', () => {
    const N = 512, r = rng(77), hgt = new Float32Array(N * N);
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { // noise that repeats at the edges
      const a = x / N, b = y / N, f = (u, v) => fbm(u * 7, v * 7, 1);
      hgt[y * N + x] = ((f(a, b) * (1 - a) + f(a - 1 + 9, b) * a) * (1 - b) + (f(a, b + 8) * (1 - a) + f(a - 1 + 9, b + 8) * a) * b) * 0.6 + hash(x, y, 5) * 0.07;
    }
    for (let i = 0; i < 60; i++) {
      const cx = r() * N, cy = r() * N, R = 5 + 32 * r() ** 3;
      for (let y = -R * 1.6 | 0; y < R * 1.6; y++) for (let x = -R * 1.6 | 0; x < R * 1.6; x++) {
        const d = Math.hypot(x, y) / R; if (d > 1.5) continue;
        const k = ((cy + y + N * 2 | 0) % N) * N + ((cx + x + N * 2 | 0) % N);
        hgt[k] += d < 1 ? (d * d - 1) * 0.3 + 0.13 : 0.13 * (1 - (d - 1) / 0.5);
      }
    }
    const paint = f => canvasTex(N, N, g => { const d = g.createImageData(N, N); for (let i = 0; i < N * N; i++) { const [a, b, c] = f(hgt[i]); d.data.set([a, b, c, 255], i * 4); } g.putImageData(d, 0, 0); }, f.srgb);
    const colF = h => { const v = 118 + 130 * h; return [v, v * 0.985, v * 0.95]; }; colF.srgb = true;
    const bmpF = h => { const v = 90 + 190 * h; return [v, v, v]; }; bmpF.srgb = false;
    const map = paint(colF), bump = paint(bmpF);
    map.wrapS = map.wrapT = bump.wrapS = bump.wrapT = T.RepeatWrapping;
    return { map, bump };
  });
  const moonMat = () => once('moonMat', () => { const { map, bump } = moonTex(); return new T.MeshStandardMaterial({ color: 0xffffff, map, bumpMap: bump, bumpScale: 5, roughness: 0.95 }); });

  // Floating moon rock: flat walkable top, lumpy bottom. Top centre is (0, 0, 0).
  M.platform = (w, seed, depth = 5.2) => {
    const SX = 64, SY = 30, g = new T.SphereGeometry(1, SX, SY), p = g.attributes.position, uv = g.attributes.uv, H = 1.6 + Math.min(w, 16) * 0.2;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), y = p.getY(i), z = p.getZ(i), r = Math.min(1, Math.hypot(x, z)), c = r ? x / r : 1, s = r ? z / r : 0;
      const q = 1 / Math.pow(Math.abs(c) ** 5 + Math.abs(s) ** 5, 0.2);
      let X, Y, Z;
      if (y >= 0) { const k = Math.pow(r, 0.75); X = c * q * k * w / 2; Z = s * q * k * depth / 2; Y = -0.3 * Math.pow(r, 14); }
      else {
        const k = Math.pow(r, 0.8), low = Math.pow(-y, 0.85); X = c * q * k * w / 2; Z = s * q * k * depth / 2;
        const n = fbm(X * 0.7 + seed * 3.1, Y = -low * 3 + seed, Z * 0.7);
        const n2 = noise(X * 0.35 + seed, 1, Z * 0.4);
        Y = -0.3 - low * H * (0.55 + 0.9 * n2);
        const push = 1 + (n - 0.5) * 0.5 * Math.min(1, low * 4); X *= Math.min(push, 1.06); Z *= push;
      }
      p.setXYZ(i, X, Y, Z);
      const side = Math.min(1, Math.max(0, -Y - 0.2)); uv.setXY(i, (X + seed * 2.7) * 0.11, (Z - Y * (side ? 1 : 0)) * 0.11 + seed * 0.37);
    }
    g.computeVertexNormals();
    const n = g.attributes.normal; // hide the seam
    for (let j = 0; j <= SY; j++) { const a = j * (SX + 1), b = a + SX, v = new T.Vector3(n.getX(a) + n.getX(b), n.getY(a) + n.getY(b), n.getZ(a) + n.getZ(b)).normalize(); n.setXYZ(a, v.x, v.y, v.z); n.setXYZ(b, v.x, v.y, v.z); }
    const root = new T.Group(); mesh(g, moonMat(), 0, 0, 0, root);
    const r = rng(seed * 131 + 7);
    for (let i = 0; i < Math.min(5, w / 3); i++) root.add(M.rock(0.14 + r() * 0.3, seed + i, (r() - 0.5) * (w - 1.6), 0.02, -depth / 2 + 0.6 + r() * 0.7));
    return root;
  };
  M.rock = (size, seed, x = 0, y = 0, z = 0) => {
    const k = 'rock' + (seed % 5 | 0);
    const m = single(once(k, () => { const g = new T.SphereGeometry(1, 26, 18), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const a = p.getX(i), b = p.getY(i), c = p.getZ(i), n = 0.72 + 0.6 * fbm(a * 1.3 + seed * 5, b * 1.3, c * 1.3); p.setXYZ(i, a * n, b * n * 0.8, c * n); } g.computeVertexNormals(); return g; }), moonMat());
    m.position.set(x, y, z); m.scale.setScalar(size); m.rotation.y = seed * 2; m.receiveShadow = true; return m;
  };

  // Secret rocks: 'crack' needs the water power, 'ice' needs the lava power.
  M.secret = (kind, rock) => {
    const root = new T.Group();
    if (kind === 'crack') {
      root.add(rock || M.rock(1.75, 3));
      const t = canvasTex(256, 256, g => { g.lineCap = 'round'; for (const [c, w] of [['rgba(60,190,255,.35)', 34], ['#53c8ff', 18], ['#02121f', 9]]) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); [[118, 20], [146, 66], [104, 108], [150, 150], [112, 196], [134, 236]].forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.stroke(); g.beginPath(); g.moveTo(104, 108); g.lineTo(60, 128); g.moveTo(150, 150); g.lineTo(196, 138); g.stroke(); } });
      const s = new T.Sprite(new T.SpriteMaterial({ map: t, transparent: true, depthTest: false })); s.scale.setScalar(2.6); s.position.z = 1.6; root.add(s);
    } else {
      const g = new T.IcosahedronGeometry(1.55, 1);
      const m = mesh(g, new T.MeshPhysicalMaterial({ color: 0xa8e4ff, transparent: true, opacity: 0.5, roughness: 0.08, clearcoat: 1, flatShading: true, emissive: 0x1a5a88, emissiveIntensity: 0.4 }), 0, 0, 0, root); m.castShadow = false;
      const c = M.money(); c.scale.setScalar(0.8); root.add(c);
    }
    return root;
  };

  // ---------- rockets ----------
  M.rocket = () => {
    const root = new T.Group();
    const pts = [[0, 5.2], [0.22, 4.95], [0.55, 4.3], [0.82, 3.4], [0.95, 2.4], [0.92, 1.3], [0.74, 0.55], [0.6, 0.4], [0, 0.4]].map(a => new T.Vector2(...a));
    const curve = new T.SplineCurve(pts.slice(0, 8)).getPoints(40); curve.push(pts[8]);
    mesh(new T.LatheGeometry(curve.reverse(), 48), WHITE, 0, 0, 0, root);
    const red = std(0xd8242f, { roughness: 0.35 }), dark = std(0x30343c, { metalness: 0.6, roughness: 0.35 });
    mesh(new T.CylinderGeometry(0.42, 0.6, 0.45, 32), dark, 0, 0.24, 0, root);
    const f = new T.Shape(); f.moveTo(0.7, 1.6); f.quadraticCurveTo(1.7, 1.1, 1.75, -0.1); f.quadraticCurveTo(1.3, 0.45, 0.66, 0.5);
    const fin = new T.ExtrudeGeometry(f, { depth: 0.08, bevelThickness: 0.05, bevelSize: 0.05, bevelSegments: 4, curveSegments: 16 }); fin.translate(0, 0, -0.04);
    for (let i = 0; i < 3; i++) mesh(fin, red, 0, 0, 0, root).rotation.y = i * Math.PI * 2 / 3 + Math.PI / 6;
    mesh(new T.TorusGeometry(0.34, 0.08, 14, 40), dark, 0, 3.0, 0.86, root);
    mesh(new T.CircleGeometry(0.33, 36), std(0x57b8ff, { roughness: 0.05, emissive: 0x0b4a8a }), 0, 3.0, 0.9, root);
    for (const y of [1.65, 4.0]) { const k = y > 3 ? 0.67 : 0.945; mesh(new T.TorusGeometry(k, 0.045, 10, 48), red, 0, y, 0, root).rotation.x = Math.PI / 2; }
    return root;
  };
  M.pad = () => { const g = new T.Group(); mesh(new T.CylinderGeometry(2.2, 2.4, 0.24, 48), std(0x5a6270, { metalness: 0.6, roughness: 0.4 }), 0, 0.12, 0, g); const r = mesh(new T.TorusGeometry(2.05, 0.07, 10, 60), new T.MeshBasicMaterial({ color: 0x36b6ff, toneMapped: false }), 0, 0.25, 0, g); r.rotation.x = Math.PI / 2; r.castShadow = false; return { root: g, ring: r }; };

  // ---------- sky ----------
  M.earth = () => {
    const W = 1024, H = 512;
    const t = canvasTex(W, H, g => {
      const d = g.createImageData(W, H);
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
        const la = (y / H - 0.5) * Math.PI, lo = x / W * Math.PI * 2, X = Math.cos(la) * Math.cos(lo), Y = Math.sin(la), Z = Math.cos(la) * Math.sin(lo);
        const h = fbm(X * 1.7 + 5, Y * 1.7 + 2, Z * 1.7 + 9), c = fbm(X * 3 + 20, Y * 6 + 1, Z * 3 + 4), dry = fbm(X * 4, Y * 4 + 30, Z * 4);
        let q = h > 0.53 ? (dry > 0.5 ? [150, 128, 78] : [58, 112, 52]) : [14, 52 + h * 60, 120 + h * 90];
        if (Math.abs(la) > 1.22 + (dry - 0.5) * 0.5) q = [235, 242, 248];
        const k = Math.min(1, Math.max(0, (c - 0.52) * 6)); d.data.set([q[0] + (250 - q[0]) * k, q[1] + (252 - q[1]) * k, q[2] + (255 - q[2]) * k, 255], (y * W + x) * 4);
      }
      g.putImageData(d, 0, 0);
    });
    const root = new T.Group();
    const e = new T.Mesh(new T.SphereGeometry(9, 64, 48), new T.MeshStandardMaterial({ map: t, roughness: 0.7, emissive: 0x0a1a35, fog: false })); root.add(e);
    const halo = new T.Sprite(new T.SpriteMaterial({ map: M.glowTex(), color: 0x3a8cff, transparent: true, opacity: 0.55, blending: T.AdditiveBlending, depthWrite: false })); halo.scale.setScalar(36); halo.position.z = -4; root.add(halo);
    return { root, globe: e };
  };
  M.stars = () => {
    const r = rng(9), pos = [], col = [];
    for (let i = 0; i < 1500; i++) { pos.push((r() - 0.5) * 260, (r() - 0.42) * 150, -90 - r() * 30); const b = 0.35 + r() * 0.65, t = r(); col.push(b * (t > 0.8 ? 1 : 0.85), b * 0.9, b * (t < 0.6 ? 1 : 0.8)); }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new T.Float32BufferAttribute(col, 3));
    return new T.Points(g, new T.PointsMaterial({ size: 3.2, sizeAttenuation: false, map: M.glowTex(), vertexColors: true, transparent: true, depthWrite: false, blending: T.AdditiveBlending }));
  };

  // Reflections for shiny things.
  M.environment = renderer => {
    const s = new T.Scene();
    s.add(new T.Mesh(new T.SphereGeometry(20, 24, 16), new T.MeshBasicMaterial({ color: 0x1a2436, side: T.BackSide })));
    const L = (c, k, x, y, z, w, h) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(k), side: T.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m); };
    L(0xfff4e0, 9, -8, 10, 8, 7, 5); L(0x6aa8ff, 3, 12, 2, -4, 6, 10); L(0xffffff, 2, 5, 3, 13, 9, 3); L(0xb8b4aa, 0.9, 0, -10, 0, 26, 26);
    const p = new T.PMREMGenerator(renderer), rt = p.fromScene(s, 0.03); p.dispose(); return rt.texture;
  };
  M.rng = rng;
  M.tools = { std, mesh, rbox, merge, canvasTex, angryEyes, single, once, VC, noise, fbm, BLACK, GRAY, WHITE }; // for models that live in a planet's own file
}
