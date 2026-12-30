// صفحه‌ی هر جزوه: فهرست خود جزوه، قدم بعدی، و استایل
{
  const $ = s => document.querySelector(s), sheet = $('.sheet');
  const heads = [...sheet.querySelectorAll('h2, h3')];
  let a = 0, b = 0;
  heads.forEach(h => { h.id ||= h.tagName === 'H2' ? (b = 0, 's' + ++a) : `s${a}-${++b}` });   // لینک مستقیم به هر بخش

  // روی صفحه‌ی بزرگ ستون کناریه؛ روی گوشی دکمه‌ی «فهرست» همین رو باز می‌کنه
  if (heads.length > 3) {
    const link = h => `<a href="#${h.id}">${h.textContent}</a>`;
    const toc = document.createElement('nav'); toc.className = 'toc'; toc.setAttribute('aria-label', 'فهرست این جزوه');
    toc.innerHTML = '<p>فهرست</p><ol>' + heads.filter(h => h.tagName === 'H2').map(h => {
      const subs = heads.filter(x => x.id.startsWith(h.id + '-'));
      return `<li>${link(h)}${subs.length ? `<ol>${subs.map(x => `<li>${link(x)}</li>`).join('')}</ol>` : ''}</li>`;
    }).join('') + '</ol>';
    sheet.before(toc); sheet.parentNode.classList.add('has-toc');
    const links = [...toc.querySelectorAll('a')];
    const mark = () => {
      const h = heads.filter(x => x.getBoundingClientRect().top < 130).pop();
      links.forEach(l => l.hash === '#' + h?.id ? l.setAttribute('aria-current', 'true') : l.removeAttribute('aria-current'));
      const on = toc.querySelector('[aria-current]'); if (on) toc.scrollTop = on.offsetTop - toc.clientHeight / 2;
    };
    new IntersectionObserver(mark, { rootMargin: '-129px 0px 0px' }).observe(sheet);
    const watch = new IntersectionObserver(mark, { rootMargin: '0px 0px -80%' }); heads.forEach(h => watch.observe(h)); mark();
    const to = document.getElementById(location.hash.slice(1)); if (to) to.scrollIntoView();
  }

  const next = JOZVE[JOZVE.findIndex(n => n.id === document.body.dataset.note) + 1];
  $('.more').innerHTML = (next ? `<a href="${next.id}.html"><span>جزوه‌ی بعدی</span> <b>${next.title}</b></a>` : '<a href="./"><span>برگرد به</span> <b>همه‌ی جزوه‌ها</b></a>') + '<a href="../"><span>یه استراحت</span> <b>دیدن فیلم‌ها</b></a>';

  STYLES.draw();
}
