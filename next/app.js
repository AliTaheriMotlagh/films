{
  const $ = s => document.querySelector(s), root = document.documentElement, phone = matchMedia('(max-width:700px)'), calm = matchMedia('(prefers-reduced-motion:reduce)');
  const framed = window.top !== window.self;   // داخل قاب پیش‌نمایش، یوتیوب فقط بیرون باز می‌شه
  const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt() + ';');
  const link = f => f.youtube ? 'https://www.youtube.com/watch?v=' + encodeURIComponent(f.youtube) : f.video;
  const out = f => `href="${esc(link(f))}" target="_blank" rel="noopener" data-film="${esc(f.id)}"`;
  const films = [...FILMS].sort((a, b) => (b.id === root.dataset.film) - (a.id === root.dataset.film));   // توی صفحه‌ی خود هر فیلم، همون فیلم اوله
  const PLAY = '<svg viewBox="0 0 20 22" aria-hidden="true"><path d="M1 2.6v16.8a1.4 1.4 0 0 0 2.1 1.2l15-8.4a1.4 1.4 0 0 0 0-2.4l-15-8.4A1.4 1.4 0 0 0 1 2.6z"/></svg>';

  $('#films').innerHTML = films.map(f => `
    <article class="film ${f.size}" id="film-${esc(f.id)}">
      <a class="art" ${out(f)} aria-label="پخش ${esc(f.title)}"></a>
      <div class="info">
        <h2>${esc(f.title)}</h2>
        <dl><div><dt>نوع</dt><dd>فیلم کوتاه</dd></div>${f.facts.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
        <a class="watch" ${out(f)} aria-label="پخش ${esc(f.title)}">${PLAY}پخش فیلم</a>
        ${f.adult ? `<p class="note">۱۸+${f.video ? '' : '، با حساب یوتیوب باز می‌شه'}</p>` : ''}
      </div>
    </article>`).join('');

  // آخر صفحه: قدم بعدی، و فرستادن سایت برای یکی دیگه
  $('.the-end').innerHTML = '<p class="fin">پایان</p><p><a href="jozve/">جزوه‌ها</a><button type="button" class="send">فرستادن برای یه دوست</button></p>';
  const send = async (b, url, title) => {
    if (navigator.share && !framed) return navigator.share({ title, url }).catch(() => {});
    const was = b.textContent; let ok = true; try { await navigator.clipboard.writeText(url) } catch (e) { ok = false }
    b.textContent = ok ? 'لینکش کپی شد' : url; setTimeout(() => { b.textContent = was }, ok ? 2600 : 9000);
  };
  const site = location.href.split(/[?#]/)[0];
  $('.send').onclick = e => send(e.currentTarget, site, document.title);
  $('#logo').onclick = e => { if (!root.dataset.film && !e.metaKey && !e.ctrlKey) { e.preventDefault(); scrollTo({ top: 0, behavior: calm.matches ? 'auto' : 'smooth' }) } };

  // ورود سینمایی: فایلش فقط وقتی لازمه میاد
  let coming;
  const cinema = () => coming ||= new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'intro.js?' + (document.currentScript?.src || $('script[src^="app.js"]').src).split('?')[1]; s.onload = ok; s.onerror = no; document.body.append(s) });
  STYLES.again = () => cinema().then(() => INTRO.play({ loud: true })).catch(() => { coming = null });
  if (root.classList.contains('cinema')) cinema().catch(() => root.classList.remove('cinema'));

  STYLES.painters.push(s => films.forEach((f, i) => { $(`#film-${CSS.escape(f.id)} .art`).innerHTML = SCENES[s](f, phone.matches, i) }));
  phone.addEventListener('change', STYLES.draw);
  addEventListener('keydown', e => {
    if (e.altKey || e.ctrlKey || e.metaKey || document.querySelector('dialog[open]') || window.INTRO?.on) return;
    if (e.key === 'ArrowLeft') STYLES.step(1); else if (e.key === 'ArrowRight') STYLES.step(-1);
  });

  // پخش: فایل خود سایت یا یوتیوب توی همین صفحه، و در غیر این صورت خود یوتیوب
  const player = $('#player'), stop = () => { player.querySelector('.screen').innerHTML = '' };   // صدا همون لحظه قطع بشه
  const shut = () => { stop(); player.close() };
  addEventListener('click', e => {
    const a = e.target.closest('[data-film]'); if (!a || e.metaKey || e.ctrlKey) return;
    if (player.contains(a)) shut();
    const i = films.findIndex(x => x.id === a.dataset.film), f = films[i], after = films[(i + 1) % films.length];
    if (!f.video && (f.adult || framed || !f.youtube)) return;
    e.preventDefault();
    player.setAttribute('aria-label', f.title);
    player.querySelector('.screen').innerHTML = f.video
      ? `<video src="${esc(f.video)}" controls autoplay playsinline></video>`
      : `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(f.youtube)}?autoplay=1&rel=0" title="${esc(f.title)}" allow="autoplay; fullscreen; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;
    player.querySelector('p').innerHTML = `<button type="button" class="x">بستن</button>${f.video ? '' : `<a href="${esc(link(f))}" target="_blank" rel="noopener">پخش نشد؟ یوتیوب</a>`}${after === f ? '' : `<a class="after" ${out(after)}>فیلم بعدی: ${esc(after.title)}</a>`}`;
    player.showModal();
  });
  player.addEventListener('click', e => { if (e.target === player || e.target.closest('.x')) shut() });
  player.addEventListener('close', stop);

  STYLES.draw();
}
