// The credits, rolled after "The End", and the 721 Studios logo. Change names here.
const Credits = (() => {
  const LINES = [
    ['Written and created by', 'Stephen', 'star'],
    ['Art and Technical Director', 'Brian Stinehart'],
    ['Produced by', 'Brian Stinehart and 721 Studios'],
    ['logo'],
    ['Built with', 'Claude Opus 5.6 by Anthropic'],
  ];
  const SMALL = [['Orchestra recordings', 'Sonatina Symphonic Orchestra by Mattias Westlund'], ['Drums and cymbals', 'VSCO 2 by Versilian Studios'], ['Voices made with', 'Kokoro']]; // thanks for sounds that ask for a credit: [what, who]

  // 7, 2 and a rocket for the 1, with a pearl on its tip and an orbit around them all
  const LOGO = `<svg class="logo721" viewBox="0 0 860 590" role="img" aria-label="721 Studios"><defs>
<linearGradient id="L7a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".46" stop-color="#c3d0e6"/><stop offset=".5" stop-color="#5d6f94"/><stop offset=".62" stop-color="#a9b9d6"/><stop offset="1" stop-color="#f4f8ff"/></linearGradient>
<linearGradient id="L7b" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8d9bb8"/><stop offset=".3" stop-color="#fff"/><stop offset=".62" stop-color="#dfe7f5"/><stop offset="1" stop-color="#66769a"/></linearGradient>
<linearGradient id="L7r" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8f0f1c"/><stop offset=".4" stop-color="#ff4a4f"/><stop offset="1" stop-color="#a01222"/></linearGradient>
<linearGradient id="L7o" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffb21f" stop-opacity="0"/><stop offset=".35" stop-color="#ffb21f"/><stop offset=".8" stop-color="#fff2b8"/><stop offset="1" stop-color="#ffd21f"/></linearGradient>
<linearGradient id="L7f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".25" stop-color="#ffe27a"/><stop offset=".6" stop-color="#ff7a1a"/><stop offset="1" stop-color="#ff3a10" stop-opacity="0"/></linearGradient>
<radialGradient id="L7p" cx=".36" cy=".3" r=".75"><stop offset="0" stop-color="#fff"/><stop offset=".35" stop-color="#f3e6f4"/><stop offset=".7" stop-color="#9fb4d8"/><stop offset="1" stop-color="#3c4a6c"/></radialGradient>
<radialGradient id="L7g"><stop offset="0" stop-color="#2b62ff" stop-opacity=".5"/><stop offset="1" stop-color="#2b62ff" stop-opacity="0"/></radialGradient></defs>
<ellipse cx="430" cy="235" rx="420" ry="230" fill="url(#L7g)"/>
<path d="M58 300A385 92 -13 0 1 800 150" transform="translate(0 -14)" fill="none" stroke="url(#L7o)" stroke-width="7" opacity=".55"/>
<path d="M150 96H362V146L262 372H198L296 152H150Z" fill="url(#L7a)"/>
<path d="M394 176C394 122 434 90 488 90S582 124 582 174C582 214 560 240 528 268L468 318H584V372H388V322L488 232C510 212 522 198 522 178C522 158 508 145 488 145S453 158 453 180V186H394Z" fill="url(#L7a)"/>
<path d="M668 372C660 410 668 440 680 474C692 440 700 410 692 372Z" fill="url(#L7f)"/>
<path d="M646 268C614 292 606 330 610 384L650 352ZM714 268C746 292 754 330 750 384L710 352Z" fill="url(#L7r)"/>
<path d="M680 52C712 96 724 146 724 206C724 268 718 322 706 366H654C642 322 636 268 636 206C636 146 648 96 680 52Z" fill="url(#L7b)"/>
<path d="M649 118C661 108 699 108 711 118L714 130C696 121 664 121 646 130Z" fill="url(#L7r)"/>
<path d="M641 292C664 302 696 302 719 292L717 306C696 315 664 315 643 306Z" fill="url(#L7r)"/>
<circle cx="680" cy="184" r="25" fill="#1b2338"/><circle cx="680" cy="184" r="17" fill="#2f7dff"/><path d="M668 180A13 13 0 0 1 682 170" stroke="#d6e8ff" stroke-width="5" fill="none" stroke-linecap="round"/>
<circle cx="680" cy="42" r="17" fill="url(#L7p)"/>
<path d="M58 286A385 92 -13 0 0 800 136" transform="translate(0 14)" fill="none" stroke="url(#L7o)" stroke-width="10"/>
<circle cx="800" cy="152" r="15" fill="url(#L7p)"/>
<text x="430" y="560" text-anchor="middle" textLength="560" font-family="'Titan One',Impact,sans-serif" font-size="78" fill="url(#L7a)">STUDIOS</text></svg>`;

  const CSS = `#credits{position:fixed;inset:0;z-index:8;overflow:hidden;background:radial-gradient(120% 90% at 50% 110%,#13204a 0,#050814 55%,#000 100%);color:#fff;text-align:center;opacity:0;transition:opacity 1.2s}#credits.on{opacity:1}
#credits canvas{position:absolute;inset:0;width:100%;height:100%}#roll{position:absolute;left:0;right:0;top:100%;will-change:transform}
#roll section{margin:0 auto 19vmin;padding:0 4vmin}#roll small{display:block;font:600 clamp(20px,4.200vmin,52px)/1.3 Fredoka,"Trebuchet MS",sans-serif;color:#9fc0ff}#roll b{display:block;margin-top:.12em;font:400 clamp(34px,8.400vmin,108px)/1.1 "Titan One",Impact,sans-serif;text-wrap:balance;text-shadow:0 .06em .3em #000}
#roll .star b{color:#ffd21f;font-size:clamp(44px,12vmin,150px)}.logo721{display:block;width:min(86vw,96vmin);height:auto;margin:0 auto;filter:drop-shadow(0 1vmin 4vmin rgba(40,90,255,.45))}
#roll .thanks small{font-size:clamp(17px,2.900vmin,36px)}#roll .thanks b{font:600 clamp(20px,3.600vmin,44px)/1.3 Fredoka,sans-serif;margin-bottom:.7em}
#credits button{position:absolute;left:50%;bottom:9vmin;transform:translateX(-50%);z-index:2}#credits .skip{display:flex;align-items:center;gap:.4em;position:absolute;right:2.4vmin;top:2vmin;font-size:clamp(16px,2.600vmin,30px);opacity:.75}`;

  let el, t = 0, roll, h = 0, done = null, over = false, stars = [], g;
  const LEN = 34; // seconds from the first name to the last
  const show = onDone => {
    if (el) return; done = onDone; const st = document.createElement('style'); st.textContent = CSS; document.head.append(st);
    el = document.createElement('div'); el.id = 'credits'; const sec = l => l[0] === 'logo' ? `<section style="margin-bottom:34vmin">${LOGO}</section>` : `<section class="${l[2] || ''}"><small>${l[0]}</small><b>${l[1]}</b></section>`;
    el.innerHTML = `<canvas></canvas><div id="roll">${LINES.map(sec).join('')}${SMALL.length ? `<section class="thanks">${SMALL.map(s => `<small>${s[0]}</small><b>${s[1]}</b>`).join('')}</section>` : ''}</div><div class="skip"><kbd>J</kbd> Next</div><button hidden><kbd>J</kbd> Again</button>`;
    document.body.append(el); roll = el.querySelector('#roll'); el.querySelector('button').onclick = finish; const c = el.querySelector('canvas'); g = c.getContext('2d');
    const size = () => { c.width = innerWidth; c.height = innerHeight; h = roll.offsetHeight; }; addEventListener('resize', size); size(); document.fonts?.ready.then(size);
    let s = 7; const r = () => (s = s * 16807 % 2147483647) / 2147483647; stars = Array.from({ length: 170 }, () => [r(), r(), 0.4 + r() * 1.7, r() * 6.3]);
    requestAnimationFrame(() => el.classList.add('on')); let last = 0; const f = q => { if (!el) return; requestAnimationFrame(f); const dt = Math.min(0.05, (q - last) / 1000); last = q; if (!api.hold && !window.PAUSED) step(dt); }; requestAnimationFrame(q => { last = q; requestAnimationFrame(f); });
  };
  const step = dt => {
    t += dt; const H = innerHeight, u = Math.min(1, t / LEN), end = H * 0.5 + h; // the last block stops above the button
    roll.style.transform = `translate3d(0,${-u * end}px,0)`; const { width: W, height: K } = g.canvas; g.clearRect(0, 0, W, K); g.fillStyle = '#fff';
    for (const [x, y, z, p] of stars) { g.globalAlpha = 0.35 + 0.4 * Math.sin(t * 1.3 + p) ** 2; g.beginPath(); g.arc(x * W, ((y - t * z * 0.004) % 1 + 1) % 1 * K, z * K / 900, 0, 7); g.fill(); }
    if (u >= 1 && !over) { over = true; el.querySelector('button').hidden = false; el.querySelector('.skip').style.display = 'none'; }
  };
  const finish = () => { const d = done; done = null; d?.(); };
  const next = () => { if (!el) return false; if (over) finish(); else t = Math.min(LEN, t + 5); return true; };
  const api = { show, next, step, LOGO, LINES, SMALL, LEN, hold: false, get t() { return t; }, set t(v) { t = v; }, get over() { return over; } };
  return api;
})();
