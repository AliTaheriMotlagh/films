// استایل‌های سایت، لوگو و دکمه‌ی «استایل» توی منو. همه‌ی صفحه‌ها از همین استفاده می‌کنن.
window.STYLES = (() => {
  // بیست و چهار تا، مثل بیست و چهار فریم توی یک ثانیه؛ عقربه‌ی لوگو روی شماره‌ی هر استایل می‌ایسته
  // دوازده تای اول سینمایی‌ان، بقیه گرافیکی. [کلید، اسم، زمینه، نوشته، رنگ تأکید، فونت، ضخامت]
  const LIST = [
    ['titr', 'تیتراژ', '#000', '#dcdbd7', '#f5161b', 'Markazi', 700], ['noir', 'نوآر', '#0c0c0c', '#fbf8ee', '#8f8b83', 'Rakkas', 400], ['samet', 'صامت', '#17120c', '#efe2c4', '#8f7e5e', 'Ruqaa', 700],
    ['sardar', 'سردر', '#d5261b', '#fff6da', '#ffcf4a', 'Lalezar', 400], ['western', 'وسترن', '#e8542a', '#fff1cf', '#5a1712', 'Jomhuria', 400], ['negative', 'نگاتیو', '#b8501f', '#fff4e2', '#3a1206', 'Kufi', 900],
    ['kelaket', 'کلاکت', '#17191b', '#fff', '#ff4fa0', 'Playpen', 800], ['tadvin', 'تدوین', '#21232b', '#f2f3f7', '#2f7df0', 'Vazirmatn', 700], ['faza', 'فضا', '#03050d', '#d7ecff', '#ff9a4a', 'Changa', 300],
    ['vhs', 'وی‌اچ‌اس', '#1220d8', '#fff', '#00f0ff', 'Kufi', 900], ['story', 'استوری‌بورد', '#fffdf7', '#2c2d33', '#d5392b', 'Playpen', 700], ['neon', 'نئون', '#0c0710', '#ffd9e8', '#ff2a7f', 'Markazi', 600],
    ['kolazh', 'کولاژ', '#ee1c1f', '#0d0c0b', '#f3d34a', 'Playpen', 800], ['rizo', 'ریزو', '#fbfcf8', '#00636b', '#ff3f6e', 'Rakkas', 400], ['brutal', 'بروتال', '#ffe235', '#000', '#ff2a1a', 'Kufi', 900],
    ['shishe', 'شیشه', '#5f8fc0', '#fff', '#ffd9a0', 'Vazirmatn', 800], ['krom', 'کروم', '#8f9dff', '#11164a', '#ffd7f4', 'Baloo', 800], ['kashi', 'کاشی', '#12308f', '#fbf4e2', '#e5a92f', 'Markazi', 700],
    ['aura', 'گرادیان', '#ffb38a', '#160a12', '#c9a7ff', 'Vazirmatn', 200], ['moj', 'سایکدلیک', '#ff8420', '#57163b', '#1f8a80', 'Lalezar', 400], ['gelim', 'گلیم', '#a3202b', '#f4e5c5', '#1b2c57', 'Kufi', 900],
    ['harart', 'حرارتی', '#3a0a72', '#ffe45c', '#ff4d1a', 'Kufi', 900], ['kaghaz', 'کاغذی', '#fbf1e1', '#1f7a8c', '#f2545b', 'Lalezar', 400], ['badkonak', 'بادکنکی', '#ffd84d', '#d3134f', '#2f6bff', 'Marhey', 700]
  ];
  const root = document.documentElement, $ = s => document.querySelector(s), painters = [];
  const calm = matchMedia('(prefers-reduced-motion:reduce)');
  const has = k => LIST.some(x => x[0] === k), at = () => LIST.findIndex(x => x[0] === root.dataset.s), num = n => n.toLocaleString('fa-IR');
  const CUTS = ['iris', 'wipe', 'gate', 'push'];   // هر عوض شدن، یه جور برش سینمایی
  let turns = 0;

  $('#logo').innerHTML = '<svg viewBox="0 0 270 200" aria-hidden="true"><g class="l1"><path d="M84 158h20V88H84v9c-7-7-16-11-26-11-21 0-38 16-38 37s17 37 38 37c10 0 19-4 26-11zM61 142c-11 0-20-8-20-19s9-19 20-19 21 8 21 19-10 19-21 19z"/></g><g class="l2"><path d="M191 158h20V88h-20v9c-7-7-16-11-26-11-21 0-38 16-38 37s17 37 38 37c10 0 19-4 26-11zM168 142c-11 0-20-8-20-19s9-19 20-19 21 8 21 19-10 19-21 19z" transform="translate(-1)"/></g><g class="l3"><path d="M220 158h18v-38c0-10 5-16 12-16 6 0 9 4 9 12v42h11v-46c0-17-6-26-17-26-7 0-12 3-16 9v-7h-17z"/></g><g class="h1" style="transform-origin:117px 146px"><path d="M108 146V22q0-7 8-10 9 3 9 10v124z"/></g><g class="h2" style="transform-origin:117px 146px"><circle cx="117" cy="146" r="14"/><path d="M111 146h12v36l-6 9-6-9z"/></g><circle class="pin" cx="117" cy="146" r="4"/></svg>';

  // همه‌ی استایل‌ها یه حلقه فیلم‌ان که با دکمه‌ی «استایل» از پایین میاد بالا؛ صفحه پشتش زنده عوض می‌شه
  const opener = $('.menu .style'); let reel, since;
  const middle = () => {   // استایل فعلی وسط حلقه بایسته
    const b = reel.querySelector('[aria-pressed=true]'), s = reel.querySelector('.strip'), r = b.getBoundingClientRect(), q = s.getBoundingClientRect();
    s.scrollBy({ left: r.left + r.width / 2 - q.left - q.width / 2, behavior: calm.matches || reel.fresh ? 'auto' : 'smooth' });
  };
  const show = () => {
    if (!reel) return; const i = at();
    reel.querySelector('.which').innerHTML = `<b>${LIST[i][1]}</b> ${num(i + 1)} از ${num(LIST.length)}`;
    reel.querySelectorAll('[data-k]').forEach(b => b.setAttribute('aria-pressed', b.dataset.k === root.dataset.s));
    if (!reel.hidden) { middle(); if (reel.querySelector('.strip').contains(document.activeElement)) reel.querySelector('[aria-pressed=true]').focus({ preventScroll: true }) }
  };
  const close = () => { if (!reel || reel.hidden) return; const inside = reel.contains(document.activeElement); reel.hidden = true; opener.setAttribute('aria-expanded', false); if (inside) opener.focus({ preventScroll: true }) };
  const open = () => {
    if (!reel) {
      reel = document.createElement('section'); reel.id = 'styles'; reel.hidden = true; reel.setAttribute('aria-label', 'استایل سایت');
      reel.innerHTML = `<div class="top"><button type="button" class="prev" aria-label="استایل قبلی"></button><p class="which" aria-live="polite"></p><button type="button" class="next" aria-label="استایل بعدی"></button>${root.hasAttribute('data-home') ? '<button type="button" class="again">ورود سینمایی</button>' : ''}<button type="button" class="x">بستن</button></div>
        <div class="strip"><div class="film-reel">${LIST.map(([k, n, bg, ink, ac, f, w]) => `<button type="button" id="s-${k}" data-k="${k}" style="--a:${bg};--b:${ink};--c:${ac};font:${w} 1em ${f},Vazirmatn"><span>${n}</span></button>`).join('')}</div></div>`;
      reel.onclick = e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.k) go(b.dataset.k); else if (b.matches('.x')) close(); else if (b.matches('.again')) { close(); api.again() } else step(b.matches('.next') ? 1 : -1) };
      reel.querySelector('.strip').addEventListener('wheel', e => { if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) { e.currentTarget.scrollLeft -= e.deltaY; e.preventDefault() } }, { passive: false });
      document.body.append(reel);
      addEventListener('keydown', e => { if (e.key === 'Escape') close() });
      document.addEventListener('click', e => { if (!reel.hidden && !since && !reel.contains(e.target) && !opener.contains(e.target)) close() });   // نه همون کلیکی که بازش کرده
    }
    since = true; setTimeout(() => { since = false }); reel.hidden = false; reel.fresh = true; opener.setAttribute('aria-expanded', true); show(); reel.fresh = false; reel.querySelector('[aria-pressed=true]').focus({ preventScroll: true });
  };
  opener.onclick = () => reel && !reel.hidden ? close() : open();

  const draw = () => {
    const s = root.dataset.s, i = at();
    painters.forEach(f => f(s));
    show();
    root.style.setProperty('--hour', (i * 360 / LIST.length - 34 + turns * 360) + 'deg');
    root.style.setProperty('--minute', turns * 360 + 'deg');
    let m = $('meta[name=theme-color]'); if (!m) { m = document.createElement('meta'); m.name = 'theme-color'; document.head.append(m) }
    m.content = getComputedStyle(root).getPropertyValue('--bg').trim() || LIST[i][2];   // رنگ نوار بالای گوشی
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
    root.dataset.cut = CUTS[turns % CUTS.length];
    if (document.startViewTransition && !calm.matches) document.startViewTransition(set).finished.catch(() => {});
    else set();
  };
  const step = n => go(LIST[(at() + n + LIST.length) % LIST.length][0]);

  addEventListener('hashchange', () => go(location.hash.slice(1), false));
  addEventListener('keydown', e => {   // چپ و راست: توی صفحه‌ی فیلم‌ها همیشه، توی جزوه‌ها فقط وقتی حلقه بازه
    const n = { ArrowLeft: 1, ArrowRight: -1 }[e.key];
    if (!n || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || $('dialog[open]') || window.INTRO?.on || e.target.closest?.('input,textarea') || !($('#films') || reel && !reel.hidden)) return;
    e.preventDefault(); step(n);
  });

  const api = { LIST, draw, step, go, open, close, painters, again() {} };
  return api;
})();
