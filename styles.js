// استایل‌های سایت، لوگو و نوار استایل. صفحه‌ی اصلی و صفحه‌ی جزوه‌ها هر دو از همین استفاده می‌کنن.
window.STYLES = (() => {
  // بیست و چهار تا، مثل بیست و چهار فریم توی یک ثانیه؛ عقربه‌ی لوگو روی شماره‌ی هر استایل می‌ایسته
  // [کلید، اسم، زمینه، نوشته، رنگ تأکید، فونت، ضخامت]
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
  const FILM = 12;   // دوازده تای اول سینمایی‌ان، بقیه گرافیکی
  const root = document.documentElement, $ = s => document.querySelector(s), painters = [];
  const calm = matchMedia('(prefers-reduced-motion:reduce)');
  const has = k => LIST.some(x => x[0] === k), at = () => LIST.findIndex(x => x[0] === root.dataset.s), num = n => n.toLocaleString('fa-IR');
  const CUTS = ['iris', 'wipe', 'gate', 'push'];   // هر عوض شدن، یه جور برش سینمایی
  let turns = 0;

  $('#logo').innerHTML = '<svg viewBox="0 0 270 200" aria-hidden="true"><g class="l1"><path d="M84 158h20V88H84v9c-7-7-16-11-26-11-21 0-38 16-38 37s17 37 38 37c10 0 19-4 26-11zM61 142c-11 0-20-8-20-19s9-19 20-19 21 8 21 19-10 19-21 19z"/></g><g class="l2"><path d="M191 158h20V88h-20v9c-7-7-16-11-26-11-21 0-38 16-38 37s17 37 38 37c10 0 19-4 26-11zM168 142c-11 0-20-8-20-19s9-19 20-19 21 8 21 19-10 19-21 19z" transform="translate(-1)"/></g><g class="l3"><path d="M220 158h18v-38c0-10 5-16 12-16 6 0 9 4 9 12v42h11v-46c0-17-6-26-17-26-7 0-12 3-16 9v-7h-17z"/></g><g class="h1" style="transform-origin:117px 146px"><path d="M108 146V22q0-7 8-10 9 3 9 10v124z"/></g><g class="h2" style="transform-origin:117px 146px"><circle cx="117" cy="146" r="14"/><path d="M111 146h12v36l-6 9-6-9z"/></g><circle class="pin" cx="117" cy="146" r="4"/></svg>';
  $('#bar').innerHTML = '<button type="button" class="prev" aria-label="استایل قبلی"></button><button type="button" class="now" aria-haspopup="dialog"><span class="word">استایل: </span><b></b><span class="n"></span></button><button type="button" class="next" aria-label="استایل بعدی"></button>';

  // برگه‌ی همه‌ی استایل‌ها، مثل نوار فیلم؛ اولین بار که باز بشه ساخته می‌شه
  let sheet;
  const frames = (a, b) => LIST.slice(a, b).map(([k, n, bg, ink, ac, f, w]) => `<button type="button" id="s-${k}" data-k="${k}" style="--a:${bg};--b:${ink};--c:${ac};font:${w} 1em ${f},Vazirmatn"><span>${n}</span></button>`).join('');
  const open = () => {
    if (!sheet) {
      sheet = document.createElement('dialog'); sheet.id = 'styles'; sheet.setAttribute('aria-labelledby', 'styles-title');
      sheet.innerHTML = `<div class="top"><h2 id="styles-title">${num(LIST.length)} استایل، مثل ${num(LIST.length)} فریم توی یک ثانیه</h2><button type="button" class="x">بستن</button></div><h3>سینمایی</h3><div class="strip">${frames(0, FILM)}</div><h3>گرافیکی</h3><div class="strip">${frames(FILM)}</div>`;
      sheet.onclick = e => { const b = e.target.closest('[data-k]'); if (b) { sheet.close(); go(b.dataset.k) } else if (e.target === sheet || e.target.closest('.x')) sheet.close() };
      document.body.append(sheet);
    }
    sheet.querySelectorAll('[data-k]').forEach(b => b.setAttribute('aria-pressed', b.dataset.k === root.dataset.s));
    sheet.showModal(); sheet.querySelector('[aria-pressed=true]').focus({ preventScroll: true });
  };

  const draw = () => {
    const s = root.dataset.s, i = at();
    painters.forEach(f => f(s));
    $('#bar b').textContent = LIST[i][1]; $('#bar .n').textContent = ` ${num(i + 1)} از ${num(LIST.length)}`;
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

  $('#logo').onclick = () => step(1);
  $('#bar').onclick = e => { const b = e.target.closest('button'); if (b) b.className === 'now' ? open() : step(b.className === 'next' ? 1 : -1) };
  addEventListener('hashchange', () => go(location.hash.slice(1), false));

  return { LIST, draw, step, go, open, painters };
})();
