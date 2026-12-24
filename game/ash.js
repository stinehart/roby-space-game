// Turning to dust (Brian's idea): a thing is eaten away from one side while flakes in its own colours drift off.
// ready(targets, scene): call once before the first picture. snap(root, dir, seconds, flakes, done): turn it to dust. flakes(root, dir, seconds, n): only the dust.
const Ash = T => {
  const N = 14000, pos = new Float32Array(N * 3).fill(-999), wind = new Float32Array(N * 3), seed = new Float32Array(N * 4).fill(-99), col = new Float32Array(N * 3); let at = 0, now = 0;
  const g = new T.BufferGeometry(), A = (n, a, s) => { const b = new T.BufferAttribute(a, s); b.setUsage(T.DynamicDrawUsage); g.setAttribute(n, b); return b; }, all = [A('position', pos, 3), A('wind', wind, 3), A('seed', seed, 4), A('tint', col, 3)];
  const mat = new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { time: { value: 0 }, h: { value: 900 } },
    vertexShader: `uniform float time,h;attribute vec3 wind,tint;attribute vec4 seed;varying vec4 c;varying float r;void main(){float a=time-seed.w,life=1.3+seed.x*1.7,u=a/life;if(a<0.||u>1.){gl_Position=vec4(0.,0.,9.,1.);gl_PointSize=0.;return;}
vec3 p=position+wind*(a*.22+a*a*.42);p+=vec3(sin(p.y*1.9+time*1.7+seed.y*4.),sin(p.x*1.6+time*1.2+seed.z*5.)*.7,cos(p.y*1.4+time*1.5+seed.x*6.))*.26*a;vec4 m=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*m;
float s=(.045+.1*seed.y*seed.y)*(1.-.55*u);gl_PointSize=max(1.2,s*h*projectionMatrix[1][1]/-m.z);r=seed.z*6.3+a*(seed.x*4.-2.);c=vec4(mix(tint,vec3(.16,.14,.13),smoothstep(.05,.6,u)),smoothstep(0.,.06,u)*(1.-smoothstep(.45,1.,u)));}`,
    fragmentShader: `varying vec4 c;varying float r;void main(){vec2 q=gl_PointCoord-.5;q=mat2(cos(r),-sin(r),sin(r),cos(r))*q;float d=max(abs(q.x)*1.5+abs(q.y)*.5,abs(q.y)*1.25);if(d>.46)discard;gl_FragColor=vec4(c.rgb,c.a);}` });
  const points = new T.Points(g, mat); points.frustumCulled = false; points.renderOrder = 5;
  const HEAD = 'uniform vec4 ashK;uniform vec4 ashO;varying vec3 vAsh;float ashH(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}float ashN(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(ashH(i),ashH(i+vec3(1,0,0)),f.x),mix(ashH(i+vec3(0,1,0)),ashH(i+vec3(1,1,0)),f.x),f.y),mix(mix(ashH(i+vec3(0,0,1)),ashH(i+vec3(1,0,1)),f.x),mix(ashH(i+vec3(0,1,1)),ashH(i+vec3(1,1,1)),f.x),f.y),f.z);}\n';
  // ashK: x how far gone, 0 is whole; y which way it blows. ashO: middle, and half its width
  const patch = (m, u) => {
    const old = m.onBeforeCompile, key = m.customProgramCacheKey.call(m); m.userData.ash = 1;
    m.onBeforeCompile = function (s, r) { old?.call(this, s, r); s.uniforms.ashK = u.k; s.uniforms.ashO = u.o;
      s.vertexShader = 'varying vec3 vAsh;\n' + s.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\nvAsh=(modelMatrix*vec4(transformed,1.)).xyz;');
      s.fragmentShader = HEAD + s.fragmentShader.replace('#include <clipping_planes_fragment>', '#include <clipping_planes_fragment>\nfloat ashE=9.;if(ashK.x>0.){float w=clamp((vAsh.x-ashO.x)*ashK.y/ashO.w*.5+.5,0.,1.);ashE=ashN(vAsh*5.)*.3+ashN(vAsh*17.)*.2+(1.-w)*.5-ashK.x*1.04;if(ashE<0.)discard;}')
        .replace('#include <opaque_fragment>', '#include <opaque_fragment>\nif(ashE<.16){float q=smoothstep(.16,.02,ashE);gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(.05,.043,.04),q*.85)+vec3(1.5,.42,.08)*smoothstep(.035,.0,ashE);}'); };
    m.customProgramCacheKey = () => key + 'ash';
  };
  const ready = (targets, scene) => {
    const owner = new Map(), note = (root, id) => root.traverse(o => { const m = o.material; if (!m || m.isMaterial !== true) return; if (!owner.has(m)) owner.set(m, new Set()); owner.get(m).add(id); });
    const inside = new Set(); targets.forEach(t => t.traverse(o => inside.add(o))); targets.forEach((t, i) => note(t, i)); scene.traverse(o => { if (!inside.has(o) && o.material?.isMaterial) { if (!owner.has(o.material)) owner.set(o.material, new Set()); owner.get(o.material).add('scene'); } });
    targets.forEach(t => { const u = t.userData.ashU = { k: { value: new T.Vector4(0, 1, 0, 0) }, o: { value: new T.Vector4(0, 0, 0, 1) } }, copies = new Map(); t.traverse(o => { const m = o.material; if (!o.isMesh || !m?.isMaterial || m.isShaderMaterial) return; if (owner.get(m).size === 1) { if (!m.userData.ash) patch(m, u); return; }
      if (!copies.has(m)) { const c = m.clone(); c.onBeforeCompile = m.onBeforeCompile; c.customProgramCacheKey = m.customProgramCacheKey; delete c.userData.ash; patch(c, u); copies.set(m, c); } o.material = copies.get(m); }); });
  };
  const box = new T.Box3(), v = new T.Vector3(), a = new T.Vector3(), b = new T.Vector3(), c = new T.Vector3(), grey = new T.Color(0.3, 0.27, 0.25), tmp = new T.Color();
  const flakes = (root, dir, secs, n, tint) => {
    root.updateWorldMatrix(true, true); const list = []; let sum = 0; box.makeEmpty();
    root.traverseVisible(o => { if (!o.isMesh || !o.geometry.attributes.position || o.material.isShaderMaterial || o.material.transparent && o.material.opacity < 0.05) return; const G = o.geometry; if (!G.boundingSphere) G.computeBoundingSphere(); const e = o.matrixWorld.elements, r = G.boundingSphere.radius, w = Math.sqrt(Math.hypot(e[0], e[1], e[2]) * Math.hypot(e[4], e[5], e[6]) * Math.hypot(e[8], e[9], e[10]) ** 0) * r; list.push([o, sum += w * w]); if (!G.boundingBox) G.computeBoundingBox(); box.union(new T.Box3().copy(G.boundingBox).applyMatrix4(o.matrixWorld)); });
    if (!list.length) return null; const mid = box.getCenter(new T.Vector3()), half = Math.max(0.3, (box.max.x - box.min.x) / 2);
    for (let i = 0; i < n; i++) { const q = Math.random() * sum, o = (list.find(l => l[1] >= q) || list[0])[0], P = o.geometry.attributes.position, I = o.geometry.index, T3 = (I ? I.count : P.count) / 3 | 0, f = (Math.random() * T3 | 0) * 3, ix = k => I ? I.getX(f + k) : f + k; a.fromBufferAttribute(P, ix(0)); b.fromBufferAttribute(P, ix(1)); c.fromBufferAttribute(P, ix(2)); let s = Math.random(), t = Math.random(); if (s + t > 1) { s = 1 - s; t = 1 - t; }
      v.copy(a).addScaledVector(b.sub(a), s).addScaledVector(c.sub(a), t).applyMatrix4(o.matrixWorld); const k = at++ % N, w = Math.min(1, Math.max(0, (v.x - mid.x) * dir / half * 0.5 + 0.5)); pos.set([v.x, v.y, v.z], k * 3); wind.set([dir * (0.5 + Math.random() * 2), 0.7 + Math.random() * 2, (Math.random() - 0.35) * 1.4], k * 3);
      seed.set([Math.random(), Math.random(), Math.random(), now + Math.min(1, (0.12 + Math.random() * 0.26 + (1 - w) * 0.5) / 1.04) * secs], k * 4); tmp.copy(tint || o.material.color || grey); const m = Math.max(tmp.r, tmp.g, tmp.b); if (m > 1) tmp.multiplyScalar(1 / m); tmp.multiplyScalar(0.75).lerp(grey, Math.random() * 0.5); col.set([tmp.r, tmp.g, tmp.b], k * 3); }
    all.forEach(x => { x.needsUpdate = true; }); return { mid, half };
  };
  const thin = o => o.isSprite || o.isMesh && (o.material.isShaderMaterial || o.material.transparent && !o.material.depthWrite); // glows and force fields just go out
  const live = [];
  const whole = root => { const u = root.userData.ashU; if (u) u.k.value.x = 0; for (let i = live.length; i--;) if (live[i].root === root) { live[i].hid.forEach(o => { o.visible = true; }); live[i].cast.forEach(o => { o.castShadow = true; }); live.splice(i, 1); } };
  const snap = (root, dir, secs, n, done, tint) => { whole(root); dir = dir < 0 ? -1 : 1; const u = root.userData.ashU, hid = [], cast = []; root.traverseVisible(o => { if (thin(o)) hid.push(o); if (o.castShadow) cast.push(o); }); hid.forEach(o => { o.visible = false; }); const m = u && flakes(root, dir, secs, n, tint); if (!m) { hid.forEach(o => { o.visible = true; }); done?.(); return; } u.o.value.set(m.mid.x, m.mid.y, m.mid.z, m.half); u.k.value.y = dir; live.push({ root, t: 0, secs, done, hid, cast, dark: true }); };
  const step = dt => { now += dt; mat.uniforms.time.value = now; for (const s of [...live]) { s.t += dt; const k = Math.min(1, s.t / s.secs); s.root.userData.ashU.k.value.x = Math.max(0.0001, k); if (k > 0.55 && s.dark) { s.dark = false; s.cast.forEach(o => { o.castShadow = false; }); } if (k >= 1) { s.root.visible = false; whole(s.root); s.done?.(); } } };
  return { points, ready, snap, flakes, whole, step, size: h => { mat.uniforms.h.value = h * 0.5; }, on: root => live.some(s => s.root === root) };
};
