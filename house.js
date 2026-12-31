/* Bolt's house: points buy things for his room, then the lab under the hill, then robots for the lab. Load after house-art.js; index.html calls start() with what this needs from the app.
   P.own = {thing: price paid}. Points to spend are always worked out (earned minus paid) and never saved, so the hill and P.pts never go down. */
(function (g) {
  const OPEN = false;   /* true: everyone sees the house. false: only with ?preview=1 */
  const A = g.HOUSE_ART, $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], fmt = n => n.toLocaleString('en-US');
  const calm = () => matchMedia('(prefers-reduced-motion:reduce)').matches;
  const I = d => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
  const PLAY = I('<path d="M8 5v14l11-7z" fill="currentColor" stroke="none"/>'), SPK = I('<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500z" fill="currentColor"/><path d="M15.500 9a4.200 4.200 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/>'), X = I('<path d="M6 6l12 12M18 6L6 18"/>'), ARROW = I('<path d="M15 5l-7 7 7 7"/>');
  const COIN = '<svg class="hcoin" viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="16" fill="#e0a324" stroke="#4a2a17" stroke-width="3"/><circle cx="19" cy="17" r="12.500" fill="#ffd75e"/><path d="M20 7.500L10.500 20h6L15 28.500 25.500 16h-6z" fill="#4a2a17"/></svg>';
  let app = null, sel = null, busy = false, isOpen = false, jt = 0;
  let view = 'room', made = null, fresh = false, rows = 2, idleH = 120, run = 0;   /* made: the robot on the building spot. fresh: the lab was just bought. run: changes when the room opens or closes, so an old show stops */

  /* ---------- what the reader has ---------- */
  const own = () => app.P().own || {}, has = k => own()[k] != null, any = () => Object.keys(own()).length > 0;
  const ALL = A.ITEMS.concat(A.ROOMS, A.ROBOTS), thing = k => ALL.find(i => i.id === k), kind = k => A.ROBOTS.some(r => r.id === k) ? 'robot' : A.ROOMS.some(r => r.id === k) ? 'room' : 'item';
  const left = () => Math.max(0, app.P().pts - Object.values(own()).reduce((a, n) => a + n, 0));
  const missing = l => l.filter(i => !has(i.id)), todo = () => missing(A.ITEMS);
  const canGet = () => missing(A.ITEMS.concat(A.ROOMS, has('lab') ? A.ROBOTS : [])).filter(i => i.price <= left()).map(i => i.id);
  const on = () => !!A && !!app && (OPEN || app.preview) && (app.P().takes > 0 || app.P().pts > 0);
  /* kept on this device for each reader: t = tries when the house was first seen, in = been inside, lab = been in the lab, k = things that could be bought at the last visit */
  const note = () => { const n = app.get(); return n && n.rs === (app.P().rs || 0) ? n : { rs: app.P().rs || 0, k: [] }; };

  const ns = (t, a) => { const e = document.createElementNS('http://www.w3.org/2000/svg', t); for (const k in a) e.setAttribute(k, a[k]); return e; };
  const svgOf = s => { const d = document.createElement('div'); d.innerHTML = s; return d.firstElementChild; };
  function count(ms, f, end) { const t0 = performance.now(), go = t => { const q = Math.max(0, Math.min(1, (t - t0) / ms)); f(q); q < 1 ? requestAnimationFrame(go) : end && end(); }; requestAnimationFrame(go); }

  /* ---------- the hill: called each time the home screen is drawn. rise = how much the hill is about to grow ---------- */
  function hill(rise) {
    const home = $('#home'), sky = home.querySelector('.sky'), yes = on();
    home.classList.toggle('hs', yes); if (!yes) return;
    const n = note(), born = n.t == null, can = canGet(), been = n.in || any(), lab = has('lab'), call = lab && !n.lab;
    if (born) { n.t = app.P().takes; app.set(n); }
    /* one signal at a time. hello: never been in, has something to spend, and only for the first few tries.
       call: the lab's door bounces until it is opened. news: something can be bought now that could not be at the last visit. Otherwise only the soft light */
    const hello = !been && can.length > 0 && app.P().takes < n.t + 4, news = !hello && !call && can.some(k => !n.k.includes(k));
    sky.classList.toggle('hcan', can.length > 0); sky.classList.toggle('hborn', born);
    const b = sky.querySelector('.bb'), l = document.createElement('div'); l.className = 'hleft'; b.before(l); l.append(b);
    l.insertAdjacentHTML('beforebegin', '<div class="hh hhalo" aria-hidden="true"><svg viewBox="-100 -215 300 265"></svg></div>');
    l.insertAdjacentHTML('afterend', `<div class="hh"><svg viewBox="-100 -215 300 265">${A.hillHouse({ lab })}</svg></div>`);
    /* two things to tap on the hill: the house, and the lab's door once it is there. Each has a light edge behind it */
    const hh = home.querySelector('.hillhouse'), door = hh.querySelector('[data-part="lab"]'), halo = home.querySelector('.hhalo>svg');
    const tap = (a, name, parts, box) => {
      const t = ns('g', { 'data-h': a, role: 'button', tabindex: 0, 'aria-label': name }), body = ns('g', { class: 'hbody' }); body.append(...parts); t.append(body, ns('rect', { class: 'hit', fill: 'none', ...box })); hh.append(t);
      const c = body.cloneNode(true), w = ns('g', { 'data-halo': a }); c.querySelectorAll('ellipse,clipPath').forEach(e => e.remove()); c.querySelectorAll('g[clip-path]').forEach(e => [...e.children].slice(1).forEach(x => x.remove())); c.setAttribute('filter', 'url(#hGlow)'); w.append(c); halo.append(w);
      return t;
    };
    const main = tap('open', 'Bolt’s house', [...hh.childNodes].filter(e => e !== door), { x: -12, y: -138, width: 134, height: 172 });
    if (door) { tap('lab', 'The lab', [door], { x: -98, y: -34, width: 84, height: 80 }); if (fresh || call) door.classList.add(fresh ? 'hnew' : 'hcall'); fresh = false; }
    /* lamps in its own windows */
    const lit = ns('g', { class: 'lit' }), part = main.querySelector('[data-part="home"]');
    part.querySelectorAll('path[fill="#ffe1a3"]').forEach(e => { const q = e.getBBox(), z = Math.max(q.width, q.height); if (q.width) lit.append(ns('ellipse', { cx: q.x + q.width / 2, cy: q.y + q.height / 2, rx: q.width / 2 + z * .55, ry: q.height / 2 + z * .55, fill: 'url(#hLamp)' })); });
    lit.append(ns('path', { d: 'M-21 2H4L20 17H-36z', fill: 'url(#hSpill)' })); part.append(lit);
    if (hello || news) {
      const e = document.createElement('button'); e.className = 'htip' + (hello ? '' : ' news'); e.dataset.h = 'open'; e.dataset.rise = rise;
      e.innerHTML = (hello ? '<span>This is my house!<br> Come in!<span class="ko">우리 집이야! 들어와!</span></span>' : `${COIN}<span>New!<span class="ko">새 물건</span></span>`) + `<svg class="tail" viewBox="0 0 30 18" aria-hidden="true"><path d="${hello ? 'M7 0L1 15L25 0z' : 'M5 0L15 13L25 0z'}" fill="#fffdf6"/><path d="${hello ? 'M7 0L1 15L25 0' : 'M5 0L15 13L25 0'}" fill="none" stroke="#4a2a17" stroke-width="3" stroke-linejoin="round"/><path d="M8 0H23" stroke="#fffdf6" stroke-width="4"/></svg>`;
      home.querySelector('.hh:not(.hhalo)').append(e); place();
    }
  }
  /* the words stand in the sky, clear of Bolt and the top bar on every phone */
  function place() {
    const e = $('.htip'); if (!e) return; e.classList.remove('wide');
    const hello = !e.classList.contains('news'), cs = getComputedStyle($('#home')), W = document.documentElement.clientWidth, mid = W / 2, k = parseFloat(cs.getPropertyValue('--k'));
    const base = $('#home .hill').getBoundingClientRect().top, bo = $('#hbolt').getBoundingClientRect(), boltTop = base - bo.top, up = Math.max(138 * k, hello || k < 1 ? boltTop - 4 : 0) + 16;
    const room = base - up - 64 - e.dataset.rise * Math.max(0, innerHeight - parseFloat(cs.getPropertyValue('--room')));
    if (hello && e.offsetHeight > room) e.classList.add('wide');
    const w = e.offsetWidth; let x = hello ? 52 * k - w / 2 : up < boltTop ? Math.max(78 * k - w, bo.right - mid + 4) : 74 * k - w; x = Math.max(10 - mid, Math.min(x, mid - 10 - w));
    e.style.left = x + 'px'; e.style.bottom = up + 'px'; e.style.setProperty('--t', Math.max(14, Math.min(w - 50, hello ? bo.right - mid - x - 14 : 42 * k - x - 18)) + 'px');
  }

  /* ---------- the room and the lab ---------- */
  const wrap = e => { const i = ns('g', { class: 'hin' }); i.append(...e.childNodes); e.append(i); return e; };
  const art = (mood, state) => view === 'lab' ? A.lab({ bolt: mood || 'ready', rows, robot: made || undefined, state }) : A.house({ owned: Object.keys(own()), bolt: mood || 'ready' });
  /* carry the walls and floor past the edges, so the picture fills any screen shape */
  function extend(svg) {
    const h = svg.viewBox.baseVal.height;
    [...svg.children].filter(e => e.tagName === 'path' && /^M0 \d+H390/.test(e.getAttribute('d'))).forEach(e => {
      const m = e.getAttribute('d').match(/^M0 (\d+)H390V(\d+)H0z$/);
      if (m) e.setAttribute('d', `M-1500 ${+m[1] ? m[1] : -1500}H1890V${+m[2] >= h ? h + 1500 : m[2]}H-1500z`);
      else for (const x of [-1560, -1170, -780, -390, 390, 780, 1170, 1560]) { const c = e.cloneNode(); c.setAttribute('transform', `translate(${x} 0)`); e.after(c); }
      if (/^M0 0H390V\d+Q/.test(e.getAttribute('d'))) e.after(ns('path', { d: 'M-1500-1500H1890V1H-1500z', fill: e.getAttribute('fill') }));   /* the lab's ceiling */
    });
  }
  function draw(mood, state) {
    const svg = svgOf(art(mood, state)), old = $('#hworld>svg'); extend(svg); svg.setAttribute('role', 'group');
    svg.querySelectorAll('[data-item],[data-bolt],[data-spot]>[data-robot]').forEach(e => { wrap(e); const k = e.dataset.item; if (!k) return; e.setAttribute('role', 'button'); e.setAttribute('tabindex', 0); e.setAttribute('aria-label', has(k) ? thing(k).name : 'A shadow'); if (k === sel) e.classList.add('sel'); });
    /* until something is bought, the easiest shadow moves a little */
    if (!sel && view === 'room' && !any()) svg.querySelector(`[data-item="${todo().sort((a, b) => a.price - b.price)[0].id}"]`).classList.add('nudge');
    old ? old.replaceWith(svg) : $('#hworld').prepend(svg);
  }
  /* the robot shelf: one strip, moved sideways with a finger, cheapest first. Two rows, or one on a small screen. The price stands under a shadow, the name under a robot */
  const tierOf = k => A.TIERS.findIndex(t => t.id === thing(k).tier), bayOf = k => $(`#hshelf [data-k="${k}"]`);
  const bay = k => { const t = thing(k), h = has(k); return A.bay({ id: k, tier: tierOf(k), lit: h, split: true }) + `<span class="tag">${h ? t.name : COIN + fmt(t.price)}</span>`; };
  function shelf() {
    const o = $('#hshelf'), at = o ? o.scrollLeft : 0; if (o) o.remove(); if (view !== 'lab') return;
    const d = document.createElement('div'); d.id = 'hshelf';
    d.innerHTML = `<div style="grid-template-rows:repeat(${rows},196px)">${A.ROBOTS.map(({ id: k, name, price }) => `<button class="hbay${tierOf(k) === 3 ? ' leg' : ''}" data-k="${k}" aria-label="${has(k) ? name : `A robot shadow, ${fmt(price)} points`}">${bay(k)}</button>`).join('')}</div>`;
    d.addEventListener('wheel', e => { if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) { d.scrollLeft += e.deltaY; e.preventDefault(); } }, { passive: false });
    $('#hworld').append(d); d.scrollLeft = at;
  }
  /* on the first visit the shelf glides in, to show that it moves */
  function glide() { const d = $('#hshelf'); if (!d || calm()) return; let stop = false; d.style.scrollSnapType = 'none'; d.scrollLeft = 210; d.addEventListener('pointerdown', () => { stop = true; }, { once: true }); setTimeout(() => count(850, q => { if (!stop) d.scrollLeft = 210 * (1 - q) ** 3; }, () => { d.style.scrollSnapType = ''; }), 350); }
  /* a small picture of the house or the lab's door, cut out of the hill; the door is a flat shadow until it is bought */
  const pics = {};
  function roomPic(id) {
    if (!pics[id]) {
      const p = svgOf(`<svg>${A.hillHouse({ lab: true })}</svg>`).querySelector(`[data-part="${id}"]`), t = ns('svg', { width: 10, height: 10 }); p.querySelectorAll('ellipse').forEach(e => e.remove());
      t.style.cssText = 'position:absolute;visibility:hidden'; t.append(p); document.body.append(t); const b = p.getBBox(), m = Math.max(b.width, b.height) + 6; t.remove();
      pics[id] = [`${b.x + b.width / 2 - m / 2} ${b.y + b.height / 2 - m / 2} ${m} ${m}`, p.outerHTML];
    }
    return (shade) => `<svg viewBox="${pics[id][0]}" aria-hidden="true"><g${shade ? ' filter="url(#hFlat)"' : ''}>${pics[id][1]}</g></svg>`;
  }
  const pic = (k, bought) => kind(k) === 'robot' ? A.bay({ id: k, tier: tierOf(k), lit: bought, card: true }) : kind(k) === 'room' ? roomPic(k)(!bought) : A.item(k, { state: bought ? 'built' : 'shadow' });
  function bolt(mood, hop) { const e = $('#hworld [data-bolt]'), n = svgOf(art(mood)).querySelector('[data-bolt]'); if (!e || !n) return; wrap(n); e.replaceWith(n); if (hop) n.classList.add('hop'); }
  function fit(move) {
    if (!isOpen) return;
    const p = $('#hpanel'), side = p.offsetTop === 0 && p.offsetLeft > 0, W = $('#hroom').clientWidth - (side ? p.offsetWidth : 0), H = $('#hroom').clientHeight, ph = side ? 0 : p.offsetHeight, bar = $('.htop').offsetHeight + 4, w = $('#hworld'), over = 30; let s, x, y;
    if (view === 'lab') {
      if (!sel && !busy) idleH = ph;
      const room = H - idleH - bar, now = H - ph - bar, big = Math.min(W / 390, 1.1), n = (A.LAYOUT(2).h - 44) * big <= room + 10 ? 2 : 1;
      if (n !== rows) { rows = n; draw(made ? 'happy' : 'ready'); shelf(); }
      /* with a card open the lab steps back a little, so the chosen robot is not behind the top bar */
      const L = A.LAYOUT(rows), d = $('#hshelf'); s = Math.max(Math.min(big, room / (L.h - 44) * 1.02, now / (L.h - 44)), .5); x = (W - 390 * s) / 2; y = Math.min(bar - 44 * s + Math.max(0, now - (L.h - 44) * s) / 2, H - ph - L.h * s);
      if (d) d.style.cssText = `left:${-x / s}px;width:${W / s}px;top:${L.shelf[0]}px;height:${L.shelf[1]}px`;
      const b = d && sel && bayOf(sel); if (b) d.scrollLeft = Math.min(b.offsetLeft, Math.max(b.offsetLeft + 150 - d.clientWidth, d.scrollLeft));   /* the chosen robot stays in sight when the size changes */
    } else { s = Math.min(W / 390, (H - ph - bar) / (520 - over), 1.4); x = (W - 390 * s) / 2; y = bar - over * s + (H - ph - bar - (520 - over) * s) / 2; }
    w.classList.toggle('move', !!move); w.style.transform = `translate(${x}px,${y}px) scale(${s})`;
  }
  const pot = n => { $('.hpot').innerHTML = `${COIN}<div><b>${fmt(n)}</b><span>to spend <span class="ko">쓸 점수</span></span></div>`; };
  const cost = n => `<span class="hcost">${COIN}${fmt(n)}</span>`;
  const btn = (a, en, ko, o = {}) => `<button class="hmain${o.cost == null ? ' mid' : ''}" data-h="${a}">${o.icon || ''}<span>${en}<span class="ko">${ko}</span></span>${o.cost == null ? '' : cost(o.cost)}</button>`;
  /* nothing chosen: what is still hiding, and the way between the house and the lab */
  function idle() {
    const lab = view === 'lab', l = lab ? A.ROBOTS : A.ITEMS, all = l.length, n = all - missing(l).length, next = A.ROOMS.find(r => !has(r.id)), can = next && next.price <= left();
    const line = n === all ? (lab ? 'You built them all! <span class="ko">다 만들었어!</span>' : 'You found everything! <span class="ko">다 찾았어!</span>')
      : n ? `You have ${n} of ${all}. <span class="ko">${all}개 중 ${n}개</span>` : lab ? 'Build a robot! <span class="ko">로봇을 만들어 봐!</span>' : 'What is hiding? <span class="ko">뭐가 숨어 있을까?</span>';
    const place = (v, id, en, ko) => `<button class="hplace" data-go="${v}"${v === view ? ' aria-current="page"' : ''}>${roomPic(id)()}<span>${en}<span class="ko">${ko}</span></span></button>`;
    return `<p class="hline">${line}${n ? '' : '<small>Tap a shadow. <span class="ko">그림자를 눌러 봐.</span></small>'}</p>
    <div class="hrooms">${next ? (any() ? `<button class="hnext${can ? ' can' : ''}" data-next="${next.id}" aria-label="A new room, ${fmt(next.price)} points"><span class="thumb">${roomPic(next.id)(true)}</span><span class="t">New room!<span class="ko">새로운 방</span></span><span class="c">${cost(next.price)}${can ? '' : `<span class="hbar"><i style="width:${Math.max(8, left() / next.price * 100)}%"></i></span>`}</span></button>` : '')
      : place('room', 'home', 'House', '집') + place('lab', 'lab', 'Lab', '연구실')}</div>`;
  }
  function panel() {
    const t = sel && thing(sel), c = sel && kind(sel), p = $('#hpanel');
    /* no voice for this thing yet: the words stay, without the sound button */
    const say = (clip, s) => app.canSay(clip) ? `<button class="hsay" data-h="say">${SPK}<span>${s}</span></button>` : `<div class="hsay"><span>${s}</span></div>`, big = own => `<div class="hbig${c === 'robot' ? ' b' : ''}">${pic(sel, own)}</div>`;
    let h;
    if (!t) h = idle();
    else if (has(sel)) h = `<div class="hrow hmine">${big(true)}<div>${say(sel, `<b>${t.name}</b>${c === 'robot' ? `<em>${t.line}</em>` : ''}<span class="ko">${c === 'robot' ? t.lineKo : t.nameKo}</span>`)}${c === 'robot' ? '' : `<p class="hnow">${c === 'room' ? 'It’s open! <span class="ko">열렸어!</span>' : 'Say it! <span class="ko">따라 말해 봐.</span>'}</p>`}</div></div>
      ${c === 'room' ? btn('look', 'Look outside!', '밖에 나가 보기') : !missing(c === 'robot' ? A.ROBOTS : A.ITEMS).length ? btn('close', 'OK', '좋아') : c === 'robot' ? btn('close', 'More robots', '로봇 더 보기') : btn('close', 'Keep looking', '더 찾아보기')}`;
    else {
      const more = t.price - left();
      h = `<div class="hrow">${big(false)}<div><h2 class="hq">What is it?<span class="ko">이게 뭐야?</span></h2>${say(sel + '-q', `<b>${t.clue}</b><span class="ko">${t.clueKo}</span>`)}</div><button class="hx" data-h="close" aria-label="Close">${X}</button></div>
      ${more > 0 ? `<div class="hneed"><p><span>You need ${fmt(more)} more.<span class="ko">${fmt(more)}점이 더 필요해.</span></span>${cost(t.price)}</p><div class="hbar"><i style="width:${Math.max(4, left() / t.price * 100)}%"></i></div></div>${btn('race', app.bolt() ? 'Race Bolt!' : 'Read!', app.bolt() ? '볼트와 시합하기' : '읽기', { icon: PLAY })}` : c === 'robot' ? btn('buy', 'Build it!', '만들기', { cost: t.price }) : btn('buy', 'Open it!', '열어 보기', { cost: t.price })}`;
    }
    p.style.minHeight = ''; p.classList.remove('rise'); p.innerHTML = h; void p.offsetWidth; if (sel) p.classList.add('rise');
  }
  const speak = () => app.say(has(sel) ? [sel] : ['what', sel + '-q']);
  function select(k) {
    sel = k; $$('#hworld .sel,#hworld .nudge').forEach(e => e.classList.remove('sel', 'nudge'));
    const c = k && kind(k); if (made && made !== k) { made = null; draw('ready'); }
    if (c === 'item') $(`#hworld [data-item="${k}"]`).classList.add('sel');
    if (c === 'robot') { const b = bayOf(k); b.classList.add('sel'); if (has(k)) { b.classList.remove('hop'); void b.offsetWidth; b.classList.add('hop'); } }
    panel(); fit(true); app.hush();
    if (c === 'robot') { const b = bayOf(k), d = $('#hshelf'); d.scrollTo({ left: b.offsetLeft - (d.clientWidth - 150) / 2, behavior: calm() ? 'auto' : 'smooth' }); }
    if (k) { speak(); bolt(has(k) ? 'happy' : thing(k).price > left() ? 'goodsport' : 'ready'); } else bolt('ready');
  }

  /* ---------- buying ---------- */
  const ease = q => q < .5 ? 2 * q * q : 1 - (2 - 2 * q) ** 2 / 2;
  /* the real thing rises out of its own shadow */
  function rise(old, now, tick, end) {
    const box = old.getBBox(), clip = ns('clipPath', { id: 'hRise' }), path = ns('path', {}), hold = ns('g', { 'clip-path': 'url(#hRise)' }), w = box.width + 40, u = w / 8, am = Math.min(8, w / 16);
    clip.append(path); hold.append(...now.childNodes); old.querySelector('.hin').append(clip, hold);
    count(1400, q => {
      const e = ease(q), y = box.y + box.height * (1 - e) - 10 * e, x0 = box.x - 20 - (q * 1.5 % 1) * 4 * u;
      path.setAttribute('d', `M${x0} ${y}q${u} ${-am} ${2 * u} 0${`t${2 * u} 0`.repeat(6)}V${box.y + box.height + 30}H${x0}z`); tick(e);
    }, end);
  }
  function buy() {
    const k = sel, t = thing(k), a = left(), b = t ? a - t.price : -1; if (b < 0 || has(k) || busy) return;
    /* paid and saved first; the show comes after, so closing the app halfway loses nothing */
    const P = app.P(), c = kind(k), my = run, live = () => my === run, drain = e => { if (live()) pot(Math.round(a - (a - b) * e)); }; P.own = Object.assign({}, P.own); P.own[k] = t.price; app.save(); busy = true; app.hush();
    if (c === 'room') fresh = true; if (c === 'robot') made = k;
    const done = () => {
      if (!live()) return; busy = false; if (!has(k)) { changed(); return; }
      if (c === 'robot') { const y = bayOf(k); y.innerHTML = bay(k); y.setAttribute('aria-label', t.name); }
      pot(left()); draw('happy'); panel(); fit(true); bolt('happy', !calm()); app.say([k]);
    };
    if (calm()) { done(); return; }
    if (c === 'robot') {
      /* it stands on the building spot as its shadow first, then lights up */
      const p = $('#hpanel'); p.style.minHeight = p.offsetHeight + 'px'; p.innerHTML = `<div class="hbusy" style="min-height:${p.offsetHeight - 40}px"><div>Bolt is building! <span class="ko">볼트가 만들고 있어.</span></div></div>`;
      draw('ready', 'shadow'); const e = $('#hworld [data-spot]>[data-robot]'); e.classList.add('land');
      setTimeout(() => { if (!live()) return; bolt('happy'); rise(e, svgOf(art('happy', 'built')).querySelector('[data-spot]>[data-robot]'), drain, done); }, 900); return;
    }
    $('#hpanel .hmain').style.visibility = 'hidden'; $('#hpanel .hx').remove();
    const over = svgOf(pic(k, true)); $('#hpanel .hbig').append(over); const tick = e => { over.style.clipPath = `inset(${100 - e * 100}% 0 0 0)`; drain(e); }; tick(0);
    if (c === 'room') count(1400, q => tick(ease(q)), done); else rise($(`#hworld [data-item="${k}"]`), svgOf(art()).querySelector(`[data-item="${k}"]`), tick, done);
  }

  /* ---------- in and out ---------- */
  const visited = () => app.set(Object.assign(note(), { in: 1, k: canGet() }));
  function refresh() { pot(left()); draw(); panel(); shelf(); fit(); }
  function go(v) {
    view = v === 'lab' && has('lab') ? 'lab' : 'room'; sel = made = null; busy = false; run++; app.hush();
    $('#hroom').classList.toggle('inlab', view === 'lab'); $('#hroom').setAttribute('aria-label', view === 'lab' ? 'Bolt’s lab' : 'Bolt’s house');
    refresh(); const s = $('#hstage'), n = note(); s.classList.remove('fade'); void s.offsetWidth; s.classList.add('fade');
    if (view === 'lab' && !n.lab) { n.lab = 1; app.set(n); glide(); }
  }
  function open(v) {
    if (isOpen || !on()) return; isOpen = true; visited();
    try { history.pushState({ house: 1 }, ''); } catch (e) {}
    $('#hroom').hidden = false; document.body.classList.add('inhouse'); $$('main,header').forEach(e => e.inert = true);
    $('.hback').innerHTML = ARROW + `<span class="to">${g.boltSVG('ready', { head: true })}</span>`; go(v); $('.hback').focus({ preventScroll: true });
  }
  /* close the room without touching the browser's history; leave() is the back button */
  function close() { if (!isOpen) return false; visited(); isOpen = false; sel = made = null; busy = false; run++; app.hush(); $('#hroom').hidden = true; document.body.classList.remove('inhouse'); $$('main,header').forEach(e => e.inert = false); return true; }
  function leave() { if (history.state && history.state.house) history.back(); else if (close()) app.home(); }
  /* another device sent news while the room was open */
  function changed() { if (!isOpen || busy) return; if (!on()) { leave(); return; } if (sel || view === 'lab' && !has('lab')) go(view); else refresh(); }

  const press = (a, v) => $$(`.hh [data-h=${a}],[data-halo=${a}]`).forEach(e => e.classList.toggle('press', v));
  function clicks(e) {
    const t = e.target, b = t.closest('[data-h]'), a = b && b.dataset.h;
    if (busy) return;
    if (a === 'open' || a === 'lab') { busy = true; press(a, true); setTimeout(() => { busy = false; press(a, false); open(a); }, calm() ? 0 : 130); return; }
    if (!isOpen || !t.closest('#hroom')) return;
    if (b) { if (a === 'back' || a === 'look') leave(); else if (a === 'close') select(null); else if (a === 'buy') buy(); else if (a === 'say') speak(); else if (a === 'race') { close(); app.race(); } return; }
    const v = t.closest('[data-go]'); if (v) { if (v.dataset.go !== view) { go(v.dataset.go); $(`[data-go=${view}]`).focus({ preventScroll: true }); } return; }
    const nx = t.closest('[data-next]'); if (nx) { select(nx.dataset.next); return; }
    if (!t.closest('#hstage')) return;
    const y = t.closest('.hbay'); if (y) { const k = y.dataset.k; select(k === sel ? null : k); return; }
    const i = t.closest('[data-item]'), k = i && i.dataset.item, bo = $('#hworld [data-bolt]');
    /* Bolt lets taps through to a shadow behind him; anywhere else a tap on him makes him jump */
    if (bo && (!k || has(k)) && e.detail) { const r = bo.getBoundingClientRect(), m = r.width * .12; if (e.clientX > r.left + m && e.clientX < r.right - m && e.clientY > r.top && e.clientY < r.bottom) { bolt('surprised', true); clearTimeout(jt); jt = setTimeout(() => { if (isOpen && !busy) bolt('ready'); }, 800); return; } }
    if (!k) { if (sel) select(null); return; }
    select(k === sel ? null : k);
  }

  function start(hooks) {
    app = hooks;
    document.body.insertAdjacentHTML('beforeend', `<section id="hroom" role="dialog" aria-modal="true" aria-label="Bolt’s house" hidden><div id="hstage"><div id="hworld"></div></div><div class="htop"><button class="hback" data-h="back" aria-label="Back to the hill"></button><div class="hpot" role="status"></div></div><div id="hpanel" aria-live="polite"></div></section>
    <svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="hGlow" x="-40%" y="-40%" width="180%" height="180%"><feMorphology in="SourceAlpha" operator="dilate" radius="4" result="a"/><feGaussianBlur in="a" stdDeviation=".7" result="edge"/><feMorphology in="SourceAlpha" operator="dilate" radius="7" result="b"/><feGaussianBlur in="b" stdDeviation="7" result="far"/><feFlood flood-color="#ffc44f"/><feComposite in2="far" operator="in" result="warm"/><feFlood flood-color="#fffaea"/><feComposite in2="edge" operator="in" result="line"/><feMerge><feMergeNode in="warm"/><feMergeNode in="line"/></feMerge></filter><filter id="hAura2" x="-40%" y="-40%" width="180%" height="180%"><feMorphology in="SourceGraphic" operator="dilate" radius="2.5" result="d"/><feGaussianBlur in="d" stdDeviation="6" result="w"/><feGaussianBlur in="d" stdDeviation="1.6" result="n"/><feMerge><feMergeNode in="w"/><feMergeNode in="w"/><feMergeNode in="n"/></feMerge></filter><filter id="hAura3" x="-40%" y="-40%" width="180%" height="180%"><feMorphology in="SourceGraphic" operator="dilate" radius="2.5" result="d"/><feGaussianBlur in="d" stdDeviation="7" result="w"/><feGaussianBlur in="d" stdDeviation="1.6" result="n"/><feMerge><feMergeNode in="w"/><feMergeNode in="w"/><feMergeNode in="n"/></feMerge></filter><filter id="hFlat" x="-20%" y="-20%" width="140%" height="140%"><feFlood flood-color="#cfdfe3"/><feComposite in2="SourceAlpha" operator="in"/></filter><radialGradient id="hLamp"><stop offset="0" stop-color="#fff3c4" stop-opacity=".95"/><stop offset=".45" stop-color="#ffc44f" stop-opacity=".5"/><stop offset="1" stop-color="#ffb52e" stop-opacity="0"/></radialGradient><linearGradient id="hSpill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe1a3" stop-opacity=".9"/><stop offset="1" stop-color="#ffe1a3" stop-opacity="0"/></linearGradient></svg>`);
    document.addEventListener('click', clicks);
    document.addEventListener('pointerdown', e => { const i = e.target.closest && e.target.closest('#hworld [data-item],.hh [data-h]'); if (!i || busy) return; const hs = i.dataset.h, off = () => { if (hs) setTimeout(() => { if (!busy) press(hs, false); }, 60); else i.classList.remove('press'); }; hs ? press(hs, true) : i.classList.add('press'); addEventListener('pointerup', off, { once: true }); addEventListener('pointercancel', off, { once: true }); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && isOpen && !busy) { sel ? select(null) : leave(); return; } const i = e.target.closest && e.target.closest('svg [tabindex]'); if (i && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); i.dispatchEvent(new MouseEvent('click', { bubbles: true })); } });
    addEventListener('popstate', () => { close() ? app.home() : app.back(); });
    let rt = 0; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { fit(); place(); }, 60); });
    if (document.fonts) document.fonts.ready.then(() => { fit(); place(); });
  }
  /* the words behind a clip name, for the device's own voice */
  const text = n => n === 'what' ? 'What is it?' : n.endsWith('-q') ? thing(n.slice(0, -2)).clue : kind(n) === 'robot' ? `${thing(n).name}. ${thing(n).line}` : thing(n).name;
  g.EchoHouse = { start, hill, close, changed, on, text };
})(window);
