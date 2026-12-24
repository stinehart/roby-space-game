// Remembers the whole game: where the player is, the remotes, and who is saved on each planet. (Autosave is suggested.)
const Save = (() => {
  const KEY = 'steven-spacex', fresh = () => ({ at: 'opening', money: 0, planets: {} });
  let data = fresh();
  try { data = Object.assign(fresh(), JSON.parse(localStorage.getItem(KEY)) || {}); } catch { }
  const write = () => { try { localStorage.setItem(KEY, JSON.stringify(data)); } catch { } };
  let going = false;
  return {
    get data() { return data; }, write,
    clear() { data = fresh(); write(); },
    go(page) { if (going) return; going = true; data.at = page.replace('.html', ''); write();
      const f = document.createElement('div'); f.style.cssText = 'position:fixed;inset:0;background:#000;opacity:0;transition:opacity .6s;z-index:99'; document.body.append(f); void f.offsetWidth; f.style.opacity = 1;
      setTimeout(() => { location.href = page; }, 700); },
  };
})();
