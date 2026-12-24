// HDR: the same picture as always, but the sun, lasers, fire and stars are drawn brighter than normal white. Only for a screen with HDR switched on.
// How: the game draws with WebGL, which has no HDR. Its last step writes the picture divided by M; a WebGPU canvas on top multiplies it back and may go past white.
// Phones and screens without HDR never start any of this: they keep the normal picture.
const HDR = window.HDR = (() => {
  // the next planet opens in HDR too; the opening and the ending are still the normal ones
  { const here = '../game-hdr/', go = Save.go; Save.go = page => { const n = page.replace('.html', ''); go(['moon', 'mars', 'mercury', 'pluto'].includes(n) ? here + page + location.search : page); Save.data.at = n; Save.write(); }; }
  const mq = matchMedia('(dynamic-range: high)'), force = new URLSearchParams(location.search).get('hdr'), PEAK = 6, M = 1.055 * PEAK ** (1 / 2.4);
  let gpu = null, live = false, failed = '', busy = false, tex = null, group, told = () => { };
  const wanted = () => force !== '0' && !window.TOUCH?.on && (mq.matches || force === '1') && OPT.data.hdr !== false;
  const CODE = `@group(0) @binding(0) var t:texture_2d<f32>;
@vertex fn vs(@builtin(vertex_index) i:u32)->@builtin(position) vec4f{return vec4f(f32((i<<1u)&2u)*2.-1.,f32(i&2u)*2.-1.,0.,1.);}
@fragment fn fs(@builtin(position) p:vec4f)->@location(0) vec4f{return vec4f(textureLoad(t,vec2i(p.xy),0).rgb*${M.toFixed(5)},1.);}`;
  const set = v => { if (v === live) return; live = v; if (gpu) { gpu.c.hidden = !v; gpu.from.style.visibility = v ? 'hidden' : ''; } told(v); };
  const init = async () => {
    if (gpu || failed || busy || !wanted()) return; busy = true;
    try {
      const ad = await navigator.gpu?.requestAdapter({ powerPreference: 'high-performance' }); if (!ad) throw new Error('no WebGPU');
      const dev = await ad.requestDevice(), from = document.getElementById('c'), c = document.createElement('canvas'); c.id = 'h'; c.hidden = true; from.after(c);
      const x = c.getContext('webgpu'); x.configure({ device: dev, format: 'rgba16float', toneMapping: { mode: 'extended' }, alphaMode: 'opaque' });
      if (x.getConfiguration && x.getConfiguration().toneMapping?.mode !== 'extended') throw new Error('no extended range');
      const mod = dev.createShaderModule({ code: CODE }), pipe = await dev.createRenderPipelineAsync({ layout: 'auto', vertex: { module: mod, entryPoint: 'vs' }, fragment: { module: mod, entryPoint: 'fs', targets: [{ format: 'rgba16float' }] } });
      dev.lost.then(() => { failed = 'lost'; set(false); }); gpu = { dev, c, x, pipe, from }; set(wanted());
    } catch (e) { failed = e.message; }
    busy = false;
  };
  // H switches between HDR and the normal picture, so the two can be compared; a small label says which one it is
  const tag = document.createElement('div'); tag.style.cssText = 'position:fixed;left:50%;top:16vmin;transform:translateX(-50%);z-index:7;padding:.3em .8em;border-radius:.5em;background:#050a1ce0;color:#fff;font:700 max(18px,3.4vmin) Fredoka,sans-serif;text-align:center;pointer-events:none;transition:opacity .4s'; let hide = 0;
  const label = () => { if (window.TOUCH?.on) return; const on = mq.matches || force === '1'; tag.textContent = failed ? 'This browser cannot show HDR' : !on ? 'HDR is off. Windows: Settings, Display, pick the TV, turn on HDR' : live ? 'HDR (H: normal)' : 'Normal (H: HDR)'; tag.style.opacity = 1; if (!tag.isConnected) document.body.append(tag); clearTimeout(hide); hide = setTimeout(() => { tag.style.opacity = 0; }, on ? 3500 : 9000); };
  addEventListener('keydown', e => { if (e.key.toLowerCase() !== 'h' || e.repeat || e.ctrlKey) return; OPT.data.hdr = OPT.data.hdr === false; check(); label(); });
  const check = () => { if (gpu) set(!failed && wanted()); else init(); }; mq.addEventListener('change', () => { check(); setTimeout(label, 600); });
  return { init: async f => { told = f; await init(); label(); }, check, get live() { return live; }, get can() { return !failed && !window.TOUCH?.on && (mq.matches || force === '1'); }, get why() { return failed; }, M, PEAK,
    // right after the game has drawn its picture
    show() {
      if (!live) return; const { dev, c, x, pipe, from } = gpu, w = from.width, h = from.height;
      if (c.width !== w || c.height !== h || !tex) { c.width = w; c.height = h; tex?.destroy(); tex = dev.createTexture({ size: [w, h], format: 'rgba16float', usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST | GPUTextureUsage.RENDER_ATTACHMENT }); group = dev.createBindGroup({ layout: pipe.getBindGroupLayout(0), entries: [{ binding: 0, resource: tex.createView() }] }); }
      dev.queue.copyExternalImageToTexture({ source: from }, { texture: tex }, [w, h]);
      const e = dev.createCommandEncoder(), p = e.beginRenderPass({ colorAttachments: [{ view: x.getCurrentTexture().createView(), loadOp: 'clear', storeOp: 'store', clearValue: [0, 0, 0, 1] }] });
      p.setPipeline(pipe); p.setBindGroup(0, group); p.draw(3); p.end(); dev.queue.submit([e.finish()]);
    } };
})();
