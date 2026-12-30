// استایل‌های سایت، لوگو و نوار استایل. صفحه‌ی اصلی و صفحه‌ی جزوه‌ها هر دو از همین استفاده می‌کنن.
window.STYLES = (() => {
  const LIST = [   // دوازده تا، مثل ساعت؛ عقربه‌ی لوگو روی شماره‌ی هر استایل می‌ایسته
    ['titr', 'تیتراژ'], ['kolazh', 'کولاژ'], ['rizo', 'ریزو'],
    ['brutal', 'بروتال'], ['shishe', 'شیشه'], ['krom', 'کروم'],
    ['vhs', 'وی‌اچ‌اس'], ['neon', 'نئون'], ['kashi', 'کاشی'],
    ['story', 'استوری‌بورد'], ['aura', 'گرادیان'], ['moj', 'سایکدلیک']
  ];
  const root = document.documentElement, $ = s => document.querySelector(s), painters = [];
  const calm = matchMedia('(prefers-reduced-motion:reduce)');
  const has = k => LIST.some(x => x[0] === k), at = () => LIST.findIndex(x => x[0] === root.dataset.s);
  let turns = 0;

  $('#logo').innerHTML = '<svg viewBox="0 0 270 200" aria-hidden="true"><g class="l1"><path d="M84 158h20V88H84v9c-7-7-16-11-26-11-21 0-38 16-38 37s17 37 38 37c10 0 19-4 26-11zM61 142c-11 0-20-8-20-19s9-19 20-19 21 8 21 19-10 19-21 19z"/></g><g class="l2"><path d="M191 158h20V88h-20v9c-7-7-16-11-26-11-21 0-38 16-38 37s17 37 38 37c10 0 19-4 26-11zM168 142c-11 0-20-8-20-19s9-19 20-19 21 8 21 19-10 19-21 19z" transform="translate(-1)"/></g><g class="l3"><path d="M220 158h18v-38c0-10 5-16 12-16 6 0 9 4 9 12v42h11v-46c0-17-6-26-17-26-7 0-12 3-16 9v-7h-17z"/></g><g class="h1" style="transform-origin:117px 146px"><path d="M108 146V22q0-7 8-10 9 3 9 10v124z"/></g><g class="h2" style="transform-origin:117px 146px"><circle cx="117" cy="146" r="14"/><path d="M111 146h12v36l-6 9-6-9z"/></g><circle class="pin" cx="117" cy="146" r="4"/></svg>';
  $('#bar').innerHTML = LIST.map(([k, n]) => `<button type="button" id="s-${k}" data-k="${k}">${n}</button>`).join('');

  const draw = () => {
    const s = root.dataset.s, bar = $('#bar');
    painters.forEach(f => f(s));
    bar.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.k === s));
    const a = $('#s-' + s).getBoundingClientRect(), z = bar.getBoundingClientRect();   // روی گوشی، استایل فعلی وسط نوار بیاد
    bar.scrollBy({ left: a.left + a.width / 2 - z.left - z.width / 2, behavior: calm.matches ? 'auto' : 'smooth' });
    root.style.setProperty('--hour', (at() * 360 / LIST.length - 34 + turns * 360) + 'deg');
    root.style.setProperty('--minute', turns * 360 + 'deg');
  };
  const go = (k, save = true) => {
    if (k === root.dataset.s || !has(k)) return;
    turns++;
    const line = [...document.querySelectorAll('.sheet li, .sheet dt, .sheet h2, .sheet h3')].find(e => e.getBoundingClientRect().bottom > 60);
    const y = line && scrollY > 200 ? line.getBoundingClientRect().top : null;
    const set = () => {
      root.dataset.s = k; draw();
      if (y !== null) scrollBy({ top: line.getBoundingClientRect().top - y, behavior: 'instant' });   // وسط خوندن، همون خط سر جاش بمونه
    };
    try { sessionStorage.setItem('style', k); if (save) localStorage.setItem('style', k) } catch (e) {}
    if (save) history.replaceState(null, '', '#' + k);
    if (document.startViewTransition && !calm.matches) document.startViewTransition(set).finished.catch(() => {});
    else set();
  };
  const step = n => go(LIST[(at() + n + LIST.length) % LIST.length][0]);

  $('#logo').onclick = () => step(1);
  $('#bar').onclick = e => { const b = e.target.closest('button'); if (b) go(b.dataset.k) };
  addEventListener('hashchange', () => go(location.hash.slice(1), false));

  return { draw, step, painters };
})();
