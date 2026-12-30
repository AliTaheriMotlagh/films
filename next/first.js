// قبل از کشیده شدن صفحه، استایل انتخاب‌شده رو می‌ذاره: اول از آخر آدرس، بعد از صفحه‌ی قبلی، بعد از دفعه‌ی قبل
{
  const root = document.documentElement, home = root.hasAttribute('data-home'), v = document.currentScript.src.split('?')[1] || '';
  let first = false;
  if (home && location.hash === '#jozve') location.replace('jozve/');   // لینک‌های قدیمی جزوه‌ها
  try {
    const ok = /^(titr|noir|samet|sardar|western|negative|kelaket|tadvin|faza|vhs|story|neon|kolazh|rizo|brutal|shishe|krom|kashi|aura|moj|gelim|harart|kaghaz|badkonak)$/, h = location.hash.slice(1);
    const s = ok.test(h) ? h : sessionStorage.getItem('style') || localStorage.getItem('style');
    if (ok.test(s)) { root.dataset.s = s; sessionStorage.setItem('style', s) }
    // ورود سینمایی فقط بار اول و فقط صفحه‌ی اول؛ نه برای کسی که با لینک خود یه فیلم اومده یا حرکت رو توی گوشیش کم کرده
    first = home && !root.dataset.film && !localStorage.getItem('seen') && (!h || ok.test(h)) && !matchMedia('(prefers-reduced-motion:reduce)').matches;
  } catch (e) {}
  if (first) {
    root.classList.add('cinema');
    const l = document.createElement('link'); l.rel = 'preload'; l.as = 'script'; l.href = 'intro.js?' + v; document.head.append(l);
    const free = () => { if (!window.INTRO?.on) root.classList.remove('cinema') };   // اگه ورود نیومد، صفحه منتظرش نمونه
    addEventListener('load', free); setTimeout(free, 4000);
  }
}
