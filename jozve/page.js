// صفحه‌ی هر جزوه: فهرست خود جزوه، راه جزوه‌ی قبلی و بعدی، و استایل
{
  const $ = s => document.querySelector(s), sheet = $('.sheet');
  const heads = [...sheet.querySelectorAll('h2, h3')];
  let a = 0, b = 0;
  heads.forEach(h => { h.id ||= h.tagName === 'H2' ? (b = 0, 's' + ++a) : `s${a}-${++b}` });   // لینک مستقیم به هر بخش

  if (heads.length > 3) {
    const link = h => `<a href="#${h.id}">${h.textContent}</a>`;
    const parts = heads.filter(h => h.tagName === 'H2').map(h => {
      const subs = heads.filter(x => x.id.startsWith(h.id + '-'));
      return `<li>${link(h)}${subs.length ? `<ol>${subs.map(x => `<li>${link(x)}</li>`).join('')}</ol>` : ''}</li>`;
    }).join('');
    const toc = document.createElement('nav');
    toc.className = 'toc';
    toc.setAttribute('aria-label', 'فهرست این جزوه');
    toc.innerHTML = `<details><summary>فهرست <span></span></summary><ol>${parts}</ol></details>`;
    sheet.before(toc);
    sheet.parentNode.classList.add('has-toc');
    const box = toc.firstChild, now = toc.querySelector('span'), links = [...toc.querySelectorAll('a')], wide = matchMedia('(min-width:1080px)');
    const fit = () => { box.open = wide.matches };
    const mark = () => {
      const h = heads.filter(x => x.getBoundingClientRect().top < 130).pop();
      links.forEach(l => l.hash === '#' + h?.id ? l.setAttribute('aria-current', 'true') : l.removeAttribute('aria-current'));
      now.textContent = h ? h.textContent : '';
      const on = toc.querySelector('[aria-current]');
      if (on && wide.matches) box.scrollTop = on.offsetTop - box.clientHeight / 2;
    };
    toc.addEventListener('click', e => { if (e.target.closest('a')) fit() });
    toc.addEventListener('keydown', e => { if (e.key === 'Escape' && !wide.matches) { box.open = false; toc.querySelector('summary').focus() } });
    wide.addEventListener('change', fit);
    new IntersectionObserver(mark, { rootMargin: '-129px 0px 0px' }).observe(sheet);
    const watch = new IntersectionObserver(mark, { rootMargin: '0px 0px -80%' });
    heads.forEach(h => watch.observe(h));
    fit(); mark();
    const to = document.getElementById(location.hash.slice(1));
    if (to) to.scrollIntoView();
  }

  const i = JOZVE.findIndex(n => n.id === document.body.dataset.note);
  const near = (n, word) => n ? `<a href="${n.id}.html"><span>${word}</span> <b>${n.title}</b></a>` : '';
  $('.more').innerHTML = near(JOZVE[i - 1], 'جزوه‌ی قبلی') + near(JOZVE[i + 1], 'جزوه‌ی بعدی');

  STYLES.draw();
}
