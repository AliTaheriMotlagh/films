// قبل از کشیده شدن صفحه، استایل انتخاب‌شده رو می‌ذاره: اول از آخر آدرس، بعد از صفحه‌ی قبلی، بعد از دفعه‌ی قبل
{
  const root = document.documentElement;
  let first = false;
  try {
    const ok = /^(titr|noir|samet|sardar|western|negative|kelaket|tadvin|faza|vhs|story|neon|kolazh|rizo|brutal|shishe|krom|kashi|aura|moj|gelim|harart|kaghaz|badkonak)$/, h = location.hash.slice(1);
    const s = ok.test(h) ? h : sessionStorage.getItem('style') || localStorage.getItem('style');
    if (ok.test(s)) { root.dataset.s = s; sessionStorage.setItem('style', s) }
    // ورود سینمایی فقط بار اول، فقط صفحه‌ی اول، و نه برای کسی که با لینک یه بخش اومده یا حرکت رو توی گوشیش کم کرده
    first = root.hasAttribute('data-home') && !localStorage.getItem('seen') && (!h || ok.test(h)) && !matchMedia('(prefers-reduced-motion:reduce)').matches;
  } catch (e) {}
  if (first) {
    root.classList.add('cinema');
    const free = () => { if (!window.INTRO?.on) root.classList.remove('cinema') };   // اگه ورود نیومد، صفحه منتظرش نمونه
    addEventListener('load', free); setTimeout(free, 5000);
  }
}
