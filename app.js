{
  const $ = s => document.querySelector(s), phone = matchMedia('(max-width:700px)');
  const framed = window.top !== window.self;   // داخل قاب پیش‌نمایش، یوتیوب فقط بیرون باز می‌شه
  const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt() + ';');
  const link = f => f.youtube ? 'https://www.youtube.com/watch?v=' + encodeURIComponent(f.youtube) : f.video;

  $('#films').innerHTML = FILMS.map(f => `
    <article class="film ${f.size}" id="film-${esc(f.id)}">
      <a class="art" href="${esc(link(f))}" target="_blank" rel="noopener" data-film="${esc(f.id)}" aria-label="تماشای ${esc(f.title)}"></a>
      <div class="info">
        <h2>${esc(f.title)}</h2>
        <p class="en" lang="en" dir="ltr">${esc(f.en)}</p>
        <dl>${f.facts.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
        <a class="watch" href="${esc(link(f))}" target="_blank" rel="noopener" data-film="${esc(f.id)}">تماشای فیلم</a>
        ${f.adult ? '<p class="note">برای بالای ۱۸ سال. یوتیوب قبل از پخش می‌خواد وارد حسابت بشی.</p>' : ''}
      </div>
    </article>`).join('');

  // جزوه‌ها، با جایی که هر کسی تا حالا خونده و نکته‌هایی که برداشته
  const { fa, plain } = STORE;
  const shelf = () => {
    const went = STORE.get('jozve-last', {}) || {}, picked = STORE.all();
    $('#jozve ol').innerHTML = JOZVE.map(n => {
      const p = Math.min(100, +went[n.id]?.p || 0), q = picked.filter(h => h.n === n.id).length, t = [p > 6 && (p > 95 ? 'خوندیش' : fa(p) + '٪ خوندی'), q && fa(q) + ' نکته'].filter(Boolean).join('، ');
      return `
    <li><a href="jozve/${esc(n.id)}.html"><b>${esc(n.title)}</b> <span>${esc(n.about)}${t ? `<small class="went" style="--p:${p}%">${t}</small>` : ''}</span></a></li>`;
    }).join('');
    const b = $('#picked'); b.hidden = !picked.length; b.textContent = `نکته‌های من (${fa(picked.length)})`; if (picked.length) b.href = `jozve/${picked[picked.length - 1].n}.html#nokte`;
  };
  shelf(); addEventListener('pageshow', e => { if (e.persisted) shelf() });   // برگشتن از جزوه با دکمه‌ی مرورگر

  // جست‌وجو: متن جزوه‌ها فقط وقتی کسی بخواد بگرده گرفته می‌شه
  const find = $('#find'), found = $('.found'); let books;
  const load = () => books ||= Promise.all(JOZVE.map(async n => {
    const d = new DOMParser().parseFromString(await (await fetch(`jozve/${n.id}.html`)).text(), 'text/html'); let h = '';
    return STORE.lines(d.querySelector('.sheet')).map((e, b) => { const t = e.textContent.trim(); if (/^H/.test(e.tagName)) h = t; return { n, b, t, h, k: plain(t) } });
  })).then(a => a.flat()).catch(e => { books = null; throw e });
  let ask = 0;
  const search = async () => {
    const mine = ++ask, words = plain(find.value).trim().split(/\s+/).filter(w => w.length > 1); if (!words.length) { found.innerHTML = ''; return }
    let hits; try { hits = (await load()).filter(l => words.every(w => l.k.includes(w))) } catch (e) { if (mine === ask) found.innerHTML = '<p>جزوه‌ها باز نشدن؛ اینترنتت رو نگاه کن و دوباره بزن.</p>'; return }
    if (mine !== ask) return;
    const line = l => { const at = l.k.indexOf(words[0]), a = Math.max(0, at - 50), z = Math.min(l.t.length, at + words[0].length + 90); return (a ? '…' : '') + esc(l.t.slice(a, at)) + '<mark>' + esc(l.t.slice(at, at + words[0].length)) + '</mark>' + esc(l.t.slice(at + words[0].length, z)) + (z < l.t.length ? '…' : '') };
    found.innerHTML = hits.length ? `<p>${fa(hits.length)} خط پیدا شد${hits.length > 30 ? '، سی تای اولش' : ''}:</p><div class="hits" role="list">${hits.slice(0, 30).map(l => `<div role="listitem"><a href="jozve/${l.n.id}.html#b${l.b}">${line(l)}<small>${esc(l.n.title)}${l.h && l.h !== l.t ? '، ' + esc(l.h) : ''}</small></a></div>`).join('')}</div>` : '<p>چیزی پیدا نشد؛ یه کلمه‌ی کوتاه‌تر امتحان کن.</p>';
    if (find.getBoundingClientRect().top > innerHeight * .4) $('.find').scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); // نتیجه‌ها زیر نوار پایین گم نشن
  };
  find.addEventListener('focus', () => load().catch(() => {}), { once: true }); let typing; find.addEventListener('input', () => { clearTimeout(typing); typing = setTimeout(search, 160) });

  // تیتراژ آخر؛ خودش از روی فهرست‌ها ساخته می‌شه
  const rows = [...FILMS.map((f, i) => [i ? '' : 'فیلم‌ها', f.title]), ['جزوه‌ها', fa(JOZVE.length) + ' تا'], ['استایل‌ها', fa(STYLES.LIST.length) + ' تا، مثل ' + fa(24) + ' فریم در ثانیه']];
  $('.the-end').innerHTML = `<p class="fin">پایان</p><dl>${rows.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl><p><button type="button" id="again">دوباره از اول، با صدا</button><a href="#films" id="up">برگرد بالا</a></p>`;
  $('#again').onclick = () => INTRO.play({ loud: true });
  $('#up').onclick = e => { e.preventDefault(); scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }) };

  STYLES.painters.push(s => FILMS.forEach((f, i) => { $(`#film-${CSS.escape(f.id)} .art`).innerHTML = SCENES[s](f, phone.matches, i) }));
  phone.addEventListener('change', STYLES.draw);
  addEventListener('keydown', e => {
    if (e.altKey || e.ctrlKey || e.metaKey || document.querySelector('dialog[open]') || /^(INPUT|TEXTAREA)$/.test(e.target.tagName) || window.INTRO?.on) return;
    if (e.key === 'ArrowLeft') STYLES.step(1); else if (e.key === 'ArrowRight') STYLES.step(-1);
  });

  // پخش: فایل خود سایت یا یوتیوب توی همین صفحه، و در غیر این صورت خود یوتیوب
  const player = $('#player');
  addEventListener('click', e => {
    const a = e.target.closest('[data-film]'); if (!a || e.metaKey || e.ctrlKey) return;
    const f = FILMS.find(x => x.id === a.dataset.film);
    if (!f.video && (f.adult || framed || !f.youtube)) return;
    e.preventDefault();
    player.querySelector('.screen').innerHTML = f.video
      ? `<video src="${esc(f.video)}" controls autoplay playsinline></video>`
      : `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(f.youtube)}?autoplay=1&rel=0" title="${esc(f.title)}" allow="autoplay; fullscreen; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;
    const y = player.querySelector('a'); y.hidden = !f.youtube; if (f.youtube) y.href = link(f);
    player.showModal();
  });
  const stop = () => { player.querySelector('.screen').innerHTML = '' };   // صدا همون لحظه قطع بشه
  const shut = () => { stop(); player.close() };
  player.querySelector('button').onclick = shut;
  player.addEventListener('click', e => { if (e.target === player) shut() });
  player.addEventListener('close', stop);

  STYLES.draw();
}
