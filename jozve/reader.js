// ابزار خوندن جزوه: ماژیک، نکته‌ها، ظاهر متن، چراغ‌ها خاموش، و ادامه از همون‌جا.
{
  const $ = (s, r = document) => r.querySelector(s), root = document.documentElement, sheet = $('.sheet'), note = document.body.dataset.note, { fa, lines, all, save } = STORE;
  const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt() + ';'), rows = lines(sheet), titleOf = n => JOZVE.find(x => x.id === n)?.title || n;
  const calm = matchMedia('(prefers-reduced-motion:reduce)'), touch = matchMedia('(pointer:coarse)'), framed = window.top !== window.self;
  const COLORS = ['زرد', 'صورتی', 'سبز', 'آبی'];
  const icon = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
  let notes = all(), color = STORE.get('jozve-color', 1), marker = false, fresh = null;

  // ── نوار ابزار پایین صفحه ──
  const bar = document.createElement('div'); bar.id = 'tools'; bar.setAttribute('role', 'toolbar'); bar.setAttribute('aria-label', 'ابزار خوندن');
  const toc = $('.toc');
  bar.innerHTML = `<i class="gone" aria-hidden="true"></i>
    ${toc ? `<button type="button" class="parts" aria-haspopup="dialog">${icon('M4 6h16M8 12h12M8 18h12')}<span>فهرست</span></button>` : ''}
    <button type="button" class="pen" aria-pressed="false">${icon('M4 20h6M14.5 4.5l5 5L11 18H6v-5z')}<span>ماژیک</span></button>
    <button type="button" class="list" aria-haspopup="dialog">${icon('M6 4h12v16l-6-4.4L6 20z')}<span>نکته‌هام <b></b></span></button>
    <button type="button" class="look" aria-haspopup="dialog">${icon('M3 19L8.5 5 14 19M5 14.5h7M15 19l3.5-9 3.5 9M16.2 16.5h4.6')}<span>ظاهر</span></button>
    <button type="button" class="hall" hidden>${icon('M9 18h6M10 21h4M8.5 15c-2-1.4-3-3.2-3-5.4a6.5 6.5 0 0 1 13 0c0 2.2-1 4-3 5.4z')}<span>روشن کن</span></button>`;
  document.body.append(bar);
  const live = document.createElement('p'); live.id = 'said'; live.setAttribute('role', 'status'); document.body.append(live);
  let hush; const say = (t, act) => { live.innerHTML = ''; live.append(t); if (act) { const b = document.createElement('button'); b.type = 'button'; b.textContent = act[0]; b.onclick = () => { act[1](); live.className = '' }; live.append(b) } live.className = 'on'; clearTimeout(hush); hush = setTimeout(() => { live.className = '' }, act ? 9000 : 2600) };

  // ── کشیدن ماژیک روی متن ──
  const words = rows.reduce((n, r) => n + r.textContent.trim().split(/\s+/).length, 0);
  const wipe = r => { r.querySelectorAll('mark[data-h]').forEach(m => m.replaceWith(...m.childNodes)); r.normalize() };
  const wrap = (r, s, e, h) => {
    const w = document.createTreeWalker(r, 4), todo = []; let n, at = 0;
    while (n = w.nextNode()) { const a = Math.max(s - at, 0), z = Math.min(e - at, n.length); if (a < z) todo.push([n, a, z]); at += n.length }
    todo.forEach(([n, a, z], i) => {
      if (z < n.length) n.splitText(z); if (a) n = n.splitText(a);
      const m = document.createElement('mark'); m.dataset.h = h.id; m.className = 'c' + h.c + (h.id === fresh ? ' new' : '') + (i ? '' : ' a') + (i === todo.length - 1 ? ' z' + (h.t ? ' has' : '') : ''); n.before(m); m.append(n);
    });
  };
  // اگه متن جزوه بعداً عوض شده باشه، نکته رو از روی خود جمله پیدا می‌کنه
  const place = p => {
    if (rows[p.b]?.textContent.slice(p.s, p.e) === p.q) return p;
    const b = rows.findIndex(r => r.textContent.includes(p.q)); if (b < 0) return null;
    const s = rows[b].textContent.indexOf(p.q); return { b, s, e: s + p.q.length, q: p.q };
  };
  const paint = () => {
    sheet.querySelectorAll('mark[data-h]').forEach(m => { const r = m.closest(STORE.LINES); if (r) wipe(r) });
    notes.filter(h => h.n === note).forEach(h => h.parts.forEach(p => { const q = place(p); if (q) wrap(rows[q.b], q.s, q.e, h) }));
    const n = notes.filter(h => h.n === note).length; $('.list b', bar).textContent = n ? fa(n) : '';
  };
  const keep = () => { if (!save(notes)) say('مرورگرت نمی‌ذاره چیزی ذخیره کنم؛ با بستن صفحه نکته‌ها می‌رن.'); paint() };
  const edge = (r, node, off) => { const x = document.createRange(); x.selectNodeContents(r); x.setEnd(node, off); return x.toString().length };
  const partsOf = range => rows.flatMap((r, b) => {
    if (!range.intersectsNode(r)) return [];
    const t = r.textContent; let s = r.contains(range.startContainer) ? edge(r, range.startContainer, range.startOffset) : 0, e = r.contains(range.endContainer) ? edge(r, range.endContainer, range.endOffset) : t.length;
    while (s < e && /\s/.test(t[s])) s++; while (e > s && /\s/.test(t[e - 1])) e--;
    if (s >= e) return [];
    while (s > 0 && !/\s/.test(t[s - 1])) s--; while (e < t.length && !/\s/.test(t[e])) e++;   // کلمه نصفه نمونه
    return [{ b, s, e, q: t.slice(s, e) }];
  });
  const add = (parts, c = color) => {
    const hit = notes.filter(h => h.n === note && h.parts.some(a => parts.some(p => p.b === a.b && p.s < a.e && a.s < p.e)));
    hit.forEach(h => h.parts.forEach(a => { const p = parts.find(p => p.b === a.b && p.s < a.e && a.s < p.e); if (p) { p.s = Math.min(p.s, a.s); p.e = Math.max(p.e, a.e); p.q = rows[p.b].textContent.slice(p.s, p.e) } else parts.push(a) }));   // روی هم افتادن: یکی می‌شن
    const h = { id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6), n: note, c, t: hit.map(x => x.t).filter(Boolean).join('\n'), at: Date.now(), parts: parts.sort((a, b) => a.b - b.b) };
    notes = notes.filter(x => !hit.includes(x)).concat(h); color = c; STORE.set('jozve-color', c); fresh = h.id; keep(); fresh = null; return h;
  };
  const drop = h => { const was = notes; notes = notes.filter(x => x.id !== h.id); keep(); say('نکته پاک شد.', ['برگردون', () => { notes = was; keep() }]) };
  const quote = h => h.parts.map(p => p.q).join('\n');
  const copy = async t => { try { await navigator.clipboard.writeText(t); say('کپی شد.') } catch (e) { const a = document.createElement('textarea'); a.value = t; (document.querySelector('dialog[open]') || document.body).append(a); a.select(); const ok = document.execCommand('copy'); a.remove(); say(ok ? 'کپی شد.' : 'کپی نشد؛ متن رو دستی انتخاب کن.') } };

  // ── نوارچه‌ی کنار متن انتخاب‌شده ──
  const pop = document.createElement('div'); pop.id = 'pop'; pop.hidden = true; pop.setAttribute('role', 'toolbar'); pop.setAttribute('aria-label', 'با این تکه چی کار کنم؟');
  pop.innerHTML = COLORS.map((c, i) => `<button type="button" class="dot c${i + 1}" data-c="${i + 1}" aria-label="هایلایت ${c}"></button>`).join('') + '<button type="button" data-do="say">یادداشت</button><button type="button" data-do="copy">کپی</button><button type="button" data-do="still">عکس</button><button type="button" data-do="drop">پاک</button>';
  document.body.append(pop);
  let sel = null, cur = null, busy = false;
  const show = (box, h) => {
    cur = h || null; pop.hidden = false; pop.classList.toggle('old', !!h);
    pop.querySelectorAll('.dot').forEach(d => d.setAttribute('aria-pressed', !!h && h.c === +d.dataset.c));
    if (touch.matches) { pop.style.cssText = ''; return }
    const w = pop.offsetWidth, y = box.top - pop.offsetHeight - 10;
    pop.style.cssText = `position:absolute;bottom:auto;transform:none;left:${Math.max(8, Math.min(innerWidth - w - 8, box.left + box.width / 2 - w / 2)) + scrollX}px;top:${(y < 8 ? box.bottom + 10 : y) + scrollY}px`;
  };
  const hide = () => { pop.hidden = true; sel = cur = null };
  const read = () => {
    if (busy) return; const s = getSelection();
    if (!s.rangeCount || s.isCollapsed || !sheet.contains(s.getRangeAt(0).commonAncestorContainer)) { if (!cur) hide(); return }
    const r = s.getRangeAt(0), parts = partsOf(r); if (!parts.length) return hide();
    sel = parts; if (!marker) show(r.getBoundingClientRect());
  };
  let wait; document.addEventListener('selectionchange', () => { clearTimeout(wait); wait = setTimeout(read, 220) });
  pop.addEventListener('pointerdown', e => { busy = true; if (e.pointerType === 'mouse') e.preventDefault() });
  addEventListener('pointerup', () => setTimeout(() => { busy = false }, 350));
  pop.onclick = e => {
    const b = e.target.closest('button'); if (!b) return;
    const make = () => cur || (sel && add(sel)), clear = () => { getSelection().removeAllRanges(); hide() };
    if (b.dataset.c) { if (cur) { cur.c = +b.dataset.c; color = cur.c; keep() } else if (sel) add(sel, +b.dataset.c); clear() }
    else if (b.dataset.do === 'say') { const h = make(); clear(); if (h) write(h) }
    else if (b.dataset.do === 'copy') { const t = cur ? quote(cur) : sel?.map(p => p.q).join('\n'); clear(); if (t) copy(t) }
    else if (b.dataset.do === 'still') { const t = cur ? quote(cur) : sel?.map(p => p.q).join('\n'); clear(); if (t) still(t) }
    else if (b.dataset.do === 'drop' && cur) { const h = cur; clear(); drop(h) }
  };
  sheet.addEventListener('click', e => {
    const m = e.target.closest('mark[data-h]'), h = m && notes.find(x => x.id === m.dataset.h);
    if (h) { getSelection().removeAllRanges(); show(m.getBoundingClientRect(), h); return }
    if (marker && getSelection().isCollapsed) { const b = rows.indexOf(e.target.closest(STORE.LINES)); if (b >= 0) { const t = rows[b].textContent, s = t.length - t.trimStart().length; add([{ b, s, e: t.trimEnd().length, q: t.trim() }]) } }
  });
  addEventListener('pointerup', e => { if (!marker || pop.contains(e.target) || bar.contains(e.target)) return; setTimeout(() => { const s = getSelection(); if (s.rangeCount && !s.isCollapsed && sheet.contains(s.getRangeAt(0).commonAncestorContainer)) { const p = partsOf(s.getRangeAt(0)); if (p.length) add(p); s.removeAllRanges() } }, 30) });
  addEventListener('pointerdown', e => { if (!pop.hidden && cur && !pop.contains(e.target) && !e.target.closest('mark[data-h]')) hide() });
  addEventListener('keydown', e => { if (e.key === 'Escape') { hide(); if (marker) $('.pen', bar).click(); else if (root.classList.contains('hall') && !document.querySelector('dialog[open]')) hall() } });

  // ── پنجره‌ها ──
  const box = (cls, name) => { const d = document.createElement('dialog'); d.className = 'say ' + cls; d.setAttribute('aria-label', name); document.body.append(d); d.addEventListener('click', e => { if (e.target === d || e.target.closest('.x')) d.close() }); return d };
  const top = t => `<div class="top"><h2>${t}</h2><button type="button" class="x">بستن</button></div>`;
  let dWrite, dList, dLook, dStill, dParts;

  const parts = () => {
    dParts ||= box('parts-list', 'فهرست این جزوه'); dParts.innerHTML = top('فهرست') + $('.toc ol').outerHTML;
    dParts.onclick = e => { const a = e.target.closest('a'); if (a) { e.preventDefault(); dParts.close(); document.getElementById(a.hash.slice(1)).scrollIntoView({ behavior: calm.matches ? 'auto' : 'smooth' }) } };
    dParts.showModal(); $('[aria-current]', dParts)?.scrollIntoView({ block: 'center' });
  };

  const write = h => {
    dWrite ||= box('write', 'یادداشت');
    dWrite.innerHTML = `${top('یادداشت خودت')}<blockquote>${esc(quote(h))}</blockquote><label for="mine-note">چی یادت بمونه؟</label><textarea id="mine-note" rows="5" maxlength="2000">${esc(h.t || '')}</textarea><p class="act"><button type="button" class="main ok">ثبت</button></p>`;
    $('.ok', dWrite).onclick = () => { const x = notes.find(n => n.id === h.id); if (x) { x.t = $('textarea', dWrite).value.trim(); keep() } dWrite.close(); say('ثبت شد.') };
    dWrite.showModal(); $('textarea', dWrite).focus();
  };

  const text = list => 'نکته‌های من از جزوه‌های علی طاهری\n' + JOZVE.map(j => { const a = sorted(list, j.id); return a.length ? `\n${j.title}\n${a.map(h => '• ' + quote(h).replace(/\n/g, '\n  ') + (h.t ? '\n  یادداشت: ' + h.t.replace(/\n/g, '\n  ') : '')).join('\n')}\n` : '' }).join('');
  const sorted = (list, n) => list.filter(h => h.n === n).sort((a, b) => a.parts[0].b - b.parts[0].b || a.parts[0].s - b.parts[0].s);
  const file = async (name, data, type) => {
    const blob = new Blob([data], { type });
    if (window.SAVE_FILE) return window.SAVE_FILE(name, blob);
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 9000);
  };
  const list = (only = true) => {
    dList ||= box('mine-list', 'نکته‌های من'); notes = all().length || !notes.length ? all() : notes;
    const here = only ? [note] : JOZVE.map(j => j.id), any = notes.some(h => here.includes(h.n));
    dList.innerHTML = `${top('نکته‌های من')}<p class="tabs"><button type="button" aria-pressed="${only}" data-o="1">همین جزوه</button><button type="button" aria-pressed="${!only}" data-o="">همه‌ی جزوه‌ها</button></p>
      ${any ? here.map(n => { const a = sorted(notes, n); return a.length ? `${only ? '' : `<h3>${esc(titleOf(n))}</h3>`}<ul>${a.map(h => `<li class="c${h.c}"><a href="${n === note ? '' : n + '.html'}#b${h.parts[0].b}">${esc(quote(h))}</a>${h.t ? `<p>${esc(h.t)}</p>` : ''}<button type="button" data-drop="${esc(h.id)}" aria-label="پاک کردن این نکته">پاک</button></li>`).join('')}</ul>` : '' }).join('') : `<p class="none">${only ? 'هنوز از این جزوه نکته‌ای برنداشتی.' : 'هنوز نکته‌ای برنداشتی.'} یه تکه از متن رو انتخاب کن، یا ماژیک رو بزن و روی هر خط ضربه بزن.</p>`}
      ${notes.length ? '<p class="act"><button type="button" class="main cp">کپی همه</button><button type="button" class="tx">فایل متنی</button></p>' : ''}
      <p class="where">نکته‌هات فقط توی همین مرورگر می‌مونن و جایی فرستاده نمی‌شن. اگه داده‌های مرورگر پاک بشه، این‌ها هم می‌رن؛ پس یه نسخه بگیر.</p>
      <details><summary>بردن به یه دستگاه دیگه</summary><p class="act">${notes.length ? '<button type="button" class="js">گرفتن فایل پشتیبان</button>' : ''}<label class="btn">باز کردن فایل پشتیبان<input type="file" accept=".json,application/json"></label></p></details>`;
    dList.onclick = e => {
      const t = e.target; if (t === dList || t.closest('.x')) return dList.close();
      if (t.dataset.o !== undefined) return list(!!t.dataset.o);
      if (t.dataset.drop) { const h = notes.find(x => x.id === t.dataset.drop); if (h) drop(h); return list(only) }
      if (t.closest('a')) { dList.close(); if (t.closest('a').getAttribute('href')[0] === '#') { e.preventDefault(); jump(+t.closest('a').hash.slice(2)) } }
      if (t.matches('.cp')) copy(text(notes)); if (t.matches('.tx')) file('نکته‌های من.txt', '\ufeff' + text(notes), 'text/plain;charset=utf-8'); if (t.matches('.js')) file('نکته‌های جزوه.json', JSON.stringify(notes, null, 1), 'application/json');
    };
    $('input', dList).onchange = async e => {
      try {
        const a = JSON.parse(await e.target.files[0].text()).filter(STORE.good), have = new Set(notes.map(h => h.id)), fresh = a.filter(h => !have.has(h.id)).map(h => ({ id: h.id.slice(0, 40), n: h.n, c: [1, 2, 3, 4].includes(h.c) ? h.c : 1, t: String(h.t || '').slice(0, 2000), at: +h.at || Date.now(), parts: h.parts }));
        notes = notes.concat(fresh); keep(); list(false); say(fresh.length ? `${fa(fresh.length)} نکته اضافه شد.` : 'نکته‌ی تازه‌ای توی این فایل نبود.');
      } catch (x) { say('این فایل، پشتیبان نکته‌ها نیست.') }
    };
    if (!dList.open) dList.showModal();
  };

  // ── ظاهر متن ──
  const LOOK = { size: 1, lead: 1, paper: '', font: '' }; let look = { ...LOOK, ...STORE.get('jozve-look', {}) };
  const wear = () => {
    root.style.setProperty('--zoom', look.size); root.style.setProperty('--lead', look.lead);
    for (const k of ['paper', 'font']) look[k] ? root.dataset[k] = look[k] : delete root.dataset[k];
  };
  const hold = f => { const r = rows.find(e => e.getBoundingClientRect().bottom > 70), y = r?.getBoundingClientRect().top; f(); if (r && scrollY > 200) scrollBy({ top: r.getBoundingClientRect().top - y, behavior: 'instant' }) };
  const looks = () => {
    dLook ||= box('looks', 'ظاهر متن');
    const pick = (k, opts) => `<p class="pick">${opts.map(([v, n]) => `<button type="button" data-k="${k}" data-v="${v}" aria-pressed="${look[k] === v}">${n}</button>`).join('')}</p>`;
    dLook.innerHTML = `${top('ظاهر متن')}<h3>اندازه</h3><p class="pick"><button type="button" data-z="-1" aria-label="کوچیک‌تر">−</button><output>${fa(Math.round(look.size * 100))}٪</output><button type="button" data-z="1" aria-label="بزرگ‌تر">+</button></p>
      <h3>فاصله‌ی خط‌ها</h3>${pick('lead', [[.88, 'کم'], [1, 'معمولی'], [1.18, 'زیاد']])}<h3>کاغذ</h3>${pick('paper', [['', 'خود استایل'], ['white', 'سفید'], ['cream', 'کاهی'], ['night', 'شب']])}<h3>فونت متن</h3>${pick('font', [['', 'خود استایل'], ['plain', 'ساده']])}
      <p class="act"><button type="button" class="main dark">چراغ‌ها رو خاموش کن</button><button type="button" class="st">استایل سایت</button></p>`;
    dLook.onclick = e => {
      const b = e.target.closest('button'); if (e.target === dLook || b?.matches('.x')) return dLook.close(); if (!b) return;
      if (b.matches('.st')) { dLook.close(); return STYLES.open() }
      if (b.matches('.dark')) { dLook.close(); return hall() }
      if (b.dataset.z) look.size = Math.round(Math.max(.8, Math.min(1.8, look.size + b.dataset.z * .1)) * 10) / 10; else look[b.dataset.k] = b.dataset.k === 'lead' ? +b.dataset.v : b.dataset.v;
      STORE.set('jozve-look', look); hold(wear); const f = b.dataset.z ? `[data-z="${b.dataset.z}"]` : `[data-k="${b.dataset.k}"][data-v="${b.dataset.v}"]`; looks(); $(f, dLook)?.focus();
    };
    if (!dLook.open) dLook.showModal();
  };
  wear();

  // ── چراغ‌ها خاموش: فقط همون خطی که می‌خونی روشنه ──
  let lit = -1;
  const light = () => { if (!root.classList.contains('hall')) return; const mid = innerHeight * .42; let best = 0, d = 1e9; rows.forEach((r, i) => { const b = r.getBoundingClientRect(), q = b.top > mid ? b.top - mid : b.bottom < mid ? mid - b.bottom : 0; if (q < d) { d = q; best = i } }); if (best !== lit) { rows[lit]?.classList.remove('lit'); rows[lit = best].classList.add('lit') } };
  const hall = () => {
    const on = root.classList.toggle('hall'); $('button.hall', bar).hidden = !on;
    if (on) { lit = -1; light(); if (sheet.getBoundingClientRect().top > innerHeight * .4) jump(0); say('چراغ‌ها خاموش شد؛ اسکرول کن، نور باهات میاد.') } else { rows[lit]?.classList.remove('lit'); lit = -1 }
  };

  // ── چقدر خوندی، و ادامه از همون‌جا ──
  const jump = (b, now) => { const r = rows[b]; if (!r) return; r.scrollIntoView({ block: 'center', behavior: now || calm.matches ? 'auto' : 'smooth' }); r.classList.remove('flash'); void r.offsetWidth; r.classList.add('flash') };
  let tick, last = STORE.get('jozve-last', {}); if (typeof last !== 'object' || !last) last = {};
  const minutes = Math.max(1, Math.round(words / 170));
  const went = () => {
    tick = 0; const b = sheet.getBoundingClientRect(), p = Math.max(0, Math.min(1, (innerHeight * .8 - b.top) / b.height)); bar.style.setProperty('--went', p * 100 + '%'); light();
    const i = rows.findIndex(r => r.getBoundingClientRect().bottom > 90); if (scrollY > 300 && i >= 0) { last[note] = { p: Math.round(p * 100), b: i, at: Date.now() }; clearTimeout(went.s); went.s = setTimeout(() => STORE.set('jozve-last', { ...STORE.get('jozve-last', {}), [note]: last[note] }), 400) }
  };
  addEventListener('scroll', () => { tick ||= requestAnimationFrame(went) }, { passive: true }); addEventListener('resize', () => { tick ||= requestAnimationFrame(went) });
  $('.cover p').append(` · حدود ${fa(minutes)} دقیقه`);
  const to = /^#b(\d+)$/.exec(location.hash), was = last[note];
  if (to) setTimeout(() => jump(+to[1], true), 60); // بدون سُر خوردن، چون همون موقع کات صفحه داره پخش می‌شه
  else if (was && was.p > 6 && was.p < 96 && !document.getElementById(location.hash.slice(1))) setTimeout(() => say(`تا ${fa(was.p)}٪ خونده بودی.`, ['ادامه از همون‌جا', () => jump(was.b)]), 700);
  addEventListener('hashchange', () => { const m = /^#b(\d+)$/.exec(location.hash); if (m) jump(+m[1]) });

  // ── نکته، به شکل یه قاب فیلم با زیرنویس ──
  const POLES = 'M0 470C120 440 200 420 330 372M0 520C130 492 230 462 350 388M410 372C760 356 1200 300 1600 168M410 386C780 378 1220 330 1600 214', SOLID = 'M74 0h74l22 900H92zM362 330h32l10 570h-50zM290 362q84-24 180 0l-2 16H294zM314 492h128v18H314zM872 0h26l52 900h-52zM1052 186h10l40 714h-22zM1000 176q46-4 56 6 14-14 66-10l-4 16q-40 8-62 4-24 6-54 0z', H1 = 'M0 742c120-20 210-70 330-64 110 6 170-40 300-30 90 6 150-66 280-58 120 8 160 46 260 30 90-14 150-88 250-80 80 6 120 40 180 34v340H0z', H2 = 'M0 822c160-30 260 6 420-22 150-26 240-84 400-74 130 8 190 60 330 44 150-18 250-70 450-40v180H0z';
  const still = async t => {
    dStill ||= box('still', 'عکس نکته'); dStill.innerHTML = top('نکته، مثل یه قاب فیلم') + '<p class="none">دارم می‌کشمش…</p>'; dStill.showModal();
    try { await document.fonts.load('600 60px Vazirmatn', 'نکته') } catch (e) {}
    const [, , a, , c] = STYLES.LIST.find(x => x[0] === root.dataset.s), W = 1080, H = 1350, cv = document.createElement('canvas'), g = cv.getContext('2d'); cv.width = W; cv.height = H;
    const lum = x => { const n = parseInt(x.length === 4 ? x.slice(1).replace(/./g, '$&$&') : x.slice(1), 16); return (n >> 16) * .3 + (n >> 8 & 255) * .59 + (n & 255) * .11 }, [dark, lite] = lum(a) < lum(c) ? [a, c] : [c, a];
    const s = g.createLinearGradient(0, 150, 0, 1200); s.addColorStop(0, dark); s.addColorStop(1, lite); g.fillStyle = s; g.fillRect(0, 0, W, H);
    g.fillStyle = 'rgba(255,255,255,.72)'; g.beginPath(); g.arc(700, 560, 150, 0, 7); g.fill();
    g.save(); g.translate(-430, 60); g.scale(1.27, 1.27); g.fillStyle = 'rgba(0,0,0,.34)'; g.fill(new Path2D(H1)); g.fillStyle = 'rgba(0,0,0,.6)'; g.fill(new Path2D(H2)); g.fillStyle = 'rgba(0,0,0,.86)'; g.fill(new Path2D(SOLID)); g.strokeStyle = 'rgba(0,0,0,.86)'; g.lineWidth = 3; g.stroke(new Path2D(POLES)); g.restore();
    const shade = g.createLinearGradient(0, 560, 0, 1210); shade.addColorStop(0, 'rgba(0,0,0,0)'); shade.addColorStop(1, 'rgba(0,0,0,.72)'); g.fillStyle = shade; g.fillRect(0, 0, W, H);
    g.fillStyle = '#000'; g.fillRect(0, 0, W, 140); g.fillRect(0, H - 140, W, 140);
    g.direction = 'rtl'; g.textAlign = 'center'; g.lineJoin = 'round'; let z = 62, L;
    const fold = (most = W - 150) => { g.font = `600 ${z}px Vazirmatn, Tahoma, sans-serif`; L = []; for (const p of t.split('\n')) { let l = ''; for (const w of p.trim().split(/\s+/)) { if (l && g.measureText(l + ' ' + w).width > most) { L.push(l); l = w } else l = l ? l + ' ' + w : w } L.push(l) } };
    do fold(); while (L.length * z * 1.62 > 720 && (z -= 4) > 26);
    for (let n = L.length, m = W - 180; n > 1 && m > 480; m -= 30) { const was = L; fold(m); if (L.length > n) { L = was; break } }   // خط آخر یه کلمه‌ی تنها نمونه
    const most = Math.floor(760 / (z * 1.62)); if (L.length > most) L = [...L.slice(0, most - 1), L[most - 1] + '…'];
    L.forEach((l, i) => { const y = H - 190 - (L.length - 1 - i) * z * 1.62; g.strokeStyle = 'rgba(0,0,0,.9)'; g.lineWidth = z * .2; g.strokeText(l, W / 2, y); g.fillStyle = '#fff7d6'; g.fillText(l, W / 2, y) });
    g.font = '500 32px Vazirmatn, Tahoma, sans-serif'; g.fillStyle = '#cfcac0'; g.fillText(`جزوه‌ی ${titleOf(note)}، علی طاهری`, W / 2, H - 58);
    const logo = [...document.querySelectorAll('#logo path')].slice(0, 4).map(p => new Path2D(p.getAttribute('d'))); g.save(); g.translate(W / 2 - 74, 16); g.scale(.55, .55); g.fillStyle = '#f4efe4'; logo.forEach(p => g.fill(p)); g.restore();
    const blob = await new Promise(r => cv.toBlob(r, 'image/png')); if (!blob) return;
    const f = new File([blob], 'nokte.png', { type: 'image/png' }), can = !framed && navigator.canShare?.({ files: [f] });
    dStill.innerHTML = `${top('نکته، مثل یه قاب فیلم')}<img alt="${esc(t)}"><p class="act">${can ? '<button type="button" class="main sh">فرستادن</button>' : ''}<button type="button" class="dl">ذخیره‌ی عکس</button></p>`;
    $('img', dStill).src = URL.createObjectURL(blob); $('.dl', dStill).onclick = () => file('نکته.png', blob, 'image/png'); if (can) $('.sh', dStill).onclick = () => navigator.share({ files: [f] }).catch(() => {});
  };

  $('.pen', bar).onclick = e => { marker = !marker; e.currentTarget.setAttribute('aria-pressed', marker); root.classList.toggle('marking', marker); root.dataset.pen = color; hide(); if (marker) say('ماژیک دستته: روی هر خط بزن، یا روش بکش.'); else live.className = '' };
  $('.list', bar).onclick = () => list(true); $('.look', bar).onclick = looks; if (toc) $('.parts', bar).onclick = parts; $('button.hall', bar).onclick = hall;
  addEventListener('storage', e => { if (e.key === 'jozve-notes') { notes = all(); paint() } });   // همین جزوه توی یه زبانه‌ی دیگه هم بازه
  paint(); went(); if (location.hash === '#nokte') list(false);
}
