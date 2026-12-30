// نقاشی استایل‌های دور دوم: هشت تا سینمایی و چهار تا گرافیکی. قرار و قاعده همون scenes.js: (فیلم، گوشی؟، شماره)
{
  const { svg, mark, high, box, pen, rnd, safe, hills, poles, FA, id } = DRAW;
  const FILL = 'preserveAspectRatio="xMidYMid slice"';
  const WIDE = 'class="wide"';   // کل قاب همیشه دیده بشه و فقط زمینه‌ش تا لبه‌های صفحه بره
  const back = (W, H, fill) => `<rect x="${-W}" width="${W * 3}" height="${H}" fill="${fill}"/>`;
  const mid = (f, W, H, w, font, dy = 0) => { const h = high(f, w, font); return [(W - w) / 2, (H - h) / 2 + dy, w, h] };
  const list = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('');

  // شکل تیتر روی یه توری n ستونه: هر خونه پره یا خالی. برای گلیم
  const knots = (f, n, font) => {
    const [bw, bh] = box(f, font), rows = Math.max(1, Math.round(n * bh / bw)), k = 5;
    try {
      const c = document.createElement('canvas'); c.width = n * k; c.height = rows * k;
      const g = c.getContext('2d', { willReadFrequently: true }), m = (FACES[font] || {})[f.mark];
      g.scale(n * k / bw, n * k / bw);
      if (m) g.fill(new Path2D(m.d), 'evenodd');
      else { g.font = `900 120px ${font},${FA}`; g.textAlign = 'center'; g.fillText(f.title, bw / 2, bh * .74) }
      const px = g.getImageData(0, 0, c.width, c.height).data, on = [];
      for (let y = 0; y < rows; y++) for (let x = 0; x < n; x++) {
        let q = 0; for (let j = 0; j < k; j++) for (let i = 0; i < k; i++) q += px[((y * k + j) * n * k + x * k + i) * 4 + 3] > 127;
        if (q > k * k * .46) on.push([x, y]);
      }
      return { rows, on };
    } catch (e) { return null }
  };

  Object.assign(SCENES, {
    // نور پنجره‌ی کرکره‌ای؛ هر جا نور افتاده رنگ حرف‌ها برعکس می‌شه
    noir(f, tall) {
      const loud = f.size === 'loud', W = tall ? 780 : 1440, H = tall ? 980 : 800, k = id();
      const [x, y, w] = mid(f, W, H, loud ? (tall ? 660 : 940) : (tall ? 330 : 360), 'Noir', loud ? -10 : 60);
      const film = `<radialGradient id="${k}v" cx=".5" cy=".46" r=".78"><stop offset=".35" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".92"/></radialGradient><linearGradient id="${k}l" x1="0" x2="1" y1="0" y2=".7"><stop offset="0" stop-color="#fffdf4"/><stop offset="1" stop-color="#a7a39a"/></linearGradient>`;
      if (loud) {
        const n = tall ? 11 : 9, X = tall ? 30 : 150, Y = tall ? 90 : 50, bw = W - X * 2, st = (H - Y * 2) / n;
        const slats = list(n, i => `<path d="M${X + 90 - i * 7} ${Y + i * st}h${bw - 40}l${-st * .42} ${st * .64}h${-bw + 40}z"/>`);
        const word = c => `<g transform="rotate(-3 ${W / 2} ${H / 2})">${mark(f, x, y, w, `fill="${c}"`, 'Noir')}</g>`;
        return svg(W, H, `<defs>${film}<clipPath id="${k}">${slats}</clipPath><filter id="${k}b"><feGaussianBlur stdDeviation="7"/></filter></defs>
          <rect width="${W}" height="${H}" fill="#0c0c0c"/><g class="blinds"><g fill="url(#${k}l)" opacity=".35" filter="url(#${k}b)">${slats}</g><g fill="url(#${k}l)">${slats}</g>
          <g clip-path="url(#${k})"><svg x="${X - 60}" y="${Y}" width="${bw + 120}" height="${H - Y * 2}" viewBox="0 0 1600 900" ${FILL}><g opacity=".2">${poles('#0c0c0c', 7)}</g></svg></g></g>
          ${word('#fbf8ee')}<g clip-path="url(#${k})">${word('#0c0c0c')}</g>
          <rect width="${W}" height="${H}" fill="url(#${k}v)" opacity=".8"/>`, FILL);
      }
      const cy = H * .66;
      return svg(W, H, `<defs>${film}<linearGradient id="${k}c" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#fffdf4" stop-opacity=".85"/><stop offset="1" stop-color="#fffdf4" stop-opacity=".04"/></linearGradient><radialGradient id="${k}p"><stop offset="0" stop-color="#fffdf4"/><stop offset=".72" stop-color="#d9d5ca"/><stop offset="1" stop-color="#8b877f"/></radialGradient></defs>
        <rect width="${W}" height="${H}" fill="#0a0a0a"/><path d="M${W / 2 - 34} 118L${W / 2 - (tall ? 330 : 430)} ${cy}H${W / 2 + (tall ? 330 : 430)}L${W / 2 + 34} 118z" fill="url(#${k}c)"/>
        <ellipse cx="${W / 2}" cy="${cy}" rx="${tall ? 330 : 430}" ry="${tall ? 118 : 112}" fill="url(#${k}p)"/>
        <path d="M${W / 2 - 2} 0h4v70h-4zM${W / 2 - 70} 122q8-56 70-58 62 2 70 58z" fill="#000"/><path d="M${W / 2 - 70} 122h140l-6 7H${W / 2 - 64}z" fill="#fffdf4"/>
        <g transform="translate(0 ${cy - H / 2 - 60})"><g opacity=".3" transform="translate(${W / 2} ${y + high(f, w, 'Noir')}) skewX(38) scale(1 -.55) translate(${-W / 2} ${-y - high(f, w, 'Noir')})">${mark(f, x, y, w, 'fill="#0a0a0a"', 'Noir')}</g>${mark(f, x, y - 26, w, 'fill="#0a0a0a"', 'Noir')}</g>`, FILL);
    },

    // میان‌نویس فیلم صامت: قاب، گوشه‌های نقش‌دار و آیریس
    samet(f, tall) {
      const loud = f.size === 'loud', W = tall ? 780 : 1440, H = tall ? 1000 : 820, k = id(), r = rnd(loud ? 4 : 9), cream = '#efe2c4', dark = '#17120c';
      const X = tall ? 34 : 70, Y = tall ? 34 : 54, w2 = W - X * 2, h2 = H - Y * 2;
      const corner = `<g fill="none" stroke="${cream}" stroke-width="4"><path d="M0 120V0H120M16 150V16H150M16 104q44-8 48-44 4-34 40-44M34 92q8-6 6-20-2-18 14-24 14-4 12 10-4 12-16 8"/><circle cx="106" cy="42" r="7"/><circle cx="42" cy="106" r="7"/></g><path d="M64 60l8-14 14-8-14-8-8-14-8 14-14 8 14 8z" transform="translate(28 40) scale(.9)" fill="${cream}"/>`;
      const frame = `<path d="M${X + 120} ${Y}H${X + w2 - 120}M${X + 120} ${Y + h2}H${X + w2 - 120}M${X} ${Y + 120}V${Y + h2 - 120}M${X + w2} ${Y + 120}V${Y + h2 - 120}M${X + 150} ${Y + 16}H${X + w2 - 150}M${X + 150} ${Y + h2 - 16}H${X + w2 - 150}M${X + 16} ${Y + 150}V${Y + h2 - 150}M${X + w2 - 16} ${Y + 150}V${Y + h2 - 150}" stroke="${cream}" stroke-width="4"/>
        ${[[X, Y, 1, 1], [X + w2, Y, -1, 1], [X, Y + h2, 1, -1], [X + w2, Y + h2, -1, -1]].map(([a, b, c, d]) => `<g transform="translate(${a} ${b}) scale(${c} ${d})">${corner}</g>`).join('')}`;
      const dust = `<g class="dust" stroke="${cream}" fill="${cream}">${list(tall ? 16 : 26, () => `<circle cx="${(r() * W).toFixed(0)}" cy="${(r() * H).toFixed(0)}" r="${(r() * 2.4 + .5).toFixed(1)}" stroke="none" opacity="${(.2 + r() * .5).toFixed(2)}"/>`)}<path d="M${W * .23} 0q4 ${H / 2}-3 ${H}M${W * .71} 0q-5 ${H / 2} 2 ${H}" fill="none" stroke-width="1.4" opacity=".28"/></g>`;
      const [x, y, w, h] = mid(f, W, H, loud ? (tall ? 520 : 760) : (tall ? 420 : 400), 'Ruqaa');
      if (!loud) return svg(W, H, `${back(W, H, dark)}${frame}${mark(f, x, y - 12, w, `fill="${cream}"`, 'Ruqaa')}
        <path d="M${W / 2 - 150} ${y + h + 40}h120m60 0h120M${W / 2} ${y + h + 26}l14 14-14 14-14-14z" stroke="${cream}" stroke-width="3" fill="${cream}"/>${dust}`, WIDE);
      const R = tall ? 372 : 392;
      return svg(W, H, `<defs><clipPath id="${k}"><circle cx="${W / 2}" cy="${H / 2}" r="${R}"/></clipPath><radialGradient id="${k}g"><stop offset=".55" stop-color="${dark}" stop-opacity="0"/><stop offset="1" stop-color="${dark}"/></radialGradient><linearGradient id="${k}s" x2="0" y2="1"><stop offset="0" stop-color="#8f7e5e"/><stop offset=".7" stop-color="#e7d5ae"/></linearGradient></defs>
        <rect width="${W}" height="${H}" fill="${dark}"/><g class="iris"><g clip-path="url(#${k})"><rect x="${W / 2 - R}" y="${H / 2 - R}" width="${R * 2}" height="${R * 2}" fill="url(#${k}s)"/><svg x="${W / 2 - R - 40}" y="${H / 2 - R}" width="${R * 2 + 80}" height="${R * 2}" viewBox="0 0 1600 900" ${FILL}>${hills('#8b7a5a', '#4f4330')}${poles('#2a2218', 5)}</svg><circle cx="${W / 2}" cy="${H / 2}" r="${R + 2}" fill="url(#${k}g)"/></g></g>
        ${mark(f, x, y, w, `fill="${dark}" stroke="${dark}" stroke-width="${pen(f, w, 30, 'Ruqaa')}" stroke-linejoin="round" opacity=".82"`, 'Ruqaa')}${mark(f, x, y, w, `fill="${cream}"`, 'Ruqaa')}${dust}`, FILL);
    },

    // تابلوی سردر سینما با ریل حروف و لامپ‌های دورش
    sardar(f, tall) {
      const loud = f.size === 'loud', W = tall ? 780 : 1440, H = tall ? 900 : 800, k = id(), red = '#d5261b', milk = '#fff6da', night = '#0b2230';
      const X = loud ? (tall ? 46 : 150) : (tall ? 170 : 480), w2 = W - X * 2, [x, y, w, h] = mid(f, W, H, w2 - (loud ? (tall ? 70 : 150) : 90), 'Lalezar', loud ? 10 : 0);
      const Y = y - (loud ? 74 : 60), h2 = h + (loud ? 148 : 120), gap = tall ? 34 : 38, B = 30, bulbs = [];
      const nx = Math.round((w2 + B * 2) / gap), ny = Math.max(2, Math.round((h2 + B * 2) / gap));
      for (let i = 0; i <= nx; i++) bulbs.push([X - B + (w2 + B * 2) * i / nx, Y - B], [X - B + (w2 + B * 2) * i / nx, Y + h2 + B]);
      for (let i = 1; i < ny; i++) bulbs.push([X - B, Y - B + (h2 + B * 2) * i / ny], [X + w2 + B, Y - B + (h2 + B * 2) * i / ny]);
      const half = o => bulbs.filter((_, i) => (i >> 1) % 2 === o).map(([a, b]) => `<use href="#${k}u" x="${a.toFixed(1)}" y="${b.toFixed(1)}"/>`).join('');
      const ray = list(24, i => `<path d="M${W / 2} ${H / 2}L${(W / 2 + 1300 * Math.cos(i * Math.PI / 12)).toFixed(0)} ${(H / 2 + 1300 * Math.sin(i * Math.PI / 12)).toFixed(0)}L${(W / 2 + 1300 * Math.cos((i + .5) * Math.PI / 12)).toFixed(0)} ${(H / 2 + 1300 * Math.sin((i + .5) * Math.PI / 12)).toFixed(0)}z"/>`);
      const fan = tall ? 90 : 150;
      return svg(W, H, `<defs><radialGradient id="${k}b"><stop offset="0" stop-color="#fffbe6"/><stop offset=".3" stop-color="#ffd257"/><stop offset=".5" stop-color="#ff9d1e" stop-opacity=".55"/><stop offset="1" stop-color="#ff9d1e" stop-opacity="0"/></radialGradient><g id="${k}u"><circle r="21" fill="url(#${k}b)"/><circle r="8" fill="#fff8dc"/></g>
          <radialGradient id="${k}w"><stop offset="0" stop-color="#fffdf1"/><stop offset="1" stop-color="${milk}"/></radialGradient><radialGradient id="${k}n" r=".75"><stop offset="0" stop-color="#7a1f2a"/><stop offset=".55" stop-color="#1d2a3c"/><stop offset="1" stop-color="${night}"/></radialGradient></defs>
        ${back(W, H, `url(#${k}n)`)}<g fill="#fff" opacity=".045">${ray}</g>
        <path d="M${X - B - 26} ${Y - B - 26}h${w2 + B * 2 + 52}v${h2 + B * 2 + 52}h${-w2 - B * 2 - 52}z" fill="${red}"/><path d="M${X - B - 26} ${Y + h2 + B + 26}h${w2 + B * 2 + 52}l-34 34H${X - B + 8}z" fill="#8e130c"/>
        ${loud ? `<path d="M${W / 2 - fan} ${Y - B - 26}q0-${fan * .7} ${fan}-${fan * .74} ${fan} ${fan * .04} ${fan} ${fan * .74}z" fill="${red}"/><g stroke="${milk}" stroke-width="5" fill="none" stroke-linecap="round">${list(7, i => { const a = Math.PI * (i + 1) / 8; return `<path d="M${(W / 2 + 26 * Math.cos(a)).toFixed(0)} ${(Y - B - 34 - 16 * Math.sin(a)).toFixed(0)}L${(W / 2 + fan * .76 * Math.cos(a)).toFixed(0)} ${(Y - B - 30 - fan * .54 * Math.sin(a)).toFixed(0)}"/>` })}</g>` : ''}
        <rect x="${X}" y="${Y}" width="${w2}" height="${h2}" fill="url(#${k}w)"/><g stroke="#d9c999" stroke-width="3">${list(loud ? 4 : 3, i => `<path d="M${X} ${Y + h2 * (i + .5) / (loud ? 4 : 3)}h${w2}"/>`)}</g>
        ${mark(f, x, y, w, 'fill="#15110d"', 'Lalezar')}<g class="bulb">${half(0)}</g><g class="bulb two">${half(1)}</g>`, WIDE);
    },

    // غروب بیابون؛ تیرهای برق فیلم این‌جا تیر تلگرافن
    western(f, tall) {
      const loud = f.size === 'loud', W = tall ? 780 : 1440, H = tall ? 980 : 800, k = id(), S = (n, a, b) => tall ? a : b;
      const [x, y, w, h] = mid(f, W, H, loud ? (tall ? 720 : 1120) : (tall ? 270 : 260), 'Western', loud ? (tall ? -20 : 0) : 0), hz = H * .74;
      const mesa = (a, b, c, t) => `M${a} ${hz + 40}l${b * .12} ${-c * .45} ${b * .05} -8 ${b * .03} ${-c * .5}h${b * .56}l${b * .04} ${c * .3} ${b * .06} 10 ${b * .02} ${c * .34} ${b * .1} ${c * .4}z`;
      const cactus = (a, b, s) => `<path transform="translate(${a} ${b}) scale(${s})" d="M-9 0V-92q0-12 9-12t9 12v34h14v-22q0-9 7-9t7 9v28q0 12-12 12H9V0zM-9-34h-12q-12 0-12-12v-22q0-8 7-8t7 8v18h10z"/>`;
      const long = d => list(d, i => `<g transform="translate(${-i * 2} ${i * 2})">${mark(f, x, y, w, 'fill="#3d0f0d"', 'Western')}</g>`);
      return svg(W, H, `<defs><linearGradient id="${k}" x2="0" y2="1"><stop offset="0" stop-color="#a92a1f"/><stop offset=".3" stop-color="#e8542a"/><stop offset=".62" stop-color="#ffb14d"/><stop offset=".8" stop-color="#ffd98b"/></linearGradient></defs>
        <rect width="${W}" height="${H}" fill="url(#${k})"/><circle cx="${loud ? W * .5 : W * .5}" cy="${loud ? H * .44 : hz - 70}" r="${loud ? (tall ? 260 : 300) : 170}" fill="#ffe9b0"/>
        <g fill="#c4452a"><path d="${mesa(-60, 520, tall ? 200 : 250)}"/><path d="${mesa(W - 420, 520, tall ? 160 : 200)}"/></g><g fill="#8b2419">${loud ? `<path d="${mesa(W * .3, 330, 110)}"/>` : ''}<path d="${mesa(-190, 420, 150)}"/><path d="${mesa(W - 230, 420, 120)}"/></g>
        <path d="M0 ${hz + 20}q${W * .3} -26 ${W * .55} -4t${W * .45} -6V${H}H0z" fill="#5a1712"/>
        ${loud ? `<svg x="0" y="${tall ? 0 : -60}" width="${W}" height="${H + (tall ? 40 : 90)}" viewBox="${tall ? '40 0 700 900' : '0 0 1600 900'}" ${FILL}><g opacity=".9">${poles('#3d0f0d', 4)}</g></svg>${long(8)}${mark(f, x, y, w, `fill="#fff1cf"`, 'Western')}`
          : `<g transform="translate(0 ${hz - y - h - 2})"><g transform="translate(0 ${y + h}) scale(1 -1.5) translate(0 ${-y - h})" opacity=".45">${mark(f, x, y, w, 'fill="#2a0908"', 'Western')}</g>${mark(f, x, y, w, 'fill="#2a0908"', 'Western')}</g>`}
        <g fill="#2a0908">${cactus(W * (loud ? .1 : .2), H * .96, loud ? 1.5 : 1.1)}${cactus(W * .9, H * .9, .8)}</g><path d="M0 ${H - 26}q${W * .25} -20 ${W * .5} -2t${W * .5} -6V${H}H0z" fill="#2a0908"/>`, FILL);
    },

    // نوار نگاتیو روی میز نور: همه‌ی رنگ‌ها برعکس‌ان
    negative(f, tall) {
      const loud = f.size === 'loud', W = tall ? 780 : 1440, H = tall ? 940 : 820, k = id(), base = '#b8501f', deep = '#3a1206', pale = '#ffc592';
      const strip = (Y, sh, inner, off = 0, fw = sh * 1.36) => {
        const e = sh * .16, n = Math.ceil((W + 500) / 34), fr = Math.ceil((W / 2 + 260) / (fw + 18));
        return `<g><path d="M-250 ${Y}H${W + 250}V${Y + sh}H-250z" fill="${base}"/><g fill="#fffbf0">${list(n, i => `<rect x="${-246 + i * 34}" y="${Y + e * .2}" width="19" height="${e * .5}" rx="4"/><rect x="${-246 + i * 34}" y="${Y + sh - e * .7}" width="19" height="${e * .5}" rx="4"/>`)}</g>
          ${list(fr * 2 + 1, n => { const i = n - fr, a = W / 2 - fw / 2 + off + i * (fw + 18), me = !i; return `<svg x="${a}" y="${Y + e}" width="${fw}" height="${sh - e * 2}" viewBox="0 0 1600 ${(1600 * (sh - e * 2) / fw).toFixed(0)}" ${FILL}><rect width="1600" height="1400" fill="${deep}"/>${me ? inner : `<g opacity=".85">${hills('#8c3a16', pale)}${i % 2 ? poles(pale, 6) : ''}</g>`}</svg>
            <text x="${a + fw * .5}" y="${Y + e * .92}" font-family="${FA}" font-weight="700" font-size="${(e * .27).toFixed(0)}" fill="${pale}" text-anchor="middle">${(24 + i).toLocaleString('fa-IR')}</text>` })}</g>`;
      };
      const pic = (w, bg) => { const h = high(f, w, 'Kufi'); return ih => `${bg}${mark(f, (1600 - w) / 2, (ih - h) / 2, w, `fill="${loud ? '#fff4e2' : pale}"`, 'Kufi')}` };
      if (loud) {
        const sh = tall ? 520 : 600, fw = tall ? 660 : 1010, ih = 1600 * (sh * .68) / fw;
        return svg(W, H, `<rect width="${W}" height="${H}" fill="#fffbf0"/><g transform="rotate(${tall ? -5 : -3} ${W / 2} ${H / 2})">${strip(H / 2 - sh / 2, sh, pic(1330, `<g opacity=".9">${hills('#8c3a16', '#e58a4d')}${poles('#e58a4d', 6)}</g>`)(ih), 0, fw)}</g>`, FILL);
      }
      const sh = tall ? 236 : 218, fw = sh * 1.36, ih = 1600 * .5, ys = tall ? [30, 352, 674] : [36, 301, 566];
      return svg(W, H, `<rect width="${W}" height="${H}" fill="#fffbf0"/><g transform="rotate(1.4 ${W / 2} ${H / 2})">${ys.map((Y, i) => strip(Y, sh, i === 1 ? pic(1100, '')(ih) : `<g opacity=".85">${hills('#8c3a16', pale)}</g>`, i === 1 ? 0 : 70, fw)).join('')}
        <path d="M${W / 2 - fw * .66} ${H / 2 - 8}q20-${sh * .78} ${fw * .7}-${sh * .7} ${fw * .74} 14 ${fw * .6} ${sh * .74}-60 ${sh * .74}-${fw * .74} ${sh * .66}-${fw * .62}-20-${fw * .54}-${sh * .8}" fill="none" stroke="#1226c9" stroke-width="9" stroke-linecap="round"/></g>`, FILL);
    },

    // کلاکت و گچ
    kelaket(f, tall) {
      const loud = f.size === 'loud', W = tall ? 780 : 1440, H = tall ? 900 : 860, k = id(), ink = '#17191b';
      const w2 = loud ? (tall ? 720 : 1060) : (tall ? 400 : 430), h2 = loud ? 480 : 236, X = (W - w2) / 2, Y = (H - h2) / 2 + (loud ? 70 : 60), sh = loud ? 74 : 32, n = loud ? (tall ? 8 : 11) : 8;
      const bars = up => `<g clip-path="url(#${k}s)">${list(n + 2, i => `<path d="M${(i - 1) * w2 / n} 0h${w2 / n / 2}l${up ? '' : '-'}${sh * .8} ${sh}h${-w2 / n / 2}z" fill="#fff"/>`)}</g>`;
      const [x, y, w] = mid(f, W, H, w2 * (loud ? .84 : .74), 'Playpen'), ty = Y + (loud ? h2 * .19 : h2 * .3), th = high(f, w2 * .84, 'Playpen'), tape = (a, b, r, c, s = 1) => `<path transform="translate(${a} ${b}) rotate(${r}) scale(${s})" d="M-70-15h140v30h-55v80h-30v-80h-55z" fill="${c}"/>`;
      const rowY = Y + h2 * (loud ? .7 : .66), t = (a, b, s, z, o = 1) => `<text x="${a}" y="${b}" font-family="Playpen,${FA}" font-weight="700" font-size="${z}" fill="#fff" opacity="${o}" text-anchor="middle">${s}</text>`;
      const cell = (i, a, b) => { const c = X + w2 - w2 / 6 - i * w2 / 3; return t(c, rowY + (loud ? 38 : 24), a, loud ? 24 : 15, .7) + t(c, rowY + h2 * (loud ? .25 : .28), b, loud ? (tall ? 40 : 54) : 21) };
      const [d, m] = [f.facts?.[0]?.[1] || '', f.facts?.[1]?.[1] || ''];
      return svg(W, H, `<defs><clipPath id="${k}s"><rect width="${w2}" height="${sh}"/></clipPath><filter id="${k}c" x="-5%" y="-10%" width="110%" height="120%"><feTurbulence type="fractalNoise" baseFrequency=".42 .3" numOctaves="3" seed="7" result="n"/><feColorMatrix in="n" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -3.6 2.95" result="m"/><feComposite in="SourceGraphic" in2="m" operator="in"/></filter></defs>
        ${back(W, H, '#dedbd2')}<path d="M${-W} ${H * .82}h${W * 3}V${H}h${-W * 3}z" fill="#cbc7bb"/>${tape(W * .1, H * .13, -12, '#ff4fa0', tall ? .7 : 1)}${tape(W * .91, H * .9, 24, '#19b7d8', tall ? .7 : 1)}${tape(W * (tall ? .84 : .93), H * .1, 78, '#f6d21f', .62)}
        <g transform="rotate(${loud ? -2 : 3} ${W / 2} ${H / 2})"><path d="M${X + 14} ${Y + 18}h${w2}v${h2}h${-w2}z" fill="#0003"/>
          <g transform="translate(${X} ${Y - sh})"><rect width="${w2}" height="${sh + 2}" fill="${ink}"/>${bars(0)}</g><rect x="${X}" y="${Y}" width="${w2}" height="${h2}" fill="${ink}"/>
          <g class="clap" style="transform-origin:${X + w2 - 20}px ${Y - sh}px"><g transform="translate(${X} ${Y - sh * 2})"><rect width="${w2}" height="${sh}" fill="${ink}"/>${bars(1)}</g></g><circle cx="${X + w2 - sh * .4}" cy="${Y - sh}" r="${sh * .17}" fill="#a9adb0"/>
          <path d="M${X + 16} ${rowY}h${w2 - 32}M${X + w2 / 3} ${rowY}v${h2 * .27}M${X + w2 * 2 / 3} ${rowY}v${h2 * .27}" stroke="#fff" stroke-width="${loud ? 4 : 2.4}" opacity=".85"/>
          <g filter="url(#${k}c)">${mark(f, X + (w2 - (loud ? w2 * .84 : w2 * .74)) / 2, Y + (rowY - Y - high(f, loud ? w2 * .84 : w2 * .74, 'Playpen')) / 2, loud ? w2 * .84 : w2 * .74, 'fill="#fff"', 'Playpen')}</g>
          ${cell(0, 'تاریخ', safe(d))}${cell(1, 'مدت', safe(m))}${cell(2, 'فیلم', ['یک', 'دو', 'سه', 'چهار', 'پنج'][FILMS.indexOf(f)] || '')}</g>`, WIDE);
    },

    // میز تدوین: مانیتور، باندهای صدا و تصویر، و خط پخش
    tadvin(f, tall) {
      const loud = f.size === 'loud', W = tall ? 780 : 1440, H = tall ? 980 : 840, r = rnd(loud ? 3 : 8), k = id();
      const vh = loud ? H * (tall ? .44 : .56) : H * .4, vw = Math.min(W - 60, vh * 16 / 9), vx = (W - vw) / 2, vy = 30, ty = vy + vh + 64, row = (H - ty - 20) / 4.4;
      const w = vw * (loud ? .86 : .3), h = high(f, w, 'Vazir'), clip = (a, b, c, col, wave) => {
        const y = ty + 30 + b * row, hh = row - 9; let s = `<rect x="${a}" y="${y}" width="${c}" height="${hh}" rx="7" fill="${col}"/>`;
        if (wave) { let d = ''; for (let i = 6; i < c - 6; i += 5) { const q = (hh * .1 + r() * r() * hh * .7) / 2; d += `M${(a + i).toFixed(0)} ${(y + hh / 2 - q).toFixed(1)}v${(q * 2).toFixed(1)}` } s += `<path d="${d}" stroke="#fff" stroke-opacity=".62" stroke-width="2.6"/>` }
        return s;
      };
      const code = '00:' + (f.time || '00:00') + ':12', ph = loud ? W * .4 : W * .5;
      const lanes = loud
        ? clip(30, 0, W * .3, '#2f7df0') + clip(34 + W * .3, 0, W * .37, '#2f7df0') + clip(38 + W * .67, 0, W - 68 - W * .67, '#7a5cf0') + clip(W * .22, 1, W * .16, '#d64f8f') + clip(30, 2, W - 60, '#1f9d63', 1) + clip(W * .12, 3, W * .5, '#d98a1f', 1) + clip(W * .66, 3, W * .22, '#d98a1f', 1)
        : clip(W / 2 - 34, 0, 68, '#2f7df0') + clip(W / 2 - 34, 2, 68, '#1f9d63', 1);
      return svg(W, H, `<rect width="${W}" height="${H}" fill="#17181d"/><rect x="${vx}" y="${vy}" width="${vw}" height="${vh}" fill="#000"/>
        ${loud ? `<svg x="${vx}" y="${vy}" width="${vw}" height="${vh}" viewBox="0 0 1600 900" ${FILL}><rect width="1600" height="900" fill="#e9502e"/><g opacity=".9">${hills('#b8341a', '#7a1c10')}${poles('#7a1c10', 4)}</g></svg>` : ''}
        ${mark(f, (W - w) / 2, vy + (vh - h) / 2, w, 'fill="#fff"', 'Vazir')}<g fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2"><rect x="${vx + vw * .05}" y="${vy + vh * .05}" width="${vw * .9}" height="${vh * .9}"/><path d="M${W / 2 - 16} ${vy + vh / 2}h32M${W / 2} ${vy + vh / 2 - 16}v32"/></g>
        <text x="${W / 2}" y="${vy + vh + 42}" text-anchor="middle" direction="ltr" font-family="ui-monospace,Menlo,Consolas,monospace" font-weight="700" font-size="${tall ? 30 : 32}" fill="#f2f3f7">${safe(code)}</text>
        <g fill="#21232b">${list(4, i => `<rect x="20" y="${ty + 26 + i * row}" width="${W - 40}" height="${row - 1}"/>`)}</g><path d="${list(tall ? 40 : 72, i => `M${20 + i * (W - 40) / (tall ? 39 : 71)} ${ty + 22}v${i % 6 ? -7 : -15}`)}" stroke="#7d818f" stroke-width="2"/>${lanes}
        <g class="playhead"><path d="M${ph} ${ty + 4}V${H - 14}" stroke="#ff4438" stroke-width="3.5"/><path d="M${ph - 13} ${ty - 6}h26v14l-13 13-13-13z" fill="#ff4438"/></g>`, FILL);
    },

    // لبه‌ی سیاره و طلوع
    faza(f, tall) {
      const loud = f.size === 'loud', W = tall ? 780 : 1440, H = tall ? 1040 : 840, k = id(), r = rnd(loud ? 13 : 29);
      const [x, y, w, h] = mid(f, W, H, loud ? (tall ? 640 : 1000) : (tall ? 230 : 250), 'Space', loud ? (tall ? -150 : -110) : (tall ? -330 : -40));
      const stars = `<g fill="#fff">${list(tall ? 150 : 230, () => { const q = r(); return `<circle cx="${(r() * W).toFixed(0)}" cy="${(r() * H).toFixed(0)}" r="${(.5 + q * q * q * 2.2).toFixed(1)}" opacity="${(.25 + r() * .75).toFixed(2)}"/>` })}</g>`;
      const R = tall ? 900 : 1500, cy = loud ? H * .74 + R : 0, sx = loud ? W * .5 : 0;
      const defs = `<radialGradient id="${k}s"><stop offset="0" stop-color="#fff"/><stop offset=".12" stop-color="#ffe7bd"/><stop offset=".35" stop-color="#ff9a4a" stop-opacity=".55"/><stop offset="1" stop-color="#ff6a2a" stop-opacity="0"/></radialGradient><radialGradient id="${k}a" gradientUnits="userSpaceOnUse" cx="${W / 2}" cy="${cy}" r="${R + 46}"><stop offset="${(R / (R + 46)).toFixed(4)}" stop-color="#bfe6ff"/><stop offset="${((R + 12) / (R + 46)).toFixed(4)}" stop-color="#3f8dff" stop-opacity=".7"/><stop offset="1" stop-color="#1a3cff" stop-opacity="0"/></radialGradient>
        <linearGradient id="${k}t" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".55" stop-color="#cfe6ff"/><stop offset="1" stop-color="#ffb27a"/></linearGradient><radialGradient id="${k}n"><stop offset="0" stop-color="#2b3fb0" stop-opacity=".55"/><stop offset="1" stop-color="#2b3fb0" stop-opacity="0"/></radialGradient>`;
      if (loud) return svg(W, H, `<defs>${defs}</defs><rect width="${W}" height="${H}" fill="#03050d"/><ellipse cx="${W * .3}" cy="${H * .3}" rx="${W * .5}" ry="${H * .4}" fill="url(#${k}n)"/>${stars}
        <circle cx="${W / 2}" cy="${cy}" r="${R + 46}" fill="url(#${k}a)"/><g class="sunrise"><ellipse cx="${sx}" cy="${H * .74}" rx="${W * .62}" ry="26" fill="url(#${k}s)"/><circle cx="${sx}" cy="${H * .742}" r="${tall ? 150 : 210}" fill="url(#${k}s)"/></g><circle cx="${W / 2}" cy="${cy + 4}" r="${R}" fill="#02030a"/>
        ${mark(f, x, y, w, `fill="url(#${k}t)" stroke="#eaf4ff" stroke-width="${pen(f, w, 3, 'Space')}"`, 'Space')}`, FILL);
      const px = tall ? W * .5 : W * .66, py = tall ? H * .62 : H * .56, pr = tall ? 250 : 270, ring = `<path fill-rule="evenodd" d="M${-pr * 1.95} 0a${pr * 1.95} ${pr * .42} 0 1 0 ${pr * 3.9} 0a${pr * 1.95} ${pr * .42} 0 1 0 ${-pr * 3.9} 0zM${-pr * 1.38} 0a${pr * 1.38} ${pr * .27} 0 1 0 ${pr * 2.76} 0a${pr * 1.38} ${pr * .27} 0 1 0 ${-pr * 2.76} 0z" fill="url(#${k}r)"/>`;
      return svg(W, H, `<defs>${defs}<radialGradient id="${k}p" cx=".3" cy=".28" r=".85"><stop offset="0" stop-color="#ffd9ad"/><stop offset=".4" stop-color="#e2793f"/><stop offset=".78" stop-color="#4a1c36"/><stop offset="1" stop-color="#0b0714"/></radialGradient><linearGradient id="${k}r"><stop offset="0" stop-color="#ffe3c2" stop-opacity=".85"/><stop offset=".6" stop-color="#d79a78" stop-opacity=".6"/><stop offset="1" stop-color="#6a4a6e" stop-opacity=".25"/></linearGradient><mask id="${k}k" maskUnits="userSpaceOnUse" x="${-pr * 2}" y="${-pr * 2}" width="${pr * 4}" height="${pr * 4}"><rect x="${-pr * 2}" y="${-pr * 2}" width="${pr * 4}" height="${pr * 4}" fill="#fff"/><path d="M${-pr} 0A${pr} ${pr} 0 0 1 ${pr} 0z" fill="#000"/></mask></defs>
        <rect width="${W}" height="${H}" fill="#03050d"/><ellipse cx="${W * .75}" cy="${H * .4}" rx="${W * .5}" ry="${H * .5}" fill="url(#${k}n)"/>${stars}<circle cx="${px}" cy="${py}" r="${pr}" fill="url(#${k}p)"/><g transform="translate(${px} ${py}) rotate(-16)" ><g mask="url(#${k}k)">${ring}</g></g>
        <g transform="translate(${tall ? 0 : -W * .3} 0)">${mark(f, x, y, w, `fill="#eaf4ff" stroke="#eaf4ff" stroke-width="${pen(f, w, 1.6, 'Space')}"`, 'Space')}</g>`, FILL);
    },

    // گلیم: تیتر گره‌به‌گره بافته شده
    gelim(f, tall) {
      const loud = f.size === 'loud', C = { red: '#a3202b', navy: '#1b2c57', cream: '#f4e5c5', gold: '#dd9528', green: '#33684f' };
      const u = loud ? 10 : tall ? 7 : 8, cols = loud ? (tall ? 77 : 143) : tall ? 111 : 179, rows = loud ? (tall ? 95 : 79) : tall ? 135 : 97, W = cols * u, H = rows * u, g = Array.from({ length: rows }, () => Array(cols).fill(loud ? 'red' : 'navy'));
      const set = (x, y, c) => { if (x >= 0 && y >= 0 && x < cols && y < rows) g[y][x] = c };
      for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {   // حاشیه‌ها از لبه به داخل
        const d = Math.min(x, y, cols - 1 - x, rows - 1 - y), along = d === Math.min(y, rows - 1 - y) ? Math.abs(x - (cols - 1) / 2) : Math.abs(y - (rows - 1) / 2);
        if (d < 1) g[y][x] = 'navy'; else if (d < 2) g[y][x] = 'cream';
        else if (d < 9) { const q = Math.abs(((along + 6) % 12) - 6), z = Math.abs(d - 5); g[y][x] = q + z < 2 ? 'gold' : q + z < 4 ? (loud ? 'red' : 'green') : q + z < 5 ? 'cream' : loud ? 'navy' : 'red' }
        else if (d < 10) g[y][x] = 'cream'; else if (d < 11) g[y][x] = 'gold';
      }
      const gem = (cx, cy, R, a) => { for (let j = -R; j <= R; j++) for (let i = -R; i <= R; i++) { const q = Math.abs(i) + Math.abs(j); if (q <= R) set(cx + i, cy + j, a[Math.min(a.length - 1, Math.floor((R - q) / 2))]) } };
      const n = Math.round(cols * (loud ? (tall ? .69 : .72) : (tall ? .68 : .47))), t = knots(f, n, 'Kufi'), cx = Math.floor(cols / 2), cy = Math.floor(rows / 2);
      const many = loud ? (tall ? 1 : 3) : tall ? 1 : 4, gap = loud ? (tall ? 17 : 17) : tall ? 28 : 19;
      if (loud) { for (const s of [-1, 1]) for (let i = -many; i <= many; i++) gem(cx + i * gap, cy + s * (tall ? 26 : 20), 7, ['cream', 'navy', 'gold', 'red']) }
      else {
        const R = Math.floor(rows / 2) - 15, a = R / (cols / 2 - 15);   // ترنج لوزی وسط
        for (let y = -R; y <= R; y++) for (let x = -cx + 12; x <= cx - 12; x++) { const q = Math.abs(x) * a + Math.abs(y); if (q <= R) { const z = R - q; set(cx + x, cy + y, z < 2 ? 'cream' : z < 8 ? 'red' : z < 10 ? 'gold' : 'green') } }
        for (const i of [-1, 1]) for (const s of [-1, 1]) gem(cx + i * (cx - 21), cy + s * (cy - 21), 7, ['gold', 'cream', 'red', 'gold']);
      }
      if (t) { const ox = Math.floor((cols - n) / 2), oy = Math.floor((rows - t.rows) / 2);
        if (!loud) for (let y = -3; y < t.rows + 3; y++) for (let x = -3; x < n + 3; x++) set(ox + x, oy + y, 'cream');
        for (const [x, y] of t.on) set(ox + x, oy + y, loud ? 'cream' : 'navy') }
      const runs = {}; g.forEach((line, y) => { for (let x = 0; x < cols;) { let e = x; while (e < cols && line[e] === line[x]) e++; (runs[line[x]] ||= []).push(`M${x * u} ${y * u}h${(e - x) * u}v${u}h${(x - e) * u}z`); x = e } });
      const k = id(), w = W * .72;
      return svg(W, H, `<defs><pattern id="${k}" width="${u}" height="${u}" patternUnits="userSpaceOnUse"><path d="M0 0l${u / 2} ${u}M${u / 2} ${u}L${u} 0" stroke="#000" stroke-opacity=".2" stroke-width="1.6"/><path d="M0 ${u - .6}h${u}" stroke="#000" stroke-opacity=".3" stroke-width="1.4"/><path d="M0 1h${u}" stroke="#fff" stroke-opacity=".12" stroke-width="1.6"/></pattern></defs>
        ${Object.entries(runs).map(([c, d]) => `<path shape-rendering="crispEdges" fill="${C[c]}" d="${d.join('')}"/>`).join('')}${t ? '' : mark(f, (W - w) / 2, (H - high(f, w, 'Kufi')) / 2, w, `fill="${C.cream}"`, 'Kufi')}<rect width="${W}" height="${H}" fill="url(#${k})"/>`, FILL);
    },

    // دوربین حرارتی: هر چی گرم‌تر، روشن‌تر
    harart(f, tall) {
      const loud = f.size === 'loud', W = tall ? 780 : 1440, H = tall ? 960 : 800, k = id();
      const [x, y, w] = mid(f, W, H, loud ? (tall ? 600 : 1040) : (tall ? 330 : 320), 'Kufi', loud ? 0 : 10), g = (o, b, a = '') => `<g filter="url(#${k}${b})" opacity="${o}">${mark(f, x, y, w, 'fill="#fff" ' + a, 'Kufi')}</g>`;
      const T = { R: '.05 .16 .38 .78 .98 1 1 1', G: '.02 .03 .02 .06 .3 .62 .9 1', B: '.18 .42 .55 .42 .1 .04 .3 .92' };
      return svg(W, H, `<defs><filter id="${k}h" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feComponentTransfer>${Object.entries(T).map(([c, v]) => `<feFunc${c} type="table" tableValues="${v}"/>`).join('')}</feComponentTransfer></filter>${[['a', 6], ['b', 26], ['c', 70]].map(([n, s]) => `<filter id="${k}${n}" x="-30%" y="-80%" width="160%" height="260%"><feGaussianBlur stdDeviation="${s * (loud ? 1 : .6)}"/></filter>`).join('')}<filter id="${k}f" filterUnits="userSpaceOnUse" x="0" y="0" width="${W}" height="${H}"><feGaussianBlur stdDeviation="6"/></filter>
          <linearGradient id="${k}l" x2="0" y2="1">${list(8, i => `<stop offset="${(i / 7).toFixed(2)}" stop-color="rgb(${['R', 'G', 'B'].map(c => Math.round(T[c].split(' ')[7 - i] * 255)).join()})"/>`)}</linearGradient></defs>
        <g filter="url(#${k}h)"><rect width="${W}" height="${H}" fill="#121212"/>${loud ? `<g filter="url(#${k}f)"><g transform="translate(${W / 2 - 800 * H / 900} 0) scale(${H / 900})">${hills('#2b2b2b', '#3a3a3a')}${poles('#555', 9)}</g></g>` : `<g filter="url(#${k}c)"><ellipse cx="${W / 2}" cy="${H / 2}" rx="230" ry="150" fill="#3c3c3c"/></g>`}
          ${g(.55, 'c', `stroke="#fff" stroke-width="${pen(f, w, loud ? 50 : 26, 'Kufi')}"`)}${g(.6, 'b', `stroke="#fff" stroke-width="${pen(f, w, loud ? 18 : 10, 'Kufi')}"`)}${g(.96, 'a')}</g>
        <rect x="${W - (tall ? 48 : 62)}" y="${H * .2}" width="16" height="${H * .6}" fill="url(#${k}l)" stroke="#fff" stroke-width="2"/><g stroke="#fff" stroke-width="3" fill="none"><path d="M40 90V40H90M${W - 90} 40h50v50M40 ${H - 90}v50H90M${W - 90} ${H - 40}h50v-50"/></g>`, FILL);
    },

    // کاغذبری: تیتر از کاغذ رویی بریده شده و لایه‌های زیرش پیداست
    kaghaz(f, tall) {
      const loud = f.size === 'loud', W = tall ? 780 : 1440, H = tall ? 960 : 820, k = id(), sheet = '#fbf1e1';
      const drop = `<filter id="${k}d" x="-10%" y="-10%" width="120%" height="130%"><feGaussianBlur in="SourceAlpha" stdDeviation="9"/><feOffset dy="12" dx="-4"/><feComponentTransfer><feFuncA type="linear" slope=".42"/></feComponentTransfer><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter>`;
      if (loud) {
        const [x, y, w, h] = mid(f, W, H, tall ? 740 : 1290, 'Lalezar', 0), m = FACES.Lalezar[f.mark], q = w / box(f, 'Lalezar')[0];
        const wave = (o, c, a, s) => { let d = `M-40 ${H + 40}V${o}`; for (let i = 0; i <= 14; i++) d += `L${-40 + (W + 80) * i / 14} ${(o + Math.sin(i * s + o) * a).toFixed(0)}`; return `<path filter="url(#${k}d)" d="${d}V${H + 40}z" fill="${c}"/>` };
        const land = `<rect width="${W}" height="${H}" fill="#12355b"/><circle filter="url(#${k}d)" cx="${W * .56}" cy="${y + h * .34}" r="${h * .5}" fill="#ffd166"/>${wave(y + h * .3, '#1f7a8c', 26, .8)}${wave(y + h * .46, '#ff9f7a', 22, 1.1)}${wave(y + h * .62, '#f2545b', 24, .7)}${wave(y + h * .8, '#7b2d43', 18, 1.3)}`;
        const hole = m ? `<mask id="${k}m" maskUnits="userSpaceOnUse" x="-60" y="-60" width="${W + 120}" height="${H + 120}"><rect x="-60" y="-60" width="${W + 120}" height="${H + 120}" fill="#fff"/><path transform="translate(${x} ${y}) scale(${q})" fill-rule="evenodd" d="${m.d}" fill="#000"/></mask>` : '';
        return m ? svg(W, H, `<defs>${drop}${hole}</defs>${land}<g filter="url(#${k}d)"><g mask="url(#${k}m)"><rect x="-60" y="-60" width="${W + 120}" height="${H + 120}" fill="${sheet}"/></g></g>
            <path transform="translate(${x} ${y}) scale(${q})" fill="none" d="${m.d}" stroke="#fff" stroke-width="${pen(f, w, 3, 'Lalezar')}"/>`, FILL)
          : svg(W, H, `<defs>${drop}</defs>${land}<g filter="url(#${k}d)">${mark(f, x, y, w, `fill="${sheet}"`, 'Lalezar')}</g>`, FILL);
      }
      const P = ['#7b2d43', '#f2545b', '#ff9f7a', '#ffd166', '#1f7a8c', '#12355b'], R = i => (tall ? 560 : 640) - i * (tall ? 62 : 74), blob = (rad, s) => { let d = ''; for (let i = 0; i < 90; i++) { const a = i / 90 * Math.PI * 2, z = rad + Math.sin(a * 3 + s) * rad * .07 + Math.sin(a * 5 - s * 2) * rad * .045; d += (i ? 'L' : 'M') + (W / 2 + z * Math.cos(a) * 1.12).toFixed(0) + ' ' + (H / 2 + z * Math.sin(a) * .9).toFixed(0) } return d + 'z' };
      const [x, y, w] = mid(f, W, H, tall ? 270 : 280, 'Lalezar');
      return svg(W, H, `<defs>${drop}</defs><rect width="${W}" height="${H}" fill="${P[5]}"/>${mark(f, x, y, w, `fill="${sheet}"`, 'Lalezar')}
        ${[5, 4, 3, 2, 1, 0].map(i => { const q = R(i + (i ? .0 : 0)); return `<g filter="url(#${k}d)"><path fill-rule="evenodd" fill="${i ? P[i - 1] : sheet}" d="M-60-60H${W + 60}V${H + 60}H-60z${blob(q * .86, i * .8)}"/></g>` }).join('')}`, FILL);
    },

    // حرف‌های بادشده و براق
    badkonak(f, tall) {
      const loud = f.size === 'loud', W = tall ? 780 : 1440, H = tall ? 960 : 820, k = id(), c = loud ? '#ff3b6b' : '#2f6bff', bg = loud ? '#ffd84d' : '#ffb8d9';
      const [x, y, w, h] = mid(f, W, H, loud ? (tall ? 670 : 1080) : (tall ? 460 : 470), 'Marhey', loud ? 0 : (tall ? -90 : -80)), s = loud ? (tall ? .66 : 1) : .46, px = pen(f, w, loud ? (tall ? 9 : 14) : 6, 'Marhey');
      const [lo, hi] = loud ? ['#a3003c', '#ffb3c4'] : ['#0a2aa8', '#b7d0ff'];
      const rim = (n, dx, dy, c, o) => `<feOffset in="b" dx="${dx * s}" dy="${dy * s}" result="${n}o"/><feComposite in="SourceAlpha" in2="${n}o" operator="out" result="${n}c"/><feGaussianBlur in="${n}c" stdDeviation="${5 * s}" result="${n}g"/><feFlood flood-color="${c}" flood-opacity="${o}"/><feComposite in2="${n}g" operator="in" result="${n}f"/><feComposite in="${n}f" in2="SourceAlpha" operator="in" result="${n}"/>`;
      return svg(W, H, `<defs><filter id="${k}" x="-6%" y="-16%" width="112%" height="140%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="${8 * s}" result="b"/>${rim('u', -9, -15, lo, .85)}${rim('v', 7, 12, hi, .9)}
            <feGaussianBlur in="SourceAlpha" stdDeviation="${7 * s}" result="t"/><feSpecularLighting in="t" surfaceScale="${9 * s}" specularConstant="1.1" specularExponent="60" lighting-color="#fff" result="p"><feDistantLight azimuth="235" elevation="58"/></feSpecularLighting><feComposite in="p" in2="SourceAlpha" operator="in" result="q"/>
            <feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="u"/><feMergeNode in="v"/><feMergeNode in="q"/></feMerge></filter>
          <filter id="${k}s" x="-10%" y="-20%" width="120%" height="160%"><feGaussianBlur stdDeviation="${20 * s}"/></filter></defs><rect width="${W}" height="${H}" fill="${bg}"/>
        ${loud ? '' : `<path d="M${W / 2 - 60} ${y + h * .86}q-40 ${H * .2} 30 ${H * .34}t-10 ${H * .3}" fill="none" stroke="#7a1f57" stroke-width="4"/>`}
        <g transform="translate(${18 * s} ${46 * s})" opacity=".34" filter="url(#${k}s)">${mark(f, x, y, w, `fill="#7a1f1f" stroke="#7a1f1f" stroke-width="${px}" stroke-linejoin="round"`, 'Marhey')}</g>
        <g filter="url(#${k})">${mark(f, x, y, w, `fill="${c}" stroke="${c}" stroke-width="${px}" stroke-linejoin="round" stroke-linecap="round"`, 'Marhey')}</g>`, FILL);
    }
  });
}
