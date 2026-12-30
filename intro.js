// ورود سایت: یه سالن سینمای تاریک. پرده کنار می‌ره، لیدر فیلم با عقربه‌ی لوگو می‌شمره ۳، ۲، ۱،
// و بعد دوربین از روی صندلی‌ها می‌ره توی پرده؛ چیزی که روی پرده‌ست خود همین صفحه‌ست، نه عکسش.
// فقط بار اول میاد، با هر لمس یا کلید رد می‌شه، و تا کسی نخواد صدا نداره.
window.INTRO = (() => {
  const root = document.documentElement, $ = s => document.querySelector(s);
  const T = { curtain: .3, count: .75, beat: .56, logo: 2.43, cuts: [2.95, 3.37, 3.79, 4.21], push: 4.15, end: 5.65 };   // ثانیه؛ برش‌ها آروم‌تر از سه تا در ثانیه‌ان
  const TOUR = ['kashi', 'neon', 'western'];
  const GLOW = { kashi: '#3f86f0', neon: '#ff2a7f', western: '#ff8a3a', titr: '#f5161b' };
  const DIGITS = [[610, 571, 'M610 40Q610 110 589 166Q568 222 534 254Q499 285 460 285Q433 285 406 270Q378 254 363 224H354Q307 297 235 297Q215 297 202 293Q206 353 206 421Q206 487 203 543Q176 556 128 564Q79 571 44 571L39 567Q43 491 43 440Q43 220 0 37L155 2L159 19L161 20Q167 67 188 90Q209 114 238 114Q271 114 298 84Q326 54 335 1L419 14Q417 30 417 38Q417 71 431 91Q445 111 467 111Q492 111 507 82Q522 53 524 0H608Q610 28 610 40Z'], [437, 570, 'M437 39Q437 92 420 152Q402 211 362 254Q322 296 258 296Q227 296 200 287Q206 360 206 425Q206 470 202 542Q176 555 128 562Q79 570 43 570L39 566Q42 510 42 445Q42 218 0 36L155 1Q156 8 160 24Q164 40 165 47Q172 80 194 96Q217 113 250 113Q283 113 312 88Q340 62 352 0L436 13Q437 20 437 39Z'], [206, 569, 'M39 565Q42 509 42 444Q42 217 0 35L155 0Q206 207 206 417Q206 467 202 541Q176 554 128 562Q79 569 43 569L39 565Z']];   // ۳، ۲، ۱: پهنا، بلندی، شکل
  const clamp = x => x < 0 ? 0 : x > 1 ? 1 : x, ease = x => { x = clamp(x); return x * x * (3 - 2 * x) }, dolly = x => { x = clamp(x); return x < .5 ? 8 * x ** 4 : 1 - (-2 * x + 2) ** 4 / 2 }, mix = (a, b, q) => a + (b - a) * q;
  const rgb = c => { const n = parseInt(c.length === 4 ? c.slice(1).replace(/./g, '$&$&') : c.slice(1), 16); return [n >> 16, n >> 8 & 255, n & 255] };
  const ink = (c, a) => `rgba(${c.map(Math.round).join()},${a})`;
  const seed = n => { const x = Math.sin(n * 127.1) * 43758.5453; return x - Math.floor(x) };

  // جای پرده‌ی سینما روی صفحه، وقتی دوربین p از راه رو رفته
  const camera = (p, w, h) => {
    const wide = w > h * 1.05, s0 = wide ? .44 : .8, D = 10, m = p * D * (1 - s0), s = s0 * D / (D - m), e = ease((p - .2) / .8);
    const H0 = Math.min(h, w * (wide ? .6 : .68)), H = mix(H0, h, e), c = mix(wide ? Math.max(H0 / 2, h * .48) : h * .325, h / 2, e), y0 = Math.max(0, c - H / 2), cy = mix(h * (wide ? .4 : .34), h / 2, ease(p));
    return { p, m, s, y0, y1: y0 + H, x: (w - s * w) / 2, y: cy - s * H / 2, w: s * w, h: s * H, cy, f: h * .9, k: wide ? 1 : .58 };
  };

  const paint = (g, w, h, t, o) => {
    const c = camera(o.p, w, h), L = o.light, lamp = (1 - ease((t - .35) / .8)) * .8, fade = 1 - ease((o.p - .72) / .28), X = c.x, Y = c.y, W = c.w, H = c.h, mx = w / 2;
    g.clearRect(0, 0, w, h);
    // سالن: چهار تکه دور پرده تا خود صفحه از وسطش دیده بشه
    g.fillStyle = '#050304';
    g.fillRect(0, 0, w, Y + .5); g.fillRect(0, Y + H - .5, w, h - Y - H + 1); g.fillRect(0, Y - 1, X + .5, H + 2); g.fillRect(X + W - .5, Y - 1, w - X - W + 1, H + 2);
    const spill = g.createRadialGradient(mx, c.cy, H * .3, mx, c.cy, Math.max(w, h) * .72);
    spill.addColorStop(0, ink(L, .42 * o.power * fade)); spill.addColorStop(.45, ink(L, .13 * o.power * fade)); spill.addColorStop(1, ink(L, 0));
    g.save(); g.beginPath(); g.rect(0, 0, w, h); g.rect(X, Y, W, H); g.clip('evenodd'); g.fillStyle = spill; g.fillRect(0, 0, w, h);
    // دیوارها: ستون‌ها و چراغ‌هایی که خاموش می‌شن
    for (const side of [-1, 1]) for (const d of [9.4, 7.6, 6, 4.6]) {
      const z = d - c.m; if (z < .6) continue;
      const x = mx + side * c.f * 4.6 * (w > h ? 1 : .5) / z, a = c.cy - c.f * 2.6 / z, b = c.cy + c.f * 2.4 * c.k / z, q = c.f * .3 / z;
      if (x < -q * 2 || x > w + q * 2) continue;
      const col = g.createLinearGradient(x - q, 0, x + q, 0); col.addColorStop(side < 0 ? 1 : 0, ink(L, .2 * o.power * fade * d / 9.4)); col.addColorStop(side < 0 ? 0 : 1, ink(L, 0));
      g.fillStyle = col; g.fillRect(x - q, a, q * 2, b - a);
      if (lamp > .01) { const ly = c.cy - c.f * .7 / z, lr = q * 1.7, u = g.createRadialGradient(x, ly, 0, x, ly, lr); u.addColorStop(0, `rgba(255,214,150,${lamp})`); u.addColorStop(.16, `rgba(255,180,96,${.5 * lamp})`); u.addColorStop(1, 'rgba(255,150,70,0)'); g.fillStyle = u; g.fillRect(x - lr, ly - lr, lr * 2, lr * 2) }
    }
    g.restore();

    if (o.leader) leader(g, X, Y, W, H, t, o);
    else if (o.p < 1) { g.fillStyle = `rgba(0,0,0,${(.05 + .05 * seed(Math.floor(t * 12))) * (1 - o.p)})`; g.fillRect(X, Y, W, H) }   // پرپر نرم آپارات
    curtain(g, X, Y, W, H, t, o.open, o.power, L, ease((o.p - .5) / .5));

    // نور آپارات و غبارش
    if (o.beam > .01) {
      const px = mx, py = c.cy - H * .5 - h * (.62 + o.p), a = o.beam * (1 - ease(o.p * 1.6));
      g.save(); g.globalCompositeOperation = 'lighter';
      const u = g.createLinearGradient(0, py, 0, Y + H); u.addColorStop(0, ink(L, .26 * a)); u.addColorStop(.6, ink(L, .07 * a)); u.addColorStop(1, ink(L, .02 * a));
      g.fillStyle = u; g.beginPath(); g.moveTo(px - 6, py); g.lineTo(X, Y + H); g.lineTo(X + W, Y + H); g.lineTo(px + 6, py); g.fill();
      for (let i = 0; i < 70; i++) {
        const q = (seed(i) + t * (.012 + seed(i + 90) * .02)) % 1, side = (seed(i + 40) - .5) * .96, z = .25 + q * .75, dx = px + side * W * z + Math.sin(t * .9 + i) * 7, dy = mix(py, Y + H, z) - seed(i + 7) * H * .2;
        g.fillStyle = ink(L.map(v => mix(v, 255, .6)), (.16 + .5 * seed(i + 3) * (.5 + .5 * Math.sin(t * 2 + i * 2))) * a); g.beginPath(); g.arc(dx, dy, .6 + seed(i + 11) * 1.7 * h / 900, 0, 7); g.fill();
      }
      g.restore();
    }
    seats(g, w, h, c, L, o.power);
    if (o.black > 0) { g.fillStyle = `rgba(0,0,0,${o.black})`; g.fillRect(0, 0, w, h) }
  };

  // لیدر فیلم: دایره، خط‌های وسط و عقربه‌ای که همون عقربه‌ی لوگوئه
  const leader = (g, X, Y, W, H, t, o) => {
    const n = (t - T.count) / T.beat, i = Math.max(0, Math.min(2, Math.floor(n))), turn = clamp(n) === 0 ? 0 : n - i, l = ease((t - T.logo) / .4), jx = (seed(Math.floor(t * 12)) - .5) * W * .003, jy = (seed(Math.floor(t * 12) + 50) - .5) * H * .006, R = Math.min(H * .4, W * .3);
    g.save(); g.beginPath(); g.rect(X, Y, W, H); g.clip();
    g.fillStyle = '#d8d0bd'; g.fillRect(X, Y, W, H); g.translate(X + W / 2 + jx, Y + H / 2 + jy);
    const hand = Math.PI * 2 * (l > 0 ? 0 : clamp(turn));
    if (l < 1) {
      g.globalAlpha = 1 - l; g.fillStyle = 'rgba(58,48,34,.34)'; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, W, -Math.PI / 2, -Math.PI / 2 + hand); g.fill();
      g.strokeStyle = '#2a231a'; g.lineWidth = Math.max(1, H * .006); g.beginPath(); g.moveTo(-W, 0); g.lineTo(W, 0); g.moveTo(0, -H); g.lineTo(0, H); g.moveTo(R, 0); g.arc(0, 0, R, 0, 7); g.moveTo(R * .88, 0); g.arc(0, 0, R * .88, 0, 7); g.stroke();
      const [dw, dh, d] = o.digits[i], q = R * 1.04 / dh; g.save(); g.scale(q, q); g.translate(-dw / 2, -dh / 2); g.fillStyle = '#1c1610'; g.fill(d); g.restore();
    }
    g.globalAlpha = 1;
    const k = mix(R * .9 / 135, H * .62 / 200, l); g.translate(mix(0, -18 * k, l), mix(0, 40 * k, l)); g.scale(k, k);
    if (l > 0) { g.save(); g.globalAlpha = l; g.fillStyle = '#1c1610'; g.translate(-117, -146); for (const [j, d] of o.logo.entries()) { g.save(); g.translate([-60, 60, 90][j] * (1 - l) + (j === 1 ? -1 : 0), 0); g.fill(d); g.restore() } g.restore() }
    if (t > T.count) { g.save(); g.rotate(hand); g.translate(-117, -146); g.fillStyle = mixInk(l); g.fill(o.hand); g.restore() }
    if (l > 0) { g.save(); g.globalAlpha = l; g.rotate(-34 * Math.PI / 180); g.translate(-117, -146); g.fillStyle = '#1c1610'; g.fill(o.short); g.restore() } else if (t > T.count) { g.fillStyle = '#c4161a'; g.beginPath(); g.arc(0, 0, 9, 0, 7); g.fill() }
    g.restore();
    // خش و لکه‌ی فیلم کهنه
    g.save(); g.beginPath(); g.rect(X, Y, W, H); g.clip(); const b = Math.floor(t * 12);
    for (let j = 0; j < 5; j++) { g.fillStyle = `rgba(40,30,18,${.15 + .4 * seed(b + j * 9)})`; g.beginPath(); g.arc(X + seed(b * 3 + j) * W, Y + seed(b * 5 + j) * H, seed(b + j * 4) * H * .008 + .4, 0, 7); g.fill() }
    g.fillStyle = 'rgba(40,30,18,.22)'; g.fillRect(X + W * (.2 + .06 * seed(Math.floor(b / 5))), Y, 1, H); g.fillRect(X + W * (.74 + .05 * seed(Math.floor(b / 7) + 9)), Y, 1, H);
    const v = g.createRadialGradient(X + W / 2, Y + H / 2, H * .35, X + W / 2, Y + H / 2, W * .62); v.addColorStop(0, 'rgba(20,14,8,0)'); v.addColorStop(1, 'rgba(20,14,8,.55)'); g.fillStyle = v; g.fillRect(X, Y, W, H);
    g.restore();
  };
  const mixInk = l => ink([mix(196, 28, l), mix(22, 22, l), mix(26, 16, l)], 1);

  // پرده‌ی مخمل: دو تکه که چین می‌خورن و جمع می‌شن
  const curtain = (g, X, Y, W, H, t, open, power, L, away) => {
    const e = W * .09, top = Y - H * (.1 + .12 * away), low = Y + H * 1.05, full = W / 2 + e, n = 13;
    for (const side of [-1, 1]) {
      const edge = X + W / 2 + side * full, reach = full * mix(1.015, mix(.19, .1, away), open), a = edge, b = edge - side * reach, sway = Math.sin(t * 5) * .1 * Math.sin(Math.PI * clamp(open));
      const c = g.createLinearGradient(a, 0, b, 0);
      for (let i = 0; i <= n * 4; i++) { const q = i / (n * 4), v = .5 + .5 * Math.sin(q * n * 6.283 + sway * 20 + side) , l = .16 + .84 * v ** 1.6; c.addColorStop(q, `rgb(${Math.round(mix(26, 188, l) * mix(.42, 1, power))},${Math.round(mix(2, 20, l) * mix(.42, 1, power))},${Math.round(mix(5, 26, l) * mix(.42, 1, power))})`) }
      g.fillStyle = c; g.beginPath(); g.moveTo(a, top); g.lineTo(b, top);
      for (let i = 0; i <= 10; i++) { const q = i / 10; g.lineTo(b + side * Math.sin(q * 3 + t * 3) * reach * .03 * Math.sin(Math.PI * open), mix(top, low, q)) }
      for (let i = 0; i <= n * 4; i++) { const q = 1 - i / (n * 4); g.lineTo(mix(a, b, q), low + Math.sin(q * n * 6.283 + side) * H * .012 - Math.abs(sway) * H * .1 * q) }
      g.closePath(); g.fill();
      const s = g.createLinearGradient(0, top, 0, low); s.addColorStop(0, 'rgba(0,0,0,.72)'); s.addColorStop(.3, 'rgba(0,0,0,.12)'); s.addColorStop(.8, 'rgba(0,0,0,.18)'); s.addColorStop(1, 'rgba(0,0,0,.66)'); g.fillStyle = s; g.fill();
      g.fillStyle = 'rgba(232,170,70,.85)'; g.fillRect(Math.min(a, b), low - H * .035, Math.abs(b - a), H * .012);
    }
    // والان بالا
    const v = g.createLinearGradient(0, top - H * .07, 0, top + H * .16); v.addColorStop(0, '#2a0306'); v.addColorStop(.7, `rgb(${Math.round(mix(70, 150, power))},12,18)`); v.addColorStop(1, '#3a0509');
    g.fillStyle = v; g.beginPath(); g.moveTo(X - e, top - H * .08); g.lineTo(X + W + e, top - H * .08); const m = 9, sw = (W + e * 2) / m;
    for (let i = 0; i < m; i++) { const x = X + W + e - i * sw; g.lineTo(x, top + H * .05); g.quadraticCurveTo(x - sw / 2, top + H * .2, x - sw, top + H * .05) }
    g.closePath(); g.fill(); g.strokeStyle = 'rgba(232,170,70,.8)'; g.lineWidth = Math.max(1, H * .008); g.beginPath();
    for (let i = 0; i < m; i++) { const x = X + W + e - i * sw; g.moveTo(x, top + H * .05); g.quadraticCurveTo(x - sw / 2, top + H * .2, x - sw, top + H * .05) } g.stroke();
  };

  // ردیف‌های صندلی؛ هرچی دوربین جلو می‌ره از زیرش رد می‌شن
  const seats = (g, w, h, c, L, power) => {
    const sink = ease(c.p * 1.15) * h * 1.05;
    [8.9, 7.7, 6.6, 5.6, 4.7, 3.9, 3.2, 2.55, 2, 1.5, 1.1, .82].forEach((d, r) => {
      const z = d - c.m; if (z < .22) return;
      const y = c.cy + c.f * (.55 + .18 * d) * c.k / z + sink; if (y > h + 20) return;
      const sp = c.f * .7 * Math.sqrt(c.k) / z, sw = sp * .86, sh = c.f * .8 / z, rad = sw * .24, n = Math.ceil(w / sp / 2) + 1, near = clamp(d / 8.9), glow = power * (.25 + .75 * near);
      const body = g.createLinearGradient(0, y, 0, y + sh * .5); body.addColorStop(0, ink(L.map((v, i) => v * .2 + [26, 5, 8][i]), 1)); body.addColorStop(.35, '#0d0406'); body.addColorStop(1, '#050203');
      for (let i = -n; i <= n; i++) {
        const x = w / 2 + (i + (r % 2 ? .5 : 0)) * sp - sw / 2;
        if ([[2, -2], [2, -1], [4, 2], [5, -1], [3, 3], [7, 1]].some(q => q[0] === r && q[1] === i)) {   // چند تا تماشاگر
          const lean = r === 2 ? (i === -2 ? .16 : -.16) : 0, hx = x + sw / 2 + lean * sw, hr = sw * .23, hy = y - hr * .55;
          g.fillStyle = '#060304'; g.beginPath(); g.arc(hx, hy, hr, 0, 7); g.fill(); g.beginPath(); g.ellipse(x + sw / 2, y + hr * 1.7, sw * .46, hr * 1.5, 0, 0, 7); g.fill();
          g.strokeStyle = ink(L.map(v => mix(v, 255, .3)), .75 * glow); g.lineWidth = Math.max(.8, sw * .016); g.beginPath(); g.arc(hx, hy, hr, -2.7, -.45); g.stroke();
        }
        g.fillStyle = body; g.beginPath(); g.moveTo(x, h + 40); g.lineTo(x, y + rad); g.quadraticCurveTo(x, y, x + rad, y); g.quadraticCurveTo(x + sw / 2, y - sw * .05, x + sw - rad, y); g.quadraticCurveTo(x + sw, y, x + sw, y + rad); g.lineTo(x + sw, h + 40); g.fill();
        g.strokeStyle = ink(L.map(v => mix(v, 255, .25)), .8 * glow); g.lineWidth = Math.max(.8, sw * .018); g.beginPath(); g.moveTo(x + sw * .01, y + rad * 1.3); g.quadraticCurveTo(x, y, x + rad, y); g.quadraticCurveTo(x + sw / 2, y - sw * .05, x + sw - rad, y); g.quadraticCurveTo(x + sw, y, x + sw * .99, y + rad * 1.3); g.stroke();
      }
    });
  };

  // حالت سالن در لحظه‌ی t
  const state = (t, style) => {
    const cut = T.cuts.filter(x => t >= x).length, on = ease((t - .1) / .5), L = !cut ? [255, 236, 200] : rgb(GLOW[style] || '#ffe2b0');
    return { p: dolly((t - T.push) / (T.end - T.push)), open: ease((t - T.curtain) / 1.15), leader: t < T.cuts[0], light: L, power: on * mix(.35, 1, ease((t - .55) / .5)) * (.95 + .05 * seed(Math.floor(t * 12))), beam: ease((t - .5) / .4), black: 1 - ease(t / .5) };
  };

  // صدا، فقط اگه کسی بخواد: تق‌تق آپارات، بوق لیدر و باد رفتن توی پرده
  let ac;
  const sound = t0 => {
    try { ac ||= new (window.AudioContext || window.webkitAudioContext)() } catch (e) { return }
    ac.resume?.(); const now = ac.currentTime + .03, at = t => now + Math.max(0, t - t0), out = ac.createGain(); out.gain.value = .5; out.connect(ac.destination);
    const len = Math.max(.1, T.end - t0), rate = ac.sampleRate, buf = ac.createBuffer(1, Math.ceil(rate * (len + .6)), rate), d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) { const s = i / rate, q = (s * 24) % 1; d[i] = (Math.random() * 2 - 1) * (Math.exp(-q * 9) * .5 + .05) * Math.min(1, s * 3) * clamp((len - s) / .8) }
    const n = ac.createBufferSource(), f = ac.createBiquadFilter(); n.buffer = buf; f.type = 'bandpass'; f.frequency.value = 1500; f.Q.value = .6; n.connect(f).connect(out); n.start(now);
    const tone = (a, b, hz, to, vol) => { if (b < t0) return; const o = ac.createOscillator(), v = ac.createGain(); o.frequency.setValueAtTime(hz, at(a)); o.frequency.exponentialRampToValueAtTime(to, at(b)); v.gain.setValueAtTime(0, at(a)); v.gain.linearRampToValueAtTime(vol, at(a) + .02); v.gain.setTargetAtTime(0, at(b) - .04, .05); o.connect(v).connect(out); o.start(at(a)); o.stop(at(b) + .4) };
    [0, 1, 2].forEach(i => tone(T.count + i * T.beat, T.count + i * T.beat + .09, 1000, 1000, .16)); tone(T.push, T.end, 42, 120, .7);
    return out;
  };

  const api = { on: false, paint, state, T, DIGITS };
  api.play = ({ loud = false } = {}) => {
    if (api.on) return; api.on = true;
    const body = document.body, last = root.dataset.s, back = scrollY;
    root.classList.add('cinema'); root.style.scrollBehavior = 'auto'; scrollTo(0, 0);
    try { localStorage.setItem('seen', 1) } catch (e) {}
    const cv = document.createElement('canvas'), ui = document.createElement('div'), g = cv.getContext('2d');
    cv.id = 'hall'; cv.setAttribute('aria-hidden', 'true'); ui.id = 'hall-ui'; ui.innerHTML = '<button type="button" class="mute">با صدا</button><button type="button" class="skip">رد کردن</button>';
    root.append(cv, ui); root.classList.add('hall-on');
    let w, h, t = 0, prev = 0, style = last, rate = 1, slow = 0, frames = 0, audio, raf;
    const P = s => new Path2D(document.querySelector('#logo ' + s).getAttribute('d')), kit = { digits: DIGITS.map(([a, b, d]) => [a, b, new Path2D(d)]), logo: [P('.l1 path'), P('.l2 path'), P('.l3 path')], hand: P('.h1 path'), short: P('.h2 path') };
    const size = () => { w = root.clientWidth; h = innerHeight; const q = Math.min(devicePixelRatio || 1, w > 1500 ? 1 : 1.5); cv.width = w * q; cv.height = h * q; g.setTransform(q, 0, 0, q, 0, 0); body.style.height = h + 'px' };
    const wear = k => { if (k === style) return; style = k; root.dataset.s = k; STYLES.draw() };
    const rush = () => { if (t >= T.push) return; wear(last); rate = 2.4; t = T.push + (T.end - T.push) * .2; stop(audio) };
    const stop = a => { try { a?.gain.setTargetAtTime(0, ac.currentTime, .12) } catch (e) {} };
    const done = () => {
      cancelAnimationFrame(raf); wear(last); stop(audio); cv.remove(); ui.remove(); root.classList.remove('cinema', 'hall-on'); root.style.scrollBehavior = '';
      for (const p of ['transform', 'transformOrigin', 'clipPath', 'height']) body.style[p] = '';
      removeEventListener('resize', size); for (const e of ['pointerdown', 'keydown', 'wheel', 'touchmove']) removeEventListener(e, any, true);
      api.on = false;
    };
    const any = e => { if (e.target.closest?.('.mute')) return; if (e.type === 'keydown' && /^(Tab|Shift|Control|Alt|Meta)$/.test(e.key)) return; if (e.type === 'keydown' && document.activeElement?.closest?.('.mute')) return; if (e.cancelable && e.type !== 'pointerdown') e.preventDefault(); rush() };
    const tick = now => {
      const dt = prev ? Math.min(.06, (now - prev) / 1000) : 0; if (prev && t < T.cuts[0]) { frames++; if (now - prev > 55) slow++; if (frames === 24 && slow > 14) rush() }   // گوشی کم‌زور معطل نشه
      prev = now; t += dt * rate; if (t >= T.end) return done();
      const cut = T.cuts.filter(x => t >= x).length; if (cut && t < T.push + .1) wear(cut > TOUR.length ? last : TOUR.filter(k => k !== last)[cut - 1] || last); else if (cut) wear(last);
      const o = Object.assign(state(t, style), kit), c = camera(o.p, w, h);
      body.style.transform = `translate(${c.x}px,${c.y - c.s * c.y0}px) scale(${c.s})`; body.style.clipPath = `inset(${c.y0}px 0 ${Math.max(0, h - c.y1)}px)`;
      paint(g, w, h, t, o); raf = requestAnimationFrame(tick);
    };
    ui.querySelector('.skip').onclick = rush;
    ui.querySelector('.mute').onclick = e => { audio ? (stop(audio), audio = null) : audio = sound(t); e.target.textContent = audio ? 'بی‌صدا' : 'با صدا' };
    body.style.transformOrigin = '0 0'; size(); addEventListener('resize', size);
    for (const e of ['pointerdown', 'keydown', 'wheel', 'touchmove']) addEventListener(e, any, { capture: true, passive: false });
    if (loud) { audio = sound(0); if (audio) ui.querySelector('.mute').textContent = 'بی‌صدا' }
    raf = requestAnimationFrame(tick);
  };
  return api;
})();
if (document.documentElement.classList.contains('cinema')) INTRO.play();
