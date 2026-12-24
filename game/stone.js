// The ancient stone: one shader family for platforms, carvings, breaking slabs and the far cliffs.
const Stone = (() => {
  const T = THREE, S = {};
  // Real star positions (right ascension, declination in degrees), flattened the way a star map does it.
  S.project = (ra, dec, ra0, dec0) => {
    const r = Math.PI / 180, a = (ra - ra0) * r, d = dec * r, d0 = dec0 * r, c = Math.sin(d0) * Math.sin(d) + Math.cos(d0) * Math.cos(d) * Math.cos(a);
    return [-Math.cos(d) * Math.sin(a) / c, (Math.cos(d0) * Math.sin(d) - Math.sin(d0) * Math.cos(d) * Math.cos(a)) / c];
  };
  S.DIPPER = [['Alkaid', 206.885, 49.313], ['Mizar', 200.981, 54.925], ['Alioth', 193.507, 55.96], ['Megrez', 183.857, 57.033], ['Phecda', 178.458, 53.695], ['Merak', 165.46, 56.382], ['Dubhe', 165.932, 61.751]].map(([n, r, d]) => ({ n, p: S.project(r, d, 184, 56) }));
  S.POLARIS = S.project(37.95, 89.264, 184, 56);
  S.LINKS = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 3]];
  const FIG = {
    orion: { c: [84, 0], s: [[88.79, 7.41], [81.28, 6.35], [85.19, -1.94], [84.05, -1.2], [83, -0.3], [86.94, -9.67], [78.63, -8.2]], l: [[0, 1], [0, 2], [1, 4], [2, 3], [3, 4], [2, 5], [4, 6], [5, 6]] },
    cassiopeia: { c: [15, 60], s: [[2.29, 59.15], [10.13, 56.54], [14.18, 60.72], [21.45, 60.24], [28.6, 63.67]], l: [[0, 1], [1, 2], [2, 3], [3, 4]] },
    cygnus: { c: [304, 39], s: [[310.36, 45.28], [305.56, 40.26], [311.55, 33.97], [296.24, 45.13], [292.68, 27.96]], l: [[0, 1], [1, 4], [2, 1], [1, 3]] },
    leo: { c: [161, 18], s: [[152.09, 11.97], [151.83, 16.76], [154.99, 19.84], [154.17, 23.42], [146.46, 23.77], [168.53, 20.52], [177.26, 14.57], [168.56, 15.43]], l: [[0, 1], [1, 2], [2, 3], [3, 4], [2, 5], [5, 6], [6, 7], [7, 0], [5, 7]] },
  };

  S.rng = s => () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
  const hs = (x, y, z) => { let h = Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(z, 1440662683) | 0; h = Math.imul(h ^ h >>> 13, 1274126177); return ((h ^ h >>> 16) >>> 0) / 4294967296; };
  S.noise = (x, y, z = 0) => { const X = Math.floor(x), Y = Math.floor(y), Z = Math.floor(z), f = t => t * t * (3 - 2 * t), a = f(x - X), b = f(y - Y), c = f(z - Z), l = (p, q, t) => p + (q - p) * t; const e = k => l(l(hs(X, Y, k), hs(X + 1, Y, k), a), l(hs(X, Y + 1, k), hs(X + 1, Y + 1, k), a), b); return l(e(Z), e(Z + 1), c); };
  S.fbm = (x, y, z, o = 4) => { let s = 0, a = 0.5; for (let i = 0; i < o; i++) { s += a * S.noise(x, y, z); x = x * 2.03 + 11.3; y = y * 2.03 + 7.1; z = z * 2.03 + 3.7; a *= 0.5; } return s; };

  // ---------- shared shader values ----------
  const U = S.U = { tTile: { value: null }, uWave: { value: new T.Vector4(0, 0, 0, -99) }, uWaveA: { value: 0 }, uTer: { value: new T.Vector4(0, 0, 0, -99) }, uTime: { value: 0 } };

  // A repeating tile of chipped basalt: slope in r,g, height in b, shade in a.
  S.bakeTile = (draw, pass) => {
    const N = 1024, H = new T.WebGLRenderTarget(N, N, { type: T.HalfFloatType, depthBuffer: false, wrapS: T.RepeatWrapping, wrapT: T.RepeatWrapping });
    draw(pass(`float h2(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
      float n(vec2 p,float w){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(h2(mod(i,w)),h2(mod(i+vec2(1,0),w)),f.x),mix(h2(mod(i+vec2(0,1),w)),h2(mod(i+vec2(1,1),w)),f.x),f.y);}
      vec3 vor(vec2 p,float w){vec2 i=floor(p),f=fract(p);float a=9.,b=9.,id=0.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 c=vec2(x,y),q=mod(i+c,w);vec2 r=c+vec2(h2(q+3.1),h2(q+8.7))-f;float d=dot(r,r);if(d<a){b=a;a=d;id=h2(q+1.3);}else if(d<b)b=d;}return vec3(sqrt(a),sqrt(b),id);}
      void main(){float f=0.,a=.5,s=4.;for(int i=0;i<8;i++){f+=a*n(vUv*s+float(i)*5.,s);s*=2.;a*=.54;}
        vec2 wv=vUv+vec2(n(vUv*8.,8.),n(vUv*8.+4.,8.))*.05;vec3 v=vor(wv*6.,6.),w=vor(wv*19.,19.);
        float chip=(v.z-.5)*.10+(w.z-.5)*.05;float crack=mix(1.,smoothstep(.0,.03,v.y-v.x),.55*smoothstep(.45,.6,n(vUv*5.+2.,5.)));
        float pit=0.;for(int k=0;k<2;k++){float p=k==0?28.:70.;vec2 c=vUv*p;vec3 q=vor(c,p);pit-=step(.62,q.z)*(1.-smoothstep(.12,.3,q.x))*(k==0?.10:.05);}
        gl_FragColor=vec4(f*.42+chip+pit-(1.-crack)*.12,f+chip*1.6-(1.-crack)*.35+pit,0.,1.);}`), H);
    const R = new T.WebGLRenderTarget(N, N, { depthBuffer: false, wrapS: T.RepeatWrapping, wrapT: T.RepeatWrapping, generateMipmaps: true, minFilter: T.LinearMipmapLinearFilter, anisotropy: 4 });
    draw(pass(`uniform sampler2D t;void main(){float e=1./${N}.;float x=texture2D(t,vUv+vec2(e,0)).r-texture2D(t,vUv-vec2(e,0)).r,y=texture2D(t,vUv+vec2(0,e)).r-texture2D(t,vUv-vec2(0,e)).r;vec4 c=texture2D(t,vUv);gl_FragColor=vec4(clamp(.5+vec2(x,y)*12.,0.,1.),c.r+.3,clamp(c.g,0.,1.));}`, { t: { value: H.texture } }), R);
    H.dispose(); U.tTile.value = R.texture;
  };

  // kind: 'plain' | 'top' | 'face' | 'slab' | 'land'
  S.material = (kind, o = {}) => {
    const m = new T.MeshStandardMaterial({ color: o.color ?? 0x6f6a66, roughness: 0.9, metalness: 0, vertexColors: kind === 'land' });
    m.envMapIntensity = o.env ?? 0.5;
    const carved = kind === 'top' || kind === 'face' || kind === 'land';
    m.userData.u = { uLit: { value: new T.Vector4(0, 0, 0, -9) }, uHot: { value: 0 }, uC: { value: o.chunks || [] }, tCarve: { value: o.carve || null } };
    const D = `#define K_${kind.toUpperCase()}\n${carved ? '#define CARVED\n' : ''}`, n = o.chunks?.length || 0;
    const vert = s => {
      s.vertexShader = D + s.vertexShader
        .replace('#include <common>', `#include <common>
          varying vec3 vS,vO,vWp;varying mat3 vM;varying vec2 vC;varying float vSide;
          #ifdef K_SLAB
          attribute float aC,aSide;uniform mat4 uC[${n || 1}];
          #endif`)
        .replace('#include <beginnormal_vertex>', `#include <beginnormal_vertex>
          vO=objectNormal;mat3 cr=mat3(1.);vSide=0.;
          #ifdef K_SLAB
          mat4 cm=uC[int(aC+.5)];cr=mat3(cm);vSide=aSide;objectNormal=cr*objectNormal;
          #endif
          #ifdef USE_INSTANCING
          cr=mat3(instanceMatrix);
          #endif`)
        .replace('#include <begin_vertex>', `#include <begin_vertex>
          vS=position;vC=uv;
          #ifdef K_SLAB
          transformed=(cm*vec4(position,1.)).xyz;
          #endif
          vM=normalMatrix*cr;
          vec4 wq=vec4(transformed,1.);
          #ifdef USE_INSTANCING
          wq=instanceMatrix*wq;vS+=vec3(instanceMatrix[3].x*0.+float(gl_InstanceID)*.37);
          #endif
          wq=modelMatrix*wq;vWp=wq.xyz;
          #ifndef K_SLAB
          #ifndef USE_INSTANCING
          vS=vWp;
          #endif
          #endif`);
    };
    m.onBeforeCompile = s => {
      Object.assign(s.uniforms, U, m.userData.u); vert(s);
      s.fragmentShader = D + s.fragmentShader
        .replace('#include <common>', `#include <common>
          varying vec3 vS,vO,vWp;varying mat3 vM;varying vec2 vC;varying float vSide;uniform sampler2D tTile,tCarve;uniform vec4 uWave,uLit,uTer;uniform float uWaveA,uHot,uTime;`)
        .replace('#include <normal_fragment_maps>', `
          vec3 oN=normalize(vO),aw=abs(oN);aw*=aw;aw*=aw;aw/=aw.x+aw.y+aw.z;
          #ifdef K_LAND
          float tk=.05;
          #else
          float tk=.22;
          #endif
          vec4 ta=texture2D(tTile,vS.zy*tk),tb=texture2D(tTile,vS.xz*tk),tc=texture2D(tTile,vS.xy*tk);
          vec4 tm=ta*aw.x+tb*aw.y+tc*aw.z;
          vec3 bn=vec3(0.,ta.g-.5,ta.r-.5)*aw.x+vec3(tb.r-.5,0.,tb.g-.5)*aw.y+vec3(tc.r-.5,tc.g-.5,0.)*aw.z;
          #ifdef K_LAND
          vec4 t2=texture2D(tTile,vS.xz*.013);bn+=vec3(t2.r-.5,0.,t2.g-.5)*.8;tm.a=mix(tm.a,t2.a,.5);
          #endif
          float shade=tm.a,up=smoothstep(.55,.95,oN.y);
          diffuseColor.rgb*=.42+1.05*shade;
          float dustA=up*smoothstep(.45,.62,shade+tm.b*.25);
          #ifdef K_LAND
          diffuseColor.rgb=mix(diffuseColor.rgb,vColor*vec3(.085,.09,.108)*(.6+.8*shade),dustA*.75);
          #else
          diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.30,.285,.27)*(.7+.5*shade),dustA*.75);
          #endif
          roughnessFactor=clamp(.98-.38*(1.-dustA)*smoothstep(.35,.75,shade),.3,1.);
          float cm1=0.,lit=0.,edge=0.;
          #ifdef CARVED
          #ifdef K_LAND
          vec2 cuv=vec2(vWp.x/300.+.35,(vWp.y-vWp.z*.30+2.)/92.);float inb=step(0.,cuv.x)*step(cuv.x,1.)*step(0.,cuv.y)*step(cuv.y,1.);
          cm1=texture2D(tCarve,cuv).r*inb;lit=smoothstep(uTer.w,uTer.w-14.,distance(vWp,uTer.xyz));cm1*=lit;
          #else
          vec2 px=vec2(1.5/512.);cm1=texture2D(tCarve,vC).r;
          vec2 cg=vec2(texture2D(tCarve,vC+vec2(px.x,0.)).r-texture2D(tCarve,vC-vec2(px.x,0.)).r,texture2D(tCarve,vC+vec2(0.,px.y)).r-texture2D(tCarve,vC-vec2(0.,px.y)).r);
          #ifdef K_TOP
          bn+=vec3(cg.x,0.,-cg.y)*-1.1;
          #else
          bn+=vec3(cg.x,cg.y,0.)*-1.1;
          #endif
          float dl=distance(vWp,uLit.xyz);lit=smoothstep(uLit.w,uLit.w-1.1,dl);edge=exp(-pow((dl-uLit.w)*1.6,2.))*step(0.,uLit.w);
          #endif
          float worn=smoothstep(.18,.4,shade);
          diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.66,.27),cm1*worn);metalnessFactor=mix(metalnessFactor,1.,cm1*worn*.92);roughnessFactor=mix(roughnessFactor,.3,cm1*worn);
          #endif
          normal=normalize(vM*(oN-bn*1.25));
          #ifdef K_LAND
          totalEmissiveRadiance+=vec3(1.,.62,.2)*cm1*2.6;
          #else
          totalEmissiveRadiance+=vec3(1.,.60,.2)*cm1*(.06+lit*(3.4+.5*sin(uTime*2.+vWp.x*2.)))+vec3(1.,.72,.35)*edge*(cm1*5.+.35);
          #endif
          #ifdef K_SLAB
          totalEmissiveRadiance+=vec3(1.,.42,.09)*vSide*(1.1+uHot*4.5)*(.35+shade);
          #endif
          float wd=distance(vWp,uWave.xyz)-uWave.w;
          totalEmissiveRadiance+=vec3(1.,.70,.32)*uWaveA*exp(-abs(wd)*(wd>0.?2.2:.28))*(.25+2.2*pow(shade,3.))
          #ifdef K_LAND
          *vColor.r
          #endif
          ;`);
    };
    m.customProgramCacheKey = () => kind + n;
    if (n) { // the shadow has to break apart too
      const d = m.userData.depth = new T.MeshDepthMaterial({ depthPacking: T.RGBADepthPacking });
      d.onBeforeCompile = s => { s.uniforms.uC = m.userData.u.uC; s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\nattribute float aC;uniform mat4 uC[${n}];`).replace('#include <begin_vertex>', 'vec3 transformed=(uC[int(aC+.5)]*vec4(position,1.)).xyz;'); };
      d.customProgramCacheKey = () => 'sd' + n;
    }
    return m;
  };

  // ---------- shapes ----------
  // A lump of rock with a flat top, chipped sides and a ragged tail. Shared corners, so no seam.
  S.body = (rx, rz, depth, seed, flat = 0) => {
    const A = 56, B = 18, C = 4, pos = [0, 0, 0], idx = [], id = (r, a) => 1 + r * A + (a % A + A) % A;
    for (let r = 1; r <= C + B; r++) for (let a = 0; a < A; a++) {
      const th = a / A * 6.28318, c = Math.cos(th), s = Math.sin(th), rim = 0.93 + 0.13 * S.noise(c * 2.2 + seed, s * 2.2, 3) - 0.05 * Math.abs(S.noise(c * 6 + seed, s * 6, 9) - 0.5);
      let k, y; if (r <= C) { k = r / C * rim * (r === C ? 0.985 : 0.95); y = r === C ? -0.045 : 0; }
      else {
        const t = (r - C) / B, q = S.fbm(c * 2.4 + seed, s * 2.4 + t * 3.2, t * 2.2 + 5, 3) - 0.45, st = Math.floor((S.noise(c * 3 + seed, s * 3, 1) + t * 3.4) * 2) / 2;
        k = rim * Math.max(0.02, (1 - t ** 1.55) * (1 + q * 0.95) - 0.07 * (st % 1)); y = -0.05 - depth * t * (0.72 + 0.6 * S.noise(c * 1.7 + seed, s * 1.7, 7)) + 0.12 * q; if (t < 0.08) k = rim * 1.0;
      }
      pos.push(c * rx * k, y - flat * (r <= C ? 1 : 0), s * rz * k);
    }
    for (let a = 0; a < A; a++) idx.push(0, id(0, a + 1), id(0, a));
    for (let r = 0; r < C + B - 1; r++) for (let a = 0; a < A; a++) idx.push(id(r, a), id(r, a + 1), id(r + 1, a), id(r, a + 1), id(r + 1, a + 1), id(r + 1, a));
    const e = pos.length / 3; pos.push(0, -depth * 1.12, 0); for (let a = 0; a < A; a++) idx.push(id(C + B - 1, a), id(C + B - 1, a + 1), e);
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(pos.length / 3 * 2), 2)); g.setIndex(idx); g.computeVertexNormals(); return g;
  };

  // A slab that is already cut into pieces, the way real stone splits.
  S.slab = (w, d, seed, count = 10) => {
    const r = S.rng(seed), out = []; let hull = [];
    for (let i = 0; i < 18; i++) { const a = i / 18 * 6.28318, c = Math.cos(a), s = Math.sin(a), k = 0.93 + r() * 0.1; hull.push([Math.sign(c) * Math.abs(c) ** 0.45 * w / 2 * k, Math.sign(s) * Math.abs(s) ** 0.45 * d / 2 * k]); }
    const pts = []; for (let t = 0; pts.length < count && t < 900; t++) { const p = [(r() - 0.5) * w * 0.94, (r() - 0.5) * d * 0.94]; if (pts.every(q => Math.hypot(p[0] - q[0], p[1] - q[1]) > Math.sqrt(w * d / count) * 0.72)) pts.push(p); }
    const P = [], N = [], C = [], E = [];
    pts.forEach((p, ci) => {
      let poly = hull;
      for (const q of pts) { if (q === p) continue; const mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2, nx = q[0] - p[0], ny = q[1] - p[1], side = v => (v[0] - mx) * nx + (v[1] - my) * ny, o = [];
        poly.forEach((a, i) => { const b = poly[(i + 1) % poly.length], sa = side(a), sb = side(b); if (sa <= 0) o.push(a); if (sa * sb < 0) { const t = sa / (sa - sb); o.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]); } }); poly = o; }
      poly = poly.filter((a, i) => { const b = poly[(i + 1) % poly.length]; return Math.hypot(a[0] - b[0], a[1] - b[1]) > 0.06; }); if (poly.length < 3) return;
      const cx = poly.reduce((s, a) => s + a[0], 0) / poly.length, cy = poly.reduce((s, a) => s + a[1], 0) / poly.length, dep = 0.42 + r() * 0.5, k = out.length;
      const g0 = new T.ExtrudeGeometry(new T.Shape(poly.map(a => new T.Vector2(a[0], -a[1]))), { depth: dep, bevelThickness: 0.05, bevelSize: 0.045, bevelOffset: -0.07, bevelSegments: 2 }), g = g0.index ? g0.toNonIndexed() : g0;
      g.translate(0, 0, 0.05); g.rotateX(Math.PI / 2);
      const gp = g.attributes.position, gn = g.attributes.normal;
      for (let i = 0; i < gp.count; i++) { P.push(gp.getX(i), gp.getY(i), gp.getZ(i)); N.push(gn.getX(i), gn.getY(i), gn.getZ(i)); C.push(k); }
      const rim = (x, z) => Math.min(...hull.map((a, i) => { const b = hull[(i + 1) % hull.length], dx = b[0] - a[0], dz = b[1] - a[1], t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz))); return Math.hypot(x - a[0] - dx * t, z - a[1] - dz * t); }));
      for (let i = 0; i < gp.count; i += 3) { // only the faces where the stone split glow, not the outside
        const e = Math.abs(gn.getY(i)) > 0.9 ? 0 : Math.max(rim(gp.getX(i), gp.getZ(i)), rim(gp.getX(i + 1), gp.getZ(i + 1)), rim(gp.getX(i + 2), gp.getZ(i + 2))) > 0.12 ? 1 : 0; E.push(e, e, e); }
      out.push({ c: new T.Vector3(cx, -dep / 2, cy), r: Math.sqrt(w * d / count) * 0.5 });
    });
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(P.length / 3 * 2), 2)); g.setAttribute('aC', new T.Float32BufferAttribute(C, 1)); g.setAttribute('aSide', new T.Float32BufferAttribute(E, 1));
    return { geo: g, chunks: out };
  };

  // ---------- carvings, drawn as white lines on black ----------
  const canvas = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); g.fillStyle = '#000'; g.fillRect(0, 0, w, h); g.strokeStyle = g.fillStyle = '#fff'; g.lineCap = g.lineJoin = 'round'; f(g, w, h); const t = new T.CanvasTexture(c); t.anisotropy = 8; return t; };
  const star = (g, x, y, r, n = 4, k = 0.3) => { g.beginPath(); for (let i = 0; i < n * 2; i++) { const a = i * Math.PI / n - Math.PI / 2, q = i % 2 ? r * k : r; g.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } g.closePath(); g.fill(); };
  const circ = (g, x, y, r, fill) => { g.beginPath(); g.arc(x, y, r, 0, 6.2832); fill ? g.fill() : g.stroke(); };
  const line = (g, ...p) => { g.beginPath(); p.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.stroke(); };
  const dipper = (g, x, y, w, on = 7) => { const q = S.DIPPER.map(({ p }) => [x + (p[0] + 0.0424) * w / 0.442, y - (p[1] - 0.0226) * w / 0.442]); g.lineWidth = w * 0.012; S.LINKS.forEach(([a, b]) => { if (a < on && b < on) line(g, q[a], q[b]); }); q.forEach(([a, b], i) => i < on ? star(g, a, b, w * 0.062) : (g.lineWidth = w * 0.01, circ(g, a, b, w * 0.02))); return q; };

  S.discTex = () => canvas(1024, 1024, g => {
    const c = 512; g.lineWidth = 12; circ(g, c, c, 482); g.lineWidth = 5; circ(g, c, c, 400); circ(g, c, c, 388);
    for (let i = 0; i < 28; i++) { // the 28 days of moon shapes, as an old calendar ring
      const a = i / 28 * 6.2832, x = c + Math.cos(a) * 441, y = c + Math.sin(a) * 441, ph = Math.cos(a); g.save(); g.translate(x, y); g.rotate(a + Math.PI / 2); g.lineWidth = 3; circ(g, 0, 0, 23);
      g.beginPath(); g.arc(0, 0, 21, -Math.PI / 2, Math.PI / 2); g.ellipse(0, 0, 21 * Math.abs(ph), 21, 0, Math.PI / 2, -Math.PI / 2, ph > 0); g.fill(); g.restore(); }
    g.lineWidth = 6; for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 + 0.39; line(g, [c + Math.cos(a) * 150, c + Math.sin(a) * 150], [c + Math.cos(a) * 372, c + Math.sin(a) * 372]); }
    star(g, c, c, 330, 8, 0.34); g.fillStyle = '#000'; star(g, c, c, 230, 8, 0.4); g.fillStyle = '#fff'; g.lineWidth = 8; circ(g, c, c, 66); star(g, c, c, 58, 4, 0.34);
  });
  S.bandTex = () => { const t = canvas(1024, 128, (g, w, h) => { g.lineWidth = 6; line(g, [0, 12], [w, 12]); line(g, [0, h - 12], [w, h - 12]); for (let i = 0; i < 16; i++) { const x = 32 + i * 64; if (i % 2) star(g, x, 64, 27); else { g.lineWidth = 5; circ(g, x, 64, 20); circ(g, x, 64, 7, 1); } } }); t.wrapS = T.RepeatWrapping; return t; };

  // Each standing stone is a picture that needs no words.
  S.stele = i => canvas(512, 896, (g, W, H) => {
    g.lineWidth = 9; g.beginPath(); g.roundRect(26, 26, W - 52, H - 52, 60); g.stroke(); g.lineWidth = 4; g.beginPath(); g.roundRect(44, 44, W - 88, H - 88, 46); g.stroke();
    dipper(g, W / 2, 190, 330, i + 1); g.lineWidth = 6; line(g, [80, 320], [W - 80, 320]);
    const X = W / 2, Y = 590; g.lineWidth = 11;
    const roby = (x, y, k) => { g.lineWidth = 9 * k; g.beginPath(); g.roundRect(x - 62 * k, y - 40 * k, 124 * k, 80 * k, 32 * k); g.stroke(); circ(g, x - 28 * k, y, 20 * k, 1); circ(g, x + 28 * k, y, 20 * k, 1); };
    const earth = (x, y, r) => { g.lineWidth = 9; circ(g, x, y, r); g.beginPath(); g.ellipse(x - r * .3, y - r * .25, r * .42, r * .3, .5, 0, 7); g.fill(); g.beginPath(); g.ellipse(x + r * .35, y + r * .35, r * .3, r * .38, -.4, 0, 7); g.fill(); };
    if (i === 0) { roby(X, 470, 1.25); g.lineWidth = 14; line(g, [X, 570], [X, 750]); line(g, [X - 60, 690], [X, 755], [X + 60, 690]); star(g, X, 800, 40); }            // stand on a star
    if (i === 1) { earth(X, Y, 78); g.lineWidth = 6; g.beginPath(); g.ellipse(X, Y, 190, 190, 0, 0, 7); g.stroke(); for (let k = 0; k < 8; k++) { const a = k * .7854; circ(g, X + Math.cos(a) * 190, Y + Math.sin(a) * 190, k ? 15 : 34, 1); } } // the Moon goes round Earth
    if (i === 2) { g.save(); g.translate(X, Y); g.rotate(.12); for (const s of [-1, 1]) for (let k = 0; k < 9; k++) { g.beginPath(); g.roundRect(s * 95 - 55, -210 + k * 48, 110, 26, 9); g.fill(); } g.restore(); }                  // tracks that stay
    if (i === 3) { roby(130, 700, .82); g.lineWidth = 10; line(g, [200, 700], [370, 700]); g.save(); g.translate(405, 700); g.rotate(-.25); g.strokeRect(-22, -62, 44, 124); g.restore(); line(g, [385, 690], [205, 455]); line(g, [385, 712], [225, 445]); earth(165, 415, 62); } // laser, mirror, Earth
    if (i === 4) { g.lineWidth = 12; line(g, [170, 400], [170, 560]); g.beginPath(); g.roundRect(112, 540, 116, 58, 12); g.fill(); g.beginPath(); g.ellipse(345, 490, 34, 100, .22, 0, 7); g.stroke(); line(g, [370, 390], [318, 610]); g.lineWidth = 7; for (const x of [170, 335]) { line(g, [x, 640], [x, 735]); line(g, [x - 24, 708], [x, 738], [x + 24, 708]); } g.lineWidth = 13; line(g, [90, 775], [420, 775]); } // fall together
    if (i === 5) { const q = [[300, 790], [270, 660]]; star(g, ...q[0], 44); star(g, ...q[1], 44); g.lineWidth = 9; line(g, q[0], q[1]); g.setLineDash([4, 26]); line(g, q[1], [215, 420]); g.setLineDash([]); star(g, 205, 395, 60, 8, .4); }
    if (i === 6) { star(g, X, 560, 190, 8, .3); g.lineWidth = 8; circ(g, X, 560, 205); }
  });
  // Giant star pictures hidden in the far cliffs. Only the blast of light shows them.
  S.cliffTex = () => canvas(2048, 1024, g => {
    const put = (f, x, y, k) => { const q = f.s.map(([r, d]) => { const p = S.project(r, d, ...f.c); return [x + p[0] * k, y - p[1] * k]; }); g.lineWidth = 5; f.l.forEach(([a, b]) => line(g, q[a], q[b])); q.forEach(p => star(g, p[0], p[1], 30, 4, .32)); };
    put(FIG.orion, 420, 560, 1250); put(FIG.cassiopeia, 840, 430, 1500); put(FIG.cygnus, 1250, 540, 1150); put(FIG.leo, 1700, 520, 900);
    g.lineWidth = 3; for (const [x, y, r] of [[420, 560, 300], [840, 430, 200], [1250, 540, 260], [1700, 520, 290]]) { circ(g, x, y, r); circ(g, x, y, r + 12); for (let i = 0; i < 48; i++) { const a = i / 48 * 6.2832; line(g, [x + Math.cos(a) * (r + 12), y + Math.sin(a) * (r + 12)], [x + Math.cos(a) * (r + (i % 4 ? 22 : 36)), y + Math.sin(a) * (r + (i % 4 ? 22 : 36))]); } }
  });
  return S;
})();
