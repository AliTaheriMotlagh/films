// قفسه‌ی جزوه‌ها: فهرست، جست‌وجو توی متن همه‌شون، و جایی که هر کسی تا حالا خونده
{
  const $ = s => document.querySelector(s), { fa, plain } = STORE, esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt() + ';');
  const shelf = () => {
    const went = STORE.get('jozve-last', {}) || {}, picked = STORE.all();
    $('#jozve ol').innerHTML = JOZVE.map(n => {
      const p = Math.min(100, +went[n.id]?.p || 0), q = picked.filter(h => h.n === n.id).length, t = [p > 6 && (p > 95 ? 'خوندیش' : fa(p) + '٪ خوندی'), q && fa(q) + ' نکته'].filter(Boolean).join('، ');
      return `
    <li><a href="${esc(n.id)}.html"><b>${esc(n.title)}</b> <span>${t ? `<small class="went" style="--p:${p}%">${t}</small>` : esc(n.about)}</span></a></li>`;
    }).join('');
    const b = $('#picked'); b.hidden = !picked.length; b.textContent = `نکته‌های من (${fa(picked.length)})`; if (picked.length) b.href = `${picked[picked.length - 1].n}.html#nokte`;
  };
  shelf(); addEventListener('pageshow', e => { if (e.persisted) shelf() });   // برگشتن از جزوه با دکمه‌ی مرورگر

  // جست‌وجو: متن جزوه‌ها فقط وقتی کسی بخواد بگرده گرفته می‌شه
  const find = $('#find'), found = $('.found'); let books;
  const load = () => books ||= Promise.all(JOZVE.map(async n => {
    const d = new DOMParser().parseFromString(await (await fetch(`${n.id}.html`)).text(), 'text/html'); let h = '';
    return STORE.lines(d.querySelector('.sheet')).map((e, b) => { const t = e.textContent.trim(); if (/^H/.test(e.tagName)) h = t; return { n, b, t, h, k: plain(t) } });
  })).then(a => a.flat()).catch(e => { books = null; throw e });
  let ask = 0;
  const search = async () => {
    const mine = ++ask, words = plain(find.value).trim().split(/\s+/).filter(w => w.length > 1); if (!words.length) { found.innerHTML = ''; return }
    let hits; try { hits = (await load()).filter(l => words.every(w => l.k.includes(w))) } catch (e) { if (mine === ask) found.innerHTML = '<p>جزوه‌ها باز نشدن؛ اینترنتت رو نگاه کن و دوباره بزن.</p>'; return }
    if (mine !== ask) return;
    const line = l => { const at = l.k.indexOf(words[0]), a = Math.max(0, at - 50), z = Math.min(l.t.length, at + words[0].length + 90); return (a ? '…' : '') + esc(l.t.slice(a, at)) + '<mark>' + esc(l.t.slice(at, at + words[0].length)) + '</mark>' + esc(l.t.slice(at + words[0].length, z)) + (z < l.t.length ? '…' : '') };
    found.innerHTML = hits.length ? `<p>${fa(hits.length)} خط پیدا شد${hits.length > 30 ? '، سی تای اولش' : ''}:</p><div class="hits" role="list">${hits.slice(0, 30).map(l => `<div role="listitem"><a href="${l.n.id}.html#b${l.b}">${line(l)}<small>${esc(l.n.title)}${l.h && l.h !== l.t ? '، ' + esc(l.h) : ''}</small></a></div>`).join('')}</div>` : '<p>چیزی پیدا نشد؛ یه کلمه‌ی کوتاه‌تر امتحان کن.</p>';
    if (find.getBoundingClientRect().top > innerHeight * .4) $('.find').scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
  };
  find.addEventListener('focus', () => load().catch(() => {}), { once: true }); let typing; find.addEventListener('input', () => { clearTimeout(typing); typing = setTimeout(search, 160) });

  STYLES.draw();
}
