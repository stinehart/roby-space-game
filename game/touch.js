// Phones and tablets: on-screen buttons, turned sideways, around the notch. Every button simply presses the same key the PC version uses,
// so the game itself stays one and the same. On a PC with a mouse nothing here switches on. To try it on a PC: add ?touch=1 to the address.
const TOUCH = window.TOUCH = (() => {
  const ask = new URLSearchParams(location.search).get('touch'); try { if (ask) sessionStorage.touch = ask; } catch { }
  let forced = ask; try { forced = sessionStorage.touch; } catch { }
  const on = forced ? forced === '1' : matchMedia('(hover:none) and (pointer:coarse)').matches; if (!on) return { on };
  const root = document.documentElement, ua = navigator.userAgent, iOS = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1), alone = navigator.standalone || matchMedia('(display-mode:fullscreen),(display-mode:standalone)').matches;
  root.classList.add('touch'); try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch { } // iPhone: sound even when the ring switch is off

  const svg = (d, more = '') => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d ? `<path d="${d}"/>` : ''}${more}</svg>`;
  const ICON = {
    left: svg('M14.500 5l-7 7 7 7'), right: svg('M9.500 5l7 7-7 7'), up: svg('M5 14.500l7-7 7 7'), down: svg('M5 9.500l7 7 7-7'),
    jump: svg('M12 16V4M6.500 9.500L12 4l5.500 5.500M6 20.500h12'), laser: svg('M2.500 12h10M17.500 12h4M15.500 7.500l2.500-2.500M15.500 16.500l2.500 2.500M13.500 5.500V3M13.500 21v-2.500'),
    punch: svg('M5.500 11.500V8.800a1.700 1.700 0 0 1 3.400 0V7.200a1.700 1.700 0 0 1 3.400 0v.4a1.700 1.700 0 0 1 3.400 0v1a1.600 1.600 0 0 1 3.200 0v5.400a6 6 0 0 1-6 6h-1.900a5.500 5.500 0 0 1-5.500-5.500v-1.500a1.800 1.800 0 0 1 1.800-1.800h4.400'), flip: svg('M19.500 12a7.500 7.500 0 1 1-2.600-5.700M17.500 2v4.800h-4.800'),
    swap: svg('M4 8.500h15l-4-4M20 15.500H5l4 4'), hat: svg('M5.500 17C6 10.500 9.500 6 17 5c-1.200 3-.6 7.500 1.500 12M3.500 17h17v3h-17z', '<circle cx="18" cy="4.700" r="1.700" fill="currentColor"/>'),
    drop: svg('M12 3c3.500 4.500 6 7.500 6 11a6 6 0 0 1-12 0c0-3.500 2.500-6.500 6-11z'), fire: svg('M12 21c-4 0-6.500-2.600-6.500-6 0-4 3.500-5.500 4-10 3 1.500 4 4 4 6 1-.5 1.500-1.500 1.700-2.500 2 2 3.300 4 3.300 6.500 0 3.400-2.500 6-6.500 6z'),
    sound: svg('M4 9.500v5h3.500L12 19V5L7.500 9.500zM15.500 9a4.500 4.500 0 0 1 0 6M18.500 6.500a8.500 8.500 0 0 1 0 11'), quiet: svg('M4 9.500v5h3.500L12 19V5L7.500 9.500zM16 9.500l5 5M21 9.500l-5 5'),
    play: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.500v15a1 1 0 0 0 1.500.9l12-7.500a1 1 0 0 0 0-1.800l-12-7.500A1 1 0 0 0 7 4.500z"/></svg>', tap: svg('M9 12V5.500a1.700 1.700 0 0 1 3.400 0V11l4.700 1a2.300 2.300 0 0 1 1.900 2.500l-.5 3.500a3.500 3.500 0 0 1-3.500 3h-2.700a4 4 0 0 1-3.200-1.600L5.500 14.900a1.500 1.500 0 0 1 2.300-2zM5.500 5.500a5.200 5.200 0 0 1 10.400 0'),
    share: svg('M12 15V3M8 6.500L12 3l4 3.500M7 10.500H5.500v10h13v-10H17'),
  };
  const css = document.createElement('style'); css.textContent = `:root{--u:min(1vmin,6.200px);--sl:env(safe-area-inset-left,0px);--sr:env(safe-area-inset-right,0px);--sb:env(safe-area-inset-bottom,0px);--st:env(safe-area-inset-top,0px)}
