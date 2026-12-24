// The shared game: Stephen's rules, Roby, the remote guy, rescues, hearts, the way the picture is drawn. Each planet's own file fills in window.PLANET.
// How a planet plugs in: HOW-IT-FITS.md
const PL = window.PLANET, LOOK = PL.look || {}, SEED = LOOK.seed || 0, VOID = LOOK.ground === false, COST = PL.cost ?? 10;
{ const st = document.createElement('style'); st.textContent = `[hidden]{display:none!important}*{box-sizing:border-box}
html,body{margin:0;height:100%;overflow:hidden;background:#000;color:#fff;font:700 24px/1.2 Fredoka,"Trebuchet MS",sans-serif;user-select:none}
canvas{position:fixed;inset:0;width:100%;height:100%;display:block}
h1,#big{font-family:"Titan One",Impact,sans-serif;font-weight:400;line-height:.95;margin:0}
kbd{display:inline-grid;place-items:center;min-width:1.7em;height:1.7em;padding:0 .35em;font:inherit;color:#0a1020;background:#fff;border-radius:.38em;box-shadow:0 .16em 0 #9aa3b5}
#load{position:fixed;inset:0;display:grid;place-items:center;font-size:clamp(28px,5vmin,56px);background:#000;transition:opacity 1s;z-index:9}#load.off{opacity:0;pointer-events:none}
#hud{position:fixed;inset:0;padding:2.4vmin;pointer-events:none;text-shadow:0 3px 8px #000}
#hearts{display:flex;gap:1vmin}#hearts svg{width:clamp(40px,8.500vmin,100px);filter:drop-shadow(0 3px 6px #000)}
#counts{position:absolute;right:2.4vmin;top:2vmin;display:grid;justify-items:end;font-size:clamp(28px,6vmin,70px)}#counts div{display:flex;align-items:center;gap:1vmin}#counts img{width:clamp(48px,10vmin,120px)}
#money.pop{animation:pop .3s}@keyframes pop{40%{transform:scale(1.25)}}
#hat{position:absolute;left:50%;top:2vmin;transform:translateX(-50%);font-size:clamp(26px,5.500vmin,64px);color:#a6ff9c}
#signs div{position:fixed;left:0;top:0;display:flex;align-items:center;gap:.25em;font-size:clamp(24px,5vmin,58px);transition:opacity .3s;opacity:0;text-shadow:0 3px 8px #000}#signs img{height:1.7em}
#big{position:fixed;inset:22% 0 auto;text-align:center;font-size:17vmin;color:#ffd21f;text-shadow:0 .05em .2em #000;opacity:0;pointer-events:none}#big.on{animation:big 1.7s both}
@keyframes big{0%{opacity:0;transform:scale(.4)}14%{opacity:1;transform:scale(1.1)}22%,78%{opacity:1;transform:none}100%{opacity:0}}
#fade{position:fixed;inset:0;background:#000;opacity:0;pointer-events:none;transition:opacity .45s}#fade.on{opacity:1}
.screen{position:fixed;inset:0;display:flex;flex-direction:column;justify-content:center;align-items:flex-end;gap:3vmin;padding:4vmin 6vw;text-align:right}
.screen h1{font-size:clamp(48px,15vmin,190px);text-shadow:0 .04em .18em #000}
#title{justify-content:space-between;align-items:center;text-align:center;padding:5vmin}#title h1{font-size:clamp(44px,13vmin,170px)}
#done{align-items:center;text-align:center;background:radial-gradient(#0000,#000b)}#done h1{color:#ffd21f}
button{font:inherit;font-size:clamp(26px,5.500vmin,64px);color:#0a1020;background:#ffd21f;border:0;border-radius:.7em;padding:.35em .8em .4em .5em;display:flex;align-items:center;gap:.4em;cursor:pointer;box-shadow:0 .14em 0 #a87e00}button:focus-visible{outline:5px solid #fff;outline-offset:4px}
#heat{display:flex;align-items:center;gap:1vmin;margin:1.6vmin 0 0 8.500vmin;width:max-content}#heat svg{width:clamp(26px,5vmin,60px);height:clamp(26px,5vmin,60px);color:#7fe6ff;filter:drop-shadow(0 2px 4px #000)}#heat i{width:clamp(110px,24vmin,290px);height:clamp(14px,2.800vmin,34px);border:.45vmin solid #fff;border-radius:2vmin;background:#0a1430;overflow:hidden}#heat u{display:block;height:100%;width:100%;background:#35c8ff}#heat.warm u{background:#ffb020}#heat.warm svg{color:#ffb020}#heat.hot u{background:#ff3020}#heat.hot svg{color:#ff5a40}#heat.warm i{animation:hot .5s infinite alternate}#heat.hot i{animation:hot .25s infinite alternate}@keyframes hot{to{border-color:#ff8a3a}}
#ouch{position:fixed;inset:0;pointer-events:none;opacity:0;background:radial-gradient(ellipse at center,#ff100000 34%,#ff1000c8 100%)}#ouch.hit{animation:ouch .75s ease-out}#ouch.big{animation:ouch 1.1s ease-out}#ouch.low:not(.hit):not(.big){animation:low 1.1s infinite alternate}@keyframes ouch{0%{opacity:1}100%{opacity:0}}@keyframes low{from{opacity:.12}to{opacity:.32}}
#hearts.hit{animation:jolt .5s}@keyframes jolt{0%{transform:scale(1.35)}20%{transform:scale(1.3) translateX(-1.6vmin)}40%{transform:scale(1.2) translateX(1.4vmin)}60%{transform:scale(1.1) translateX(-1vmin)}100%{transform:none}}#hearts{transform-origin:0 0}
.touch #heat{position:absolute;left:calc(28.500*var(--u) + var(--sl));top:calc(17*var(--u) + var(--st));margin:0}.touch #heat svg{width:7vmin;height:7vmin}.touch #heat i{width:17vmin;height:3.400vmin}.touch #hat{left:auto!important;right:calc(3vmin + var(--sr));transform:none;top:calc(28vmin + var(--st))!important}.touch #big{inset:34% 0 auto}@media(prefers-reduced-motion:reduce){#hearts.hit,#ouch.low{animation:none!important}}
#stats{position:fixed;left:2.4vmin;bottom:2vmin;font-size:14px;line-height:1.35;opacity:.65;text-shadow:0 1px 3px #000;font-variant-numeric:tabular-nums;pointer-events:none}
#boss{position:absolute;left:50%;top:9.500vmin;transform:translateX(-50%);display:flex;align-items:center;gap:.8vmin}#boss b{width:clamp(44px,9vmin,108px);aspect-ratio:1;border-radius:1.4vmin;border:.5vmin solid #fff;background:linear-gradient(90deg,#0000 40%,#ffc22e 40% 60%,#0000 60%),linear-gradient(#0000 40%,#ffc22e 40% 60%,#0000 60%),#d3142a}
#boss i{width:clamp(56px,11vmin,140px);height:clamp(22px,4.600vmin,56px);border-radius:.8vmin;border:.45vmin solid #fff;background:#2a1018;overflow:hidden}#boss u{display:block;height:100%;background:linear-gradient(#ff7a5a,#ff2440 45%,#b40a24);transition:width .25s}
#keys,#keys2{position:absolute;right:2.4vmin;bottom:2vmin;display:flex;align-items:flex-end;gap:1.1em;font-size:clamp(15px,2.500vmin,28px)}
.duo #keys{right:auto;left:2.4vmin}.duo #keys>span:nth-child(n+6),.duo #keys2>span:last-child,.duo #stats{display:none}.duo.bigtv #keys{left:4.500vmin;right:auto}
@media(max-height:700px){#keys>span:nth-child(n+7){display:none}}`; document.head.append(st);
  document.body.insertAdjacentHTML('afterbegin', `<canvas id="c" aria-label="The game"></canvas>
<div id="ouch"></div><div id="hud" hidden><div id="hearts"></div><div id="heat" role="img" aria-label="Laser power">${TOUCH.ICON.laser}<i><u></u></i></div><div id="counts"><div id="money"><img alt="Remotes"><b>0</b></div><div id="saved"><img alt="Aliens saved"><b>0/15</b></div></div><div id="boss" hidden></div><div id="hat" hidden>Elf hat <b></b></div>
<div id="keys"><span><i class="wasd"><kbd>↑</kbd><kbd>←</kbd><kbd>↓</kbd><kbd>→</kbd></i> Move</span><span><kbd>J</kbd> Jump</span><span><kbd>X</kbd> Laser</span><span><kbd>B</kbd> Punch</span><span><kbd>F</kbd> Flip</span><span><kbd>A</kbd> Switch</span><span><kbd>Space</kbd> Elf hat</span><span><kbd>M</kbd> Sound</span></div>
<div id="keys2" hidden><span><i class="wasd"><kbd>↑</kbd><kbd>←</kbd><kbd>↓</kbd><kbd>→</kbd></i> Fly</span><span><kbd>1</kbd> Water</span><span><kbd>2</kbd> Lava</span><span><kbd>A</kbd> Roby</span></div></div>
<div id="signs"></div><div id="big"></div><div id="stats"></div><div id="fade"></div>
<section id="title" class="screen" hidden><h1></h1><button id="play"><kbd>J</kbd> Play</button></section>
<section id="done" class="screen" hidden><h1>You did it!</h1><button id="again"><kbd>J</kbd> Go</button></section>
<div id="load"></div>`);
  document.title = "Stephen's SpaceX: " + PL.title; document.querySelector('#title h1').textContent = PL.title; document.getElementById('load').textContent = PL.title + '…'; }
