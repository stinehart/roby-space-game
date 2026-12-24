// Pluto's iron: riveted plates with seams, scratches and a little rust. One repeating picture, used by the level and the ending.
const Iron = (() => {
  const T = THREE, N = 512, SIZE = 3; let made;
  const make = () => { if (made) return made;
    const r = M.rng(41), h = new Float32Array(N * N), rust = new Float32Array(N * N), W = i => ((i % N) + N) % N;
    const val = (f, seed) => { const g = M.rng(seed), v = Array.from({ length: f * f }, () => g()); return (x, y) => { x = x / N * f; y = y / N * f; const X = Math.floor(x), Y = Math.floor(y), s = q => q * q * (3 - 2 * q), a = s(x - X), b = s(y - Y), at = (i, j) => v[(Y + j) % f * f + (X + i) % f]; return (at(0, 0) * (1 - a) + at(1, 0) * a) * (1 - b) + (at(0, 1) * (1 - a) + at(1, 1) * a) * b; }; };
    const n1 = val(8, 3), n2 = val(24, 5), n3 = val(96, 7);
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const row = y < N / 2 ? 0 : 1, xx = W(x + row * N / 2), e = Math.min(xx, N - xx, y % (N / 2), N / 2 - y % (N / 2)); // brick-like plates
      const seam = Math.min(1, Math.max(0, (e - 2.5) / 3)), k = y * N + x, m = n1(x, y) * 0.5 + n2(x, y) * 0.32 + n3(x, y) * 0.18; h[k] = seam * 0.55 + (n2(x, y) - 0.5) * 0.05 + (n3(x, y) - 0.5) * 0.035; rust[k] = Math.min(1, Math.max(0, (m - 0.66) * 5)) * 0.5 + Math.max(0, 1 - e / 14) * Math.min(1, Math.max(0, (m - 0.5) * 4)) * 0.6; }
    const bump = (cx, cy) => { for (let y = -11; y <= 11; y++) for (let x = -11; x <= 11; x++) { const d = Math.hypot(x, y); const k = W(cy + y) * N + W(cx + x); if (d < 7.5) h[k] += 0.42 * Math.sqrt(1 - (d / 7.5) ** 2); else if (d < 11) rust[k] = Math.max(rust[k], (11 - d) / 3.5 * 0.55); } };
    for (let row = 0; row < 2; row++) for (let i = 0; i < 8; i++) for (const y of [20, N / 2 - 20]) bump(row * N / 2 + 20 + i * (N - 40) / 7 | 0, row * N / 2 + y); for (let row = 0; row < 2; row++) for (const x of [20, N - 20]) for (const y of [92, 164]) bump(row * N / 2 + x, row * N / 2 + y);
    for (let i = 0; i < 90; i++) { let x = r() * N, y = r() * N; const a = r() * 6.28, l = 20 + r() * 90, d = 0.04 + r() * 0.06; for (let j = 0; j < l; j++) { h[W(y | 0) * N + W(x | 0)] -= d; x += Math.cos(a); y += Math.sin(a); } }
    const tex = (f, srgb) => { const c = document.createElement('canvas'); c.width = c.height = N; const g = c.getContext('2d'), d = g.createImageData(N, N); for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const v = f(x, y, y * N + x), k = (y * N + x) * 4; d.data[k] = v[0]; d.data[k + 1] = v[1]; d.data[k + 2] = v[2]; d.data[k + 3] = 255; } g.putImageData(d, 0, 0); const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.anisotropy = 8; if (srgb) t.colorSpace = T.SRGBColorSpace; return t; };
    const H = (x, y) => h[W(y) * N + W(x)];
    return made = {
      color: tex((x, y, k) => { const s = 0.78 + n2(x, y) * 0.3 + n3(x, y) * 0.14, q = Math.min(1, rust[k]), sh = 0.35 + 0.65 * Math.min(1, h[k] * 1.9); return [(158 * (1 - q) + 104 * q) * s * sh, (166 * (1 - q) + 62 * q) * s * sh, (182 * (1 - q) + 40 * q) * s * sh]; }, true),
      normal: tex((x, y) => { const dx = (H(x - 1, y) - H(x + 1, y)) * 3.2, dy = (H(x, y + 1) - H(x, y - 1)) * 3.2, l = Math.hypot(dx, dy, 1); return [127.5 + 127.5 * dx / l, 127.5 + 127.5 * dy / l, 127.5 + 127.5 / l]; }),
      orm: tex((x, y, k) => { const q = Math.min(1, rust[k]); return [255, 255 * Math.min(1, 0.3 + n2(x, y) * 0.2 + n3(x, y) * 0.12 + q * 0.5), 255 * (0.72 - q * 0.65)]; }),
    }; };
  // for shapes that already have a picture layout
  const flat = (rx = 1, ry = 1, o = {}) => { const t = make(), c = k => { const q = t[k].clone(); q.repeat.set(rx, ry); q.needsUpdate = true; return q; }, orm = c('orm'); return new T.MeshStandardMaterial({ map: c('color'), normalMap: c('normal'), roughnessMap: orm, metalnessMap: orm, roughness: 1, metalness: 1, envMapIntensity: 0.9, ...o }); };
  // for the engine's floating platforms: plates laid by position, so the picture never stretches and stays with each falling piece
  const slab = () => { const t = make(), m = new T.MeshStandardMaterial({ color: 0xffffff, roughness: 1, metalness: 1, envMapIntensity: 0.9 });
    m.onBeforeCompile = s => { Object.assign(s.uniforms, { iC: { value: t.color }, iN: { value: t.normal }, iO: { value: t.orm } });
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 aR;varying vec3 vR,vRn;varying float vTop;varying mat3 vNm;').replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\nvR=aR.xyz;vTop=aR.w;vRn=normal;vNm=normalMatrix;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vR,vRn;varying float vTop;varying mat3 vNm;uniform sampler2D iC,iN,iO;')
        .replace('#include <map_fragment>', `vec3 w3=pow(abs(normalize(vRn)),vec3(6.));w3/=w3.x+w3.y+w3.z;vec2 ua=vR.zy/${SIZE}.,ub=vR.xz/${SIZE}.,uc=vR.xy/${SIZE}.;
          vec3 col=texture2D(iC,ua).rgb*w3.x+texture2D(iC,ub).rgb*w3.y+texture2D(iC,uc).rgb*w3.z,orm=texture2D(iO,ua).rgb*w3.x+texture2D(iO,ub).rgb*w3.y+texture2D(iO,uc).rgb*w3.z;diffuseColor.rgb*=col;`)
        .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=orm.g;').replace('#include <metalnessmap_fragment>', 'float metalnessFactor=orm.b;')
        .replace('#include <normal_fragment_maps>', `vec3 na=texture2D(iN,ua).xyz*2.-1.,nb=texture2D(iN,ub).xyz*2.-1.,nc=texture2D(iN,uc).xyz*2.-1.;vec3 bend=vec3(0.,na.y,na.x)*w3.x+vec3(nb.x,0.,nb.y)*w3.y+vec3(nc.x,nc.y,0.)*w3.z;normal=normalize(normal+vNm*bend);`); };
    m.customProgramCacheKey = () => 'iron-slab'; return m; };
  return { make, flat, slab, SIZE };
})();