.touch,.touch body{position:fixed;inset:0;width:100%;height:100%;overflow:hidden;overscroll-behavior:none;touch-action:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent;-webkit-text-size-adjust:100%}
.touch #keys,.touch #keys2,.touch #stats,.touch #tv{display:none!important}.touch button:focus-visible{outline:none}
.touch #hud{padding:calc(2.4vmin + var(--st)) calc(2.4vmin + var(--sr)) 0 calc(3vmin + var(--sl))}.touch #counts{right:calc(3vmin + var(--sr));top:calc(2vmin + var(--st))}.touch #hearts svg{width:min(10vmin,58px)}.touch #counts{font-size:min(8vmin,56px)}.touch #counts img{width:min(12vmin,90px)}
.touch #boss{top:calc(3vmin + var(--st));gap:1vmin}.touch #boss b{width:min(10vmin,64px)}.touch #boss i{width:min(11.500vmin,78px);height:min(5vmin,32px)}.touch #hat{top:calc(16vmin + var(--st));font-size:min(5.500vmin,40px)}
.touch #signs div{font-size:min(8.500vmin,58px)}.touch kbd svg{width:1.25em;height:1.25em}.touch #skip,.touch #next,.touch .skip{pointer-events:auto;right:calc(3vmin + var(--sr))!important;top:calc(3vmin + var(--st))!important;font-size:min(6vmin,40px)!important;opacity:1!important;padding:.35em;margin:-.35em;z-index:3;display:flex;align-items:center;gap:.4em}
.touch #press{inset:20vmin 0 auto}.touch .screen button,.touch #on,.touch #end button,.touch #credits button{font-size:min(9.500vmin,64px)}
#tc{position:fixed;inset:0;z-index:4;pointer-events:none;opacity:0;transition:opacity .25s}#tc.on{opacity:1}#tc.on .hit{pointer-events:auto}
#tc .hit{position:absolute;touch-action:none}#pad{left:0;bottom:0;width:calc(var(--sl) + 58*var(--u));height:62%}
.tb{position:absolute;display:grid;place-items:center;width:calc(var(--s)*var(--u));height:calc(var(--s)*var(--u));border-radius:50%;color:#fff;background:#0b143070;border:calc(.55*var(--u)) solid #ffffffb0;box-shadow:0 calc(.6*var(--u)) calc(2*var(--u)) #0007;transition:transform .07s,background .07s}.tb svg{width:62%;height:62%;filter:drop-shadow(0 1px 2px #0008)}
.tb.down{transform:scale(.9);background:#fffffff0;color:#0a1430}.tb.down svg{filter:none}.tb.main{color:#0a1020;background:#ffd21fe8;border-color:#fff}.tb.main svg{filter:none}.tb.main.down{background:#fff}
.tb.hit:after{content:"";position:absolute;inset:calc(-2*var(--u));border-radius:50%}
#pad .tb{--s:22}#pL{left:calc(var(--sl) + 4*var(--u));bottom:calc(var(--sb) + 5*var(--u))}#pR{left:calc(var(--sl) + 30*var(--u));bottom:calc(var(--sb) + 5*var(--u))}#pU,#pD{left:calc(var(--sl) + 19*var(--u));display:none}#pU{bottom:calc(var(--sb) + 36*var(--u))}#pD{bottom:calc(var(--sb) + 3*var(--u))}
.fly #pad .tb{--s:18;display:grid}.fly #pL{bottom:calc(var(--sb) + 19.500*var(--u));left:calc(var(--sl) + 3*var(--u))}.fly #pR{bottom:calc(var(--sb) + 19.500*var(--u));left:calc(var(--sl) + 35*var(--u))}
#bJ{--s:27;right:calc(var(--sr) + 4*var(--u));bottom:calc(var(--sb) + 4*var(--u))}#bX{--s:19;right:calc(var(--sr) + 35*var(--u));bottom:calc(var(--sb) + 3.500*var(--u))}#bB{--s:19;right:calc(var(--sr) + 29.500*var(--u));bottom:calc(var(--sb) + 26*var(--u))}#bF{--s:19;right:calc(var(--sr) + 6*var(--u));bottom:calc(var(--sb) + 35*var(--u))}
#bA{--s:14.500;right:calc(var(--sr) + 58*var(--u));bottom:calc(var(--sb) + 3.500*var(--u))}#bH{--s:14.500;right:calc(var(--sr) + 75.500*var(--u));bottom:calc(var(--sb) + 3.500*var(--u))}#bM{--s:11;left:calc(var(--sl) + 3.500*var(--u));top:calc(var(--st) + 15*var(--u));border-width:calc(.35*var(--u))}
#b1,#b2{--s:21;display:none}#b1{right:calc(var(--sr) + 5*var(--u));bottom:calc(var(--sb) + 5*var(--u));color:#8fdcff}#b2{right:calc(var(--sr) + 30*var(--u));bottom:calc(var(--sb) + 5*var(--u));color:#ffb05a}.fly #b1,.fly #b2{display:grid}.fly #bJ,.fly #bX,.fly #bB,.fly #bF,.fly #bH{display:none}.fly #bA{--s:17}#bH.used{display:none}#b1.set{background:#1c8ad8}#b2.set{background:#d8541c}#b1.set,#b2.set{color:#fff}
#turn{position:fixed;inset:0;z-index:90;display:none;place-content:center;justify-items:center;gap:7vmin;background:radial-gradient(circle at 50% 40%,#17408f,#050a1c 70%);color:#fff;font:700 9vmin/1.1 Fredoka,"Trebuchet MS",sans-serif;text-align:center}#turn.on{display:grid}#turn svg{width:46vmin;height:46vmin;animation:turn 2.4s ease-in-out infinite}@keyframes turn{0%,20%{transform:none}55%,85%{transform:rotate(90deg)}100%{transform:rotate(90deg);opacity:0}}
#home{position:fixed;left:calc(3vmin + var(--sl));top:calc(3vmin + var(--st));z-index:3;display:flex;align-items:center;gap:.4em;font:700 min(4.600vmin,26px)/1 Fredoka,sans-serif;color:#fff;opacity:.85;pointer-events:none}#home svg{width:1.5em;height:1.5em}
@media(prefers-reduced-motion:reduce){#turn svg{animation:none;transform:rotate(90deg)}}`; document.head.append(css);

  const send = (type, key) => dispatchEvent(new KeyboardEvent(type, { key, bubbles: true, cancelable: true })), tapKey = k => { send('keydown', k); send('keyup', k); };
  document.body.insertAdjacentHTML('beforeend', `<div id="tc"><div id="pad" class="hit"><i id="pU" class="tb">${ICON.up}</i><i id="pL" class="tb">${ICON.left}</i><i id="pR" class="tb">${ICON.right}</i><i id="pD" class="tb">${ICON.down}</i></div>${[['bJ', 'j', 'jump', 'Jump', ' main'], ['bX', 'x', 'laser', 'Laser'], ['bB', 'b', 'punch', 'Punch'], ['bF', 'f', 'flip', 'Flip'], ['bA', 'a', 'swap', 'Switch'], ['bH', ' ', 'hat', 'Elf hat'], ['bM', 'm', 'sound', 'Sound'], ['b1', '1', 'drop', 'Water'], ['b2', '2', 'fire', 'Lava']].map(([id, k, i, name, c = '']) => `<div id="${id}" class="tb hit${c}" role="button" aria-label="${name}" data-k="${k}">${ICON[i]}</div>`).join('')}</div>
<div id="turn"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.400" stroke-linejoin="round" aria-hidden="true"><rect x="7" y="2.500" width="10" height="19" rx="2.200" fill="#0a1430"/><path d="M10.500 5h3" stroke-linecap="round"/></svg>Turn your phone</div>`);
  const $ = id => document.getElementById(id), tc = $('tc'), pad = $('pad');

  // ---------- buttons ----------
  for (const b of tc.querySelectorAll('[data-k]')) { const k = b.dataset.k; let id = null; const up = e => { if (e.pointerId !== id) return; id = null; b.classList.remove('down'); send('keyup', k); };
    b.addEventListener('pointerdown', e => { e.preventDefault(); if (id !== null) return; id = e.pointerId; try { b.setPointerCapture(id); } catch { } b.classList.add('down'); send('keydown', k); if (k === 'm') { b.quiet = !b.quiet; b.innerHTML = b.quiet ? ICON.quiet : ICON.sound; } });
    for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) b.addEventListener(n, up); }
  // ---------- the arrows: the thumb may slide from one to the other without letting go ----------
  const held = {}, arrows = { ArrowLeft: $('pL'), ArrowRight: $('pR'), ArrowUp: $('pU'), ArrowDown: $('pD') }; let thumb = null, fly = false;
  const hold = want => { for (const k in arrows) { const w = !!want[k]; if (w === !!held[k]) continue; held[k] = w; arrows[k].classList.toggle('down', w); send(w ? 'keydown' : 'keyup', k); } };
  const steer = e => { const l = $('pL').getBoundingClientRect(), r = $('pR').getBoundingClientRect(), cx = (l.left + r.right) / 2, cy = (l.top + l.bottom) / 2, x = e.clientX - cx, y = e.clientY - cy; if (!fly) { hold({ ArrowLeft: x < 0, ArrowRight: x >= 0 }); return; } if (Math.hypot(x, y) < l.width * 0.3) { hold({}); return; } const a = Math.abs(x), b = Math.abs(y); hold({ ArrowLeft: x < 0 && a > b * 0.42, ArrowRight: x > 0 && a > b * 0.42, ArrowUp: y < 0 && b > a * 0.42, ArrowDown: y > 0 && b > a * 0.42 }); };
  pad.addEventListener('pointerdown', e => { e.preventDefault(); if (thumb !== null) return; thumb = e.pointerId; try { pad.setPointerCapture(thumb); } catch { } steer(e); }); pad.addEventListener('pointermove', e => { if (e.pointerId === thumb) steer(e); });
  for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) pad.addEventListener(n, e => { if (e.pointerId === thumb) { thumb = null; hold({}); } });
  const letGo = () => { thumb = null; hold({}); }; addEventListener('blur', () => { for (const k in held) held[k] = false; letGo(); });

  // ---------- words like "J" become pictures ----------
  const KEYS = { J: 'jump', X: 'laser', B: 'punch', F: 'flip', A: 'swap', '→': 'right', '←': 'left', '↑': 'up', '↓': 'down', 1: 'drop', 2: 'fire', Space: 'hat' };
  const dress = n => { if (n.nodeType !== 1) return; for (const k of n.matches('kbd') ? [n] : n.querySelectorAll('kbd')) { const w = k.textContent.trim(); if (!KEYS[w]) continue; k.innerHTML = w !== 'J' ? ICON[KEYS[w]] : k.closest('#press') ? ICON.tap : k.closest('button,#next,#skip,.skip') ? ICON.play : ICON.jump; } };
  new MutationObserver(l => l.forEach(m => m.addedNodes.forEach(dress))).observe(document.body, { childList: true, subtree: true }); addEventListener('DOMContentLoaded', () => dress(document.body)); dress(document.body);
  // "Next" is a button here, and the big "jump, jump, jump" of the ending takes a tap anywhere
  addEventListener('click', e => { if (e.target.closest?.('#next,#skip,.skip')) tapKey('j'); else { const p = $('press'); if (p && !p.hidden) tapKey('j'); } });

  // ---------- sideways, full screen, sound, no zooming ----------
  const wide = () => { const tall = innerHeight > innerWidth * 1.05; if (tall === !!window.PAUSED) return; window.PAUSED = tall; $('turn').classList.toggle('on', tall); if (tall) letGo(); try { Sound.pause(tall); } catch { } }; addEventListener('resize', wide); wide();
  addEventListener('orientationchange', () => { for (const ms of [120, 450]) setTimeout(() => dispatchEvent(new Event('resize')), ms); });
  let lock = null; const wake = async () => { try { if (!lock || lock.released) lock = await navigator.wakeLock?.request('screen'); } catch { } }; // the screen stays on while playing
  const first = () => { if (window.PAUSED) return; try { if (Sound.state.on !== 'running') Sound.start(); } catch { } wake(); if (/Android/.test(ua) && !alone && !document.fullscreenElement) root.requestFullscreen?.({ navigationUI: 'hide' }).then(() => screen.orientation?.lock?.('landscape')).catch(() => { }); };
  addEventListener('touchend', first); addEventListener('click', first); document.addEventListener('touchmove', e => e.preventDefault(), { passive: false }); for (const n of ['gesturestart', 'dblclick', 'contextmenu']) document.addEventListener(n, e => e.preventDefault());
  if (iOS && !alone && $('on')) { const h = document.createElement('div'); h.id = 'home'; h.innerHTML = ICON.share + ' Add to Home Screen'; document.body.append(h); setInterval(() => { h.hidden = $('on').hidden; h.style.display = h.hidden ? 'none' : ''; }, 300); } // the way to a full screen on an iPhone

  // ---------- show the buttons only while playing; a real keyboard hides them ----------
  let typed = false; addEventListener('keydown', e => { if (e.isTrusted) typed = true; }, true); addEventListener('touchstart', () => { typed = false; }, { passive: true });
  setInterval(() => { const g = window.game; tc.classList.toggle('on', !!g && g.mode === 'play' && !g.won && !typed); if (!g) return; const f = g.ctl === 'guy'; if (f !== fly) { fly = f; tc.classList.toggle('fly', f); letGo(); } $('bH').classList.toggle('used', !!g.R.hatUsed); $('b1').classList.toggle('set', g.form === 'water'); $('b2').classList.toggle('set', g.form === 'lava'); }, 80);
  return { on, iOS, alone, ICON };
})();
