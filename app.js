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
  $('#jozve ol').innerHTML = JOZVE.map(n => `
    <li><a href="jozve/${esc(n.id)}.html"><b>${esc(n.title)}</b> <span>${esc(n.about)}</span></a></li>`).join('');

  STYLES.painters.push(s => FILMS.forEach((f, i) => { $(`#film-${CSS.escape(f.id)} .art`).innerHTML = SCENES[s](f, phone.matches, i) }));
  phone.addEventListener('change', STYLES.draw);
  addEventListener('keydown', e => {
    if (e.altKey || e.ctrlKey || e.metaKey || $('#player').open) return;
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
