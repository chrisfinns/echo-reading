/* Bolt's house: the art. Load after bolt.js. Defines window.HOUSE_ART. Everything returns a string of SVG.
   hillHouse()              the little house on the hill, a <g>. 0,0 = the middle of the hill's top edge
   house({owned,bolt})      Bolt's room, 390 x 520. Things are <g data-item="id">
   item(id,{state})         one thing alone, in a square box: 'built' or 'shadow'
   ITEMS                    names, clues and prices
   Not bought yet = its own exact shape in one flat color.
   The lab, the other rooms and the robots are drawn in .claude/design-ideas/bolts-house/secret-lab.js, not built yet */
(function (g) {
  const K = 'var(--bInk,#4a2a17)';
  const O = ['var(--bLit,#f47b20)', 'var(--bShade,#d65f12)', 'var(--bHi,#ffad66)'], B = ['#2d48d2', '#1f34a3', '#8fa0ff'], C = ['#fff2de', '#e8cda6', '#fff'],
    G = ['#2f9c84', '#1d7364', '#86d6c0'], V = ['#7a5cc9', '#5a3fa3', '#b7a2ee'], W = ['#b06b3a', '#854a25', '#d99b67'],
    N = ['#2f3a6b', '#1f2750', '#7584c4'], M = ['#c3cde2', '#93a1c2', '#f0f4ff'], R = ['#e5616f', '#bb4153', '#ffa3ad'], Y = ['#ffd675', '#e3a540', '#fff0c4'];
  const T = ['#6474b4', '#45538c', '#a9b6e6'], SH = '#cfdfe3';
  let n = 0, ghost = null;   /* ghost = the flat color while a shadow is being drawn: same shape, no detail */
  const r1 = v => Math.round(v * 10) / 10;
  const rr = (x, y, w, h, r) => { r = Math.min(r, w / 2, h / 2); return `M${r1(x + r)} ${r1(y)}h${r1(w - 2 * r)}q${r} 0 ${r} ${r}v${r1(h - 2 * r)}q0 ${r}-${r} ${r}h-${r1(w - 2 * r)}q-${r} 0-${r}-${r}v-${r1(h - 2 * r)}q0-${r} ${r}-${r}z`; };
  const el = (x, y, a, b = a) => `M${r1(x - a)} ${y}a${a} ${b} 0 1 1 ${2 * a} 0a${a} ${b} 0 1 1-${2 * a} 0z`;
  const flat = (d, c, a) => ghost ? (a ? '' : `<path d="${d}" fill="${ghost}"/>`) : `<path d="${d}" fill="${c}"${a ? ` opacity="${a}"` : ''}/>`;
  const clip = (d, inner) => { const id = 'sl' + (++n); return `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`; };
  const p = (d, c, o = 4) => ghost ? flat(d) : clip(d, flat(d, c[1]) + `<path d="${d}" transform="translate(${o} -${o})" fill="${c[0]}"/>`);
  const line = (d, col, w = 4) => `<path d="${d}" fill="none" stroke="${ghost || col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const tube = (d, c, w) => ghost ? line(d, 0, w) : line(d, c[1], w) + `<g transform="translate(${r1(w * 0.12)} -${r1(w * 0.12)})">${line(d, c[0], r1(w * 0.64))}</g>`;
  const only = s => ghost ? '' : s;
  const hi = (d, c, w = 4) => ghost ? '' : line(d, c[2], w);
  const at = (x, y, s, inner) => `<g transform="translate(${x} ${y}) scale(${s})">${inner}</g>`;
  const turn = (a, x, y, s) => `<g transform="rotate(${a} ${x} ${y})">${s}</g>`;
  const eye = (x, y, s = 1) => ghost ? '' : `<ellipse cx="${x}" cy="${y}" rx="${r1(3.7 * s)}" ry="${r1(4.7 * s)}" fill="${K}"/><circle cx="${r1(x + 1.3 * s)}" cy="${r1(y - 1.8 * s)}" r="${r1(1.3 * s)}" fill="#fff"/>`;
  const bolt = (mood, x, y, w) => g.boltSVG(mood, { at: [r1(x - w / 2), r1(y - w * 155 / 120), w] });
  const shadow = (x, y, w, c = 'rgba(20,14,40,.28)') => `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${r1(Math.max(3, w * 0.12))}" fill="${c}"/>`;

  const drawn = (f, state) => { ghost = state === 'shadow' ? SH : null; const s = f(); ghost = null; return s; };
  const GL = '#ffe1a3', GL2 = '#ffc26b';
  const pane = (x, y, w, h, bar) => flat(rr(x - 3, y - 3, w + 6, h + 6, 3), N[1]) + clip(rr(x, y, w, h, 1.5), flat(rr(x, y, w, h, 0), GL) + flat(`M${x} ${y + h}V${y + h * 0.35}L${x + w * 0.7} ${y + h}z`, GL2)) + (bar ? line(`M${x + w / 2} ${y}V${y + h}`, N[1], 3) : '');
  const port = (x, y, r, rim = N[1], b = 4) => flat(el(x, y, r + b), rim) + clip(el(x, y, r), flat(el(x, y, r), GL) + flat(`M${x - r} ${y + r}V${y - r * 0.2}L${x + r * 0.6} ${y + r}z`, GL2));
  const gear = (x, y, r, c, teeth = 8) => { let d = ''; for (let i = 0; i < teeth; i++) { const a = i * 2 * Math.PI / teeth + 0.2; d += `M${r1(x + r * 0.7 * Math.cos(a))} ${r1(y + r * 0.7 * Math.sin(a))}L${r1(x + r * Math.cos(a))} ${r1(y + r * Math.sin(a))}`; } return line(d, c[1], r * 0.36) + p(el(x, y, r * 0.82), c, r * 0.12) + flat(el(x, y, r * 0.32), N[1]); };
  function hillHouse() {
    const PARTS = '<g data-part="parts">' + p(rr(16, -20, 27, 22, 2), W, 3) + line('M20-9H39', W[1], 3) + gear(27, -29, 12, T) + '</g>';
    const s = PARTS + '<g data-part="home">' + line('M-36-132V-150', K, 5) + flat(el(-36, -156, 8.5), O[1]) + flat(el(-35, -157, 7), O[0]) + flat(el(-33, -160, 2), O[2])
      + flat('M-94-42L-78-37V1L-94-5z', '#c9a679') + p('M-78 1V-38L-23-122L12-82V1z', C, 5)
      + flat('M-87-35L-23-131L-41-137L-105-41z', B[1]) + line('M-92-57L-73-51M-78-78L-59-72M-64-99L-45-93', '#17298a', 3) + p('M-90-36L-27-131Q-23-136-19-131L20-86Q22-83 20-81L15-76Q13-74 11-76L-22-114L-79-28Q-81-26-84-28L-89-32Q-91-34-90-36z', B, 3) + hi('M-12-119L9-94', B, 3)
      + flat(el(-24, -72, 21), O[1]) + flat(el(-23, -73, 19), O[0]) + port(-23, -73, 12.5, K, 2.5) + line('M-23-85V-61M-35-73H-11', K, 2.6)
      + pane(-61, -31, 24, 15, 1) + p('M-22 1V-24Q-22-39-9-39T4-24V1z', O, 3) + flat(el(-9, -23, 5), K) + flat(el(-9, -23, 3.4), GL) + flat(el(0, -14, 1.8), K) + flat(rr(-78, -4, 90, 5, 0), W[1]) + flat(rr(-26, -3, 34, 5, 1.5), M[1]) + '</g>';
    return `<g class="hillhouse"><ellipse cx="51" cy="27" rx="77" ry="7" fill="var(--hillShade,#1f34a3)"/><g transform="translate(78 26)">${s}</g></g>`;
  }

  /* ---------- Bolt's room, and what goes in it ---------- */
  const THINGS = {
    lamp: [104, 206, () => flat('M4-150L56-172L66-6H-34z', '#fff3c0', 0.26) + p(rr(-46, -11, 56, 11, 5), N, 3) + tube('M-18-12L-34-106L6-178', M, 8) + p(el(-34, -106, 8), O, 2) + turn(-24, 14, -178, p('M4-194H24L42-158H-14z', O, 4) + hi('M24-187L33-169', O, 4) + flat(rr(-16, -161, 60, 7, 3), Y[2])) + p(el(6, -183, 8), N, 2)],
    clock: [116, 92, () => tube('M-44-34Q-64-20-54-15Q-40-12 0-30', Y, 8) + p(el(0, -46, 40), V, 5) + hi('M21-76Q32-70 35-59', V, 4) + p(el(0, -46, 28), C, 3) + line('M0-68V-67M22-46H21M0-24V-25M-22-46H-21', K, 4) + line('M0-46V-60M0-46L10-39', K, 4.4) + tube('M0-30Q58-56 55-70Q52-76 38-70', Y, 8)],
    guitar: [66, 176, () => tube('M0-70V-150', W, 9) + p('M-9-176H9L7-148H-7z', N, 2) + line('M-12-170H-11M-12-160H-11M11-170H12M11-160H12', M[0], 6) + p('M-19-88Q-10-96 0-88Q12-100 21-88Q26-76 19-64Q16-56 24-46Q34-34 30-18Q24 0 0 0Q-24 0-30-18Q-34-34-24-46Q-16-56-20-66Q-25-78-19-88z', R, 5) + p('M-4-78Q14-74 10-56Q8-46 16-36Q22-20 8-14Q-2-30-4-78z', C, 0) + line('M-8-20H8M-7-40H7', N[1], 5) + line('M0-150V-20', M[1], 2.4)],
    bike: [170, 108, () => `<circle cx="-50" cy="-34" r="30" fill="none" stroke="${ghost || N[1]}" stroke-width="8"/><circle cx="50" cy="-34" r="30" fill="none" stroke="${ghost || N[1]}" stroke-width="8"/>` + only(line('M-50-62V-6M-78-34H-22M50-62V-6M22-34H78', M[1], 2)) + tube('M-50-34L-26-72H32L-4-34H-50M-4-34L-30-84M50-34L30-88', G, 8) + line('M-42-87H-18', K, 9) + line('M30-90L38-102H52', N[1], 6) + p(el(-4, -34, 10), Y, 2) + flat(el(-50, -34, 5) + el(50, -34, 5), M[0])],
    tv: [132, 118, () => p(rr(-60, -20, 120, 20, 4), W, 4) + line('M14-10H40', W[1], 4) + p(rr(-46, -29, 34, 10, 3), M, 2) + flat(rr(-8, -34, 16, 15, 1), N[1]) + p(rr(-66, -118, 132, 86, 7), N, 4) + flat(rr(-58, -110, 116, 68, 3), '#141c47') + flat(el(-34, -96, 2.4) + el(42, -100, 2.4) + el(12, -96, 2.4) + el(-6, -56, 2.4), C[0]) + flat('M-36-50l11-24 11 24-11-6z', O[0]) + line('M-25-80V-88', Y[0], 4) + flat('M6-88h9v-7h8v7h9v9h7v11h-9v-7h-14v7h-9v-11h-1z', G[2])],
    sofa: [226, 112, () => flat(rr(-92, -10, 10, 10, 1), W[1]) + flat(rr(82, -10, 10, 10, 1), W[1]) + p(rr(-98, -110, 196, 90, 14), B, 5) + line('M0-100V-60', B[1], 4) + hi('M70-102H84Q90-101 90-95', B, 4) + p(rr(-86, -54, 86, 40, 8), B, 5) + p(rr(0, -54, 86, 40, 8), B, 5) + p(rr(-112, -76, 32, 68, 9), B, 5) + p(rr(80, -76, 32, 68, 9), B, 5) + hi('M97-70H102Q106-69 106-64', B, 4) + turn(12, 48, -70, p(rr(26, -92, 44, 44, 7), O, 4) + flat('M52-85L39-67h8l-4 12L57-74h-8z', C[0]))]
  };
  const ITEMS = [
    ['lamp', 'a tall lamp', '키 큰 램프', 'Turn it on at night.', '밤에 켜요.', 80], ['clock', 'a space clock', '우주 시계', 'It goes tick-tock.', '똑딱똑딱 소리가 나요.', 100],
    ['guitar', 'a red guitar', '빨간 기타', 'It has six strings.', '줄이 여섯 개예요.', 120], ['bike', 'a fast bike', '빠른 자전거', 'It has two wheels.', '바퀴가 두 개예요.', 200],
    ['tv', 'a big TV', '커다란 텔레비전', 'You sit and watch it.', '앉아서 봐요.', 250], ['sofa', 'a long sofa', '긴 소파', 'You sit on it.', '여기에 앉아요.', 300]
  ].map(([id, name, nameKo, clue, clueKo, price]) => ({ id, room: 'home', name, nameKo, clue, clueKo, price }));
  const thing = (id, x, y, s, state) => { const [w, h] = THINGS[id], W2 = Math.max(w, 64 / s), H2 = Math.max(h, 64 / s); return `<g data-item="${id}" class="${state}" transform="translate(${x} ${y}) scale(${s})"><rect x="${r1(-W2 / 2)}" y="${r1(-H2)}" width="${r1(W2)}" height="${r1(H2)}" fill="none" pointer-events="all"/>${drawn(THINGS[id][2], state)}</g>`; };
  function item(id, { state = 'built' } = {}) { const [w, h] = THINGS[id], a = Math.max(w, h) + 16; return `<svg class="litem ${state}" viewBox="${-a / 2} ${-h / 2 - a / 2} ${a} ${a}" aria-hidden="true">${drawn(THINGS[id][2], state)}</svg>`; }
  const PLACE = [['bike', 292, 146, 0.96], ['clock', 254, 236, 0.74], ['lamp', 50, 400, 0.96], ['sofa', 218, 398, 0.92], ['guitar', 358, 402, 0.92], ['BOLT', 104, 492, 122], ['tv', 306, 508, 0.86]];
  function house({ owned = [], bolt: mood = 'ready' } = {}) {
    let s = flat('M0 0H390V520H0z', '#648a99') + flat('M0 374H390V520H0z', '#b27a4c') + flat('M0 362H390V375H0z', '#4d7180') + line('M0 414H390M0 462H390M86 375V414M286 375V414M170 414V462M340 414V462M60 462V520M236 462V520', '#9c683d', 3.5);
    /* what he has already: a window over the hill, and a plan of something he wants to build */
    s += p(rr(18, 36, 124, 130, 5), W, 5) + clip(rr(28, 46, 104, 108, 2), flat('M20 40H140V160H20z', '#cfe0ff') + flat(el(58, 82, 11) + el(74, 77, 15) + el(90, 84, 10) + rr(48, 82, 52, 12, 6), '#fff') + '<ellipse cx="96" cy="190" rx="120" ry="66" fill="#2d48d2"/>') + flat('M77 46h6v108h-6z', W[0]) + p(rr(10, 160, 140, 12, 3), W, 3);
    s += turn(-5, 176, 224, p(rr(140, 196, 62, 74, 2), B, 0) + line('M156 252V226H186V252zM163 226V214H179V226M171 214V206M160 258V252M182 258V252M166 238H167M176 238H177', '#cfe0ff', 3) + flat(rr(162, 191, 18, 8, 2), Y[0]));
    for (const [id, x, y, k] of PLACE) s += id === 'BOLT' ? (mood ? bolt(mood, x, y, k) : '') : thing(id, x, y, k, owned.includes(id) ? 'built' : 'shadow');
    return `<svg class="lhouse" viewBox="0 0 390 520" role="img" aria-label="Bolt's house" style="--bShadow:rgba(40,20,10,.3)">${s}</svg>`;
  }

  g.HOUSE_ART = { hillHouse, house, item, ITEMS };
})(window);
