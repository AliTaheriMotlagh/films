// قبل از کشیده شدن صفحه، استایل انتخاب‌شده رو می‌ذاره: اول از آخر آدرس، بعد از صفحه‌ی قبلی، بعد از دفعه‌ی قبل
try {
  const ok = /^(titr|kolazh|rizo|brutal|shishe|krom|vhs|neon|kashi|story|aura|moj)$/, h = location.hash.slice(1);
  const s = ok.test(h) ? h : sessionStorage.getItem('style') || localStorage.getItem('style');
  if (ok.test(s)) { document.documentElement.dataset.s = s; sessionStorage.setItem('style', s) }
} catch (e) {}
