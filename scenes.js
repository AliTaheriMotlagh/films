// نقاشی هر استایل برای هر فیلم. هر تابع یک SVG برمی‌گرداند: (فیلم، گوشی؟، شماره)
{
  const FA = 'Vazirmatn,Tahoma,sans-serif';
  const rnd = seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const svg = (w, h, body, extra = '') => `<svg viewBox="0 0 ${w} ${h}" aria-hidden="true" ${extra}>${body}</svg>`;
  const safe = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt() + ';');

  // تیتر فیلم در یک قاب به پهنای w. اگر تیتراژ برداری نباشد خود اسم نوشته می‌شود
  // font: اگه همون اسم با حرف‌های کامل توی FACES باشه، به جای نوشته‌ی بریده‌ی تیتراژ اون میاد
  const shape = (f, font) => (FACES[font] || {})[f.mark] || MARKS[f.mark];
  const box = (f, font) => (shape(f, font) || { box: [f.title.length * 62 + 60, 150] }).box;
  const mark = (f, x, y, w, attrs = '', font = 'Lalezar') => {
    const m = shape(f, font), [bw, bh] = box(f, font), k = w / bw;
    return m
      ? `<path transform="translate(${x} ${y}) scale(${k})" fill-rule="evenodd" d="${m.d}" ${attrs}/>`
      : `<text transform="translate(${x + w / 2} ${y + bh * k * .74}) scale(${k})" text-anchor="middle" font-family="${font === 'card' ? 'Lalezar' : font},${FA}" font-size="120" ${attrs}>${safe(f.title)}</text>`;
  };
  const high = (f, w, font) => w * box(f, font)[1] / box(f, font)[0];
  const pen = (f, w, px, font) => px * box(f, font)[0] / w;   // ضخامت خط به پیکسل قاب

  // لبه‌ی پاره
  const torn = (x, y, w, h, amp, seed, step = 16) => {
    const r = rnd(seed), p = [], j = () => (r() - .5) * 2 * amp;
    for (let i = 0; i <= w; i += step) p.push([x + i, y + j()]);
    for (let i = 0; i <= h; i += step) p.push([x + w + j(), y + i]);
    for (let i = w; i >= 0; i -= step) p.push([x + i, y + h + j()]);
    for (let i = h; i >= 0; i -= step) p.push([x + j(), y + i]);
    return 'M' + p.map(q => q.map(n => n.toFixed(1)).join(' ')).join('L') + 'Z';
  };
  let uid = 0;
  const piece = (x, y, w, h, seed, inner, { amp = 5, edge = '#fff', rim = 7, turn = 0 } = {}) => {
    const id = 'c' + uid++;
    return `<g transform="rotate(${turn} ${x + w / 2} ${y + h / 2})">
      <path d="${torn(x - rim, y - rim, w + rim * 2, h + rim * 2, amp, seed)}" fill="#00000038" transform="translate(7 11)"/>
      <path d="${torn(x - rim, y - rim, w + rim * 2, h + rim * 2, amp, seed)}" fill="${edge}"/>
      <clipPath id="${id}"><path d="${torn(x, y, w, h, amp, seed + 9)}"/></clipPath><g clip-path="url(#${id})">${inner}</g></g>`;
  };
  const tape = (x, y, w, turn, color) => `<path transform="rotate(${turn} ${x} ${y})" d="M${x} ${y}h${w}l-5 7 5 7-5 7 5 7-5 7h${-w}l5-7-5-7 5-7-5-7z" fill="${color}" opacity=".82"/>`;

  // صفحه‌ی نیازمندی‌های روزنامه؛ متن‌ها فقط خط هستن
  const heads = ['استخدام', 'حمل و نقل', 'فروشنده', 'خیاط', 'حسابدار', 'آشپز', 'طراح', 'بازاریاب', 'کارگر ساده', 'تایپیست', 'نگهبان', 'راننده'];
  const news = (x, y, w, h, cols, seed, { paper = '#e9e8e4', ink = '#26241f', soft = '#8d8a82' } = {}) => {
    const r = rnd(seed), cw = w / cols; let out = `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${paper}"/>`;
    for (let c = 0; c < cols; c++) {
      let yy = y + 8 - r() * 60; const xx = x + c * cw + 5, ww = cw - 10;
      while (yy < y + h) {
        const lines = 2 + Math.floor(r() * 4), hh = 40 + lines * 12, dark = r() > .72, t = heads[Math.floor(r() * heads.length)];
        out += `<rect x="${xx}" y="${yy}" width="${ww}" height="${hh}" rx="7" fill="none" stroke="${soft}" stroke-width="1.6"/>`;
        if (dark) out += `<rect x="${xx + 5}" y="${yy + 5}" width="${ww - 10}" height="26" rx="3" fill="${ink}"/>`;
        out += `<text x="${xx + ww / 2}" y="${yy + 25}" text-anchor="middle" font-family="${FA}" font-weight="900" font-size="18" fill="${dark ? paper : ink}">${t}</text>`;
        for (let i = 0; i < lines; i++) { const lw = (ww - 24) * (.55 + r() * .45); out += `<rect x="${xx + ww - 12 - lw}" y="${yy + 38 + i * 12}" width="${lw}" height="4.5" rx="2" fill="${soft}"/>` }
        yy += hh + 7;
      }
    }
    return out;
  };

  // تیرهای برق و تپه‌ها، از روی عکس سردر کانال؛ قاب ۱۶۰۰ در ۹۰۰
  const hills = (a, b) => `<path fill="${a}" d="M0 742c120-20 210-70 330-64 110 6 170-40 300-30 90 6 150-66 280-58 120 8 160 46 260 30 90-14 150-88 250-80 80 6 120 40 180 34v340H0z"/>
    <path fill="${b}" d="M0 822c160-30 260 6 420-22 150-26 240-84 400-74 130 8 190 60 330 44 150-18 250-70 450-40v180H0z"/>`;
  const poles = (c, wire = 3) => `<g fill="none" stroke="${c}" stroke-width="${wire}"><path d="M0 470C120 440 200 420 330 372M0 520C130 492 230 462 350 388M410 372C760 356 1200 300 1600 168M410 386C780 378 1220 330 1600 214M322 398c-40 60-30 96 24 92M440 398c44 56 40 100-20 96"/></g>
    <g fill="${c}"><path d="M74 0h74l22 900H92z"/><path d="M362 330h32l10 570h-50z"/><path d="M290 362q84-24 180 0l-2 16H294z"/><path d="M314 492h128v18H314zM322 452h22v44h-22zM350 446h20v50h-20zM408 452h22v44h-22z"/><path d="M368 300h18v40h-18z"/>
    <path d="M872 0h26l52 900h-52z"/><path d="M1052 186h10l40 714h-22z"/><path d="M1000 176q46-4 56 6 14-14 66-10l-4 16q-40 8-62 4-24 6-54 0z"/><path d="M1150 480h6l16 420h-12zM1120 474q28-2 34 5 12-9 38-7l-3 11q-26 5-36 3-14 3-31 1z"/></g>`;

  // نقطه‌های ترام دایره‌ای
  const dots = (cx, cy, R, gap, color, size, turn = 0) => {
    let d = ''; const n = Math.ceil(R / gap), c = Math.cos(turn), s = Math.sin(turn);
    for (let i = -n; i <= n; i++) for (let j = -n; j <= n; j++) {
      const a = i * gap, b = j * gap, q = Math.hypot(a, b) / R; if (q > 1) continue;
      const k = size(q) * gap * .72 * Math.min(1, (1 - q) * 11 + .15); if (k < .6) continue;
      const x = cx + a * c - b * s, y = cy + a * s + b * c;
      d += `M${(x - k).toFixed(1)} ${y.toFixed(1)}a${k.toFixed(1)} ${k.toFixed(1)} 0 1 0 ${(k * 2).toFixed(1)} 0a${k.toFixed(1)} ${k.toFixed(1)} 0 1 0 ${(-k * 2).toFixed(1)} 0`;
    }
    return `<path fill="${color}" d="${d}"/>`;
  };

  window.SCENES = {
    // همون تیتراژ خود فیلم‌ها، بدون هیچ چیز اضافه
    titr(f) {
      const [w, h] = box(f), m = MARKS[f.mark];
      return f.size === 'loud'
        ? svg(w, h, (!m || m.strip ? `<rect width="${w}" height="${h}" class="strip"/>` : '') + mark(f, 0, 0, w, 'class="cut"', 'Markazi'), 'class="band"')
        : svg(w, h, mark(f, 0, 0, w, 'class="pale"', 'Markazi'), 'class="tiny"');
    },

    kolazh(f, tall) {
      const [W, H] = tall ? [780, 1040] : [1440, 860], blue = '#2f55d4';
      if (f.size === 'loud') {
        const sw = tall ? 860 : 1330, sx = tall ? -40 : 55, sy = tall ? 470 : 372, sh = high(f, sw), n = tall ? 4 : 5;
        const off = [-26, 22, -12, 30, -18], rot = [-1.4, 1.1, -.6, 1.7, -1];
        let cut = '';
        for (let i = 0; i < n; i++) {
          const x = sx + sw / n * i, id = 'k' + uid++;
          cut += `<g transform="translate(0 ${off[i]}) rotate(${rot[i]} ${x + sw / n / 2} ${sy + sh / 2})"><clipPath id="${id}"><path d="M${x} ${sy - 14}h${sw / n - 3}v${sh + 28}h${-sw / n + 3}z"/></clipPath>
            <path d="M${x + 6} ${sy + 4}h${sw / n - 3}v${sh + 8}h${-sw / n + 3}z" fill="#0004"/>
            <g clip-path="url(#${id})"><rect x="${sx}" y="${sy - 14}" width="${sw}" height="${sh + 28}" fill="#fff"/><rect x="${sx}" y="${sy - 7}" width="${sw}" height="${sh + 14}" fill="#ee1c1f"/>${mark(f, sx, sy, sw, 'fill="#0d0c0b"', 'card')}</g></g>`;
        }
        return svg(W, H, tall ? `
          ${piece(210, 40, 520, 620, 31, news(210, 40, 520, 620, 3, 77), { turn: 3 })}
          ${piece(30, 110, 470, 330, 12, `<rect x="30" y="110" width="470" height="330" fill="#a9cdea"/><image href="img/pole.png" x="-10" y="108" width="800" height="336"/>`, { turn: -4 })}
          ${piece(40, 610, 600, 380, 55, news(40, 610, 600, 380, 4, 12, { paper: '#d6d4cd' }), { turn: -3 })}
          ${piece(330, 700, 400, 290, 18, `<rect x="330" y="700" width="400" height="290" fill="#fff"/><image href="img/lamps.png" x="250" y="690" width="600" height="318"/>`, { turn: 5 })}
          ${cut}${tape(70, 90, 130, -14, '#f3d34a')}${tape(600, 690, 120, 24, '#7db7e8')}` : `
          ${piece(560, 30, 800, 700, 31, news(560, 30, 800, 700, 5, 77), { turn: 2.4 })}
          ${piece(60, 60, 640, 330, 12, `<rect x="60" y="60" width="640" height="330" fill="#a9cdea"/><image href="img/pole.png" x="40" y="56" width="830" height="349"/>`, { turn: -3 })}
          ${piece(120, 540, 620, 280, 55, news(120, 540, 620, 280, 5, 12, { paper: '#d6d4cd' }), { turn: 2 })}
          ${piece(850, 520, 520, 300, 18, `<rect x="850" y="520" width="520" height="300" fill="#fff"/><image href="img/lamps.png" x="820" y="516" width="600" height="318"/>`, { turn: -4 })}
          ${cut}${tape(120, 46, 170, -12, '#f3d34a')}${tape(1240, 510, 150, 16, '#7db7e8')}${tape(1260, 26, 140, 30, '#f3d34a')}`);
      }
      const w = tall ? 330 : 350, x = tall ? 225 : 545, y = tall ? 480 : 400;
      return svg(W, H, `${piece(tall ? 50 : 130, tall ? 60 : 60, tall ? 680 : 1180, tall ? 900 : 730, 8, `<rect width="${W}" height="${H}" fill="#fbfbf9"/><path d="M0 0" />`, { amp: 6, edge: '#fff', turn: -.8 })}
        ${piece(x, y, w, high(f, w) + 34, 23, `<rect x="${x}" y="${y}" width="${w}" height="140" fill="#161514"/>${mark(f, x + 26, y + 20, w - 52, 'fill="#f4f2ec"', 'card')}`, { amp: 3, rim: 5, turn: -3 })}
        ${tape(x + w / 2 - 40, y - 26, 90, 5, '#f3d34a')}
        <g fill="none" stroke="${blue}" stroke-width="5" stroke-linecap="round"><path d="M${x - 60} ${y + 70}c-20-110 150-150 270-136 140 16 210 90 170 160-46 78-240 96-350 66-70-20-110-60-86-122"/><path d="M${x + w + 120} ${y + 260}c-20-60-50-90-104-112M${x + w + 46} ${y + 140}l-34 6 20 32"/></g>`);
    },

    rizo(f, tall, i) {
      const W = 900, H = 1200, pink = '#ff3f6e', teal = '#00767f';
      const reg = [[40, 40], [860, 40], [40, 1160], [860, 1160]].map(([x, y]) => `<g stroke="${teal}" stroke-width="2" fill="none"><circle cx="${x}" cy="${y}" r="9"/><path d="M${x - 18} ${y}h36M${x} ${y - 18}v36"/></g>`).join('');
      if (f.size === 'loud') {
        const w = 780, h = high(f, w, 'Lalezar'); let a = '', b = '';
        for (let k = 0; k < 3; k++) { const y = 560 + k * h * .8; a += mark(f, 60, y, w, `fill="${pink}"`, 'Lalezar'); b += k === 0 ? mark(f, 69, y + 9, w, `fill="${teal}"`, 'Lalezar') : '' }
        return svg(W, H, `<g class="ink">${dots(560, 330, 270, 17, pink, q => 1.02 - q * .55, .4)}</g>
          <g class="ink"><svg x="60" y="60" width="780" height="500" viewBox="60 0 1250 900" preserveAspectRatio="xMidYMid slice">${hills(teal + '00', teal)}${poles(teal, 5)}</svg></g>
          <g class="ink">${a}</g><g class="ink">${b}</g>${reg}`);
      }
      return svg(W, H, `<g class="ink">${dots(450, 560, 400, 20, teal, q => q < .16 ? 0 : .18 + q * .62, .26)}</g>
        <g class="ink"><circle cx="450" cy="560" r="24" fill="${pink}"/></g>
        <g class="ink">${mark(f, 300, 1030, 300, `fill="${teal}"`, 'Rakkas')}</g><g class="ink">${mark(f, 304, 1034, 300, `fill="${pink}"`, 'Rakkas')}</g>${reg}`);
    },

    brutal(f, tall) {
      if (f.size === 'loud') {
        const W = tall ? 780 : 1440, H = tall ? 760 : 620, w = tall ? 1500 : 1440, h = high(f, w), y = tall ? 0 : 0;
        const rows = tall ? 3 : 2; let s = `<rect width="${W}" height="${H}" fill="#ff2a1a"/>`;
        for (let k = 0; k < rows; k++) s += `<g transform="translate(${tall ? [-730, -330, 0][k] : 0} ${k * H / rows}) scale(1 ${H / rows / h})">${mark(f, 0, 0, w, k % 2 ? 'fill="#fff"' : 'fill="#000"', 'card')}</g>`;
        return svg(W, H, s, 'preserveAspectRatio="xMidYMid slice"');
      }
      const W = tall ? 780 : 1100, H = tall ? 620 : 620;
      return svg(W, H, `<rect width="${W}" height="${H}" fill="#ffe235"/><path d="M0 0L${W} ${H}M${W} 0L0 ${H}" stroke="#000" stroke-width="5"/>
        <rect x="${W / 2 - 150}" y="${H / 2 - 56}" width="300" height="112" fill="#000" transform="translate(12 12)"/><rect x="${W / 2 - 150}" y="${H / 2 - 56}" width="300" height="112" fill="#fff" stroke="#000" stroke-width="5"/>${mark(f, W / 2 - 120, H / 2 - 28, 240, 'fill="#000"', 'card')}`, 'preserveAspectRatio="xMidYMid slice"');
    },

    shishe(f, tall) {
      const [w, h] = box(f, 'Vazir');
      return `<span class="slab">${svg(w, h, mark(f, 0, 0, w, 'class="frost"', 'Vazir'))}</span>`;
    },

    krom(f, tall) {
      const loud = f.size === 'loud', W = tall ? 780 : 1200, H = tall ? 600 : 620, w = loud ? (tall ? 660 : 940) : (tall ? 420 : 500), h = high(f, w, 'Baloo'), x = (W - w) / 2, y = (H - h) / 2 - (loud ? 20 : 34), px = n => pen(f, w, n, 'Baloo');
      const star = (cx, cy, r, o = 1) => `<g transform="translate(${cx} ${cy})" opacity="${o}"><path fill="#fff" d="M0 ${-r}Q${r * .06} ${-r * .06} ${r} 0Q${r * .06} ${r * .06} 0 ${r}Q${-r * .06} ${r * .06} ${-r} 0Q${-r * .06} ${-r * .06} 0 ${-r}"/><circle r="${r * .5}" fill="url(#glow)"/></g>`;
      return svg(W, H, `<defs><linearGradient id="chr${f.id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".22" stop-color="#cfdcff"/><stop offset=".46" stop-color="#6f83d8"/><stop offset=".5" stop-color="#0c1140"/><stop offset=".56" stop-color="#4c5fc4"/><stop offset=".78" stop-color="#f3d9ff"/><stop offset="1" stop-color="#fff"/></linearGradient>
        <radialGradient id="glow"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#fff0"/></radialGradient>
        <radialGradient id="sky${f.id}" cx=".5" cy="1.05" r="1.1"><stop offset="0" stop-color="#ffd7f4"/><stop offset=".3" stop-color="#8f9dff"/><stop offset=".62" stop-color="#2a36b8"/><stop offset="1" stop-color="#070a34"/></radialGradient></defs>
        <rect width="${W}" height="${H}" fill="url(#sky${f.id})"/>
        <g fill="none" stroke="#cfe0ff" stroke-opacity=".35" stroke-width="2">${[0, 1, 2, 3, 4, 5, 6].map(k => `<path d="M0 ${H * .66 + k * k * 6.2}H${W}"/>`).join('')}${[-7, -5, -3, -1, 1, 3, 5, 7].map(k => `<path d="M${W / 2 + k * 40} ${H * .66}L${W / 2 + k * 230} ${H}"/>`).join('')}</g>
        <g transform="translate(0 ${h * .05})">${mark(f, x, y, w, `fill="#05072a" stroke="#05072a" stroke-width="${px(loud ? 20 : 12)}" stroke-linejoin="round"`, 'Baloo')}</g>
        ${mark(f, x, y, w, `fill="#e9efff" stroke="#e9efff" stroke-width="${px(loud ? 9 : 5)}" stroke-linejoin="round"`, 'Baloo')}${mark(f, x, y, w, `fill="url(#chr${f.id})"`, 'Baloo')}
        ${loud ? star(x + w * 1.01, y - h * .2, tall ? 44 : 60) + star(x + w * .03, y - h * .02, tall ? 20 : 28, .9) : star(x + w * 1.08, y - h * .55, 50) + star(W * .16, H * .22, 18, .8) + star(W * .8, H * .3, 14, .7) + star(W * .3, H * .12, 10, .7)}`, 'preserveAspectRatio="xMidYMid slice"');
    }
  };
  window.PLACE = { hills, poles };
}
