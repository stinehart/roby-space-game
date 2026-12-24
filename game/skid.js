// Landing (Brian's idea): Roby slides a touch and a soft poof of dust rolls out. Only the picture changes: where Roby really is, speed and jumping stay the same.
const Skid = (T, tint) => {
  const N = 220, pos = new Float32Array(N * 3).fill(-999), vel = new Float32Array(N * 3), seed = new Float32Array(N * 4).fill(-99); let at = 0, now = 0;
  const g = new T.BufferGeometry(), all = [['position', pos, 3], ['vel', vel, 3], ['seed', seed, 4]].map(([n, a, s]) => { const b = new T.BufferAttribute(a, s); b.setUsage(T.DynamicDrawUsage); g.setAttribute(n, b); return b; });
  const mat = new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { time: { value: 0 }, h: { value: 900 }, tint: { value: tint } },
    vertexShader: `uniform float time,h;attribute vec3 vel;attribute vec4 seed;varying vec3 c;void main(){float a=time-seed.w,life=.55+seed.x*.55,u=a/life;if(a<0.||u>1.){gl_Position=vec4(0.,0.,9.,1.);gl_PointSize=0.;return;}
float e=(1.-exp(-4.5*a))/4.5;vec3 p=position+vel*e;p.y+=a*.12;vec4 m=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*m;gl_PointSize=(.2+seed.y*.15)*(1.+3.2*sqrt(u))*h*projectionMatrix[1][1]/-m.z;c=vec3(smoothstep(0.,.08,u)*pow(1.-u,1.6)*seed.z,seed.x*40.,a);}`,
    fragmentShader: `uniform vec3 tint;varying vec3 c;float H(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float V(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(H(i),H(i+vec2(1,0)),f.x),mix(H(i+vec2(0,1)),H(i+1.),f.x),f.y);}
void main(){vec2 q=gl_PointCoord-.5;float n=V(q*5.+c.y+c.z*.6)*.65+V(q*11.-c.y)*.35,d=length(q)*2.+(n-.5)*.55,a=smoothstep(1.,.15,d)*c.x;if(a<.004||length(q)>.5)discard;a*=smoothstep(.5,.38,length(q));gl_FragColor=vec4(tint*(.75+.6*n-.45*q.y),a);}` });
  const points = new T.Points(g, mat); points.frustumCulled = false; points.renderOrder = 4;
  const poof = (x, y, z, vx, vy, vz, a) => { const k = at++ % N; pos.set([x, y, z], k * 3); vel.set([vx, vy, vz], k * 3); seed.set([Math.random(), Math.random(), a, now], k * 4); all.forEach(b => { b.needsUpdate = true; }); };
  let off = 0, push = 0, wob = 0, t = 9, dir = 1, more = 0; const s = { points, x: 0, lock: 0, lean: 0, yaw: 0, size: h => { mat.uniforms.h.value = h * 0.5; } };
  s.stop = () => { off = push = s.x = s.lock = s.lean = s.yaw = 0; t = 9; };
  s.land = (x, y, vx, hard) => { const k = Math.min(1, (hard - 2.5) / 9); if (k <= 0) return; const run = Math.min(1, Math.abs(vx) / 8), n = 8 + k * 16 | 0; dir = Math.sign(vx) || dir; t = 0; push = dir * run * (1.5 + k * 1.3); wob = run * (0.5 + k * 0.5);
    for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2 + Math.random() * 0.4, v = (1.3 + Math.random() * 1.6) * (0.6 + k * 0.7); poof(x + Math.cos(a) * 0.6, y + 0.1, Math.sin(a) * 0.65, Math.cos(a) * v + vx * 0.25, 0.25 + Math.random() * 0.7, Math.sin(a) * v * 0.8, 0.38 + k * 0.3); } };
  // on: the ground Roby stands on, or null in the air
  s.step = (dt, R, on) => { now += dt; mat.uniforms.time.value = now; t += dt; push *= Math.exp(-9 * dt); off += push * dt; off *= Math.exp(-(on ? Math.abs(R.vx) > 1 ? 3 : 1.6 : 12) * dt); if (on) off = Math.max(Math.min(off, Math.max(0, on.x1 - R.x)), Math.min(0, on.x0 - R.x));
    const u = Math.exp(-t * 7); s.x = off; s.lock = on ? Math.min(1, Math.abs(push)) : 0; s.lean = u * wob * 0.16; s.yaw = Math.sin(t * 15) * u * wob * 0.17;
    if (on && Math.abs(push) > 0.35 && (more -= dt) < 0) { more = 0.022; for (const z of [-0.6, 0.6]) poof(R.x + off - dir * 0.45, R.y + 0.08, z, -dir * (0.4 + Math.random()) + R.vx * 0.3, 0.3 + Math.random() * 0.6, z * 0.6, 0.34); } };
  return s;
};