// Most light is worked out once while loading. One live shadow follows Roby.
const PHONE = !!window.TOUCH?.on;
const boot = () => {
  const T = THREE, $ = id => document.getElementById(id);
  const renderer = new T.WebGLRenderer({ canvas: $('c'), antialias: false, powerPreference: 'high-performance' });
  const gl = renderer.getContext();
  renderer.outputColorSpace = T.LinearSRGBColorSpace; // the last pass does the film look itself
  renderer.toneMapping = T.NoToneMapping;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = T.PCFSoftShadowMap;
  renderer.info.autoReset = false;

  const scene = new T.Scene(); scene.background = new T.Color(0, 0, 0);
  const cam = new T.PerspectiveCamera(34, 1, 0.1, 900);
  const SUN = new T.Vector3(...(LOOK.sunDir || [-0.74, 0.4, 0.42])).normalize();

  const [DARK, LIGHT] = LOOK.dust || [[0.205, 0.2, 0.193], [0.265, 0.255, 0.238]], v3 = a => `vec3(${a.map(v => v.toFixed(4)).join(',')})`, TINT = LIGHT.map(v => v / Math.max(...LIGHT)), HAZE = LOOK.haze;
  // ---------- full-screen passes ----------
  const quadScene = new T.Scene(), quadCam = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const quad = new T.Mesh(new T.PlaneGeometry(2, 2)); quad.frustumCulled = false; quadScene.add(quad);
  const pass = (frag, uniforms = {}, o = {}) => new T.ShaderMaterial({ uniforms, depthTest: false, depthWrite: false, vertexShader: 'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: 'varying vec2 vUv;\n' + frag, ...o });
  const draw = (mat, target) => { quad.material = mat; renderer.setRenderTarget(target); renderer.render(quadScene, quadCam); };

  const NOISE = `
    float h2(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.13);}
    float h3(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
    float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
      return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
    float fbm(vec3 p){float a=.5,s=0.;for(int i=0;i<7;i++){s+=a*n3(p);p=p*2.03+17.1;a*=.5;}return s;}`;

  // Fine dust and pebbles: a repeating tile holding slope (r, g), height (b) and shade (a).
  const TILE = 1024;
  const tileH = new T.WebGLRenderTarget(TILE, TILE, { type: T.HalfFloatType, depthBuffer: false, wrapS: T.RepeatWrapping, wrapT: T.RepeatWrapping });
  draw(pass(NOISE + `
    float pn(vec2 p,float per){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
      return mix(mix(h2(mod(i,per)),h2(mod(i+vec2(1,0),per)),f.x),mix(h2(mod(i+vec2(0,1),per)),h2(mod(i+vec2(1,1),per)),f.x),f.y);}
    void main(){float h=0.,a=.5,s=6.;for(int i=0;i<7;i++){h+=a*pn(vUv*s+float(i)*3.,s);s*=2.;a*=.52;}
      float o=h*.55;
      for(int k=0;k<4;k++){float per=k==0?5.:k==1?13.:k==2?34.:80.;vec2 p=vUv*per,c=floor(p);
        for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 q=c+vec2(x,y),w=mod(q,per);float r=h2(w+float(k)*51.);if(r<(k<2?.45:.62))continue;
          vec2 ce=q+.5+(vec2(h2(w+9.7),h2(w+3.3))-.5)*.7;float R=.14+.26*h2(w+1.7),d=length(p-ce)/R;
          if(k<2)o+=(d<1.?(d*d-1.)*.8+.22:.22*exp(-(d-1.)*5.))*R/per*2.2; // tiny craters
          else if(d<1.)o+=sqrt(1.-d*d)*R/per*(k==2?1.5:1.9);}}           // pebbles
      gl_FragColor=vec4(o,h,0.,1.);}`), tileH);
  const tile = new T.WebGLRenderTarget(TILE, TILE, { depthBuffer: false, wrapS: T.RepeatWrapping, wrapT: T.RepeatWrapping, generateMipmaps: true, minFilter: T.LinearMipmapLinearFilter, anisotropy: 4 });
  draw(pass(`uniform sampler2D t;void main(){float e=1./${TILE}.;
    float x=texture2D(t,vUv+vec2(e,0)).r-texture2D(t,vUv-vec2(e,0)).r,y=texture2D(t,vUv+vec2(0,e)).r-texture2D(t,vUv-vec2(0,e)).r;
    vec4 c=texture2D(t,vUv);gl_FragColor=vec4(.5+x*26.,.5+y*26.,clamp(c.r*1.3,0.,1.),c.g);}`, { t: { value: tileH.texture } }), tile);

  // ---------- the ground ----------
  // A plain, a deep black canyon to cross, and the far side. Grid lines sit close together along Roby's path.
  const PLAN = PL.rocks, EDGE = PL.edge || 10, FAR = Math.round(PLAN.reduce((x, p) => x + p.gap + p.w, EDGE - 0.4) + 3), LIM = FAR + 42, END = FAR + 33;
  const lineX = []; for (let x = -210; x < FAR + 260;) { lineX.push(x); const d = Math.max(-20 - x, x - FAR - 50, 0); x += d ? Math.min(9, 0.4 + d * 0.07) : x < 15 || x > FAR - 8 ? 0.19 : 0.5; }
  if (VOID) { lineX.length = 0; for (let i = 0; i <= 8; i++) lineX.push(-210 + i * (FAR + 470) / 8); }
  const NX = lineX.length - 1, NZ = VOID ? 8 : 420, CZ = -6, MID = (FAR + 6) / 2, HALF = (FAR + 34) / 2;
  const axis = (n, f, c, given) => { // position <-> grid line, both ways
    const at = given ? Float32Array.from(given) : Float32Array.from({ length: n + 1 }, (_, i) => c + f(i / n * 2 - 1)), lo = at[0], hi = at[n], K = 32768, tab = new Float32Array(K + 2);
    for (let i = 0, k = 0; i <= K + 1; i++) { const x = lo + (hi - lo) * i / K; while (k < n - 1 && at[k + 1] < x) k++; tab[i] = Math.min(n, k + (x - at[k]) / (at[k + 1] - at[k])); }
    return { at, lo, hi, find: x => { const q = Math.min(K, Math.max(0, (x - lo) / (hi - lo) * K)), i = q | 0; return tab[i] + (tab[i + 1] - tab[i]) * (q - i); } };
  };
  const ax = axis(NX, 0, 0, lineX), az = axis(NZ, u => 30 * u + 210 * u ** 5, CZ), xs = ax.at, zs = az.at, W1 = NX + 1;
  const rnd = M.rng(4242 + SEED);
  const hash = (x, y) => { x += SEED * 57; let h = Math.imul(x, 374761393) + Math.imul(y, 668265263) | 0; h = Math.imul(h ^ h >>> 13, 1274126177); return ((h ^ h >>> 16) >>> 0) / 4294967296; };
  const vn = (x, y) => { const X = Math.floor(x), Y = Math.floor(y); let a = x - X, b = y - Y; a = a * a * a * (a * (a * 6 - 15) + 10); b = b * b * b * (b * (b * 6 - 15) + 10); const p = hash(X, Y), q = hash(X + 1, Y), r = hash(X, Y + 1), s = hash(X + 1, Y + 1); return p + (q - p) * a + (r - p) * b + (p - q - r + s) * a * b; };
  const fbm = (x, y, o) => { let s = 0, a = 0.5; for (let i = 0; i < o; i++) { s += a * vn(x, y); const t = x * 1.62 - y * 1.18 + 7.3; y = x * 1.18 + y * 1.62 + 3.1; x = t; a *= 0.5; } return s; };

  const T0 = performance.now(), took = {}, lap = n => { took[n] = Math.round(performance.now() - T0); };
  const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  // How far inside the canyon a spot is (below 0 means solid ground).
  const inside = (x, z) => {
    const w = (fbm(x * 0.11 + 9, z * 0.11, 4) - 0.5) * 13 * smooth(3.5, 9, Math.abs(z - 0.5));
    const back = z + 18 + (fbm(x * 0.09, 4.5, 4) - 0.5) * 13;
    return Math.min(x - EDGE + w, FAR - x + w, back);
  };
  const craters = [[-9, -13, 5], [-13, 4.5, 1.6], [-5.5, 3.6, 1.1], [34, -40, 9], [70, -52, 13], [96, -34, 6], [15, -30, 5], [FAR + 7, -10, 4], [54, -31, 4], [FAR + 6, 5.2, 1.4]];
  for (let i = 0; i < (FAR + 55) * 1.45; i++) { const x = -30 + rnd() * (FAR + 75), z = -70 + rnd() * 84, r = 0.25 + 2.4 * rnd() ** 5; if (Math.abs(z) < 2.2 + r * 1.3 || Math.hypot(x + 7.5, z + 6.5) < 3.4) continue; craters.push([x, z, r]); }
  const hts = new Float32Array(W1 * (NZ + 1)), saved0 = window.PLANET_GROUND || window.MOON_GROUND, bytes = t => Uint8Array.from(atob(t), c => c.charCodeAt(0));
  if (saved0) { const q = new Int16Array(bytes(saved0.height).buffer); for (let i = 0; i < q.length; i++) hts[i] = q[i] / 400; }
  else if (!VOID) for (let j = 0; j <= NZ; j++) for (let i = 0; i <= NX; i++) {
    const x = xs[i], z = zs[j], calm = 1 - 0.85 * smooth(7, 2.5, Math.abs(z)), dist = Math.hypot(Math.max(0, Math.abs(x - MID) - HALF), z);
    let h = ((fbm(x * 0.05 + 3, z * 0.05 + 8, 5) - 0.5) * 2.8 + (fbm(x * 0.5, z * 0.5, 4) - 0.5) * 0.24) * calm;
    const far = smooth(40, 150, dist); if (far) h += far * (fbm(x * 0.013 + 40, z * 0.013 + 11, 6) - 0.27) * 66 * (LOOK.hills ?? 1);
    h += smooth(-17, -30, z) * (fbm(x * 0.045 + 5, z * 0.045, 5) - 0.3) * 7;
    for (const [cx, cz, R] of craters) {
      const dx = x - cx, dz = z - cz, L = R * 2.4; if (dx > L || dx < -L || dz > L || dz < -L) continue;
      const q = Math.hypot(dx, dz) / R; if (q > 2.4) continue; const k = q * (1 + 0.12 * (vn(cx + dx / R * 1.8 + 50, cz + dz / R * 1.8) - 0.5));
      h += R * (k < 1 ? 0.3 * (k * k - 1) * (1 - 0.25 * k) + 0.075 * k ** 4 : 0.075 * Math.exp(-(k - 1) * 3.4) * (1 - Math.max(0, k - 1.9) * 2));
    }
    const c = inside(x, z);
    if (c > -1.5) { // broken rim, then ledges dropping into the dark
      const r = fbm(x * 0.32 + 20, z * 0.32 + 7, 5), d = c + (r - 0.5) * 2.2 * smooth(0, 3, c), s = Math.max(0, d);
      const ledge = Math.floor(s / 2.6 + r) * 2.6, f = smooth(0.25, 0.8, (s / 2.6 + r) % 1);
      h -= Math.min(62, (s * 1.7 + (ledge + f * 2.6) * 2.6) * smooth(0, 1.4, s)) * (0.8 + 0.4 * r); h -= smooth(-1.5, 0.2, c) * 0.08;
    }
    hts[j * W1 + i] = h;
  }
  const sampler = arr => (x, z) => { const u = ax.find(x), v = az.find(z), i = Math.min(NX - 1, u | 0), j = Math.min(NZ - 1, v | 0), k = j * W1 + i, f = u - i, g = v - j; return (arr[k] * (1 - f) + arr[k + 1] * f) * (1 - g) + (arr[k + W1] * (1 - f) + arr[k + W1 + 1] * f) * g; };
  const ground = sampler(hts);

  lap('shape'); const rocks = [];
  for (let i = 0; !VOID && i < (FAR + 60) * 8 && rocks.length < 2200; i++) {
    const x = -34 + rnd() * (FAR + 85), z = 12 - 62 * rnd() ** 1.2, s = Math.min(2, 0.04 / Math.pow(1 - rnd() * 0.996, 0.66)) * (z < -14 ? 1.5 : 0.8);
    if (inside(x, z) > -0.4 - s || Math.hypot(x + 7.5, z + 6.5) < 2.4 || (Math.abs(z) < 2.4 + s && s > 0.07) || (z > 0 && s > 0.5)) continue;
    rocks.push({ x, z, s, y: ground(x, z), kind: i % 5, r: rnd() * 6.283, t: (rnd() - 0.5) * 0.7 });
  }
  if (!VOID) for (const [x, z, s] of [[2.6, -5.6, 1.3], [4.4, -4.8, 0.55], [-13.5, -7, 1.6], [FAR + 4.5, -5.8, 1.5], [FAR + 15, -6.5, 1.1]]) rocks.push({ x, z, s, y: ground(x, z), kind: rocks.length % 5, r: rnd() * 6, t: 0 });

  // Bake: is each spot in sunlight, how open to the sky is it, and which way does it slope?
  const occ = hts.slice();
  for (const r of rocks) if (r.s > 0.14) { const i0 = ax.find(r.x - r.s) | 0, i1 = ax.find(r.x + r.s) + 1 | 0, j0 = az.find(r.z - r.s) | 0, j1 = az.find(r.z + r.s) + 1 | 0;
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) { const q = Math.hypot(xs[i] - r.x, zs[j] - r.z) / r.s; if (q < 0.9) occ[j * W1 + i] = Math.max(occ[j * W1 + i], r.y + r.s * (0.72 * Math.sqrt(1 - q * q) - 0.1)); } }
  const lightIn = saved0 && bytes(saved0.light), lightOut = new Uint8Array(W1 * (NZ + 1) * 2);
  const occAt = sampler(occ), baked = new Uint16Array(W1 * (NZ + 1) * 4), half = T.DataUtils.toHalfFloat;
  const hor = Math.hypot(SUN.x, SUN.z), sx = SUN.x / hor, sz = SUN.z / hor, slope = SUN.y / hor;
  const dirs = [0, 1, 2, 3, 4, 5].map(i => [Math.cos(i * 1.047 + 0.3), Math.sin(i * 1.047 + 0.3)]);
  for (let j = 0; j <= NZ; j++) for (let i = 0; i <= NX; i++) {
    const k = j * W1 + i, x = xs[i], z = zs[j], h = hts[k] + 0.03; let m = 1, ao = 1;
    if (!lightIn && h > -40) {
      for (let t = 0.3; t < 130 && m > -0.04; t *= 1.16) m = Math.min(m, (h + slope * t - occAt(x + sx * t, z + sz * t)) / t);
      ao = 0; const base = 0.22 + Math.abs(z) * 0.012;
      for (const [a, b] of dirs) { let q = 0; for (let t = base; t < base * 26; t *= 2.1) q = Math.max(q, (occAt(x + a * t, z + b * t) - h) / t); ao += 1 - q / Math.sqrt(1 + q * q); } ao /= 6;
    }
    const i0 = Math.max(0, i - 1), i1 = Math.min(NX, i + 1), j0 = Math.max(0, j - 1), j1 = Math.min(NZ, j + 1);
    const lit = lightIn ? lightIn[k * 2] / 255 : Math.min(1, Math.max(0, 0.5 + m * 16)), open = lightIn ? lightIn[k * 2 + 1] / 255 : ao; lightOut[k * 2] = lit * 255; lightOut[k * 2 + 1] = open * 255;
    baked[k * 4] = half(lit); baked[k * 4 + 1] = half(open);
    baked[k * 4 + 2] = half((hts[j * W1 + i1] - hts[j * W1 + i0]) / (xs[i1] - xs[i0])); baked[k * 4 + 3] = half((hts[j1 * W1 + i] - hts[j0 * W1 + i]) / (zs[j1] - zs[j0]));
  }
  lap('light'); const bakeTex = new T.DataTexture(baked, W1, NZ + 1, T.RGBAFormat, T.HalfFloatType); bakeTex.magFilter = bakeTex.minFilter = T.LinearFilter; bakeTex.needsUpdate = true;

  // Tread marks are drawn into this picture as Roby drives.
  const TS = Math.min(8192, renderer.capabilities.maxTextureSize), TX = -20, TW = 160, tracks = new T.WebGLRenderTarget(TS, 512, /* some phones stop at 4096 */ { depthBuffer: false, wrapS: T.RepeatWrapping, generateMipmaps: true, minFilter: T.LinearMipmapLinearFilter, anisotropy: 8 });
  const stampScene = new T.Scene(), stampCam = new T.OrthographicCamera(TX, TX + TW, 4, -4, 0, 1);
  const stamps = new T.InstancedMesh(new T.PlaneGeometry(0.47, 0.13), new T.ShaderMaterial({ depthTest: false, blending: T.CustomBlending, blendEquation: T.MaxEquation, blendSrc: T.OneFactor, blendDst: T.OneFactor,
    vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);}',
    fragmentShader: 'varying vec2 v;void main(){float e=smoothstep(0.,.07,v.x)*smoothstep(1.,.93,v.x);float r=smoothstep(.12,.3,v.y)*smoothstep(.88,.7,v.y);gl_FragColor=vec4(e*(.42+.58*r),0.,0.,1.);}' }), 1600);
  stamps.count = 0; stamps.frustumCulled = false; stampScene.add(stamps);
  const m4 = new T.Matrix4(), q4 = new T.Quaternion(), Z = new T.Vector3(0, 0, 1), V1 = new T.Vector3(1, 1, 1);
  const stamp = (x0, z, a) => { const x = TX + ((x0 - TX) % TW + TW) % TW; for (const s of [-1, 1]) if (stamps.count < 1600) stamps.setMatrixAt(stamps.count++, m4.compose(new T.Vector3(x + Math.cos(a) * 0.76 * s, -(z - Math.sin(a) * 0.76 * s), -0.5), q4.setFromAxisAngle(Z, a), V1)); };
  const flushStamps = () => { if (!stamps.count) return; stamps.instanceMatrix.needsUpdate = true; renderer.autoClear = false; renderer.setRenderTarget(tracks); renderer.render(stampScene, stampCam); renderer.autoClear = true; stamps.count = 0; };
  renderer.setRenderTarget(tracks); renderer.setClearColor(0, 1); renderer.clear();
  // The picture of the tracks is used again and again along the level, so wipe the part Roby will reach next.
  let cell = 0; const wipe = all => { tracks.scissorTest = !all; for (const k of all ? [0] : [7, 8, 9]) { if (!all) tracks.scissor.set(((cell + k) % 16 + 16) % 16 * TS / 16, 0, TS / 16, 512); renderer.setRenderTarget(tracks); renderer.clear(); } tracks.scissorTest = false; };

  const TRK = `void track(vec2 w,float k,inout vec2 grad,inout vec3 alb,inout float ao){
    vec2 tu=vec2((w.x-(${TX.toFixed(1)}))/${TW}.,(4.-w.y)/8.);if(abs(tu.y-.5)>.48)return;vec2 e=vec2(1./${TS}.,1./512.);float t0=texture2D(tTrk,tu).r;
    vec2 tg=vec2(texture2D(tTrk,tu+vec2(e.x,0)).r-texture2D(tTrk,tu-vec2(e.x,0)).r,-(texture2D(tTrk,tu+vec2(0,e.y)).r-texture2D(tTrk,tu-vec2(0,e.y)).r));
    grad=mix(grad,grad*.35,t0)-tg*1.5;alb*=1.-.3*t0;ao*=1.-.25*t0;}`;
  const G = { tile: { value: tile.texture }, bake: { value: bakeTex }, trk: { value: tracks.texture }, rp: { value: new T.Vector4(0, 0, 0, 1) }, gp: { value: new T.Vector4(0, 0, 0, 1) }, inv: { value: new T.Matrix4() } };
  // Moon dust shader, added to three.js's own physically based material.
  const dustMat = kind => { const isGround = kind === 'ground', slab = kind === 'slab';
    const m = new T.MeshLambertMaterial({ color: 0xffffff }) /* dust has no shine, so skip the shine maths */;
    m.onBeforeCompile = s => {
      Object.assign(s.uniforms, { tTile: G.tile, tBake: G.bake, tTrk: G.trk, uRp: G.rp, uGp: G.gp });
      s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\nvarying vec3 vW;varying vec2 vB;${slab ? 'attribute vec4 aR;varying vec4 vR;' : ''}`).replace('#include <begin_vertex>', `#include <begin_vertex>
        vec4 wq=vec4(transformed,1.);
        #ifdef USE_INSTANCING
        wq=instanceMatrix*wq;
        #endif
        vW=(modelMatrix*wq).xyz;vB=uv;${slab ? 'vR=aR;' : ''}`);
      const lights = T.ShaderChunk.lights_fragment_begin.replace(/directLight\.color \*= \( directLight\.visible && receiveShadow \) \? getShadow\( directionalShadowMap/, 'directLight.color *= bk.r; $&').replace('directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap', 'directLight.visible && receiveShadow && bk.r > 0.004 && dot( geometryNormal, directLight.direction ) > 0.0 ) ? getShadow( directionalShadowMap') /* sides already dark need no shadow lookup */;
      s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
        varying vec3 vW;varying vec2 vB;uniform sampler2D tTile,tBake,tTrk;uniform vec4 uRp,uGp;${slab ? 'varying vec4 vR;' : ''}
        ${TRK}`)
        .replace('#include <map_fragment>', `
        vec4 bk=vec4(1.);vec3 Q=${kind === 'slab' ? 'vR.xyz' : 'vW'},qx=dFdx(Q),qy=dFdy(Q),fn=abs(normalize(cross(qx,qy)));
        ${isGround ? `bk=texture2D(tBake,vB*vec2(${NX}./${NX + 1}.,${NZ}./${NZ + 1}.)+vec2(.5/${NX + 1}.,.5/${NZ + 1}.));fn=abs(normalize(vec3(-bk.b,1.,-bk.a)));` : ''}
        // lay the dust flat on tops and upright on cliffs, so it never stretches
        int face=fn.y>.5?0:fn.x>fn.z?1:2;vec2 P=face==0?Q.xz:face==1?Q.zy:Q.xy,gx=face==0?qx.xz:face==1?qx.zy:qx.xy,gy=face==0?qy.xz:face==1?qy.zy:qy.xy;
        mat2 r2=mat2(.8,.6,-.6,.8),r3=mat2(.6,-.8,.8,.6);
        vec4 d1=textureGrad(tTile,P*.21,gx*.21,gy*.21),d2=textureGrad(tTile,r2*P*.83+.37,r2*gx*.83,r2*gy*.83),d3=textureGrad(tTile,r3*P*.037+.11,r3*gx*.037,r3*gy*.037);
        vec2 grad=(d1.rg-.5)*1.3+transpose(r2)*(d2.rg-.5)*.95+transpose(r3)*(d3.rg-.5)*.6;
        float tone=.62+.34*d3.a+.3*d1.a+.2*(d2.b-.4);
        vec3 alb=mix(${v3(DARK)},${v3(LIGHT)},smoothstep(.35,.65,d3.a))*tone;
        ${isGround ? `
        track(vW.xz,1.,grad,alb,bk.g);
        float q1=dot(vW.xz-uRp.xz,vW.xz-uRp.xz);bk.g*=1.-.82*uRp.w*exp(-q1*1.15);float q2=dot(vW.xz-uGp.xz,vW.xz-uGp.xz);bk.g*=1.-.3*uGp.w*exp(-q2*2.);` : `${slab ? 'if(vR.w>.5)track(vR.xz,1.,grad,alb,bk.g);' : ''}bk.g*=smoothstep(-.9,.7,normalize(vNormal*mat3(viewMatrix)).y)*.9+.1;`}
        alb*=${isGround ? 'mix(1.,.2,smoothstep(-6.,-15.,vW.z))*smoothstep(-19.,-1.,vW.y)' : 'smoothstep(-36.,-9.,vW.y)'};diffuseColor.rgb=alb;`)
        .replace('#include <normal_fragment_maps>', `
        {vec3 wn=${isGround ? 'normalize(vec3(-bk.b,1.,-bk.a))' : 'normalize(normal*mat3(viewMatrix))'};wn=normalize(wn-(face==0?vec3(grad.x,0.,grad.y):face==1?vec3(0.,grad.y,grad.x):vec3(grad.x,grad.y,0.)));normal=normalize((viewMatrix*vec4(wn,0.)).xyz);}`)
        .replace('#include <lights_fragment_begin>', lights)
        .replace('#include <aomap_fragment>', `reflectedLight.indirectDiffuse*=bk.g*bk.g;
        {vec3 vd=normalize(vViewPosition);float back=pow(max(0.,dot(vd,normalize((viewMatrix*vec4(${SUN.x.toFixed(4)},${SUN.y.toFixed(4)},${SUN.z.toFixed(4)},0.)).xyz))),6.);reflectedLight.directDiffuse*=1.+.35*back;}`)
        .replace('#include <opaque_fragment>', HAZE ? `{float hz=1.-exp(-length(vViewPosition)*${(LOOK.hazeThick || 0.006).toFixed(4)});outgoingLight=mix(outgoingLight,${v3(HAZE)},hz*smoothstep(-16.,0.,vW.y));}\n#include <opaque_fragment>` : '#include <opaque_fragment>');
    };
    m.customProgramCacheKey = () => 'dust' + kind;
    return m;
  };
  if (!VOID) { // the ground mesh: fine near the path, coarse at the horizon
    const choose = (n, a, f) => { const l = []; for (let i = 0; i < n; i += f(a[i])) l.push(i); l.push(n); return l; };
    const px = choose(NX, xs, () => 1), pz = choose(NZ, zs, z => z > -26 && z < 11 ? 1 : z > -45 && z < 12 ? 2 : 4);
    const A = px.length, B = pz.length, pos = new Float32Array(A * B * 3), nor = new Float32Array(A * B * 3), uv = new Float32Array(A * B * 2), strips = new Map();
    for (let q = 0; q < B; q++) for (let p = 0; p < A; p++) { const k = q * A + p, i = px[p], j = pz[q]; pos.set([xs[i], hts[j * W1 + i], zs[j]], k * 3); nor[k * 3 + 1] = 1; uv.set([i / NX, j / NZ], k * 2);
      if (p < A - 1 && q < B - 1) { const y = Math.max(hts[j * W1 + i], hts[pz[q + 1] * W1 + px[p + 1]], hts[pz[q + 1] * W1 + i]); if (y > -40) { const n = Math.floor(xs[i] / 16); if (!strips.has(n)) strips.set(n, { idx: [], box: new T.Box3() }); const t = strips.get(n); t.idx.push(k, k + A, k + 1, k + 1, k + A, k + A + 1); for (const [a, b] of [[i, j], [px[p + 1], pz[q + 1]]]) t.box.expandByPoint(new T.Vector3(xs[a], hts[b * W1 + a], zs[b])); } } }
    const at = { position: new T.BufferAttribute(pos, 3), normal: new T.BufferAttribute(nor, 3), uv: new T.BufferAttribute(uv, 2) }, mat = dustMat('ground');
    for (const { idx, box } of strips.values()) { const g = new T.BufferGeometry(); for (const n in at) g.setAttribute(n, at[n]); g.setIndex(idx); g.boundingSphere = box.expandByScalar(4).getBoundingSphere(new T.Sphere()); const land = new T.Mesh(g, mat); land.receiveShadow = true; land.renderOrder = 1; /* last, so ground hidden behind things is never worked out */ scene.add(land); }
  }
  const rockMat = dustMat('rock'); let rockGeo;
  for (let kk = 0; kk < 15; kk++) { // big rocks get fine detail, small ones stay light
    const k = kk % 5, size = kk / 5 | 0, SW = [36, 18, 10][size], SH = [26, 12, 7][size], g = new T.SphereGeometry(1, SW, SH), p = g.attributes.position, v = new T.Vector3();
    const cuts = Array.from({ length: 9 }, () => new T.Vector4(rnd() - 0.5, rnd() - 0.5, rnd() - 0.5, 0.62 + rnd() * 0.25)); cuts.forEach(c => { const l = Math.hypot(c.x, c.y, c.z); c.x /= l; c.y /= l; c.z /= l; });
    for (let i = 0; i < p.count; i++) { // a ball chipped by flat cuts, then roughened
      v.fromBufferAttribute(p, i).normalize(); let r = 1; for (const c of cuts) { const d = v.x * c.x + v.y * c.y + v.z * c.z; if (d > 0.05) r = Math.min(r, c.w / d); }
      r *= 0.9 + 0.22 * (vn(v.x * 3 + k * 9 + v.y * 2, v.z * 3 + v.y * 2.3) - 0.5) + 0.1 * (vn(v.x * 9 + k, v.z * 9 + v.y * 8) - 0.5);
      p.setXYZ(i, v.x * r, v.y * r * 0.8, v.z * r);
    }
    g.computeVertexNormals(); if (kk === 7) rockGeo = g; g.computeBoundingSphere();
    const n = g.attributes.normal; for (let j = 0; j <= SH; j++) { const a = j * (SW + 1), b = a + SW; v.set(n.getX(a) + n.getX(b), n.getY(a) + n.getY(b), n.getZ(a) + n.getZ(b)).normalize(); n.setXYZ(a, v.x, v.y, v.z); n.setXYZ(b, v.x, v.y, v.z); }
    const e = new T.Euler(), mine = rocks.filter(r => r.kind === k && (r.s > 0.75 ? 0 : r.s > 0.2 ? 1 : 2) === size);
    for (const near of [true, false]) for (let x0 = -40; x0 < FAR + 80; x0 += 40) {
      const list = mine.filter(r => (r.z > -15) === near && r.x >= x0 && r.x < x0 + 40); if (!list.length) continue;
      const im = new T.InstancedMesh(g, rockMat, list.length);
      list.forEach((r, i) => im.setMatrixAt(i, m4.compose(new T.Vector3(r.x, r.y + r.s * 0.18, r.z), q4.setFromEuler(e.set(r.t, r.r, r.t * 0.6)), new T.Vector3(r.s, r.s * 0.95, r.s * 0.9))));
      im.computeBoundingSphere(); im.castShadow = near; im.receiveShadow = true; scene.add(im);
    }
  }

  // ---------- floating rocks ----------
  // Each is cut into matching pieces. Solid ones are one piece; breakable ones split along their cracks and fall.
  const slabMat = PL.slab ? PL.slab(dustMat('slab'), { T, NOISE, tile: G.tile, TRK, G }) : dustMat('slab'), COBBLE = LOOK.cobble || 0;
  const cutBy = (poly, px, pz, nx, nz) => { // keep the part of a shape on one side of a line
    const out = []; for (let i = 0; i < poly.length; i++) { const a = poly[i], b = poly[(i + 1) % poly.length], da = (a[0] - px) * nx + (a[1] - pz) * nz, db = (b[0] - px) * nx + (b[1] - pz) * nz; if (da <= 0) out.push(a); if (da < 0 !== db < 0) { const t = da / (da - db); out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]); } } return out;
  };
  const makeSlab = ({ x, y, w, breaks, seed, depth = 4.6, tall = 0, pw = 5, dome = 0, crack = 0.055, cell = 1.75, stump = false, flat = false }) => {
    const hx = w / 2, hz = depth / 2, H = tall || 1.7 + Math.min(w, 11) * 0.2, foot = [];
    for (let i = 0; i < 72; i++) { const a = i / 72 * 6.28319, c = Math.cos(a), s = Math.sin(a), q = 1 / (Math.abs(c) ** pw + Math.abs(s) ** pw) ** (1 / pw), k = 1 - 0.07 * vn(c * 2.2 + seed * 7 + 9, s * 2.2 + 9) * Math.abs(s); foot.push([c * q * hx, s * q * hz * k]); }
    const F = (X, Z, t) => {
      const r = Math.min(1, (Math.abs(X / hx) ** pw + Math.abs(Z / hz) ** pw) ** (1 / pw)), D = flat ? H * (0.7 + 0.3 * Math.min(1, (1 - r) * 9)) : stump ? H - dome * r ** 2.4 : H * (0.34 + 0.66 * Math.pow(1 - r * r, 0.55)) * (0.72 + 0.6 * vn(X * 0.7 + seed * 5, Z * 0.7 + 3));
      const Y = -D * t, k = stump ? 0.86 + 0.2 * Math.sin(Math.min(1, t * 1.15) * 2.2) : 1 - 0.34 * Math.pow(t, 1.4), A = 0.62 * Math.min(1, t * 5), u = X * 0.85 + seed * 3, v = Z * 0.85;
      return [X * k + A * (fbm(u + Y * 0.9, v + Y * 0.6, 4) - 0.47), Y - (t ? 0 : 0) - 0.13 * r ** 22 - dome * r ** 2.4 + 0.03 * (vn(X * 2.3 + seed, Z * 2.3) - 0.5), Z * k + A * (fbm(u - Y * 0.7 + 30, v + Y * 1.1, 4) - 0.47)];
    };
    const sites = [], cut = breaks || (COBBLE && !stump);
    if (cut) { const nx = Math.max(2, Math.round(w / cell)), nz = Math.max(2, Math.round(depth / (cell * 1.25))); for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) sites.push([(i + 0.5 + (rnd() - 0.5) * 0.75) / nx * w - hx, (j + 0.5 + (rnd() - 0.5) * 0.75) / nz * depth - hz]); } else sites.push([0, 0]);
    const root = new T.Group(); root.position.set(x, y, 0); scene.add(root);
    const parts = sites.map((s, si) => {
      let poly = foot; for (let o = 0; o < sites.length; o++) if (o !== si) { const q = sites[o], dx = q[0] - s[0], dz = q[1] - s[1], l = Math.hypot(dx, dz); poly = cutBy(poly, s[0] + dx / 2 - dx / l * crack, s[1] + dz / 2 - dz / l * crack, dx / l, dz / l); }
      if (poly.length < 3) return null;
      const ring = []; poly.forEach((a, i) => { const b = poly[(i + 1) % poly.length], n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 0.3)); for (let k = 0; k < n; k++) ring.push([a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n]); });
      const cx = ring.reduce((q, p) => q + p[0], 0) / ring.length, cz = ring.reduce((q, p) => q + p[1], 0) / ring.length, n = ring.length;
      const pos = [], rest = [], idx = [], add = (X, Z, t, top) => { const p = F(X, Z, t); pos.push(...p); rest.push(p[0] + x, top ? 0 : p[1] + y, p[2], top); return pos.length / 3 - 1; };
      const grid = (rows, at, flip) => { const b = pos.length / 3; for (let r = 0; r < rows; r++) for (let i = 0; i <= n; i++) at(r / (rows - 1), ring[i % n]); for (let r = 0; r < rows - 1; r++) for (let i = 0; i < n; i++) { const a = b + r * (n + 1) + i, c = a + n + 1; flip ? idx.push(a, a + 1, c, a + 1, c + 1, c) : idx.push(a, c, a + 1, a + 1, c, c + 1); } };
      const R = Math.max(4, Math.ceil(Math.sqrt(w) * (cut ? 2 : 4)));
      const b0 = pos.length / 3; grid(R, (u, p) => { const k = add(cx + (p[0] - cx) * (1 - u ** 1.6), cz + (p[1] - cz) * (1 - u ** 1.6), 0, 1); if (COBBLE && !stump) pos[k * 3 + 1] -= COBBLE * 0.3 * (1 - u) ** 3; return k; }, false);
      grid(cut ? 9 : 13, (u, p) => { const k = add(p[0], p[1], u, 0); if (COBBLE && !stump) pos[k * 3 + 1] -= COBBLE * 0.3 * (1 - u); return k; }, true);
      grid(R, (u, p) => add(cx + (p[0] - cx) * (1 - u), cz + (p[1] - cz) * (1 - u), 1, 0), true);
      const c0 = F(cx, cz, 0.45); for (let i = 0; i < pos.length; i += 3) { pos[i] -= c0[0]; pos[i + 1] -= c0[1]; pos[i + 2] -= c0[2]; }
      const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('aR', new T.Float32BufferAttribute(rest, 4)); g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(pos.length / 3 * 2), 2)); g.setIndex(idx); g.computeVertexNormals();
      const N1 = g.attributes.normal, seam = b => { const e = b + n; const v = new T.Vector3(N1.getX(b) + N1.getX(e), N1.getY(b) + N1.getY(e), N1.getZ(b) + N1.getZ(e)).normalize(); N1.setXYZ(b, v.x, v.y, v.z); N1.setXYZ(e, v.x, v.y, v.z); };
      for (let b = 0; b < pos.length / 3; b += n + 1) seam(b);
      if (!COBBLE) for (let i = 0; i <= n; i++) N1.setXYZ((R - 1) * (n + 1) + i, 0, 1, 0);
      const m = new T.Mesh(g, slabMat); m.castShadow = m.receiveShadow = true; m.position.set(...c0); root.add(m);
      return { m, home: m.position.clone(), v: new T.Vector3(), w: new T.Vector3(), wait: 0, loose: false, cx, cz };
    }).filter(Boolean);
    let hot = null; if (breaks && !stump) { hot = new T.Mesh(new T.PlaneGeometry(w * 0.88, depth * 0.8), new T.MeshBasicMaterial({ color: new T.Color(7, 2.6, 0.5) })); hot.rotation.x = -Math.PI / 2; hot.position.y = -0.2; hot.visible = false; const side = new T.Mesh(new T.PlaneGeometry(w * 0.62, 0.8), hot.material); side.rotation.x = Math.PI / 2; side.position.set(0, -depth * 0.3, -0.35); hot.add(side); root.add(hot); } // light in the cracks before it falls
    return { root, hot, parts, x, y, y0: y, w, x0: x - hx, x1: x + hx, breaks, state: 'rest', t: 0 };
  };
  const plats = [], items = [];
  // gap before, width, height change, what is on it. "breaks" is how long it holds (seconds) once Roby lands.
  { let x = EDGE - 0.4, y = 0; const base = (x0, x1, seed) => plats.push(VOID ? makeSlab({ x: (x0 + x1) / 2, y: 0, w: x1 - x0, depth: 7, tall: 3.4, pw: 7, seed, flat: true }) : { land: true, x0, x1, y: 0 }); base(-13, EDGE - 0.35, 3.3);
    PLAN.forEach((p, i) => { const from = x; x += p.gap; y += p.up; const s = makeSlab({ x: x + p.w / 2, y, w: p.w, breaks: p.breaks, seed: i + 1.37 }); Object.assign(s, { plan: p }); plats.push(s);
      for (let k = 0; k < (p.n || 0); k++) items.push({ kind: 'money', p: s, x: x + p.w * (k + 1) / (p.n + 1) * (p.boulder ? 0.55 : 1), y: y + 1 });
      for (let k = 0; k < (p.arc || 0); k++) { const u = (k + 1) / (p.arc + 1); items.push({ kind: 'money', x: from + p.gap * u, y: y + 2.2 + Math.sin(u * Math.PI) * 1.7 }); }
      if (p.line) { const y0 = y - p.up; for (let k = 0; k < p.line; k++) { const u = (k + 1) / (p.line + 1); items.push({ kind: 'money', x: from - 1.3 + (p.gap + 2.9) * u, y: y0 + (y - y0) * u + 2.1 - Math.sin(u * Math.PI) * (p.gap + 2.9) * 0.045 }); } }
      if (p.heart) items.push({ kind: 'heart', x: x + p.w * p.heart, y: y + 2 });
      if (p.boulder) { s.rock = makeSlab({ x: x + p.w * p.boulder, y: y + 2.35, w: 2.7, depth: 2.6, tall: 2.6, pw: 2.4, dome: 1, stump: true, breaks: 1, crack: 0.012, cell: 0.85, seed: 8.2 }); s.rock.floor = s; }
      x += p.w; });
    base(FAR + 0.3, FAR + 48, 5.1); for (let k = 0; k < (PL.first ?? 6); k++) items.push({ kind: 'money', x: 1.5 + k * 1.15, y: 1.1 });
    for (const x of [FAR + 5.5, LIM - 4.5]) plats.push(Object.assign(makeSlab({ x, y: 4.1, w: 5, depth: 3.4, tall: 1.1, seed: x % 9 }), { loft: true })); items.push({ kind: 'heart', arena: true, lock: true, x: FAR + 3, y: 5 }); }
  lap('meshes');
  // ---------- light ----------
  const sun = new T.DirectionalLight(LOOK.sun ?? 0xfff6ea, LOOK.sunPower ?? 11); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -15, right: 15, top: 13, bottom: -13, near: 1, far: 70 }); sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.018; sun.shadow.radius = 1.6;
  const earthshine = new T.DirectionalLight(LOOK.rim ?? 0x6d9cff, LOOK.rimPower ?? 0.9); earthshine.position.set(6, 5, -9);
  scene.add(sun, sun.target, earthshine, new T.HemisphereLight(LOOK.above ?? 0x1a2740, LOOK.below ?? 0x8a8378, LOOK.fill ?? 0.55));
  { // what shiny plastic reflects: black sky, bright ground, sun, Earth
    const s = new T.Scene(), sky = new T.Mesh(new T.SphereGeometry(50, 48, 32), new T.ShaderMaterial({ side: T.BackSide, vertexShader: 'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: NOISE + `varying vec3 d;void main(){vec3 n=normalize(d);float g=smoothstep(.015,-.03,n.y);vec3 c=${v3(TINT.map(v => v * 0.95))}*g*(.45+.6*fbm(vec3(n.xz/max(.08,-n.y),1.)*2.))*(.75+.4*dot(n,vec3(.74,0.,-.42)));
        c+=vec3(60.,57.,52.)*smoothstep(.975,.985,dot(n,vec3(${SUN.x},${SUN.y},${SUN.z})));c+=vec3(.7,1.3,2.6)*smoothstep(.955,.965,dot(n,normalize(vec3(.35,.4,-.85))));gl_FragColor=vec4(c,1.);}` })); s.add(sky);
    const pm = new T.PMREMGenerator(renderer); scene.environment = pm.fromScene(s, 0.01, 0.1, 100).texture; pm.dispose();
  }

  // ---------- sky ----------
  const sky = new T.Group(); scene.add(sky);
  {
    const st = M.stars(); st.material.size = 1.9; st.material.color.setScalar(0.5); st.scale.setScalar(3.6); sky.add(st);
    const map = new T.WebGLRenderTarget(2048, 1024, { depthBuffer: false, generateMipmaps: true, minFilter: T.LinearMipmapLinearFilter, anisotropy: 8, wrapS: T.RepeatWrapping });
    draw(pass(NOISE + `void main(){float lo=vUv.x*6.28318,la=(vUv.y-.5)*3.14159;vec3 p=vec3(cos(la)*cos(lo),sin(la),cos(la)*sin(lo));
      vec3 w=vec3(fbm(p*2.1+3.),fbm(p*2.1+13.),fbm(p*2.1+29.))-.5;float h=fbm(p*1.35+w*1.1+vec3(4.2,1.7,8.8));float land=smoothstep(.515,.53,h);
      float dry=smoothstep(.42,.6,fbm(p*3.+40.)+.18*(1.-abs(la)*2.));vec3 g=mix(vec3(.035,.085,.025),vec3(.33,.23,.11),dry);g=mix(g,vec3(.22,.19,.16),smoothstep(.6,.72,h));
      vec3 sea=mix(vec3(.004,.016,.05),vec3(.01,.09,.13),smoothstep(.44,.52,h));vec3 c=mix(sea,g,land);c=mix(c,vec3(.8,.86,.9),smoothstep(1.13,1.3,abs(la)+(h-.5)*.7));
      vec3 q=p*vec3(2.2,3.6,2.2);vec3 cw=vec3(fbm(q+7.),fbm(q+17.),fbm(q+23.))-.5;float cl=smoothstep(.47,.74,fbm(q*1.15+cw*3.2+60.));
      gl_FragColor=vec4(sqrt(mix(c,vec3(.88),cl)),land*(1.-cl));}`), map);
    const V = 'varying vec3 n,w;varying vec2 u2;void main(){u2=uv;n=normalize(mat3(modelMatrix)*normal);w=normalize((modelMatrix*vec4(position,1.)).xyz-cameraPosition);gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.);}';
    const S = `const vec3 S=normalize(vec3(-.74,.42,.46));varying vec3 n,w;varying vec2 u2;`;
    const earth = new T.Mesh(new T.SphereGeometry(30, 96, 64), new T.ShaderMaterial({ uniforms: { t: { value: map.texture } }, vertexShader: V, fragmentShader: S + `uniform sampler2D t;void main(){vec3 N=normalize(n),v=-normalize(w);vec4 m=texture2D(t,u2);vec3 c=m.rgb*m.rgb;float l=dot(N,S),day=smoothstep(-.08,.5,l);
      float f=pow(1.-max(0.,dot(N,v)),2.6);float sp=pow(max(0.,dot(reflect(-S,N),v)),40.)*(1.-m.a)*.5;c=c*day*2.1+vec3(1.,.9,.75)*sp*day;c+=vec3(.12,.34,.95)*(f*1.7+.06)*day;gl_FragColor=vec4(c,1.);}` }));
    earth.rotation.set(0.35, 2.4, 0.3);
    const air = new T.Mesh(new T.SphereGeometry(31.6, 96, 64), new T.ShaderMaterial({ side: T.BackSide, transparent: true, depthWrite: false, blending: T.AdditiveBlending, vertexShader: V, fragmentShader: S + `void main(){float r=dot(normalize(n),normalize(w));float a=pow(smoothstep(0.,.42,r),3.);gl_FragColor=vec4(vec3(.16,.42,1.)*a*1.6*smoothstep(-.25,.5,dot(normalize(n),S)),1.);}` }));
    const e = new T.Group(); e.add(earth, air); e.position.set(76, 88, -330); e.visible = (LOOK.sky ?? 'earth') === 'earth'; sky.add(e); sky.userData.earth = earth; sky.userData.earthAt = e;
  }

  if (HAZE) { // air: glowing near the ground, fading to dark space above
    const dome = new T.Mesh(new T.SphereGeometry(620, 48, 32), new T.ShaderMaterial({ side: T.BackSide, transparent: true, depthWrite: false, blending: T.AdditiveBlending, vertexShader: 'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: NOISE + `varying vec3 d;void main(){vec3 n=normalize(d);float h=max(0.,n.y+.02),s=max(0.,dot(n,normalize(vec3(${SUN.x.toFixed(3)},.12,-.8))));vec3 c=${v3(HAZE)}*(exp(-h*5.2)*1.05+.05)+${v3(LOOK.hazeSun || HAZE)}*pow(s,7.)*exp(-h*4.)*.7;c*=.86+.28*fbm(vec3(n.x*3.,n.y*16.,n.z*3.));gl_FragColor=vec4(c*smoothstep(-.12,0.,n.y),1.);}` }));
    dome.renderOrder = -5; sky.add(dome);
  }

  // ---------- characters ----------
  const dusty = (root, top, amount) => { const seen = new Set(); root.traverse(o => {
    if (!o.isMesh || !o.material.isMeshStandardMaterial || seen.has(o.material)) return; const m = o.material; seen.add(m); m.envMapIntensity = 0.85; if (Math.min(m.color.r, m.color.g, m.color.b) > 0.55) m.color.multiplyScalar(0.55);
    if (m.transparent && !m.map) return;
    m.onBeforeCompile = s => { Object.assign(s.uniforms, { tTile: G.tile, uInv: { value: root.userData.inv } });
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vO;uniform mat4 uInv;').replace('#include <begin_vertex>', `#include <begin_vertex>
        vec4 oq=vec4(transformed,1.);
        #ifdef USE_INSTANCING
        oq=instanceMatrix*oq;
        #endif
        vO=(uInv*modelMatrix*oq).xyz;`);
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vO;uniform sampler2D tTile;')
        .replace('#include <roughnessmap_fragment>', `float roughnessFactor=roughness;vec4 du=texture2D(tTile,vO.xy*.35+vO.z*.21),dv=texture2D(tTile,vO.zy*1.3+.4);
        float dust=smoothstep(${top.toFixed(2)},0.,vO.y)*smoothstep(.3,.75,du.a*.6+dv.b*.55)*${amount.toFixed(2)};diffuseColor.rgb=mix(diffuseColor.rgb,${v3(LIGHT.map(v => v * 0.75))},clamp(dust,0.,.85));
        roughnessFactor=clamp(roughnessFactor+(dv.a-.5)*.22+dust*.6,.08,1.);`); };
    m.customProgramCacheKey = () => 'dusty' + top + amount; m.needsUpdate = true;
  }); };
  const roby = M.roby(), guy = M.guy(); scene.add(roby.root, guy.root); guy.arrow.visible = false; guy.root.scale.setScalar(0.62);
  roby.root.userData.inv = new T.Matrix4(); guy.root.userData.inv = new T.Matrix4();
  // Real toy plastic: a soft coat of shine over the colour.
  roby.root.traverse(o => { if (o.isMesh && o.material.isMeshBasicMaterial && o.material.map) o.material.color.setRGB(0.9, 2.1, 2.3); });
  dusty(roby.root, 0.85, 0.75); dusty(guy.root, 0.01, 0.01); 
  roby.lamp.intensity = 0.9; roby.lamp.distance = 5; roby.lamp.position.set(0, -0.05, 1.1);
  const beam = new T.SpotLight(0x2f7bff, 34, 12, 0.62, 0.9, 1.7); beam.position.set(0, 0, 0.5); beam.target.position.set(0, -1.6, 4); roby.head.add(beam, beam.target);

  // the shiny tip: a waxed chrome pearl on the remote guy's antenna
  { const p = new T.Mesh(new T.SphereGeometry(0.15, 40, 28), new T.MeshPhysicalMaterial({ color: 0xf4eefc, metalness: 1, roughness: 0.04, clearcoat: 1, clearcoatRoughness: 0.02, iridescence: 1, iridescenceIOR: 1.7, iridescenceThicknessRange: [180, 420], envMapIntensity: 1.25 })); p.position.y = 0.9; p.castShadow = true; guy.g.add(p); }
  const rocket = M.rocket(); rocket.position.set(-7.5, ground(-7.5, -6.5) - 0.75, -6.5); rocket.rotation.set(-0.12, 0.5, 0.46); scene.add(rocket); const CRASH = !!LOOK.rocket; rocket.visible = CRASH;
  rocket.updateMatrixWorld(); rocket.userData.inv = rocket.matrixWorld.clone().invert(); dusty(rocket, 3.4, 1.1);
  const crashDirt = new T.InstancedMesh(rockGeo, rockMat, 60);
  for (let i = 0; i < 60; i++) { const a = rnd() * 6.283, d = 1.1 + rnd() * 1.5, s = 0.05 + 0.24 * rnd() ** 2, x = -7.5 + Math.cos(a) * d, z = -6.5 + Math.sin(a) * d; crashDirt.setMatrixAt(i, m4.compose(new T.Vector3(x, ground(x, z) + s * 0.2, z), q4.setFromEuler(new T.Euler(a, d, a)), new T.Vector3(s, s * 0.8, s))); }
  crashDirt.castShadow = crashDirt.receiveShadow = true; crashDirt.frustumCulled = false; crashDirt.visible = CRASH; scene.add(crashDirt);
  for (const it of items) { if (it.kind === 'money') { it.o = M.money(); it.o.scale.setScalar(0.62); } else { it.h = M.heart(); it.o = it.h.root; } it.o.position.set(it.x, it.y, 0); scene.add(it.o); }
  { const m = items[0].o.material; m.color.setScalar(0.3); m.emissive.set(0x1c2233); m.emissiveIntensity = 1; }
  // laser
  const beams = [-1, 1].map(s => { const g = new T.CylinderGeometry(0.05, 0.05, 1, 12); g.rotateX(Math.PI / 2); g.translate(0, 0, 0.5); const m = new T.Mesh(g, new T.MeshBasicMaterial({ color: new T.Color(1.2, 5, 9), transparent: true })); m.position.set(s * 0.29, 0, 0.5); m.visible = false; roby.head.add(m); return m; });
  // rocks that crumble off the canyon wall now and then
  const crumbs = Array.from({ length: 14 }, (_, i) => { const m = new T.Mesh(rockGeo, slabFree()); m.castShadow = true; m.visible = false; scene.add(m); return { m, v: new T.Vector3(), w: new T.Vector3() }; });
  function slabFree() { return rockMat; }
  // Dust thrown up by the treads. With no air it falls in clean arcs.
  const DN = 700, dp = new Float32Array(DN * 3).fill(-99), dv = new Float32Array(DN * 3), dg = new T.BufferGeometry(); let di = 0;
  dg.setAttribute('position', new T.BufferAttribute(dp, 3));
  const dust = new T.Points(dg, new T.PointsMaterial({ color: new T.Color(...TINT.map(v => v * 1.1)), size: 0.035, transparent: true, opacity: 0.55, map: M.glowTex(), depthWrite: false })); dust.frustumCulled = false; scene.add(dust);
  const puff = (x, y, z, vx, vy, vz) => { const k = di++ % DN * 3; dp.set([x, y, z], k); dv.set([vx, vy, vz], k); };

  const ash = Ash(T); scene.add(ash.points); const skid = Skid(T, new T.Color(...TINT).multiplyScalar(0.5)); scene.add(skid.points); const DUST = new T.Color(...TINT).multiplyScalar(0.7);

  // ---------- final picture: glow, film colours, grain ----------
  let W = 0, H = 0, scale = 1, main, chain = [];
  const down = pass('uniform sampler2D t;uniform vec2 e;uniform float k;void main(){vec3 c=texture2D(t,vUv+e*vec2(-1,-1)).rgb+texture2D(t,vUv+e*vec2(1,-1)).rgb+texture2D(t,vUv+e*vec2(-1,1)).rgb+texture2D(t,vUv+e).rgb;c*=.25;if(k>0.){float l=max(c.r,max(c.g,c.b));c*=smoothstep(1.,2.6,l);c=min(c,vec3(12.));}gl_FragColor=vec4(c,1.);}', { t: { value: null }, e: { value: new T.Vector2() }, k: { value: 0 } });
  const up = pass('uniform sampler2D t;uniform vec2 e;void main(){vec3 c=texture2D(t,vUv).rgb*4.;c+=(texture2D(t,vUv+e*vec2(1,0)).rgb+texture2D(t,vUv-e*vec2(1,0)).rgb+texture2D(t,vUv+e*vec2(0,1)).rgb+texture2D(t,vUv-e*vec2(0,1)).rgb)*2.;c+=texture2D(t,vUv+e).rgb+texture2D(t,vUv-e).rgb+texture2D(t,vUv+e*vec2(1,-1)).rgb+texture2D(t,vUv+e*vec2(-1,1)).rgb;gl_FragColor=vec4(c/16.,1.);}', { t: { value: null }, e: { value: new T.Vector2() } }, { transparent: true, blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneFactor });
  const film = pass(`uniform sampler2D t,b;uniform float time,hdr;uniform vec2 px;
    vec3 aces(vec3 v){v=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777)*v;v=(v*(v+.0245786)-.000090537)/(v*(.983729*v+.432951)+.238081);return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*v,0.,1.);}
    float r(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
    void main(){vec2 c=vUv-.5;vec3 a=texture2D(t,vUv).rgb;vec3 n=(texture2D(t,vUv+px*vec2(1,0)).rgb+texture2D(t,vUv-px*vec2(1,0)).rgb+texture2D(t,vUv+px*vec2(0,1)).rgb+texture2D(t,vUv-px*vec2(0,1)).rgb)*.25;
      a=max(vec3(0.),a+clamp((a-n)*.45,-.12,.12));a+=texture2D(b,vUv).rgb*.16;a*=1.-dot(c,c)*.55;vec3 v=a;a=aces(a*1.02);if(hdr>0.){float l=max(v.r,max(v.g,v.b)),k=smoothstep(.9,8.,l);a=mix(a,v/max(l,1e-3),.4*k)*(1.+(hdr-1.)*k);}
      a=mix(a*12.92,1.055*pow(a,vec3(1./2.4))-.055,step(.0031308,a));a+=(r(gl_FragCoord.xy+fract(time)*61.)-.5)*.022;if(hdr>0.)a/=1.055*pow(hdr,1./2.4);gl_FragColor=vec4(a,1.);}`, { t: { value: null }, b: { value: null }, time: { value: 0 }, hdr: { value: 0 }, px: { value: new T.Vector2() } });
  const resize = () => { ash.size(innerHeight * renderer.getPixelRatio()); skid.size(innerHeight * renderer.getPixelRatio());
    const w = innerWidth || 1280, h = innerHeight || 720, full = OPT.dots(w, h);
    renderer.setPixelRatio(full); renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix();
    W = Math.round(w * full * scale); H = Math.round(h * full * scale);
    main?.dispose(); chain.forEach(c => c.dispose());
    main = new T.WebGLRenderTarget(W, H, { type: T.HalfFloatType, samples: 4 }); chain = [];
    for (let i = 1; i <= 6; i++) chain.push(new T.WebGLRenderTarget(Math.max(2, W >> i), Math.max(2, H >> i), { type: T.HalfFloatType, depthBuffer: false }));
  };
  const post = time => {
    let src = main; for (const c of chain) { down.uniforms.t.value = src.texture; down.uniforms.e.value.set(0.5 / c.width, 0.5 / c.height); down.uniforms.k.value = src === main ? 1 : 0; draw(down, c); src = c; }
    renderer.autoClear = false;
    for (let i = chain.length - 2; i >= 0; i--) { up.uniforms.t.value = chain[i + 1].texture; up.uniforms.e.value.set(1 / chain[i + 1].width, 1 / chain[i + 1].height); draw(up, chain[i]); }
    renderer.autoClear = true;
    film.uniforms.t.value = main.texture; film.uniforms.b.value = chain[0].texture; film.uniforms.px.value.set(1 / W, 1 / H); film.uniforms.time.value = time; film.uniforms.hdr.value = window.HDR?.live ? HDR.PEAK : 0; draw(film, null); window.HDR?.show();
  };

  // ---------- the game ----------
  const $$ = s => document.querySelector(s), keys = {}, cl = (v, a, b) => Math.min(b, Math.max(a, v));
  let eyeX = 0, seeR = 26; // the middle and half the width of what the camera can see
  const R = { x: -1.5, y: 0, vx: 0, vy: 0, a: 0.55, v: 0, show: 0, jumps: 0, roll: 0, last: 0, air: false, on: plats[0], since: 0, spin: 0, flip: 0, punch: 0, laser: 0, cool: 0, squash: 0, inv: 0, hat: 0 };
  let mode = 'title', time = 0, money = 0, hearts = 4, hits = 0, won = 0, fell = 0, shake = 0, crumbAt = VOID ? 1e9 : 3, saved = 0, slowmo = 0, muted = false;
  const heartSvg = f => `<svg viewBox="0 0 32 30"><defs><linearGradient id="h${f * 2}"><stop offset="${f}" stop-color="#ff2440"/><stop offset="${f}" stop-color="#2a1018"/></linearGradient></defs><path d="M16 28C2 18 1 12 1 9a7.500 7.500 0 0 1 15-2 7.500 7.500 0 0 1 15 2c0 3-1 9-15 19z" fill="url(#h${f * 2})" stroke="#fff" stroke-width="1.800"/></svg>`;
  const hud = () => { $$('#ouch').classList.toggle('low', hearts > 0 && hearts <= 1); $$('#hearts').innerHTML = [0, 1, 2, 3].map(i => heartSvg(cl(hearts - i, 0, 1))).join(''); $$('#money b').textContent = money; $$('#saved b').textContent = saved + '/' + cages.length; };
  const say = (html, ms = 1700) => { const b = $$('#big'); b.innerHTML = html; b.className = ''; void b.offsetWidth; b.className = 'on'; b.style.animationDuration = ms + 'ms'; };
  const signs = PLAN.map((p, i) => p.sign && { p: plats[i + 1 + (p.signOn || 0)], html: p.sign.split(' ').map(k => `<kbd>${k}</kbd>`).join('') }).filter(Boolean);
  signs.push({ at: [0, 0], need: true, html: '' }); signs.unshift({ at: [3.5, 3.6], html: '<kbd>→</kbd><i class="go">➜</i>' });
  for (const s of signs) { s.el = document.createElement('div'); s.el.innerHTML = s.html; if (s.html.includes('>A<')) s.el.className = 'both'; $$('#signs').append(s.el); }
  const topAt = (p, x) => p.land ? ground(x, 0) : p.y;

  const breakSlab = (s, chain) => { if (s.state !== 'rest') return; s.state = 'shake'; s.t = s.breaks; if (s.hot) s.hot.visible = true; Sound.play('crack'); };
  const release = s => {
    s.state = 'fall'; s.t = 0; if (s.hot) s.hot.visible = false; Sound.play('crumble'); shake = Math.max(shake, 0.16);
    const c = R.on === s ? R.x - s.x : 0;
    for (const p of s.parts) { const d = Math.hypot(p.cx - c, p.cz); p.wait = 0.05 + Math.max(0, 1 - d / (s.w * 0.6)) * 0.42 + rnd() * 0.14; p.loose = false; p.v.set(p.cx * 0.16 + (rnd() - 0.5) * 0.5, 0.15 - rnd() * 0.5, p.cz * 0.3 + (rnd() - 0.5) * 0.5); p.w.set((rnd() - 0.5) * 2.2 + p.cz * 0.35, (rnd() - 0.5) * 1.1, (rnd() - 0.5) * 2.2 - p.cx * 0.3); }
  };
  const smash = (b, dir) => { if (b.state !== 'rest') return; b.state = 'burst'; b.t = 0; b.blow = dir; b.dust = false; shake = 0.3; slowmo = 0.12; Sound.play('crumble', 0, b); Sound.play('punch');
    for (const p of b.parts) { p.loose = true; p.v.set(dir * (3 + rnd() * 5) + p.cx * 1.6, 2 + rnd() * 5 + (p.home.y + 1.2) * 1.3, p.cz * 2.6 + (rnd() - 0.4) * 3); p.w.set((rnd() - 0.5) * 9, (rnd() - 0.5) * 9, (rnd() - 0.5) * 9); }
    for (let i = 0; i < 90; i++) puff(b.x + (rnd() - 0.5) * 1.8, b.y - rnd() * 2.2, (rnd() - 0.5) * 2, dir * rnd() * 5 + (rnd() - 0.5) * 3, rnd() * 4, (rnd() - 0.5) * 5); };
  const reset = s => { s.state = 'rest'; if (s.root.userData.ashU) { ash.whole(s.root); s.root.visible = true; } if (s.hot) s.hot.visible = false; for (const p of s.parts) { p.m.position.copy(p.home); p.m.rotation.set(0, 0, 0); p.m.scale.setScalar(1); p.m.visible = true; p.loose = false; } };
  const G_FALL = 13, // the same pull for Roby, rocks and pieces, as on a real moon
     qd = new T.Quaternion(), ev = new T.Vector3();
  const spinBy = (o, w, dt) => { const l = w.length(); if (l) o.quaternion.premultiply(qd.setFromAxisAngle(ev.copy(w).divideScalar(l), l * dt)); };
  const slabStep = (s, dt) => {
    s.t += dt;
    if (s.state === 'shake') { s.t -= 2 * dt; const k = cl(1 - s.t / s.breaks, 0, 1); // loosen and tremble
      for (const p of s.parts) { const a = 0.018 + 0.05 * k; p.m.position.set(p.home.x + p.cx * 0.05 * k + (Math.random() - 0.5) * a, p.home.y - 0.05 * k * vn(p.cx * 3, p.cz * 3) + (Math.random() - 0.5) * a, p.home.z + p.cz * 0.05 * k); }
      if (Math.random() < dt * 60) { const p = s.parts[Math.random() * s.parts.length | 0]; puff(s.x + p.cx, s.y - 0.9 - Math.random(), p.cz, (Math.random() - 0.5) * 0.4, -0.3, (Math.random() - 0.5) * 0.4); puff(s.x + p.cx + (Math.random() - 0.5), s.y + 0.05, p.cz + (Math.random() - 0.5), 0, 0.6 + Math.random() * 0.5, 0.2); }
      if (s.t <= 0) release(s);
    } else if (s.state === 'fall') {
      for (const p of s.parts) { if (s.t < p.wait) continue; if (!p.loose) { p.loose = true; for (let i = 0; i < 9; i++) puff(s.x + p.cx + (Math.random() - 0.5) * 1.4, s.y - Math.random() * 0.8, p.cz + (Math.random() - 0.5) * 1.4, (Math.random() - 0.5) * 1.4, Math.random() * 1.4, (Math.random() - 0.5) * 1.4); } p.v.y -= G_FALL * dt; p.m.position.addScaledVector(p.v, dt); spinBy(p.m, p.w, dt); if (p.m.position.y < -60) p.m.visible = false; }
      if (s.t > 4.6) { s.state = 'back'; s.t = 0; for (const p of s.parts) { p.from = p.m.position.clone(); p.from.y = Math.max(-22, p.from.y); p.q = p.m.quaternion.clone(); p.m.visible = true; } }
    } else if (s.state === 'back') { // time runs backwards and the rock mends itself
      let done = true; s.parts.forEach((p, i) => { const u = cl((s.t - i * 0.05) / 1.5, 0, 1), e = 1 - (1 - u) ** 3; if (u < 1) done = false; p.m.position.lerpVectors(p.from, p.home, e); p.m.quaternion.slerpQuaternions(p.q, qd.identity(), e); }); if (done) reset(s);
    } else if (s.state === 'burst') {
      const f = s.floor, gone = s.t > 0.62; if (gone && !s.dust) { s.dust = true; Sound.play('dust'); ash.snap(s.root, s.blow, 1.25, 2800, () => { s.parts.forEach(p => { p.m.visible = false; }); }, DUST); } for (const p of s.parts) { if (!p.m.visible) continue; if (gone) { const q = Math.exp(-7 * dt); p.v.multiplyScalar(q); p.w.multiplyScalar(q); } else p.v.y -= G_FALL * dt; p.m.position.addScaledVector(p.v, dt); spinBy(p.m, p.w, dt); const x = s.x + p.m.position.x, y = s.y + p.m.position.y, lim = f.y + 0.42; if (y < lim && y > lim - 0.9 && x > f.x0 && x < f.x1 && Math.abs(p.m.position.z) < 2.2 && p.v.y < 0) { p.m.position.y += lim - y; p.v.y *= -0.38; p.v.x *= 0.86; p.v.z *= 0.9; p.v.z += Math.sign(p.m.position.z || 1) * 0.5; p.v.x += Math.sign(x - s.x || 1) * 0.35; p.w.multiplyScalar(0.8); } if (s.t > 5) p.m.scale.multiplyScalar(1 - dt * 2); if (p.m.position.y < -50 || p.m.scale.x < 0.05) p.m.visible = false; }
    }
  };

  // ---------- the people, the bad guys and the powers ----------
  lap('people'); const tone = root => { const seen = new Set(); root.traverse(o => { const m = o.material; if (!o.isMesh || !m.isMeshStandardMaterial || seen.has(m) || m.userData.toned) return; seen.add(m); m.userData.toned = 1; m.envMapIntensity = 0.85; if (Math.min(m.color.r, m.color.g, m.color.b) > 0.55) m.color.multiplyScalar(0.55); }); return root; };
  const chrome = new T.MeshPhysicalMaterial({ color: 0xf4eefc, metalness: 1, roughness: 0.04, clearcoat: 1, clearcoatRoughness: 0.02, iridescence: 1, iridescenceIOR: 1.7, iridescenceThicknessRange: [180, 420], envMapIntensity: 1.25 });
  { const p = new T.Mesh(new T.SphereGeometry(0.2, 40, 28), chrome); p.position.y = 5.3; p.castShadow = true; rocket.add(p); } // the pearl on the tip of Stephen's rocket
  const glow = (color, size) => { const s = new T.Sprite(new T.SpriteMaterial({ map: M.glowTex(), color, transparent: true, blending: T.AdditiveBlending, depthWrite: false })); s.scale.setScalar(size); return s; };
  const store = { read: () => Save.data.planets[PL.id] || {}, write() { Save.data.at = PL.id; Save.data.money = money; Save.data.planets[PL.id] = { cages: cages.map(c => +c.free), got: items.filter(i => !i.arena).map(i => +!!(i.kind === 'money' && i.got)), open: secrets.map(s => +s.open), boss: +(P.st === 'gone') }; Save.write(); } };

  // caged aliens
  const cages = plats.filter(p => p.plan?.cage).map(p => { const a = M.alien(), c = M.cage(), root = new T.Group(); a.root.scale.setScalar(1.15); a.root.position.y = 0.16; root.add(a.root, c.root); const x = p.x0 + p.w * p.plan.cage; root.position.set(x, p.y, -0.5); scene.add(root); tone(root); return { x, y: p.y, root, a, c, free: false, t: 0 }; });
  const cageAt = (c, t) => { c.c.bars.position.y = -Math.min(1.9, t * 2.6); c.c.top.position.set(t * 1.6, 1.92 + t * 3 - t * t * 1.3, -t * 1.2); c.c.top.rotation.z = -t * 2.4; c.c.root.visible = t < 3.5; };
  const cagesStep = dt => { for (const c of cages) {
    c.root.visible = Math.abs(c.x - eyeX) < seeR && !(c.free && !c.t); if (!c.root.visible && !c.t) continue;
    if (!c.free) { c.a.root.position.set(0, 0.16 + Math.abs(Math.sin(time * 5 + c.x)) * 0.12, 0); c.a.arms.forEach((o, i) => { o.rotation.z = (i ? 1 : -1) * (2.5 + Math.sin(time * 11 + i) * 0.35); }); c.a.root.rotation.y = -0.45;
      const near = Math.abs(R.x - c.x) < 2.1 && Math.abs(R.y - c.y) < 2.6; if (near && mode === 'play') { if (money >= 4) { money -= 4; c.free = true; c.t = 0.001; saved++; hud(); store.write(); Sound.play('clang'); } else if (!c.told) { c.told = true; Sound.play('no'); adv.news('poor'); } } else if (!near) c.told = false;
      if (!R.heard && Math.abs(R.x - c.x) < 8) { R.heard = true; adv.tell('Help! We can help you!'); adv.news('cage'); } }
    else if (c.t) { c.t += dt; const t = c.t; cageAt(c, t); if (t > 0.6) { const u = cl((t - 0.6) / 1.05, 0, 1), o = c.a.root; o.position.set((R.x - c.x) * u, 0.16 + (R.y + 1.75 - c.y) * u + Math.sin(u * Math.PI) * 2.2, 0.5 * u); o.scale.setScalar(1.15 * (1 - u * 0.93)); o.rotation.y = u * 9;
      if (u >= 1 && o.visible) { o.visible = false; Sound.play('saved'); say(saved === cages.length ? 'All saved!' : 'Saved!', 1200); adv.news('s' + saved); for (let i = 0; i < 70; i++) puff(R.x + (Math.random() - 0.5) * 0.7, R.y + 1.8, (Math.random() - 0.5) * 0.7, (Math.random() - 0.5) * 0.8, 2 + Math.random() * 5, (Math.random() - 0.5) * 0.8); } } if (t > 4) c.t = 0; } } };

  // getting hurt: half a heart, then a whole one, then half again
  // a hit has to feel like one: the screen goes red, the hearts jump, and Roby complains
  let moan = 0; const flashOn = (e, c) => { e.classList.remove('hit', 'big'); void e.offsetWidth; e.classList.add(c); };
  $('ouch').onanimationend = e => { if (e.animationName === 'ouch') $('ouch').classList.remove('hit', 'big'); }; Sound.fx('ouch', (t, big) => { Sound.tools.tone(120, t, 0.45, { v: big ? 1.3 : 0.9, to: 34 }); Sound.tools.hiss(t, 0.22, { v: big ? 0.9 : 0.6, type: 'lowpass', f: 1100, to: 120 }); if (big) [392, 330, 262].forEach((f, i) => Sound.tools.tone(f, t + 0.16 + i * 0.13, 0.16, { type: 'triangle', v: 0.2 })); });
  const ouch = big => { flashOn($('ouch'), big ? 'big' : 'hit'); flashOn($('hearts'), 'hit'); for (let i = 0; i < 36; i++) puff(R.x, R.y + 1.2, 0.6, (Math.random() - 0.5) * 9, Math.random() * 6, (Math.random() - 0.3) * 4); if (time > moan) { moan = time + 1.5; const l = big ? ['Uh oh. That was a big one!', 'Hey! That hurt!'] : ['Oh no! Ouch!', 'Yikes!', 'Hey! That hurt!']; Sound.quip(l[Math.random() * l.length | 0]); } if (hearts && hearts <= 1) adv.news('low'); };
  const hurt = from => { if (R.hat > 0 || R.inv > 0 || mode !== 'play' || won || adv.shield()) return; adv.outch(); const big = hits++ % 2; hearts = Math.max(0, hearts - (big ? 1 : 0.5)); hud(); ouch(big); R.inv = 1.7; shake = big ? 0.75 : 0.5; slowmo = big ? 0.2 : 0.12; Sound.play('hurt'); Sound.play('ouch', big); push(Math.sign(R.x - from) || -1, 6); if (!hearts) { mode = 'dead'; fell = 0; } };
  const push = (dir, v, boss) => { if (R.auto || R.held) return; if (!boss) { if (!R.on) { R.vx *= 0.4; R.vy = Math.max(R.vy, 3); return; } const room = dir > 0 ? R.on.x1 - R.x : R.x - R.on.x0; v = Math.min(v, Math.max(0, room - 1) * 1.1); } /* a hit never throws Roby off a rock */ R.vx = dir * v; R.vy = 5; R.air = true; R.on = null; R.knock = 0.28; R.auto = null; };

  // grumpy ornaments that walk about (suggested). Driving into one squashes it.
  const foes = []; plats.forEach(p => (p.plan?.foe || []).forEach((u, i) => { const g = PL.foe ? PL.foe(foes.length) : M.goon([0x7a2be0, 0x0f8f5a, 0xd0481a][foes.length % 3]); g.root.scale.setScalar(0.95); tone(g.root); scene.add(g.root); foes.push({ g, p, home: p.x0 + p.w * u, x: 0, y: p.y, dir: i % 2 ? 1 : -1, hp: 1, cool: 1.5 + i, dead: 0, h: 1.2 }); }));
  // bow balls, a small pool used again and again
  const bows = Array.from({ length: 12 }, () => { const m = PL.foeShot ? PL.foeShot() : M.bow(); m.visible = false; m.scale.setScalar(1.25); scene.add(m); return { m, v: new T.Vector3(), t: 0 }; }); if (bows[0].m.material) bows[0].m.material.userData.toned = 1;
  const toss = (x, y, lead = 0) => { const b = bows.find(q => !q.m.visible); if (!b) return; const t = 1.15; b.m.visible = true; b.t = 0; b.m.position.set(x, y, 0); b.v.set((R.x + lead - x) / t, (R.y + 0.9 - y) / t + 0.5 * G_FALL * t, 0); Sound.play('throw', 0, { x, y }); };
  const popBow = b => { ash.flakes(b.m, Math.sign(b.v.x) || 1, 0.12, 90); b.m.visible = false; const p = b.m.position; for (let i = 0; i < 10; i++) puff(p.x, p.y, p.z, Math.cos(i) * 2, Math.sin(i) * 2 + 1, 0.8); };
  const bowsStep = dt => { for (const b of bows) if (b.m.visible) { b.t += dt; b.v.y -= G_FALL * dt; b.m.position.addScaledVector(b.v, dt); b.m.rotation.z -= dt * 7; const p = b.m.position, d = Math.hypot(p.x - R.x, p.y - R.y - 1); if (d < 1.5 && (R.punch > 0 || R.flip > 0)) { popBow(b); Sound.play('pop', 0, p); } else if (d < 1.05) { popBow(b); hurt(p.x); } else if (b.t > 2) popBow(b); } };

  lap('foes');
  // the planet's boss. Its moves and body come from the planet's own file; the rules are the same for all four brothers.
  const P = { boss: true, x: 0, y: 0, vx: 0, vy: 0, hp: 4, inv: 0, st: 'off', t: 0, squash: 0, dead: 0, h: 1.7 };
  const kit = window.KIT = { T, M, Sound, scene, sky, R, P, plats, ground, FAR, LIM, END, EDGE, G: G_FALL, G_FALL, NOISE, cl, puff, glow, tone, toss, foes, bows, popBow, rockGeo, rockMat, SUN, cam, keys, tile: G.tile, renderer, say, hurt, push,
    hitBoss: (dir, dmg) => hitFoe(P, dir, dmg, 'bomb'), items, cages, release, ash, roby, won: () => won, eye: () => eyeX, see: () => seeR, cover: () => adv.shield(), wave: (...a) => adv.wave(...a), react: (...a) => adv.react(...a), shake: v => { shake = Math.max(shake, v); }, slowmo: v => { slowmo = v; }, time: () => time, mode: () => mode, hearts: () => hearts, form: () => form, ctl: () => ctl,
    touch() { const d = P.x - R.x; if (Math.abs(d) < 2 && R.y < P.y + 2.4 && R.y > P.y - 1.6 && mode === 'play' && !(R.knock > 0) && !R.held) { const on = d * R.vx > 0 && Math.abs(R.vx) > 3; if (P.st === 'wait' && (on || R.vy < -2)) { if (!P.inv) hitFoe(P, Math.sign(d), 1, 'ram'); push(-Math.sign(d) || -1, 8, 1); } else if (P.st === 'air') hurt(P.x); else push(-Math.sign(d) || -1, 5, 1); } } };
  let adv; const boss = PL.boss(kit), extras = PL.extras?.(kit); adv = Adventure(kit); P.h = boss.h || 1.7; if (boss.root) { boss.root.visible = false; scene.add(boss.root); }
  const bossHud = () => { const b = $('boss'); b.hidden = P.st === 'off' || P.st === 'gone' || P.hp <= 0; if (b.children.length !== 5) { b.innerHTML = '<b></b>' + '<i><u></u></i>'.repeat(4); if (boss.icon) b.firstChild.style.background = boss.icon; } b.querySelectorAll('u').forEach((u, i) => { u.style.width = cl(P.hp - i, 0, 1) * 100 + '%'; }); };
  const bossOff = () => { P.dust = 0; if (boss.root) ash.whole(boss.root); Object.assign(P, { st: 'off', hp: 4, inv: 0, dead: 0, combo: 0, fury: 0 }); if (boss.root) boss.root.visible = false; boss.reset?.(); Sound.tune(PL.tune); bossHud(); };
  const bossStep = dt => {
    P.inv = Math.max(0, P.inv - dt); P.squash += (0 - P.squash) * Math.min(1, dt * 8);
    if (P.st === 'off') { if (R.x > FAR + 8 && mode === 'play' && !R.air) { P.st = 'air'; P.x = FAR + 25; P.y = 15; P.vx = P.vy = 0; if (boss.root) boss.root.visible = true; Sound.tune(boss.tune); Sound.play('boss'); say(boss.name + '!'); bossHud(); boss.start?.(); adv.bossIn(); } return; }
    if (P.st === 'gone') return;
    if (P.st === 'dead') { P.dead += dt; if (P.dead < 0.6) boss.dying(P.dead, dt); else if (!P.dust) { P.dust = 1; Sound.play('dust', 0, P); ash.snap(boss.root, P.x < R.x ? -1 : 1, 1.7, 6000, () => { P.dust = 2; }); } if (P.dust === 2 && P.dead > 2.6) { P.dust = 0; ash.whole(boss.root); for (let i = 0; i < 400 && !boss.dying(0.6 + i / 60, 1 / 60); i++);  P.st = 'gone'; if (boss.root) boss.root.visible = false; store.write(); adv.bossOut(); Sound.play('win'); Sound.tune(PL.tune); say('You beat ' + boss.name + '!'); } return; }
    P.calm = Math.max(0, (P.calm || 0) - dt); if (!P.calm) P.combo = 0;
    if (P.fury > 0 && (P.fury -= dt) <= 0) { P.fury = 0; P.squash = 0.3; shake = 0.3; Sound.play('boom'); adv.wave(P.x, true, 8 + LEVEL); }
    boss.step(dt);
  };
  // Bravery wins (Brian's idea): a strike only counts from close by, while the boss rests. Three in a row make him angry, and a shock wave follows: back away!
  const STRONG = [0.45, 0.27, 0.2, 0.34][LEVEL - 1], BLOWS = { b: 1, f: 1.15, x: 0.55, ram: 0.6, bomb: 2.2 };
  const hitFoe = (f, dir, dmg = 1, how = 'b', pow = 1) => {
    if (f.boss) { if (f.hp <= 0 || f.st === 'off' || f.st === 'dead') return; const blow = dmg === 1;
      if (blow && (f.inv > 0 || f.fury > 0 || f.st !== 'wait' || boss.guard?.() || how === 'x' && Math.abs(f.x - R.x) > 6.5)) { Sound.play('clang'); for (let i = 0; i < 10; i++) puff(f.x - dir * 1.4, f.y + 1.8, 0.8, -dir * (1 + Math.random() * 4), Math.random() * 4, Math.random() * 2); return; }
      if (f.inv > 0) return; if (blow) { dmg = STRONG * BLOWS[how] * pow; f.inv = 0.42; f.calm = 2.2; f.combo = (f.combo || 0) + 1; slowmo = 0.06; shake = 0.2; f.squash = 0.35; Sound.play('punch', 0, f); if (f.combo >= 3) { f.combo = 0; f.fury = 0.8; f.inv = 1.3; adv.react('Grr!', 6, 0.9); } }
      f.hp = Math.max(0, f.hp - dmg); boss.hurt?.(dir, blow ? 1 : dmg); const more = f.hp < 0.01 && boss.empty?.(); if (more) { f.hp = more; f.inv = 3; f.fury = 0; adv.tell('He ate the super star! Now he is even stronger!'); bossHud(); return; } if (f.hp < 0.01) { f.hp = 0; f.st = 'dead'; f.dead = 0; f.fury = 0; bows.forEach(b => { if (b.m.visible) popBow(b); }); Sound.play('crumble'); } bossHud(); return; }
    if (f.dead) return; f.hp -= dmg * pow; if (how === 'x' && f.hp > 0.001) { Sound.play('clang', 0, f); for (let i = 0; i < 14; i++) puff(f.x - dir * 0.6, f.y + 1, 0.6, -dir * Math.random() * 4, Math.random() * 4, Math.random() * 2); } if (f.hp <= 0.001) { f.dead = 0.001; f.dir = dir; Sound.play('pop'); shake = Math.max(shake, 0.1); for (let i = 0; i < 40; i++) puff(f.x, f.y + 1, (Math.random() - 0.5), (Math.random() - 0.5) * 5 + dir * 2, Math.random() * 5, (Math.random() - 0.5) * 4); } };
  const foesStep = dt => { for (const f of foes) {
    f.g.root.visible = Math.abs(f.x - eyeX) < seeR && f.dead < 1.5; if (f.dead) { f.dead += dt; const q = Math.min(1, f.dead / 0.14); f.g.root.scale.set(0.95 + q * 0.42, 0.95 - q * 0.74, 0.95 + q * 0.42); if (f.dead > 0.3 && !f.dust) { f.dust = true; Sound.play('dust', 0, f); ash.snap(f.g.root, f.dir, 1.1, 1900); } continue; } if (!f.g.root.visible) continue;
    const a = Math.max(f.p.x0 + 1, f.home - 2.4), b = Math.min(f.p.x1 - 1, f.home + 2.4); if (f.wet > 0) { f.wet -= dt; f.cool = Math.max(f.cool, 1); if (Math.random() < dt * 14) puff(f.x + (Math.random() - 0.5), f.y + 1.6, 0.7, 0, -1, 0.2); } f.x += f.dir * (f.wet > 0 ? 0.3 : 1.5) * dt; if (f.x > b) f.dir = -1; if (f.x < a) f.dir = 1;
    const d = R.x - f.x, close = Math.abs(d) < 12 && Math.abs(R.y - f.y) < 5 && mode === 'play'; f.cool -= dt; if (close && f.cool <= 0 && !(ctl === 'guy' && form !== 'normal')) { f.cool = 2.8; toss(f.x, f.y + 2.2); }
    if (mode === 'play' && Math.abs(d) < 1.65 && Math.abs(R.y - f.y) < 1.9) { if (Math.abs(R.vx) > 2 || R.vy < -2 || R.hat > 0) hitFoe(f, Math.sign(R.vx) || 1); else hurt(f.x); }
    f.g.root.position.set(f.x, f.y + Math.abs(Math.sin(time * 6 + f.home)) * 0.12, 0); f.g.root.rotation.y = close ? cl(d * 0.3, -0.9, 0.9) : f.dir * 0.8; f.g.ball.rotation.z = Math.sin(time * 6 + f.home) * 0.08; } };
  const foesBack = () => { for (const f of foes) { f.x = f.home; f.hp = 1; f.dead = 0; f.dust = false; ash.whole(f.g.root); f.cool = 2; f.g.root.scale.setScalar(0.95); } bows.forEach(b => { b.m.visible = false; }); };

  lap('prezi');
  // the remote control guy: A switches, 1 is water, 2 is lava
  let ctl = 'roby', duo = false, gk = {}, idle = 0, form = 'normal', gx = 0, gy = 0, formT = 0, drip = 0, eyePush = [0, 0];
  const setForm = f => { form = f; if (f !== 'normal') adv.news(f); guy.setForm(f); formT = 0.4; if (f !== 'normal') { Sound.play(f); eyePush[f === 'water' ? 0 : 1] = 0.35; } };
  // two players: ctl stays 'roby', and the remote guy is flown at the same time with his own keys (gk). See duo.js
  const flying = () => ctl === 'guy' || duo, home = () => { gx = R.x - 1.9; gy = Math.max(R.y, -4) + 2.5; };
  const setDuo = on => { if (duo === on) return; if (ctl === 'guy') swap(); duo = on; gk = {}; idle = 0; home(); if (form !== 'normal') setForm('normal'); $('keys').hidden = false; $('keys2').hidden = !on; };
  const guyKey = (k, on) => { if (!on) { delete gk[k]; return; } if (!duo || mode !== 'play' || won) return; idle = 0; if (k === '1' || k === '2') { const f = k === '1' ? 'water' : 'lava'; setForm(form === f ? 'normal' : f); } else gk[k] = 1; };
  const swap = () => { if (R.held || duo) return; ctl = ctl === 'guy' ? 'roby' : 'guy'; gx = guy.root.position.x; gy = guy.root.position.y; if (ctl === 'roby') setForm('normal'); guy.arrow.visible = false; Sound.play('switch'); if (ctl === 'guy') adv.news('guy'); $('keys').hidden = ctl === 'guy'; $('keys2').hidden = ctl !== 'guy'; };
  const flames = Array.from({ length: 40 }, () => { const s = glow(new T.Color(6, 1.7, 0.25), 0.9); s.visible = false; scene.add(s); return { s, t: 0, vy: 0, y: 0 }; });
  // water (suggested): cools Roby's laser, soaks the bad guys so they stop throwing, and knocks thrown things out of the air
  let sigh = 0; const rain = (f, p, dt) => { f.s.scale.set(0.38, p.y > f.y + 0.3 ? 1.1 : 0.4, 1); if (p.y <= f.y + 0.35 && f.t > 0.3) { f.t = 0.3; for (let i = 0; i < 3; i++) puff(p.x, p.y, 0.3, (Math.random() - 0.5) * 4, 1.5 + Math.random() * 2, Math.random()); }
    for (const b of bows) if (b.m.visible && Math.hypot(b.m.position.x - p.x, b.m.position.y - p.y) < 1.3) { popBow(b); Sound.play('water', 0, p); } for (const e of foes) if (!e.dead && Math.abs(e.x - p.x) < 1.6 && Math.abs(e.y + 1 - p.y) < 1.8) e.wet = 4;
    if (Math.abs(R.x - p.x) < 1.4 && Math.abs(R.y + 1 - p.y) < 1.6) { if (heat > 0.3 && time > sigh) { sigh = time + 15; toasty = false; Sound.quip('Ahh! That feels good.'); } cool(dt * 0.35); } };
  const flamesStep = dt => { drip -= dt; if (flying() && form !== 'normal' && mode === 'play' && drip <= 0) { const wet = form === 'water'; drip = wet ? 0.07 : 0.14; const f = flames.find(q => !q.s.visible); if (f) { f.wet = wet; f.s.material.color.setRGB(...(wet ? [0.5, 2.4, 6] : [6, 1.7, 0.25])); f.s.visible = true; f.t = wet ? 1.5 : 5; f.vy = 0; f.s.position.set(gx, gy - 0.4, 0.2); f.y = Math.max(-40, ...plats.filter(p => gx > p.x0 && gx < p.x1 && p.state !== 'fall' && topAt(p, gx) < gy).map(p => topAt(p, gx))); } }
    for (const f of flames) if (f.s.visible) { f.t -= dt; const p = f.s.position; if (p.y > f.y + 0.3) { f.vy -= G_FALL * dt; p.y = Math.max(f.y + 0.3, p.y + f.vy * dt); } if (f.t < 0) f.s.visible = false; if (f.wet) { rain(f, p, dt); continue; } f.s.scale.setScalar((0.8 + Math.random() * 0.35) * Math.min(1, f.t));
      f.hot = (f.hot || 0) - dt; if (f.hot <= 0) for (const e of [...foes, P]) if (!e.dead && Math.abs(e.x - p.x) < 1.6 && Math.abs(e.y + 0.6 - p.y) < 1.6) { f.hot = 0.4; hitFoe(e, 1, e.boss ? 0.16 : 0.04); } } }; // 4% each time
  const secrets = plats.filter(p => p.plan?.secret).map(p => { const kind = p.plan.secret, big = new T.Mesh(rockGeo, rockMat), m = M.secret(kind === 'water' ? 'crack' : 'ice', big), x = p.x0 + p.w * 0.5, y = p.y + 5.2; m.position.set(x, y, 0); big.scale.setScalar(2.3); big.castShadow = true; scene.add(m); const mine = [0, 1, 2, 3, 4].map(i => { const it = { kind: 'money', x: x + (i - 2) * 1.25, y: p.y + 1.1 + (i % 2) * 0.7, lock: true, o: M.money() }; it.o.scale.setScalar(0.62); it.o.visible = false; it.o.position.set(it.x, it.y, 0); scene.add(it.o); items.push(it); return it; }); return { m, x, y, kind, mine, open: false }; });
  const openSecret = (s, quiet) => { s.open = true; if (quiet) s.m.visible = false; else ash.snap(s.m, 1, 0.9, 2000, null, DUST); s.mine.forEach(i => { i.lock = false; }); if (quiet) return; Sound.play('crumble'); Sound.play('saved'); shake = 0.2; for (let i = 0; i < 90; i++) puff(s.x + (Math.random() - 0.5) * 2, s.y + (Math.random() - 0.5) * 2, 0, (Math.random() - 0.5) * 7, (Math.random() - 0.3) * 6, (Math.random() - 0.5) * 5); };
  const guyStep = dt => { eyePush = eyePush.map(v => Math.max(0, v - dt)); guy.eyes.forEach((e, i) => { e.position.z = 0.18 - (eyePush[i] > 0 ? 0.1 : 0); }); formT = Math.max(0, formT - dt); guy.tex.offset.y -= dt * 0.12;
    for (const s of secrets) { s.m.visible = !s.open && Math.abs(s.x - eyeX) < seeR; if (s.m.visible) { s.m.rotation.y = Math.sin(time * 0.6) * 0.15; s.m.position.y = s.y + Math.sin(time * 1.3) * 0.12; if (flying() && form === s.kind && Math.hypot(gx - s.x, gy - s.y) < 2.4) { openSecret(s); store.write(); } } }
    if (!flying() || mode !== 'play') return; const q = duo ? gk : keys, h = (q.ArrowRight ? 1 : 0) - (q.ArrowLeft ? 1 : 0), v = (q.ArrowUp ? 1 : 0) - (q.ArrowDown ? 1 : 0), far = duo ? P.st === 'off' || P.st === 'gone' ? 17 : 13 : 22;
    if (duo && !h && !v && form === 'normal' && (idle += dt) > 4) { const u = Math.min(1, dt * 1.6); gx += (R.x - 1.9 - gx) * u; gy += (Math.max(R.y, -4) + 2.5 - gy) * u; } /* nobody flying: he drifts back to Roby */ else if (h || v) idle = 0;
    gx = cl(gx + h * 13 * dt, Math.max(-12, R.x - far), Math.min(LIM, R.x + far)); gy = cl(gy + v * 11 * dt, R.y + 0.7, R.y + (duo ? 11 : 17)); };
  // Roby follows the remote guy, and hops from rock to rock by himself
  const hop = dir => { const list = plats.filter(p => p !== R.on && p.state !== 'fall' && p.state !== 'back').filter(p => dir > 0 ? p.x0 >= R.on.x1 - 0.8 : p.x1 <= R.on.x0 + 0.8).sort((a, b) => dir * (a.x0 - b.x0)), n = list[0]; if (!n) return; const in1 = Math.min(1.6, (n.x1 - n.x0) / 2), x = dir > 0 ? n.x0 + in1 : n.x1 - in1, y = topAt(n, x), up = Math.max(0, y - R.y); R.auto = { n, dir, x0: R.x, y0: R.y, x1: x, y1: y, u: 0, T: Math.max(0.6, Math.abs(x - R.x) / 9 + 0.25 + up * 0.09), h: 1.3 + up * 0.45 }; R.air = true; R.on = null; R.spin = up > 4 ? 1 : 0; Sound.play('jump', up > 4 ? 2 : 0); };
  const follow = () => { if (!R.on) return 0; const d = gx - R.x, dir = Math.abs(d) > 1.6 ? Math.sign(d) : 0, risky = R.on.breaks; const go = dir || (risky ? Math.sign(R.lastDir || 1) : 0); if (!go) return 0; R.lastDir = go; const edge = go > 0 ? R.on.x1 - R.x : R.x - R.on.x0, r = R.on.rock; if (r?.state === 'rest' && (r.x - R.x) * go > 0 && Math.abs(r.x - R.x) < 2.6) { R.auto = { n: R.on, dir: go, x0: R.x, y0: R.y, x1: r.x + go * 2.5, y1: R.y, u: 0, T: 1, h: 4 }; R.air = true; R.on = null; Sound.play('jump', 1); return go; } if (edge < 0.7) { if (Math.abs(d) > 2.4 || risky) hop(go); return 0; } return go; };
  const autoStep = dt => { const a = R.auto, was = R.x; a.u = Math.min(1, a.u + dt / a.T); R.x = a.x0 + (a.x1 - a.x0) * a.u; R.y = a.y0 + (a.y1 - a.y0) * a.u + 4 * a.h * a.u * (1 - a.u); R.vx = (R.x - was) / dt; R.vy = a.u < 0.5 ? 3 : -3; const w = a.dir * Math.PI / 2; R.a += cl(w - R.a, -9 * dt, 9 * dt); if (a.u >= 1) { R.auto = null; R.vy = 0; R.spin = 0; R.jumps = 0; if (a.n.state === 'fall' || a.n.state === 'back') return; R.on = a.n; R.air = false; R.squash = 0.12; if (!a.n.breaks) lastSafe = a.n; } };

  // picture stones and stars (suggested)
  lap('actors'); Stone.U.tTile.value = tile.texture; // the same dust picture as the ground
  const stones = plats.filter(p => p.plan?.stone).map((p, i) => { const s = new T.Shape(), w = 0.95, h = 3.3; s.moveTo(-w, 0); s.lineTo(w, 0); s.lineTo(w, h - 0.6); s.quadraticCurveTo(w, h, w - 0.6, h); s.lineTo(0.6 - w, h); s.quadraticCurveTo(-w, h, -w, h - 0.6); s.lineTo(-w, 0);
    const g = new T.ExtrudeGeometry(s, { depth: 0.3, bevelSize: 0.05, bevelThickness: 0.05, bevelSegments: 3, curveSegments: 10 }), q = g.attributes.position, u = g.attributes.uv; for (let k = 0; k < q.count; k++) u.setXY(k, (q.getX(k) + w) / (2 * w), q.getY(k) / h);
    const mat = Stone.material('face', { carve: Stone.stele(i) }), m = new T.Mesh(g, mat), x = p.x0 + p.w * p.plan.stone; m.castShadow = m.receiveShadow = true; m.position.set(x, p.y - 0.12, -1.85); m.rotation.set(-0.04, 0.05, 0); scene.add(m); return { m, x, y: p.y, on: false, lit: mat.userData.u.uLit.value }; });
  const stonesStep = dt => { Stone.U.uTime.value = time; for (const s of stones) { s.m.visible = Math.abs(s.x - eyeX) < seeR; if (!s.on && mode === 'play' && Math.abs(s.x - R.x) < 1.6 && Math.abs(s.y - R.y) < 2) { s.on = true; s.lit.set(s.x, s.y + 0.3, -1.5, 0.1); Sound.play('beam'); } if (s.on && s.lit.w < 9) s.lit.w += dt * 3.2; } };

  // the mirror: X sends light to Earth and back, 1.3 seconds each way (suggested)
  const goldM = new T.MeshStandardMaterial({ color: 0xc8923a, metalness: 1, roughness: 0.28 }), mirP = plats.find(p => p.plan?.mirror), mirror = new T.Group();
  if (mirP) { const f = new T.Mesh(new T.BoxGeometry(0.14, 1.5, 1.5), goldM), c = new T.InstancedMesh(new T.OctahedronGeometry(0.1, 0), new T.MeshStandardMaterial({ color: 0xcfe6ff, metalness: 1, roughness: 0.06, envMapIntensity: 2, emissive: 0x2a6cff, emissiveIntensity: 0.35 }), 49); for (let i = 0; i < 49; i++) c.setMatrixAt(i, m4.makeTranslation(-0.09, (i % 7 - 3) * 0.195, ((i / 7 | 0) - 3) * 0.195)); const leg = new T.Mesh(new T.CylinderGeometry(0.07, 0.11, 1.6, 16), goldM); leg.position.y = -1.3; f.rotation.z = c.rotation.z = -0.3; mirror.add(f, c, leg); mirror.traverse(o => { o.castShadow = true; }); mirror.userData.c = c; mirror.position.set(mirP.x0 + mirP.w * mirP.plan.mirror, mirP.y + 2.05, -1.3); mirror.rotation.y = 0.8; scene.add(mirror); }
  const pulse = new T.Mesh((() => { const g = new T.CylinderGeometry(1, 1, 1, 10); g.rotateX(Math.PI / 2); g.translate(0, 0, 0.5); return g; })(), new T.MeshBasicMaterial({ color: new T.Color(1.4, 5, 10), depthTest: false, transparent: true })), flash = glow(new T.Color(1.5, 4, 8), 3); flash.material.depthTest = false; pulse.frustumCulled = false; pulse.visible = flash.visible = false; pulse.renderOrder = flash.renderOrder = 9; scene.add(pulse, flash);
  let trip = 0; const tA = new T.Vector3(), tB = new T.Vector3(), tE = new T.Vector3();
  const tripStep = dt => { if (!mirP) return; mirror.visible = Math.abs(mirror.position.x - eyeX) < seeR; pulse.visible = flash.visible = false; if (!trip) return; const was = trip; trip += dt; const t = trip; let k = t / 1.3; if (k > 1) k = 2 - k; sky.userData.earthAt.getWorldPosition(tE); if (t < 2.6) { const e = k * k * (3 - 2 * k); tA.lerpVectors(mirror.position, tE, e); tB.lerpVectors(mirror.position, tE, Math.max(0, e - 0.16)); pulse.visible = flash.visible = true; pulse.position.copy(tB); pulse.lookAt(tA); const r = 0.05 + e * 1.4; pulse.scale.set(r, r, Math.max(0.01, tA.distanceTo(tB))); flash.position.copy(tA); flash.scale.setScalar(1.6 + e * 34); }
    if (was < 1.3 && t >= 1.3) Sound.play('coin'); if (was < 2.6 && t >= 2.6) { Sound.play('saved'); say('Hello, Earth!'); } mirror.userData.c.material.emissiveIntensity = t < 3 ? 3 : 0.35; if (t > 3.2) trip = 0; };

  // hammer and feather: with no air they land together (suggested)
  const hfP = plats.find(p => p.plan?.drop), HF = { x: hfP ? hfP.x0 + hfP.w * hfP.plan.drop : 0, y: hfP?.y, h: new T.Group(), f: new T.Group(), t: 0, d: 0, v: 0 };
  if (hfP) { const steel = new T.MeshStandardMaterial({ color: 0x8d97a5, metalness: 0.9, roughness: 0.3 }), wood = new T.MeshStandardMaterial({ color: 0x7a4a22, roughness: 0.6 }), hd = new T.Mesh(new T.CapsuleGeometry(0.17, 0.5, 8, 20), steel), hn = new T.Mesh(new T.CapsuleGeometry(0.07, 0.95, 6, 14), wood); hd.rotation.z = Math.PI / 2; hn.position.y = 0.55; HF.h.add(hd, hn);
    const s = new T.Shape(); s.moveTo(0, -0.62); s.bezierCurveTo(0.3, -0.35, 0.26, 0.4, 0, 0.72); s.bezierCurveTo(-0.26, 0.4, -0.3, -0.35, 0, -0.62); HF.f.add(new T.Mesh(new T.ShapeGeometry(s, 24), new T.MeshStandardMaterial({ color: 0x9a968e, roughness: 0.6, side: T.DoubleSide })), new T.Mesh(new T.CylinderGeometry(0.012, 0.02, 1.5, 8), goldM)); HF.f.children[1].position.set(0, -0.1, 0.02); for (const o of [HF.h, HF.f]) { o.traverse(q => { q.castShadow = true; }); scene.add(o); } }
  const dropStep = dt => { if (!hfP) return; const on = Math.abs(HF.x - eyeX) < seeR; HF.h.visible = HF.f.visible = on; if (!on) return; if (Math.abs(R.x - HF.x) < 2.2 && Math.abs(R.y - HF.y) < 2 && !HF.t) { HF.t = 0.001; HF.v = 0; } if (HF.t) { HF.t += dt; if (HF.t > 0.4 && HF.d < 2.95) { HF.v += 4.2 * dt; HF.d = Math.min(2.95, HF.d + HF.v * dt); if (HF.d === 2.95) { Sound.play('thud'); for (const s of [-1, 1]) for (let i = 0; i < 16; i++) puff(HF.x + s * 1.3, HF.y + 0.05, -1, Math.cos(i) * 1.5, 1 + (i % 4) * 0.3, Math.sin(i) * 1.5); } } if (HF.t > 5) { HF.d = Math.max(0, HF.d - dt * 2.5); if (!HF.d && Math.abs(R.x - HF.x) > 3) HF.t = 0; } } HF.h.position.set(HF.x - 1.3, HF.y + 3.2 - HF.d, -1); HF.f.position.set(HF.x + 1.3, HF.y + 3.65 - HF.d, -1); HF.f.rotation.y = 0.2; };

  // the way out: 10 remotes, then the stones' lights become the Big Dipper (suggested), pointing at the North Star
  const pad = M.pad(); tone(pad.root); pad.root.position.set(END, ground(END, 0) - 0.05, 0); pad.root.scale.set(0.9, 0.7, 0.9); pad.ring.material.color.setRGB(0.4, 2, 4); pad.root.visible = false; scene.add(pad.root);
  const K = 150, starPos = [...Stone.DIPPER.map(d => d.p), Stone.POLARIS].map(p => new T.Vector3(p[0] * K - 14, p[1] * K + 66, -330)), starS = starPos.map((p, i) => { const s = glow(i < 7 ? new T.Color(6, 4.2, 1.8) : new T.Color(3, 5, 9), i < 7 ? 7 : 11); s.visible = false; s.material.depthTest = false; s.renderOrder = 8; sky.add(s); return s; });
  const starL = [...Stone.LINKS, [5, 6], [6, 7]].map(([a, b], i) => { const m = new T.Mesh(pulse.geometry, new T.MeshBasicMaterial({ color: i < 7 ? new T.Color(1.6, 1.1, 0.5) : new T.Color(0.5, 1, 2), transparent: true, depthWrite: false })); m.position.copy(starPos[a]); m.userData = { a, b, at: i < 7 ? 1.7 + i * 0.13 : 3 + (i - 7) * 0.2 }; m.visible = false; sky.add(m); return m; });
  const LEN = LOOK.stars ? 5.6 : 3; // seconds of ending
  const lift = new T.Mesh(new T.CylinderGeometry(1.3, 1.7, 26, 40, 1, true), new T.ShaderMaterial({ transparent: true, depthWrite: false, side: T.DoubleSide, blending: T.AdditiveBlending, uniforms: { k: { value: 0 }, t: { value: 0 } }, vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec2 u;uniform float k,t;void main(){float s=.6+.4*sin(u.y*50.-t*16.);gl_FragColor=vec4(vec3(.25,1.1,2.4)*k*s*(1.-u.y)*.8,1.);}' })); lift.visible = false; lift.position.set(END, ground(END, 0) + 13, 0); scene.add(lift);
  const showStep = t => { { const k = cl((t - LEN + 2.2) / 0.5, 0, 1); R.lift = t ? 7 * Math.max(0, t - LEN + 1.7) ** 2 : 0; lift.visible = k > 0; lift.material.uniforms.k.value = k; lift.material.uniforms.t.value = time; if (t && t - 1 / 50 < LEN - 1.7 && t >= LEN - 1.7) Sound.play('beam'); } /* a beam lifts Roby to the next planet (suggested, until Stephen says how he travels) */ if (!LOOK.stars) return; starS.forEach((s, i) => { const k = i < 7 ? cl((t - 0.3 - i * 0.12) / 1.2, 0, 1) : cl((t - 3.3) / 0.5, 0, 1), e = k * k * (3 - 2 * k); s.visible = t > 0 && k > 0; if (i < 7) s.position.set(starPos[i].x * e + (i - 3) * 9 * (1 - e), starPos[i].y * e - 40 * (1 - e), -330); else s.position.copy(starPos[i]); s.scale.setScalar((i < 7 ? 7 : 11) * (i < 7 ? 1 : e) * (1 + Math.sin(t * 5 + i) * 0.12)); });
    starL.forEach(m => { const u = cl((t - m.userData.at) / 0.4, 0, 1); m.visible = t > 0 && u > 0; if (m.visible) { sky.updateMatrixWorld(); m.lookAt(tA.copy(starPos[m.userData.b]).add(sky.position)); m.scale.set(0.35, 0.35, starPos[m.userData.a].distanceTo(starPos[m.userData.b]) * u); } }); };
  const actorsStep = dt => { heatStep(dt); R.inv = Math.max(0, R.inv - dt); R.knock = Math.max(0, (R.knock || 0) - dt); cagesStep(dt); foesStep(dt); bossStep(dt); adv.step(dt); ash.step(dt); extras?.step?.(dt); bowsStep(dt); guyStep(dt); flamesStep(dt); stonesStep(dt); tripStep(dt); dropStep(dt); showStep(won);
    pad.root.visible = P.st === 'gone'; pad.ring.scale.setScalar(1 + Math.sin(time * 4) * 0.03);
    if (P.st === 'gone' && Math.abs(R.x - END) > 4) R.told = 0; if (P.st === 'gone' && !won && mode === 'play' && !R.air && Math.abs(R.x - END) < 1.8) { if (money >= COST && saved === cages.length) { money -= COST; hud(); won = 0.001; if (ctl === 'guy') swap(); if (duo && form !== 'normal') setForm('normal'); Sound.play('win'); store.write(); Save.data.planets[PL.id].done = 1; Save.data.at = PL.next.replace('.html', ''); Save.write(); } else if (!R.told) { R.told = 1; Sound.play('no'); if (money < COST) adv.news('ticket'); } }
    roby.root.scale.setScalar(R.inv > 0 && mode === 'play' && time * 12 % 1 < 0.35 ? 0.0001 : 1); }; // blink by shrinking: hiding Roby would switch his lights off, and every surface would be worked out again
  money = Save.data.money | 0; { const s = store.read(); if (s.cages?.length === cages.length) { s.cages.forEach((v, i) => { if (v) { cages[i].free = true; saved++; } }); s.open.forEach((v, i) => { if (v && secrets[i]) openSecret(secrets[i], true); }); if (s.got?.length === items.length - 1) s.got.forEach((v, i) => { if (v) { items[i].got = true; items[i].o.visible = false; } }); if (s.boss) P.st = 'gone'; } }
  foesBack();

  const start = () => { Sound.start(); Sound.tune(PL.tune); adv.start(); mode = 'play'; $$('#title').hidden = true; $$('#hud').hidden = false; hud(); };
  const restart = () => { const again = P.st !== 'off' && P.st !== 'gone'; /* beaten by a boss: only the boss fight starts over (Brian, 24 December 2026) */ const why = again ? 'boss' : mode === 'fall' ? 'fell' : 'out', x0 = again ? FAR + 3 : -1.5; heat = 0; toasty = false; Object.assign(R, { x: x0, y: ground(x0, 0), vx: 0, vy: 0, a: Math.PI / 2, v: 0, jumps: 0, air: false, on: again ? plats.find(p => !p.loft && x0 > p.x0 && x0 < p.x1 && p.y === 0) || plats[0] : plats[0], spin: 0, flip: 0, auto: null, inv: 0, knock: 0, told: 0, hit: null }); hearts = 4; hits = 0; cell = 0; wipe(true); R.last = R.x; if (ctl === 'guy') swap(); if (duo) { if (form !== 'normal') setForm('normal'); home(); } if (!again) plats.forEach(p => { if (p.parts) reset(p); if (p.rock) reset(p.rock); }); items.forEach(i => { if (i.kind === 'heart') { i.got = false; i.o.visible = true; } }); R.held = null; extras?.reset?.(); adv.reset(); if (again) bows.forEach(b => { b.m.visible = false; }); else foesBack(); if (P.st !== 'gone' && P.st !== 'dead') bossOff(); hud(); mode = 'play'; first = true; $$('#fade').className = ''; adv.news(why); };
  const again = () => Save.go(PL.next);
  // the laser gets hot when it is used a lot (Brian's idea): it flickers orange, then a see-through red, and hits softer until it cools. It never stops working.
  let heat = 0, rest = 0, joked = 0, toasty = false; const HOTTER = 0.22, warmth = () => heat < 0.5 ? 0 : heat < 0.85 ? 1 : 2, POWER = [1, 0.6, 0.3];
  const heatUp = () => { const was = warmth(), pow = POWER[was]; heat = Math.min(1, heat + HOTTER); rest = 0.6; const now = warmth(); if (now > was || (now === 2 && time > joked)) { if (now) { Sound.quip(now === 2 && was === 2 ? 'Hot! Hot! Hot!' : now === 2 ? 'Hot! Hot! Hot!' : 'Ouch! Getting hot!'); joked = time + 5; } if (now === 2) toasty = true; } return pow; };
  const heatStep = dt => { if ((rest -= dt) < 0) heat = Math.max(0, heat - 0.2 * dt); const w = warmth(), h = $('heat'); if (toasty && heat < 0.12) { toasty = false; Sound.quip('Ahh! All cool.'); } h.className = ['', 'warm', 'hot'][w]; h.lastElementChild.firstChild.style.width = Math.max(4, 100 - heat * 100) + '%';
    if (w && mode === 'play' && Math.random() < dt * (w === 2 ? 26 : 9)) puff(R.x + (Math.random() - 0.5) * 0.5, R.y + 2, (Math.random() - 0.5) * 0.4, (Math.random() - 0.5) * 0.6, 1.6 + Math.random(), 0.2); // steam from his head
    const a = w === 0 ? 1 : w === 1 ? (Math.random() < 0.25 ? 0.35 : 0.9) : Math.random() < 0.45 ? 0.08 : 0.42; for (const b of beams) { b.material.color.setRGB(...(w === 0 ? [1.2, 5, 9] : w === 1 ? (Math.random() < 0.5 ? [9, 4, 0.6] : [8, 6, 1]) : [8, 0.7, 0.4])); b.material.opacity = a; } beam.color.setHex([0x2f7bff, 0xff9a30, 0xff3018][w]); };
  const cool = k => { heat = Math.max(0, heat - k); };
  const attack = k => { if (R.held) return;
    const dir = Math.sin(R.a) >= 0 ? 1 : -1;
    const near = r => { const all = [...plats.filter(p => p.rock?.state === 'rest').map(p => p.rock), ...foes.filter(f => !f.dead), ...(P.st === 'air' || P.st === 'wait' ? [P] : [])].filter(o => { const d = (o.x - R.x) * dir, y = o.boss || o.g ? o.y : o.y - 1.6; return d > -0.8 && d < r && Math.abs(y - R.y) < (o.boss ? 4.5 : 2.4); }); return all.sort((a, b) => Math.abs(a.x - R.x) - Math.abs(b.x - R.x))[0]; };
    if (k === 'x' && R.cool <= 0) { R.cool = 0.5; R.laser = 0.32; const pow = heatUp(); Sound.play('laser', pow); const b = near(13), md = (mirror.position.x - R.x) * dir; R.beam = b ? Math.max(1, Math.abs(b.x - R.x) - 1) : 14; if (b) R.hit = [0.09, b, dir, 'x', pow]; else if (mirP && md > 0 && md < 13 && Math.abs(R.y - mirP.y) < 2 && !trip) { R.beam = md; trip = 0.001; } }
    if (k === 'b' && R.punch <= 0) { R.punch = 0.34; Sound.play('punch'); const b = near(3.4); if (b) strike(b, dir, 'b'); }
    if (k === 'f' && R.flip <= 0) { R.flip = 0.62; if (!R.air) { R.vy = 6.4; R.air = true; R.on = null; } Sound.play('flip'); const b = near(3.8); if (b) R.hit = [0.18, b, dir, 'f']; }
  };
  const strike = (o, dir, how, pow = 1) => { if (o.boss || o.g) { hitFoe(o, dir, 1, how, pow); return; } o.chip = (o.chip || 0) + pow; if (o.chip > 0.99) { o.chip = 0; smash(o, dir); } else if (o.state === 'rest') { Sound.play('crack', 0, o); for (let i = 0; i < 20; i++) puff(o.x - dir, o.y - 1, 0.6, -dir * Math.random() * 4, Math.random() * 3, Math.random() * 2); } };
  const jump = () => { if (R.jumps >= 3 || won || ctl === 'guy' || R.auto || R.held) return; const n = R.jumps++; R.vy = [8.9, 8.9, 13.3][n] + Math.max(0, R.vy) * 0.25; R.air = true; R.on = null; R.squash = -0.2; if (n === 2) R.spin = 1; Sound.play('jump', n); adv.jumped(n); };
  addEventListener('keydown', e => {
    const k = e.key.length === 1 ? e.key.toLowerCase() : e.key; if (k.startsWith('Arrow') || k === ' ') e.preventDefault(); if (e.repeat || e.ctrlKey || e.metaKey || e.altKey) return; keys[k] = 1;
    if (mode === 'title') { if (k === 'j' || k === 'Enter' || k.startsWith('Arrow')) start(); return; }
    if (won) { if (won > LEN + 0.6) { if (k === 'j' || k === 'Enter') again(); } else if (won > 0.8) won = Math.max(won, LEN - 1.8); return; }
    if (mode !== 'play') return;
    if (k === 'a') { duo ? DUO.trade() : swap(); return; } if (ctl === 'guy' && (k === '1' || k === '2')) { const f = k === '1' ? 'water' : 'lava'; setForm(form === f ? 'normal' : f); return; }
    if (R.auto && k === 'f') return; if (k === 'j' || (k === 'ArrowUp' && TOUCH.by === 'keys' && ctl !== 'guy')) { if (R.held) R.saveMe = true; else R.want = 0.14; } if ('xbf'.includes(k) && !keys[' ']) attack(k);
    if ((k === ' ' && !R.hatUsed) || (k === 'x' && keys[' '])) { R.hat = 900; R.hatUsed = true; Sound.play('hat'); $$('#hat').hidden = false; }
  });
  addEventListener('keyup', e => { delete keys[e.key.length === 1 ? e.key.toLowerCase() : e.key]; }); addEventListener('blur', () => { for (const k in keys) delete keys[k]; });
  $$('#play').onclick = start; $$('#again').onclick = again;
  { for (let i = 0; i < 100; i++) { const x = -1.5 - i * 0.115; if (x > -13) stamp(x, 0, Math.PI / 2); } flushStamps(); }

  const camPos = new T.Vector3(), camAt = new T.Vector3(), up3 = new T.Vector3(0, 1, 0), nrm = new T.Vector3(), gv = new T.Vector3(), cv = { yaw: 0, dist: 17.5, y: 0, look: 0 }; let first = true, lastSafe = null; const bridges = [...new Set(PL.rocks.map(p => p.bridge).filter(Boolean))].map(n => { const l = plats.filter(p => p.plan?.bridge === n); return [l[0].x0, l[l.length - 1].x1]; });
  const update = dt => {
    if (slowmo > 0) { slowmo -= dt; dt *= 0.25; }
    time += dt; const dir = mode !== 'play' || won || R.knock > 0 ? 0 : ctl === 'guy' ? follow() : (keys.ArrowRight ? 1 : 0) - (keys.ArrowLeft ? 1 : 0);
    { const c = Math.floor((R.x - TX) / 10); if (c !== cell) { cell = c; wipe(); } }
    if (R.hit && (R.hit[0] -= dt) <= 0) { strike(...R.hit.slice(1)); R.hit = null; }
    for (const k of ['flip', 'punch', 'laser', 'cool']) R[k] = Math.max(0, R[k] - dt); R.want = Math.max(0, (R.want || 0) - dt); R.since += dt;
    if (R.hat > 0) { R.hat -= dt; const s = Math.max(0, Math.ceil(R.hat)); $$('#hat b').textContent = (s / 60 | 0) + ':' + String(s % 60).padStart(2, '0'); if (R.hat <= 0) $$('#hat').hidden = true; } roby.hat.visible = R.hat > 0;
    const hidden = mode === 'title';
    if (mode === 'play') {
      for (const p of plats) if (p.plan?.move) { p.y = p.y0 + Math.sin(time * 0.9 + p.x) * p.plan.move; p.root.position.y = p.y; }
      if (R.held) R.held(dt); else if (R.auto) autoStep(dt); else {
      if (!(R.knock > 0)) R.vx += cl(dir * (R.chute ? 4.5 : 8) - R.vx, -(R.air ? 34 : 52) * dt, (R.air ? 34 : 52) * dt); const px = R.x; R.x = Math.max(-12, R.x + R.vx * dt); if (R.x > LIM) { R.x = LIM; R.vx = 0; }
      for (const p of plats) if (p.rock?.state === 'rest' && R.y < p.rock.y - 0.35 && R.y > p.y - 1) { const d = R.x - p.rock.x; if (Math.abs(d) < 2.05) { R.x = p.rock.x + 2.05 * (Math.sign(px - p.rock.x) || -1); R.vx = 0; } }
      if (dir) { const want = dir * Math.PI / 2; R.a += cl(want - R.a, -9 * dt, 9 * dt); } else if (Math.abs(R.a) < 1.5) R.a = Math.min(Math.PI / 2, R.a + 3 * dt);
      if (R.want > 0) { const j = R.jumps; jump(); if (R.jumps > j) R.want = 0; }
      if (R.air) {
        const was = R.y; const down = keys.ArrowDown && TOUCH.by === 'keys' && ctl !== 'guy'; R.vy -= (down ? 45 : 13) * dt; if (R.chute) R.vy = Math.max(R.vy, down ? -9 : -4.5); else if (down) R.vy = Math.max(R.vy, Math.min(-18, R.vy + 32 * dt)); /* S: down fast (suggested) */ R.y += R.vy * dt;
        if (R.vy <= 0) for (const p of plats) { if (p.state === 'fall' || p.state === 'back' || R.x < p.x0 - 0.45 || R.x > p.x1 + 0.45) continue; const y = topAt(p, cl(R.x, p.x0, p.x1)); if (was >= y - 0.7 && R.y <= y) {
          const hard = -R.vy; R.y = y; R.vy = 0; R.air = false; R.jumps = 0; R.on = p; R.squash = Math.min(0.24, hard * 0.013); R.spin = 0; if (!p.breaks) lastSafe = p; if (hard > 5) { Sound.play('thud'); shake = Math.max(shake, Math.min(0.14, hard * 0.006)); for (let i = 0; i < Math.min(60, hard * 3); i++) { const a = i * 2.4, q = 0.7 + (i % 7) * 0.22; puff(R.x + Math.cos(a) * 0.8, y + 0.05, Math.sin(a) * 0.8, Math.cos(a) * q, 0.6 + (i % 5) * 0.3, Math.sin(a) * q); } } break; } }
        if (R.air) adv.edge();
        const floor = Math.min(...plats.filter(p => Math.abs((p.x0 + p.x1) / 2 - R.x) < 22 || (R.x > p.x0 && R.x < p.x1)).map(p => p.y));
        if (R.y < floor - 5) { if (R.hat > 0) { const p = lastSafe || plats[0]; R.x = cl(R.x, p.x0 + 1.2, p.x1 - 1.2); R.y = topAt(p, R.x) + 3; R.vy = 0; R.vx = 0; R.jumps = 0; Sound.play('beam'); } else { mode = 'fall'; fell = 0; adv.fell(); } }
      } else {
        const p = R.on; if (p.state === 'fall' || R.x < p.x0 - 0.4 || R.x > p.x1 + 0.4) { // rolled onto the next bridge slab, or off the edge
          const n = plats.find(q => q !== p && q.state !== 'fall' && q.state !== 'back' && R.x >= q.x0 - 0.4 && R.x <= q.x1 + 0.4 && Math.abs(topAt(q, R.x) - R.y) < 0.4); if (n) { R.on = n; if (!n.breaks) lastSafe = n; } else { R.air = true; R.on = null; R.vy = 0; } }
        if (R.on) { R.y = topAt(R.on, R.x); if (R.on.breaks) breakSlab(R.on, R.on.breaks < 0.7); }
      }
      }
      for (const it of items) if (!it.got && !it.lock && (Math.hypot(it.x - R.x, it.y - R.y - 0.9) < 1.45 || (flying() && Math.hypot(it.x - gx, it.y - gy) < 1.2))) { if (it.kind === 'heart' && hearts >= 4) continue; it.got = true; it.o.visible = false; if (it.kind === 'money') { money++; Sound.play('coin'); $$('#money').classList.remove('pop'); void $$('#money').offsetWidth; $$('#money').classList.add('pop'); } else { hearts = Math.min(4, hearts + 1); Sound.play('heart'); } hud(); for (let i = 0; i < 12; i++) puff(it.x, it.y, 0, Math.cos(i) * 1.6, Math.sin(i) * 1.6 + 1, 0.6); }
    } else if (mode === 'fall') { fell += dt; if (R.fate === 'float') adv.fallStep(dt, fell); else R.vy -= 13 * dt; R.y += R.vy * dt; R.x += R.vx * 0.5 * dt; R.spin = 2; if (fell > 1.9 && hearts) { hearts = 0; hud(); $$('#fade').className = 'on'; } if (fell > 2.5) restart(); }
    else if (mode === 'dead') { fell += dt; if (fell > 0.7) $$('#fade').className = 'on'; if (fell > 1.5) restart(); }
    if (won) { won += dt; if (won > LEN && $$('#done').hidden) $$('#done').hidden = false; }
    actorsStep(dt);
    for (const p of plats) { if (p.parts && p.state !== 'rest') slabStep(p, dt); if (p.rock && p.rock.state !== 'rest') slabStep(p.rock, dt); }

    // Roby's body
    const g = R.on ? (R.on.land ? 1 : 0) : 0; if (mode !== 'play') skid.stop(); else if (skid.air && !R.air && R.on) skid.land(R.x, R.y, R.vx, skid.auto ? Math.max(7, skid.fall) : skid.fall); skid.air = R.air; skid.auto = !!R.auto; skid.fall = -R.vy; skid.step(dt, R, R.air ? null : R.on);
    R.roll += R.vx * dt * Math.sign(Math.sin(R.a) || 1) * (1 - skid.lock * 0.85);
    if (!R.air && Math.abs(R.x - R.last) > 0.115 && mode === 'play') { const s = Math.sign(R.x - R.last), n = Math.min(12, Math.abs(R.x - R.last) / 0.115 | 0); for (let i = 1; i <= n; i++) stamp(R.last + s * i * 0.115, 0, Math.PI / 2); R.last += s * n * 0.115; if (Math.abs(R.last - R.x) > 1) R.last = R.x; if (Math.abs(R.vx) > 3) for (const q of [-0.8, 0.8]) puff(R.x - s * 0.5, R.y + 0.05, q, -s * (1 + Math.random() * 1.6), 0.7 + Math.random() * 1.3, (Math.random() - 0.5) * 0.8); } else if (R.air) R.last = R.x;
    if (g) { const e = 0.5; nrm.set(ground(R.x - e, 0) - ground(R.x + e, 0), 1, ground(R.x, -e) - ground(R.x, e)).normalize(); } else nrm.copy(up3);
    roby.root.position.set(R.x + skid.x, R.y - 0.012 + (R.lift || 0), R.z || 0); roby.root.quaternion.slerp(q4.setFromUnitVectors(up3, nrm), first ? 1 : Math.min(1, dt * 9));
    R.show += ((hidden ? 0 : -0.62 * Math.sin(R.a)) - R.show) * Math.min(1, dt * 6); roby.yaw.rotation.y = R.a + R.show + skid.yaw; roby.roll(-R.roll);
    R.squash += (0 - R.squash) * Math.min(1, dt * 9); roby.flip.scale.set(1 + R.squash * 0.5, 1 - R.squash, 1 + R.squash * 0.5); roby.flip.position.y = 1 - R.squash;
    roby.flip.rotation.x = R.flip > 0 ? (1 - R.flip / 0.62) * Math.PI * 2 : mode === 'fall' ? fell * 5 : 0; roby.flip.rotation.y = R.spin === 1 && R.air ? roby.flip.rotation.y + dt * 15 : 0;
    const blink = time % 4.3 < 0.13 ? 0.08 : 1; roby.eyes.forEach(o => { o.scale.y = blink; }); roby.lamp.intensity = 0.9 * blink; beam.intensity = 34 * blink;
    roby.head.rotation.set(R.air ? -cl(R.vy, -12, 12) * 0.012 : 0, hidden ? Math.sin(time * 0.5) * 0.28 : 0, Math.sin(time * 0.7) * 0.04); roby.body.rotation.x = Math.abs(R.vx) * 0.012 + skid.lean;
    roby.arms.forEach((o, i) => { const p = R.punch > 0 && i === 1 ? Math.sin((1 - R.punch / 0.34) * Math.PI) : 0; o.rotation.x = (R.air ? -1.1 : -0.35) * (1 - p) + Math.sin(time * 1.6 + i * 2) * 0.12; o.scale.z = 1 + p * 2.6; o.scale.x = o.scale.y = 1 + p * 0.7; });
    adv.pose(dt);
    beams.forEach(b => { b.visible = R.laser > 0; b.scale.set(1 + 5 * R.laser, 1 + 5 * R.laser, R.beam || 1); b.rotation.y = -R.show - roby.head.rotation.y; });
    // friends and things
    const back = Math.sin(R.a) >= 0 ? -1 : 1; if (flying() && mode === 'play') gv.set(gx, gy, 0.25); else if (hidden) gv.set(R.x - 1.75, R.y + 2.05, -0.35); else gv.set(R.x + back * 1.9, Math.max(R.y, -4) + 2.5, 0.1); gv.y += Math.sin(time * 1.7) * 0.09;
    if (first) guy.root.position.copy(gv); else guy.root.position.lerp(gv, Math.min(1, dt * (flying() ? 14 : 4.2))); guy.g.rotation.set(Math.sin(time * 1.3) * 0.06, hidden ? 0.42 : -back * 0.35, cl(-R.vx * 0.03, -0.25, 0.25) + Math.sin(time * 1.1) * 0.05); guy.eyes.forEach(o => { o.scale.y = (time + 1.4) % 3.7 < 0.12 ? 0.1 : 1; });
    for (const it of items) if (!it.got) { it.o.rotation.y = it.kind === 'money' ? time * 2 + it.x : Math.sin(time) * 0.4; it.o.position.y = it.y + Math.sin(time * 2 + it.x) * 0.1; it.o.visible = !it.lock && Math.abs(it.x - eyeX) < seeR; }
    if ((crumbAt -= dt) < 0) { crumbAt = 1.6 + rnd() * 3; const x = R.x - 6 + rnd() * 24; let z = -22; while (z < -6 && inside(x, z) < 0.3) z += 0.3; if (z < -6 && x > EDGE + 4 && x < FAR - 4) crumbs.filter(c => !c.m.visible).slice(0, 2 + rnd() * 4 | 0).forEach((c, i) => { c.m.visible = true; c.m.scale.setScalar(0.15 + rnd() * 0.55); c.m.position.set(x + (rnd() - 0.5) * 2, ground(x, z) + 0.6 + i * 0.4, z + rnd()); c.v.set((rnd() - 0.5) * 1.2, 0.6, 2.2 + rnd() * 1.6); c.w.set(3 + rnd() * 3, rnd(), rnd() * 2); }); }
    for (const c of crumbs) if (c.m.visible) { c.v.y -= 6 * dt; c.m.position.addScaledVector(c.v, dt); spinBy(c.m, c.w, dt); const p = c.m.position, y = ground(p.x, p.z) + c.m.scale.x * 0.6; if (p.y < y) { p.y = y; if (c.v.y < -2) for (let i = 0; i < 7; i++) puff(p.x, y, p.z, (Math.random() - 0.5) * 2, 1 + Math.random() * 1.5, Math.random() * 2); c.v.y = Math.abs(c.v.y) * 0.35; c.v.z += 1.2; } if (p.y < -36) c.m.visible = false; }
    for (let i = 0; i < DN; i++) { const k = i * 3; if (dp[k + 1] < -45) continue; dv[k + 1] -= 5 * dt; dp[k] += dv[k] * dt; dp[k + 1] += dv[k + 1] * dt; dp[k + 2] += dv[k + 2] * dt; } dg.attributes.position.needsUpdate = true;

    // camera
    let yaw = 0.06, dist = 17.5, high = 2.5; const onBridge = bridges.some(b => R.x > b[0] - 3 && R.x < b[1] + 3); if (onBridge) { yaw = 0.42; dist = 16; high = 3.4; } if (won) { yaw = 0.1; dist = 24; high = 1; } else if (trip) dist = 22; else if (R.x > FAR + 6) dist = 20; const fight = mode === 'play' && !won && P.st !== 'off' && P.st !== 'gone'; if (fight) dist = Math.max(20, Math.min(32, 14 + Math.abs(P.x - R.x) * 0.9)); /* keep the boss in the picture */
    const v = { yaw, dist, high, ahead: 0, lift: PHONE && mode === 'play' && !fight && !won ? -1.3 : 0, fast: 1 }; /* on a phone Roby stands a little higher, above the thumbs */ if (mode === 'play') adv.view(v, dt); if (flying() && !fight) v.dist = Math.max(v.dist, 17.5 + Math.max(0, Math.abs(gx - R.x) / Math.max(1, cam.aspect * 0.62) - 5) * 0.95 + Math.max(0, gy - R.y - (duo ? 4 : 6)) * (duo ? 1.3 : 0.9)); ({ yaw, dist, high } = v);
    const k1 = first ? 1 : Math.min(1, dt * 1.7 * v.fast); cv.ahead = (cv.ahead || 0) + (v.ahead - (cv.ahead || 0)) * k1; cv.lift = (cv.lift || 0) + (v.lift - (cv.lift || 0)) * k1; cv.yaw += (yaw - cv.yaw) * k1; cv.dist += (dist * Math.max(1, 1.45 / cam.aspect) * (PHONE && cam.aspect > 1.7 ? 0.86 : 1) - cv.dist) * k1; /* everything a little bigger on a small, wide screen */ cv.high = (cv.high ?? high) + (high - (cv.high ?? high)) * k1;
    const ty = mode === 'fall' ? cv.y : R.on || first ? R.y : R.y > cv.y + 4 ? R.y - 4 : R.y < cv.y ? R.y : cv.y; if (mode !== 'fall') cv.y += (ty - cv.y) * (first ? 1 : Math.min(1, dt * (R.y < cv.y ? 5 : 3.2))); cv.look += ((dir ? dir * 2.6 : cv.look) - cv.look) * (first ? 1 : Math.min(1, dt * 1.5));
    if (hidden) { const a = 0.1 + Math.sin(time * 0.16) * 0.4; camPos.set(R.x + Math.sin(a) * 6.6, R.y + 1.2, Math.cos(a) * 6.6); camAt.set(R.x - 1.2, R.y + 1.45, 0); }
    else { let X = mode === 'fall' ? cam.userData.fx ?? R.x : ctl === 'guy' ? R.x * 0.5 + gx * 0.5 : duo && !fight ? R.x * 0.62 + gx * 0.38 + cv.look * 0.6 : R.x + cv.look; cv.boss = (cv.boss || 0) + ((fight ? cl((P.x - R.x) * 0.5, -12, 12) - cv.look : 0) - (cv.boss || 0)) * (first ? 1 : Math.min(1, dt * 2.2)); X += cv.boss + cv.ahead; cam.userData.fx = X; camPos.set(X + Math.sin(cv.yaw) * cv.dist, cv.y + cv.lift + 1.9 + cv.high, Math.cos(cv.yaw) * cv.dist); camAt.set(X, cv.y + cv.lift + 1.9 - (mode === 'fall' ? Math.min(4.5, fell * 5) : 0) + (won ? 6 * cl(won - 0.2, 0, 1) : fight ? cl((P.y + (P.tall || 4) - R.y - 6) * 0.45, 0, 4) : flying() ? cl((gy - R.y - 3) * 0.5, 0, 7) : 0), 0); }
    const kc = first ? 1 : Math.min(1, dt * (hidden ? 3 : 9)); cam.position.lerp(camPos, kc); (cam.userData.at ||= camAt.clone()).lerp(camAt, kc); shake = Math.max(0, shake - dt * 0.55); const sk = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : shake;
    cam.lookAt(cam.userData.at); cam.position.y = Math.max(cam.position.y, (cam.position.x < EDGE ? ground(cam.position.x, cam.position.z) : -99) + 0.6); cam.rotateX(sk * 0.12 * Math.sin(time * 71)); cam.rotateY(sk * 0.1 * Math.sin(time * 57)); first = false; Sound.ear(cam.position.x);
    eyeX = cam.userData.at.x; seeR = 12 + cv.dist * (0.8 + Math.abs(cv.yaw) * 0.5);
    sky.position.copy(cam.position); { const e = sky.userData.earthAt, k = first ? 1 : Math.min(1, dt * 1.5); e.position.lerp(hidden ? gv.set(76, 88, -330) : gv.set(8, 34, -348), k); e.scale.setScalar(e.scale.x + ((hidden ? 1 : 0.7) - e.scale.x) * k); } // rising over the hills while playing sky.userData.earth.rotation.y += dt * 0.006;
    sun.target.position.set(cam.userData.at.x + 0.5, cam.userData.at.y - 2, -2); // move the shadow in whole steps so edges never shimmer
    { const tx = 30 / 2048, L = new T.Matrix4().lookAt(SUN, new T.Vector3(), up3), q = sun.target.position.clone().applyMatrix4(L.clone().invert()); q.x = Math.round(q.x / tx) * tx; q.y = Math.round(q.y / tx) * tx; sun.target.position.copy(q.applyMatrix4(L)); }
    sun.position.copy(sun.target.position).addScaledVector(SUN, 35);
    G.rp.value.set(R.x, 0, 0, R.air ? 0 : 1); G.gp.value.set(guy.root.position.x, 0, guy.root.position.z, 0.4); roby.root.updateMatrixWorld(); roby.root.userData.inv.copy(roby.yaw.matrixWorld).invert();
    // key signs
    { const s = signs[signs.length - 1], c = cages.find(q => !q.free && Math.abs(q.x - R.x) < 8 && Math.abs(q.y - R.y) < 6), out = P.st === 'gone' && Math.abs(R.x - END) < 14; s.cost = c ? 4 : COST; s.left = !c && saved < cages.length; s.at = c ? [c.x, c.y + 3.4] : out ? COST || s.left ? [END, ground(END, 0) + 3.6] : [1e6, 0] : [1e6, 0]; }
    for (const s of signs) { const p = s.p, x = p ? (s === signs[0] ? 0 : p.land ? EDGE - 3 : p.x1 - 1.4) : s.at[0], y = p ? p.y + 3.7 : s.at[1]; const show = mode === 'play' && !won && Math.abs(R.x - x) < (s.need ? 9 : 6) && (!p?.rock || (p.rock.state === 'rest') === (s.html.includes('X'))); s.el.style.opacity = show ? 1 : 0; if (show) { gv.set(x, y, 0).project(cam); s.el.style.transform = `translate(${(gv.x + 1) / 2 * innerWidth}px,${(1 - gv.y) / 2 * innerHeight}px) translate(-50%,-100%)`; if (s.need) { const h = s.left ? `<kbd>←</kbd> <img src="${face}" alt="aliens saved"> ${saved}/${cages.length}` : `<img src="${thumb}" alt="remotes"> ${money}/${s.cost}`; if (s.now !== h) { s.now = h; s.el.innerHTML = h; } } } }
  };
  const render = () => { renderer.info.reset(); flushStamps(); renderer.setRenderTarget(main); renderer.render(scene, cam); post(time); };
  // small pictures for the counters
  const picture = (obj, dist, y = 0) => {
    const s = new T.Scene(), c = new T.PerspectiveCamera(30, 1, 0.1, 20), n = 192; c.position.set(0, y, dist); s.environment = scene.environment; const l = new T.DirectionalLight(0xffffff, 3); l.position.set(-2, 3, 4); s.add(obj, l, new T.AmbientLight(0xffffff, 0.6));
    const rt = new T.WebGLRenderTarget(n, n, { samples: 4 }); renderer.setClearColor(0, 0); renderer.setRenderTarget(rt); renderer.render(s, c); const b = new Uint8Array(n * n * 4); renderer.readRenderTargetPixels(rt, 0, 0, n, n, b); renderer.setClearColor(0, 1); rt.dispose();
    const cvs = document.createElement('canvas'); cvs.width = cvs.height = n; const x = cvs.getContext('2d'), d = x.createImageData(n, n);
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const p = (j * n + i) * 4, q = ((n - 1 - j) * n + i) * 4; for (let k = 0; k < 3; k++) d.data[p + k] = 255 * Math.pow(b[q + k] / 255, 1 / 2.2); d.data[p + 3] = b[q + 3]; } x.putImageData(d, 0, 0); return cvs.toDataURL();
  };
  lap('game'); const pm = M.money(); pm.rotation.set(0.1, -0.35, 0.12); const thumb = picture(pm, 4.6, 0.15); $$('#money img').src = thumb; const face = $$('#saved img').src = picture(M.alien().root, 3.3, 0.78);

  // ---------- keep it smooth: change the resolution to suit the PC ----------
  const dbg = gl.getExtension('WEBGL_debug_renderer_info'), gpuName = dbg ? gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) : 'unknown';
  const tq = gl.getExtension('EXT_disjoint_timer_query_webgl2'), qs = []; let from = 0, capped = 0, bad = 9, badAt = 0, tried = 9, gpu = 0, ft = [], lastT = 0, checked = 0, slow = 0;
  const frame = t => {
    requestAnimationFrame(frame); if (window.PAUSED) { lastT = t; return; } if (PHONE && t - lastT < 10) return; // a 120 Hz phone draws every second picture and stays cool
    const ms = t - lastT; lastT = t; if (ms > 0 && ms < 400) ft.push(ms); if (ft.length > 120) ft.shift();
    let left = Math.min(0.1, ms / 1000); while (left > 0) { update(Math.min(left, 1 / 50)); left -= 1 / 50; }
    let q; if (tq && qs.length < 4) { q = gl.createQuery(); gl.beginQuery(tq.TIME_ELAPSED_EXT, q); }
    render();
    if (q) { gl.endQuery(tq.TIME_ELAPSED_EXT); qs.push(q); }
    if (qs[0] && gl.getQueryParameter(qs[0], gl.QUERY_RESULT_AVAILABLE)) { const v = gl.getQueryParameter(qs[0], gl.QUERY_RESULT) / 1e6; if (!gl.getParameter(tq.GPU_DISJOINT_EXT)) gpu = gpu ? gpu * 0.92 + v * 0.08 : v; gl.deleteQuery(qs.shift()); }
    if (t - checked > 1500 && ft.length > 30) {
      checked = t; const avg = ft.reduce((a, b) => a + b, 0) / ft.length, late = ft.filter(m => m > 21).length / ft.length; let s = scale;
      if (late > 0.1 && !(PHONE && capped)) { s = Math.max(PHONE ? 0.5 : Math.min(0.7, Math.sqrt(1.4e6 / (W * H / scale / scale))), scale * 0.9); slow = -8; if (Math.abs(scale - tried) < 0.02) { bad = scale; badAt = t; } tried = scale; /* a size that was too much twice is left alone for a while */ if (PHONE) { if (!from) from = avg; if (s === scale || s < 0.6) { if (avg > from * 0.92 && avg < 36) { capped = 1; s = 0.9; } } } } /* a phone saving its battery shows 30 pictures a second whatever we do: then keep them sharp */ else if (late < 0.02 && ++slow > 2) { slow = 0; s = Math.min(1, scale * 1.08); if (!PHONE && s >= bad * 0.99 && t - badAt < 90000) s = scale; }
      if (api.auto && Math.abs(s - scale) > 0.01) { scale = s; resize(); ft = []; if (OPT.data.big) { OPT.data.px = W * H; OPT.save(); } }
      $('stats').innerHTML = `${Math.round(1000 / avg)} frames per second<br>${W} × ${H}${gpu ? `<br>${gpu.toFixed(1)} ms of graphics work` : ''}`;
    }
  };
  const api = window.moon = window.game = { kit, adv, hurt, boss, store, auto: true, cages, foes, P, secrets, stones, FAR, END, swap, setForm, setDuo, guyKey, guyFree() { gk = {}; }, get duo() { return duo; }, get ctl() { return ctl; }, get hearts() { return hearts; }, get saved() { return saved; }, set money(v) { money = v; hud(); }, get form() { return form; }, get heat() { return heat; }, set heat(v) { heat = v; }, g: () => [gx, gy], NX, NZ, took, hts, lightOut, get main() { return main; }, sun, setSamples(n) { main.samples = n; main.dispose(); }, R, keys, cam, scene, renderer, plats, items, update, render, attack, start, restart, get mode() { return mode; }, get won() { return won; }, get money() { return money; }, set scale(s) { scale = s; resize(); }, stats: () => ({ fps: +(1000 / (ft.reduce((a, b) => a + b, 0) / ft.length)).toFixed(1), worst: Math.max(...ft), frames: ft.length, late: ft.filter(m => m > 21).length, gpu: +gpu.toFixed(2), W, H, scale: +scale.toFixed(2), dpr: devicePixelRatio, calls: renderer.info.render.calls, tris: renderer.info.render.triangles }) };
  R.y = ground(R.x, 0); R.last = R.x; addEventListener('resize', resize); if (OPT.data.big && !PHONE) { const d = OPT.dots(innerWidth, innerHeight); scale = Math.min(1, Math.max(0.55, Math.sqrt((OPT.data.px || 1.9e6) / (innerWidth * innerHeight * d * d)))); } /* Big TV: begin with the size that was smooth last time */ resize(); lap('ready'); ash.ready([...foes.map(f => f.g.root), ...plats.filter(p => p.rock).map(p => p.rock.root), ...secrets.map(q => q.m), ...adv.dusty, ...(boss.root ? [boss.root] : [])], scene); { const extra = ['water', 'lava'].map(f => { const o = new T.Mesh(pulse.geometry, guy.skins[f]); scene.add(o); return o; }); renderer.setRenderTarget(main); renderer.compile(scene, cam); extra.forEach(o => scene.remove(o)); } /* get every material ready now, so nothing stutters later */ update(1 / 60); render(); gl.finish(); lap('first picture');
  window.HDR?.init(() => { ft = []; bad = 9; });
  $('load').classList.add('off'); $$('#title').hidden = false; requestAnimationFrame(t => { lastT = t; requestAnimationFrame(frame); });
};
setTimeout(() => { try { const t = performance.now(); boot(); window.moon.loadMs = Math.round(performance.now() - t); } catch (e) { document.getElementById('load').textContent = 'The graphics could not start: ' + e.message; throw e; } }, 80);
