// نکته‌ها و جای خوندن هر کسی، فقط توی مرورگر خودش. هیچ‌چیز از دستگاه خواننده بیرون نمی‌ره.
window.STORE = (() => {
  const get = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d } catch (e) { return d } };
  const set = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true } catch (e) { return false } };
  // هر نکته: { id, n: جزوه, c: رنگ ۱ تا ۴, t: یادداشت, at: زمان, parts: [{ b: شماره‌ی خط, s, e, q: خود متن }] }
  const good = h => h && typeof h.id === 'string' && /^[a-z-]+$/.test(h.n) && Array.isArray(h.parts) && h.parts.length && h.parts.every(p => Number.isInteger(p.b) && Number.isInteger(p.s) && Number.isInteger(p.e) && typeof p.q === 'string');
  const all = () => { const a = get('jozve-notes', []); return Array.isArray(a) ? a.filter(good) : [] };
  const fa = s => String(s).replace(/\d/g, d => '۰۱۲۳۴۵۶۷۸۹'[d]);
  // برای جست‌وجو: ی و ک عربی، نیم‌فاصله، اعراب و رقم‌ها یکی بشن؛ طول متن عوض نمی‌شه تا جای کلمه‌ها درست بمونه
  const plain = s => String(s).toLowerCase().replace(/[يى]/g, 'ی').replace(/ك/g, 'ک').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ؤ/g, 'و').replace(/\u200c/g, ' ').replace(/[٠-٩]/g, d => '۰۱۲۳۴۵۶۷۸۹'[d.charCodeAt() - 1632]).replace(/\d/g, d => '۰۱۲۳۴۵۶۷۸۹'[d]);
  const LINES = 'h2, h3, li, p, dt, dd';
  const lines = sheet => [...sheet.querySelectorAll(LINES)].filter(e => !e.closest('[aria-hidden], figure') && !e.querySelector(LINES) && e.textContent.trim());
  return { LINES, get, set, all, good, save: a => set('jozve-notes', a), fa, plain, lines };
})();
