{
  const STYLES = [   // دوازده تا، مثل ساعت؛ عقربه‌ی لوگو روی شماره‌ی هر استایل می‌ایسته
    ['titr', 'تیتراژ'], ['kolazh', 'کولاژ'], ['rizo', 'ریزو'],
    ['brutal', 'بروتال'], ['shishe', 'شیشه'], ['krom', 'کروم'],
    ['vhs', 'وی‌اچ‌اس'], ['neon', 'نئون'], ['kashi', 'کاشی'],
    ['story', 'استوری‌بورد'], ['aura', 'گرادیان'], ['moj', 'سایکدلیک']
  ];
  const root = document.documentElement, $ = s => document.querySelector(s);
  const calm = matchMedia('(prefers-reduced-motion:reduce)'), phone = matchMedia('(max-width:700px)');
  const framed = window.top !== window.self;   // داخل قاب پیش‌نمایش، یوتیوب فقط بیرون باز می‌شه
  const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt() + ';');
  const link = f => f.youtube ? 'https://www.youtube.com/watch?v=' + encodeURIComponent(f.youtube) : f.video;
  let turns = 0;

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
  $('#bar').innerHTML = STYLES.map(([k, n]) => `<button type="button" id="s-${k}" data-k="${k}">${n}</button>`).join('');

  const draw = () => {
    const s = root.dataset.s;
    FILMS.forEach((f, i) => { $(`#film-${CSS.escape(f.id)} .art`).innerHTML = SCENES[s](f, phone.matches, i) });
    const at = STYLES.findIndex(x => x[0] === s);
    const bar = $('#bar');
    bar.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.k === s));
    const a = $('#s-' + s).getBoundingClientRect(), z = bar.getBoundingClientRect();   // روی گوشی، استایل فعلی وسط نوار بیاد
    bar.scrollBy({ left: a.left + a.width / 2 - z.left - z.width / 2, behavior: calm.matches ? 'auto' : 'smooth' });
    root.style.setProperty('--hour', (at * 360 / STYLES.length - 34 + turns * 360) + 'deg');
    root.style.setProperty('--minute', turns * 360 + 'deg');
  };
  const go = (k, save = true) => {
    if (k === root.dataset.s) return;
    turns++;
    const set = () => { root.dataset.s = k; draw() };
    if (save) { try { localStorage.setItem('style', k) } catch (e) {} history.replaceState(null, '', '#' + k) }
    if (document.startViewTransition && !calm.matches) document.startViewTransition(set).finished.catch(() => {});
    else set();
  };
  const step = n => go(STYLES[(STYLES.findIndex(x => x[0] === root.dataset.s) + n + STYLES.length) % STYLES.length][0]);

  $('#logo').onclick = () => step(1);
  $('#bar').onclick = e => { const b = e.target.closest('button'); if (b) go(b.dataset.k) };
  addEventListener('keydown', e => {
    if (e.altKey || e.ctrlKey || e.metaKey || $('#player').open) return;
    if (e.key === 'ArrowLeft') step(1); else if (e.key === 'ArrowRight') step(-1);
  });
  addEventListener('hashchange', () => { const k = location.hash.slice(1); if (STYLES.some(x => x[0] === k)) go(k, false) });
  phone.addEventListener('change', draw);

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

  draw();
}
