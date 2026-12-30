// نقاشی هر استایل برای هر فیلم. هر تابع یک SVG برمی‌گرداند: (فیلم، گوشی؟، شماره)
{
  const FA = 'Vazirmatn,Tahoma,sans-serif';
  const rnd = seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const svg = (w, h, body, extra = '') => `<svg viewBox="0 0 ${w} ${h}" aria-hidden="true" ${extra}>${body}</svg>`;
  const safe = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt() + ';');

  // تیتر فیلم در یک قاب به پهنای w. اگر تیتراژ برداری نباشد خود اسم نوشته می‌شود
  const WEB = { card: 'Lalezar', Changa: 'Kufi', Naskh: 'Markazi', Moj: 'Lalezar', Gulzar: 'Markazi', Thin: 'Vazirmatn', Vazir: 'Vazirmatn', Noir: 'Rakkas', Ruqaa: 'Ruqaa', Western: 'Jomhuria', Marhey: 'Marhey', Space: 'Changa', Kufi: 'Kufi' };
  // font: اگه همون اسم با حرف‌های کامل توی FACES باشه، به جای نوشته‌ی بریده‌ی تیتراژ اون میاد
  const shape = (f, font) => (FACES[font] || {})[f.mark] || MARKS[f.mark];
  const box = (f, font) => (shape(f, font) || { box: [f.title.length * 62 + 60, 150] }).box;
  const mark = (f, x, y, w, attrs = '', font = 'Lalezar') => {
    const m = shape(f, font), [bw, bh] = box(f, font), k = w / bw;
    return m
      ? `<path transform="translate(${x} ${y}) scale(${k})" fill-rule="evenodd" d="${m.d}" ${attrs}/>`
      : `<text transform="translate(${x + w / 2} ${y + bh * k * .74}) scale(${k})" text-anchor="middle" font-family="${WEB[font] || font},${FA}" font-size="120" ${attrs}>${safe(f.title)}</text>`;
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

  // تیرهای برق و تپه‌ها، از روی عکس سردر؛ قاب ۱۶۰۰ در ۹۰۰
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
    },

    // نوار ویدیو: صفحه‌ی آبی، رنگ‌های از هم جدا شده و خط‌های لرزون
    vhs(f, tall) {
      const loud = f.size === 'loud', W = tall ? 780 : 1440, H = tall ? 900 : 810, w = loud ? (tall ? 680 : 1080) : (tall ? 540 : 640), h = high(f, w, 'Changa'), gap = loud ? (tall ? 7 : 10) : 4, x = (W - w) / 2, y = (H - h) / 2 - 10, r = rnd(loud ? 5 : 11), id = 'v' + uid++;
      const shift = loud ? [0, 0, 16, 0, 0, 0, -11, 0, 0] : [0, 0, 0, 5, 0, 0, 0], n = shift.length, sh = (h + 60) / n;
      const ghost = (dx, c) => shift.map((d, i) => `<g clip-path="url(#${id}${i})"><g transform="translate(${d + dx} 0)">${mark(f, x, y, w, `fill="${c}"`, 'Changa')}</g></g>`).join('');
      let snow = '';
      for (let i = 0; i < (tall ? 70 : 130); i++) { const band = r() > .22, yy = band ? H * .8 + r() * r() * 70 : r() * H; snow += `M${(r() * W).toFixed(0)} ${yy.toFixed(0)}h${(8 + r() * (band ? 120 : 26)).toFixed(0)}` }
      const osd = (tx, ty, t, a = 'start') => `<text x="${tx}" y="${ty}" text-anchor="${a}" direction="ltr" font-family="ui-monospace,Menlo,Consolas,monospace" font-weight="700" font-size="${tall ? 38 : 40}" fill="#f4f6ff">${t}</text>`;
      return svg(W, H, `<defs>${shift.map((d, i) => `<clipPath id="${id}${i}"><rect x="-80" y="${(y - 30 + i * sh).toFixed(1)}" width="${W + 160}" height="${(sh + .6).toFixed(1)}"/></clipPath>`).join('')}
          <pattern id="${id}s" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="2.4" fill="#000" opacity=".17"/></pattern>
          <radialGradient id="${id}g" r=".78"><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".62"/></radialGradient></defs>
        <rect width="${W}" height="${H}" fill="${loud ? '#1220d8' : '#17171c'}"/>
        ${loud ? '' : `<g opacity=".9">${['#c9c9c9', '#c8c81e', '#1ec8c8', '#1ec81e', '#c81ec8', '#c81e1e', '#1e1ec8'].map((c, i) => `<rect x="${W / 7 * i}" width="${W / 7 + 1}" height="${H}" fill="${c}"/>`).join('')}</g><rect x="${x - 70}" y="${y - 62}" width="${w + 140}" height="${h + 124}" fill="#0b0b10"/>`}
        <g class="split"><g style="mix-blend-mode:screen">${ghost(-gap, '#ff1f3d')}</g><g style="mix-blend-mode:screen">${ghost(gap, '#00f0ff')}</g>${ghost(0, '#fbfbff')}</g>
        <path class="snow" d="${snow}" stroke="#fff" stroke-width="3" opacity=".75"/><rect y="${H * .79}" width="${W}" height="26" fill="#fff" opacity=".13"/>
        ${osd(tall ? 44 : 70, tall ? 84 : 96, loud ? 'PLAY ►' : 'PAUSE ❚❚')}${osd(W - (tall ? 44 : 70), tall ? 84 : 96, 'SP', 'end')}${osd(tall ? 44 : 70, H - (tall ? 54 : 62), '00:' + safe(f.time || '00:00'))}
        <rect width="${W}" height="${H}" fill="url(#${id}s)"/><rect width="${W}" height="${H}" fill="url(#${id}g)"/>`, 'preserveAspectRatio="xMidYMid slice"');
    },

    // تابلوی نئون روی دیوار آجری
    neon(f, tall) {
      const loud = f.size === 'loud', W = tall ? 780 : 1440, H = tall ? (loud ? 990 : 900) : 780, w = loud ? (tall ? 600 : 780) : (tall ? 500 : 560), h = high(f, w, 'Gulzar'), x = (W - w) / 2, y = (H - h) / 2 + (loud ? (tall ? 45 : 0) : -10), id = 'n' + uid++, hot = loud ? '#ff2a7f' : '#ffb01f', cool = loud ? '#19d3ff' : '#ff3b4e', px = n => pen(f, w, n, 'Gulzar');
      const tube = (d, c, k = 1) => `<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${d}" stroke="${c}" stroke-width="${26 * k}" opacity=".55" filter="url(#${id}b)"/><path d="${d}" stroke="${c}" stroke-width="${10 * k}"/><path d="${d}" stroke="#fff" stroke-width="${3.6 * k}" opacity=".92"/></g>`;
      const X = tall ? 40 : 256, Y = tall ? 200 : 64, R = 70, w2 = W - X * 2, h2 = H - Y - (tall ? 110 : 64);
      const frame = loud
        ? `M${X + R} ${Y}H${X + w2 - R}q${R} 0 ${R} ${R}V${Y + h2 - R}q0 ${R} ${-R} ${R}H${X + w2 * .62}M${X + w2 * .5} ${Y + h2}H${X + R}q${-R} 0 ${-R} ${-R}V${Y + R}q0 ${-R} ${R} ${-R}`
        : `M${W / 2 - 330 * (tall ? 1 : 1.1)} ${y + h + 74}q${165 * (tall ? 1 : 1.1)} 46 ${330 * (tall ? 1 : 1.1)} 0t${330 * (tall ? 1 : 1.1)} 0`;
      return svg(W, H, `<defs><pattern id="${id}w" width="132" height="84" patternUnits="userSpaceOnUse"><rect width="132" height="84" fill="#0f0a10"/><g fill="#33202a"><rect x="2" y="2" width="128" height="38" rx="3"/><rect x="-64" y="44" width="128" height="38" rx="3"/><rect x="68" y="44" width="128" height="38" rx="3"/></g><path d="M6 8h70M80 30h40M10 52h44M76 74h30" stroke="#472e3b" stroke-width="3"/></pattern>
          <filter id="${id}b" x="-30%" y="-60%" width="160%" height="220%"><feGaussianBlur stdDeviation="16"/></filter><filter id="${id}c" x="-40%" y="-80%" width="180%" height="260%"><feGaussianBlur stdDeviation="58"/></filter>
          <radialGradient id="${id}g" r=".72"><stop offset="0" stop-color="#0000"/><stop offset="1" stop-color="#0c0710"/></radialGradient></defs>
        <rect x="${-W}" width="${W * 3}" height="${H}" fill="url(#${id}w)"/><ellipse cx="${W / 2}" cy="${H / 2}" rx="${w * .56}" ry="${h * .5}" fill="${hot}" opacity=".42" filter="url(#${id}c)"/>
        <rect x="${-W}" width="${W * 3}" height="${H}" fill="url(#${id}g)"/>${tube(frame, cool)}
        <g class="buzz">${mark(f, x, y, w, `fill="${hot}" stroke="${hot}" stroke-width="${px(18)}" opacity=".7" filter="url(#${id}b)"`, 'Gulzar')}${mark(f, x, y, w, `fill="${hot}" stroke="${hot}" stroke-width="${px(9)}" stroke-linejoin="round"`, 'Gulzar')}${mark(f, x, y, w, 'fill="#fff6fb"', 'Gulzar')}</g>`, 'class="wide"');
    },

    // کاشی ستاره و چلیپا با کتیبه
    kashi(f, tall) {
      const loud = f.size === 'loud', W = tall ? 780 : 1440, H = tall ? 900 : 760, T = tall ? 130 : 144, id = 't' + uid++, lapis = '#12308f', turq = '#1aa5a8', gold = '#e5a92f', milk = '#fbf4e2';
      const star = (cx, cy, R, k = .7654, n = 8) => { let d = ''; for (let i = 0; i < n * 2; i++) { const a = Math.PI / n * i, q = i % 2 ? R * k : R; d += (i ? 'L' : 'M') + (cx + q * Math.cos(a)).toFixed(1) + ' ' + (cy + q * Math.sin(a)).toFixed(1) } return d + 'Z' };
      const petals = (cx, cy, R, n, c) => Array.from({ length: n }, (_, i) => `<path transform="rotate(${360 / n * i} ${cx} ${cy})" d="M${cx} ${cy}q${R * .34} ${-R * .5} 0 ${-R}q${-R * .34} ${R * .5} 0 ${R}" fill="${c}"/>`).join('');
      const one = (cx, cy, a, b, c) => `<path d="${star(cx, cy, T / 2 - 1)}" fill="${a}" stroke="${milk}" stroke-width="4" stroke-linejoin="round"/><path d="${star(cx, cy, T * .36)}" fill="none" stroke="${b}" stroke-width="3"/>${petals(cx, cy, T * .27, 8, b)}<circle cx="${cx}" cy="${cy}" r="${T * .055}" fill="${c}"/>`;
      const knot = (cx, cy) => `${petals(cx, cy, T * .3, 4, milk)}<circle cx="${cx}" cy="${cy}" r="${T * .07}" fill="${gold}"/>`;
      const tiles = `<pattern id="${id}" width="${T * 2}" height="${T * 2}" patternUnits="userSpaceOnUse" x="${W / 2 - T / 2}" y="${H / 2 - T / 2}"><rect width="${T * 2}" height="${T * 2}" fill="${turq}"/>
        ${[[0, 0], [2, 0], [0, 2], [2, 2]].map(([a, b]) => knot(a * T, b * T)).join('')}${[[1, 0], [0, 1], [1, 1], [2, 1], [1, 2]].map(([a, b]) => knot(a * T, b * T)).join('')}
        ${one(T / 2, T / 2, lapis, turq, gold)}${one(T * 1.5, T * 1.5, lapis, turq, gold)}${one(T * 1.5, T / 2, milk, lapis, gold)}${one(T / 2, T * 1.5, milk, lapis, gold)}</pattern><linearGradient id="${id}l" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".34"/><stop offset=".35" stop-color="#fff" stop-opacity="0"/><stop offset=".7" stop-color="#fff" stop-opacity=".12"/><stop offset="1" stop-color="#001a4d" stop-opacity=".28"/></linearGradient>`;
      let middle;
      if (loud) {
        const w = tall ? 500 : 780, h = high(f, w, 'Naskh'), X = tall ? 26 : 120, w2 = W - X * 2, hh = h + (tall ? 130 : 150), Y = (H - hh) / 2, e = tall ? 60 : 110;
        const plate = o => `M${X + e} ${Y + o}H${X + w2 - e}q${e * .16} ${hh * .2} ${e * .5} ${hh * .24}q${e * .1} ${hh * .16} ${e * .5 - o} ${hh * .26 - o}q${-e * .4 + o} ${hh * .1 - o} ${-e * .5 + o} ${hh * .26 - o}q${-e * .34} ${hh * .04} ${-e * .5} ${hh * .24}H${X + e}q${-e * .16} ${-hh * .2} ${-e * .5} ${-hh * .24}q${-e * .1} ${-hh * .16} ${-e * .5 + o} ${-hh * .26 + o}q${e * .4 - o} ${-hh * .1 + o} ${e * .5 - o} ${-hh * .26 + o}q${e * .34} ${-hh * .04} ${e * .5} ${-hh * .24}Z`;
        middle = `<rect y="${Y - 34}" width="${W}" height="${hh + 68}" fill="${gold}"/><rect y="${Y - 24}" width="${W}" height="${hh + 48}" fill="${turq}"/>
          <path d="${plate(0)}" fill="${lapis}" stroke="${milk}" stroke-width="9" stroke-linejoin="round"/>
          <path d="${plate(16)}" fill="none" stroke="${gold}" stroke-width="3" stroke-linejoin="round"/>
          ${[X + e * .8, W - X - e * .8].map(cx => petals(cx, H / 2, e * .42, 8, turq) + `<circle cx="${cx}" cy="${H / 2}" r="${e * .09}" fill="${gold}"/>`).join('')}
          ${mark(f, (W - w) / 2, (H - h) / 2, w, `fill="${milk}" stroke="${lapis}" stroke-width="${pen(f, w, 9, 'Naskh')}" paint-order="stroke" stroke-linejoin="round"`, 'Naskh')}`;
      } else {
        const w = tall ? 390 : 362, h = high(f, w, 'Naskh'), R = tall ? 356 : 330;
        middle = `<path d="${star(W / 2, H / 2, R, .86, 16)}" fill="${gold}" stroke="${milk}" stroke-width="8" stroke-linejoin="round"/><path d="${star(W / 2, H / 2, R * .9, .86, 16)}" fill="${turq}"/><g opacity=".9">${petals(W / 2, H / 2, R * .82, 16, milk)}</g>
          <circle cx="${W / 2}" cy="${H / 2}" r="${R * .66}" fill="${lapis}" stroke="${milk}" stroke-width="7"/>${mark(f, (W - w) / 2, (H - h) / 2, w, `fill="${milk}"`, 'Naskh')}`;
      }
      return svg(W, H, `<defs>${tiles}</defs><rect width="${W}" height="${H}" fill="url(#${id})"/>${middle}<rect width="${W}" height="${H}" fill="url(#${id}l)"/>`, 'preserveAspectRatio="xMidYMid slice"');
    },

    // کادر استوری‌بورد با مداد
    story(f, tall, i) {
      const loud = f.size === 'loud', W = 1280, H = 720, w = loud ? 940 : 560, h = high(f, w, 'Playpen'), x = (W - w) / 2, y = loud ? 210 : (H - h) / 2, id = 'p' + uid++, lead = '#2c2d33', red = '#d5392b', px = n => pen(f, w, n, 'Playpen');
      const both = g => `<g filter="url(#${id}a)">${g}</g><g filter="url(#${id}b)" opacity=".55">${g}</g>`;
      return svg(W, H, `<defs><filter id="${id}a" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".018" numOctaves="3" seed="${3 + i}"/><feDisplacementMap in="SourceGraphic" scale="${loud ? 9 : 5}"/></filter><filter id="${id}b" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".024" numOctaves="3" seed="${21 + i}"/><feDisplacementMap in="SourceGraphic" scale="${loud ? 12 : 7}"/></filter>
          <pattern id="${id}h" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(-52)"><path d="M0 4.5h9" stroke="${lead}" stroke-width="3.4"/></pattern><pattern id="${id}k" width="${px(8).toFixed(0)}" height="${px(8).toFixed(0)}" patternUnits="userSpaceOnUse" patternTransform="rotate(-38)"><path d="M0 ${px(4).toFixed(0)}h${px(8).toFixed(0)}" stroke="${lead}" stroke-width="${px(4.6).toFixed(0)}"/></pattern></defs>
        <rect x="16" y="16" width="${W - 32}" height="${H - 32}" fill="#fffdf7"/>
        ${loud ? `<svg x="24" y="24" width="${W - 48}" height="${H - 48}" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice"><g filter="url(#${id}a)" opacity=".5">${hills('none', `url(#${id}h)`)}<g opacity=".8">${poles(lead, 4).replace('<g fill="' + lead, `<g stroke="${lead}" stroke-width="4" fill="url(#${id}h)`)}</g></g></svg>` : ''}
        ${mark(f, x, y, w, `fill="#fffdf7" stroke="#fffdf7" stroke-width="${px(26)}" stroke-linejoin="round"`, 'Playpen')}
        ${both(mark(f, x, y, w, `fill="url(#${id}k)" stroke="${lead}" stroke-width="${px(5)}" stroke-linejoin="round"`, 'Playpen'))}
        ${both(`<g fill="none" stroke="${lead}" stroke-width="6"><path d="M12 18H${W - 10}V${H - 14}H14V10"/></g>`)}
        <g filter="url(#${id}a)" fill="none" stroke="${red}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round">${loud ? `<path d="M1090 626H760M800 590l-44 36 44 38"/>` : `<path d="M110 80h1060v560H110zM300 220h680v280H300zM110 80l190 140M1170 80L980 220M110 640l190-140M1170 640L980 500" stroke-width="5"/>`}</g>`);
    },

    // گرادیان نرم با حرف نازک
    aura(f, tall) {
      const loud = f.size === 'loud', [w, h] = box(f, 'Thin');
      return loud ? svg(w, h, mark(f, 0, 0, w, 'fill="#160a12"', 'Thin'), 'class="line"')
        : `<span class="orb">${svg(w, h, mark(f, 0, 0, w, 'fill="#160a12"', 'Thin'))}</span>`;
    },

    // موج‌های رنگی دهه‌ی هفتاد میلادی
    moj(f, tall) {
      const loud = f.size === 'loud', W = tall ? 780 : 1440, H = tall ? 940 : 860, C = ['#57163b', '#d8352a', '#ff8420', '#ffc62e', '#ffdfe0', '#57163b'];
      if (loud) {
        const w = tall ? 560 : 900, h = high(f, w, 'Moj'), x = (W - w) / 2, y = (H - h) / 2, S = [880, 640, 440, 280, 150, 38].map(n => n * (tall ? .62 : .8));
        return svg(W, H, `<rect width="${W}" height="${H}" fill="#1f8a80"/>${[1180, 1000].map((n, k) => mark(f, x, y, w, `fill="none" stroke="${['#ffc62e', '#1f8a80'][k]}" stroke-width="${pen(f, w, n * (tall ? .62 : .8), 'Moj').toFixed(0)}" stroke-linejoin="round"`, 'Moj')).join('')}
          ${S.map((n, k) => mark(f, x, y, w, `fill="${C[k]}" stroke="${C[k]}" stroke-width="${pen(f, w, n * .5, 'Moj').toFixed(0)}" stroke-linejoin="round"`, 'Moj')).join('')}${mark(f, x, y, w, 'fill="#fff3d6"', 'Moj')}`, 'preserveAspectRatio="xMidYMid slice"');
      }
      const ring = (R, a, n, t) => { let d = ''; for (let i = 0; i < 300; i++) { const q = i / 300 * Math.PI * 2, r = R + a * Math.sin(q * n + t); d += (i ? 'L' : 'M') + (W / 2 + r * Math.cos(q)).toFixed(1) + ' ' + (H / 2 + r * Math.sin(q)).toFixed(1) } return d + 'Z' };
      const w = tall ? 400 : 440, h = high(f, w, 'Moj'), P = ['#d8352a', '#ff8420', '#ffc62e', '#ffdfe0', '#1f8a80', '#57163b']; let g = '';
      for (let k = 0; k < 13; k++) g += `<path d="${ring(980 - k * 58, 46 - k * 1.2, 10, k * .22)}" fill="${P[k % 6]}"/>`;
      return svg(W, H, `<rect width="${W}" height="${H}" fill="#57163b"/>${g}<path d="${ring(262, 26, 10, 2.9)}" fill="#fff3d6"/>${mark(f, (W - w) / 2, (H - h) / 2, w, 'fill="#57163b"', 'Moj')}`, 'preserveAspectRatio="xMidYMid slice"');
    }
  };
  window.DRAW = { svg, mark, high, box, pen, rnd, safe, hills, poles, FA, id: () => 'z' + uid++ };   // برای scenes2.js
}
