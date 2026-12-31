/* Bolt's house: the art. Load after bolt.js. Defines window.HOUSE_ART. Everything returns a string of SVG.
   hillHouse({lab})                 the little house on the hill, a <g>, with the lab's door when lab is true. 0,0 = the middle of the hill's top edge
   house({owned,bolt})              Bolt's room, 390 x 520. Things are <g data-item="id">
   item(id,{state})                 one thing alone, in a square box: 'built' or 'shadow'
   lab({bolt,rows,robot,state})     the lab, 390 wide, with an empty band for the shelf. robot = the one on the building spot
   LAYOUT(rows)                     {w, h, shelf:[y, height], build:[x, y]} for that picture
   bay({lit,tier,id,state,card})    one place on the shelf, 150 x 196. Side by side they make one long shelf
   ITEMS, ROOMS, ROBOTS, TIERS      names, clues and prices
   Not bought yet = its own exact shape in one flat color.
   The tower and the kitchen are drawn in .claude/design-ideas/bolts-house/secret-lab.js, not built yet */
(function (g) {
  const K = 'var(--bInk,#4a2a17)', K_ = [K, K];
  const O = ['var(--bLit,#f47b20)', 'var(--bShade,#d65f12)', 'var(--bHi,#ffad66)'], B = ['#2d48d2', '#1f34a3', '#8fa0ff'], C = ['#fff2de', '#e8cda6', '#fff'],
    G = ['#2f9c84', '#1d7364', '#86d6c0'], V = ['#7a5cc9', '#5a3fa3', '#b7a2ee'], S = ['#6fa3ee', '#4a7bd0', '#c3dcff'], W = ['#b06b3a', '#854a25', '#d99b67'],
    N = ['#2f3a6b', '#1f2750', '#7584c4'], M = ['#c3cde2', '#93a1c2', '#f0f4ff'], R = ['#e5616f', '#bb4153', '#ffa3ad'], Y = ['#ffd675', '#e3a540', '#fff0c4'], U = ['#c9764a', '#97502d', '#f0a97e'], GLOW = '#ffe1a3';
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
  const screen = (x, y, w, h, r) => flat(rr(x, y, w, h, r), C[1]) + flat(rr(x, y + 2, w - 2, h - 2, r), C[0]);
  const wheel = (x, y, r) => flat(el(x, y, r), K) + flat(el(x, y, r * 0.45), M[0]);
  const bolt = (mood, x, y, w) => g.boltSVG(mood, { at: [r1(x - w / 2), r1(y - w * 155 / 120), w] });
  const shadow = (x, y, w, c = 'rgba(20,14,40,.28)') => `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${r1(Math.max(3, w * 0.12))}" fill="${c}"/>`;

  /* ---------- robots: Bolt's relatives. 30 of them in four tiers.
     Uses the pens above it (rr el flat clip p line tube only hi turn eye screen wheel) and the colors.
     x centered, stands on 0. [height, name, line, draw] ---------- */
  const DARK = ['#46347f', '#2d2058', '#8d78d6'], NEON = ['#58e6d3', '#25b5a8', '#d2fff8'], GOLD = ['#f2b63c', '#c4851f', '#ffe6a3'],
    PINK = ['#e58cb8', '#bb6391', '#ffc9e2'], ICE = ['#e9eefa', '#b3bfdc', '#fff'], STEEL = ['#93a1c2', '#7685aa', '#c3cde2'], COCOA = ['#7b4a30', '#5b321e', '#a87350'];
  const smile = (x, y, w = 9) => only(line(`M${x} ${y}q${w / 2} 4 ${w} 0`, K, 3));
  /* n strokes from radius a to radius b: the teeth of a cog, or the spokes of a wheel */
  const spokes = (x, y, a, b, n, off = 0) => { let d = ''; for (let i = 0; i < n; i++) { const t = off + i * 2 * Math.PI / n, c = Math.cos(t), s = Math.sin(t); d += `M${r1(x + a * c)} ${r1(y + a * s)}L${r1(x + b * c)} ${r1(y + b * s)}`; } return d; };
  const cogTeeth = (x, y, a, b, n, off = 0) => { let d = ''; for (let i = 0; i < n; i++) { const t = off + i * 2 * Math.PI / n, q = (r, k) => r1(x + r * Math.cos(t + k)) + ' ' + r1(y + r * Math.sin(t + k)); d += `M${q(a, -0.17)}L${q(b, -0.09)}L${q(b, 0.09)}L${q(a, 0.17)}z`; } return d; };
  const starry = (x, y, a, b, n, off = -Math.PI / 2) => { let d = ''; for (let i = 0; i < n * 2; i++) { const t = off + i * Math.PI / n, q = i % 2 ? b : a; d += (i ? 'L' : 'M') + r1(x + q * Math.cos(t)) + ' ' + r1(y + q * Math.sin(t)); } return d + 'z'; };
  const feather = (x, y, a, L, w, c) => turn(a, x, y, p(`M${x} ${y - w * 0.4}L${x + L * 0.72} ${y - w / 2}L${x + L} ${y}L${x + L * 0.72} ${y + w / 2}L${x} ${y + w * 0.4}z`, c, 3));
  const cabin = (x, y, c) => p(`M${r1(x - 12)} ${r1(y - 1)}Q${r1(x - 12)} ${r1(y - 13)} ${x} ${r1(y - 13)}T${r1(x + 12)} ${r1(y - 1)}V${r1(y + 6)}Q${r1(x + 12)} ${r1(y + 12)} ${r1(x + 6)} ${r1(y + 12)}H${r1(x - 6)}Q${r1(x - 12)} ${r1(y + 12)} ${r1(x - 12)} ${r1(y + 6)}z`, c, 3) + flat(rr(x - 7, y - 7, 14, 8, 2), N[1]);
  const DRAW = {
    /* the first twelve */
    digby: [84, 'Digby', 'He can dig.', () => p('M34-56L72-34L34-12z', M, 5) + line('M44-49V-19M55-43V-25', M[1], 4) + p(rr(24, -60, 13, 52, 4), N, 3)
      + p('M-46-20V-44Q-46-74-14-74H8Q28-74 28-50V-20z', S, 5) + hi('M8-68Q19-67 21-56', S, 4) + screen(-26, -64, 44, 30, 9) + eye(-11, -50) + eye(7, -50) + line('M-6-41q4 3 8 0', K, 3)
      + p(rr(-52, -26, 84, 26, 13), N, 3) + flat(el(-38, -13, 6) + el(-11, -13, 6) + el(18, -13, 6), M[0]) + tube('M-40-62L-54-80', M, 7) + p(rr(-8, -86, 18, 13, 4), Y, 2)],
    pogo: [116, 'Pogo', 'She can jump.', () => p(rr(-18, -8, 36, 8, 4), K_, 0) + line('M0-9L-13-16L13-24L-13-32L13-40L0-46', M[1], 7) + line('M1-10L-12-17L14-25L-12-33L14-41L1-47', M[0], 4)
      + tube('M-28-74L-44-88L-40-104M28-74L44-66L50-80', K_, 6) + flat(el(-40, -106, 7) + el(50, -83, 7), R[0]) + p(el(0, -76, 32), R, 5) + hi('M14-101Q24-96 27-86', R, 4) + screen(-21, -92, 42, 28, 11) + eye(-8, -79) + eye(9, -79) + line('M-5-71q5.500 5 11 0', K, 3)
      + line('M-10-107L-16-118M10-107L16-118', K, 4) + flat(el(-16, -119, 4) + el(16, -119, 4), R[0])],
    mo: [142, 'Big Mo', 'He is strong.', () => p(rr(-36, -16, 30, 16, 5), K_, 0) + p(rr(6, -16, 30, 16, 5), K_, 0) + p(rr(-30, -34, 20, 20, 2), V, 3) + p(rr(12, -34, 20, 20, 2), V, 3)
      + tube('M-50-100L-66-62V-28', V, 17) + tube('M50-100L66-62V-28', V, 17) + line('M-66-46V-44M66-46V-44', K, 18) + p(rr(-82, -34, 32, 26, 9), V, 4) + p(rr(50, -34, 32, 26, 9), V, 4)
      + p(rr(-16, -138, 34, 30, 8), V, 3) + screen(-11, -132, 25, 18, 5) + eye(-3, -123, 0.75) + eye(7, -123, 0.75)
      + p('M-36-32L-54-96Q-56-112-42-112H42Q56-112 54-96L36-32z', V, 6) + hi('M34-105Q46-104 46-93', V, 4) + flat(rr(-24, -92, 48, 26, 5), N[1]) + line('M-14-73L-3-83M-15-79V-80', GLOW, 4) + flat(el(12, -79, 6), O[0]) + line('M-22-54H22', V[1], 5)],
    stretch: [168, 'Stretch', 'He is very tall.', () => wheel(-24, -9, 9) + wheel(22, -9, 9) + p(rr(-38, -40, 76, 27, 9), G, 4) + line('M0-40V-122', M[1], 17) + line('M2-42V-122', M[0], 11) + line('M-7-58H7M-7-74H7M-7-90H7M-7-106H7', M[1], 4)
      + tube('M34-32L52-44L60-34', K_, 6) + p(rr(-24, -160, 66, 40, 12), G, 5) + hi('M26-154Q35-153 36-145', G, 4) + screen(-8, -152, 44, 25, 8) + eye(8, -140) + eye(25, -140) + line('M-14-160V-172', K, 4) + flat(el(-14, -173, 5), G[0])],
    zuzu: [104, 'Zuzu', 'She can fly.', () => only(`<ellipse cx="0" cy="-2" rx="20" ry="3" fill="#000" opacity=".18"/>`) + line('M-10-28V-16M10-28V-16', K, 5) + line('M0-82V-96', K, 5) + p(el(-26, -97, 26, 5), M, 2) + p(el(26, -97, 26, 5), M, 2) + flat(el(0, -97, 5), K)
      + p('M-30-46L-54-60L-50-40z', V, 2) + p(el(0, -54, 34, 28), V, 5) + clip(el(0, -54, 34, 28), flat('M-40-36H40V-28H-40z', N[0])) + hi('M14-76Q25-72 28-62', V, 4) + screen(-15, -72, 42, 28, 11) + eye(-1, -59) + eye(16, -59) + line('M4-50q4 3 8 0', K, 3)],
    toasty: [112, 'Toasty', 'He makes toast.', () => line('M-14-26V-10M14-26V-10', K, 7) + p(rr(-26, -10, 22, 10, 5), K_, 0) + p(rr(6, -10, 22, 10, 5), K_, 0) + turn(-8, -12, -86, p('M-28-72V-100Q-34-112-20-112H-2Q10-112 5-100V-72z', W, 3) + flat('M-23-72V-99Q-27-107-18-107H-4Q4-107 0-99V-72z', '#f4cf96'))
      + tube('M-42-50L-56-40L-50-28M42-52L56-62', K_, 6) + p(rr(-44, -84, 88, 60, 17), M, 6) + hi('M28-78Q37-77 38-68', M, 4) + flat(rr(-34, -86, 56, 7, 3), N[1]) + p(rr(43, -66, 10, 14, 4), R, 2) + screen(-28, -72, 56, 32, 10) + eye(-10, -57) + eye(11, -57) + line('M-6-48q6.500 5 13 0', K, 3)],
    finn: [92, 'Finn', 'He can swim.', () => p('M-46-40L-70-62V-14z', G, 4) + flat(rr(-30, -8, 60, 8, 4), K) + line('M-18-14V-8M18-14V-8', K, 6) + tube('M-4-66V-86H12', M, 8) + flat(el(14, -86, 5), N[1])
      + p('M-52-38Q-46-70 6-70Q58-68 60-38Q56-10 6-10Q-44-10-52-38z', G, 5) + p('M-18-68Q-14-80 2-80Q14-80 16-69z', G, 0) + hi('M32-63Q47-58 51-46', G, 4) + flat(el(28, -40, 23), N[0]) + flat(el(28, -40, 18), C[0]) + eye(22, -42) + eye(37, -42) + line('M26-32q4 3 8 0', K, 3) + p('M-24-34Q-14-40-4-34L-12-16H-26z', N, 2) + line('M-34-54H-20', G[1], 4)],
    boom: [122, 'Boom', 'He is loud!', () => line('M-16-20V-10M16-20V-10', K, 8) + p(rr(-30, -11, 26, 11, 5), K_, 0) + p(rr(6, -11, 26, 11, 5), K_, 0) + tube('M-34-62L-52-50L-58-72M34-62L54-74L48-94', K_, 6) + line('M-58-74L-46-96M48-96L34-108', Y[1], 5) + line('M-20-114V-131H20V-114', N[1], 7)
      + p(rr(-36, -118, 72, 100, 9), R, 5) + hi('M22-112Q30-111 30-103', R, 4) + screen(-25, -108, 50, 28, 8) + eye(-9, -95) + eye(9, -95) + only(`<ellipse cx="0" cy="-86" rx="5" ry="3" fill="${K}"/>`) + flat(el(0, -48, 25), N[1]) + flat(el(1, -49, 19), N[0]) + flat(el(1, -49, 8), M[0])],
    luna: [136, 'Luna', 'She sees far.', () => tube('M-6-56L-36-3M6-56L36-3', N, 7) + tube('M0-56V-3', N, 7) + flat(rr(-44, -5, 16, 5, 2) + rr(28, -5, 16, 5, 2) + rr(-8, -5, 16, 5, 2), K)
      + turn(-24, 0, -90, p(rr(-48, -108, 34, 32, 6), N, 3) + p(rr(-32, -118, 62, 54, 15), V, 5) + p(rr(24, -122, 18, 62, 7), V, 4) + flat(el(6, -91, 21), N[1]) + flat(el(6, -91, 17), C[0]) + only(`<circle cx="9" cy="-92" r="7.500" fill="${K}"/><circle cx="12" cy="-95" r="2.500" fill="#fff"/>`)) + p(el(0, -57, 11), W, 3)],
    rusty: [104, 'Rusty', 'He can run fast.', () => tube('M-34-54L-54-76', M, 6) + flat(el(-56, -80, 7), R[0]) + line('M-24-34L-40-18L-34-4M20-34L8-20L16-4', N[1], 10) + line('M-16-34L-8-18L-18-4M30-34L46-22L40-4', N[0], 10) + flat(rr(-42, -8, 20, 8, 4) + rr(-25, -8, 20, 8, 4) + rr(8, -8, 20, 8, 4) + rr(33, -8, 20, 8, 4), K)
      + p(rr(-40, -64, 78, 34, 12), W, 5) + flat(rr(-16, -64, 9, 34, 0), W[1]) + p('M22-94L16-114Q30-114 38-98zM50-98L54-114Q64-108 62-92z', N, 3) + p(rr(16, -100, 54, 40, 12), W, 4) + p(rr(18, -62, 26, 9, 4), R, 2) + p(rr(64, -82, 13, 14, 5), K_, 0) + screen(24, -92, 38, 24, 8) + eye(36, -80) + eye(51, -80) + hi('M56-95Q64-94 65-88', W, 4)],
    dot: [122, 'Dot', 'She can paint.', () => tube('M-22-56Q-44-46-44-24Q-44-6-58-5M22-56Q44-46 44-24Q44-6 58-5M-10-54Q-20-34-18-18Q-18-6-28-5M10-54Q20-34 18-18Q18-6 28-5', Y, 11) + tube('M-28-66Q-54-62-56-84M28-66Q54-62 56-84', Y, 10)
      + line('M-56-80V-102M56-80V-102', W[1], 5) + p('M-64-100Q-64-114-56-124Q-48-114-48-100z', R, 3) + p('M48-100Q48-114 56-124Q64-114 64-100z', B, 3) + p('M-34-54V-82Q-34-120 0-120Q34-120 34-82V-54Q34-48 28-48H-28Q-34-48-34-54z', Y, 5) + hi('M14-112Q25-107 28-94', Y, 4) + p(rr(-36, -62, 72, 11, 4), N, 3) + screen(-24, -100, 48, 30, 11) + eye(-9, -86) + eye(10, -86) + line('M-4-77q4.500 4 9 0', K, 3)],
    fern: [132, 'Fern', 'She waters flowers.', () => line('M0-72V-104', G[1], 6) + p('M0-78Q-34-78-38-106Q-6-108 0-78z', G, 4) + p('M0-84Q6-108 34-106Q32-82 0-84z', G, 4) + flat(el(-9, -116, 8) + el(9, -116, 8) + el(0, -125, 8) + el(0, -108, 8), R[0]) + flat(el(0, -116, 6), Y[0])
      + line('M-36-60Q-68-60-64-34Q-60-16-40-16', M[1], 9) + tube('M34-24L58-66', S, 13) + turn(32, 62, -74, p(rr(46, -80, 32, 12, 4), M, 3)) + p('M-38-72H36L42-12Q42-6 36-6H-38Q-44-6-44-12z', S, 6) + p(rr(-42, -78, 82, 11, 4), N, 3) + flat(rr(-38, -7, 22, 7, 3) + rr(14, -7, 22, 7, 3), K) + screen(-26, -58, 50, 32, 11) + eye(-10, -43) + eye(9, -43) + line('M-5-34q5 4 10 0', K, 3)],

    /* helpers */
    blink: [108, 'Blink', 'She has a light.', () => line('M-9-18V-8M9-18V-8', K, 6) + p(rr(-21, -9, 18, 9, 4), K_, 0) + p(rr(3, -9, 18, 9, 4), K_, 0) + p(rr(-16, -36, 32, 20, 4), M, 4) + line('M-14-30H14M-14-23H14', M[1], 3)
      + p('M-16-34Q-17-46-28-55Q-42-72-32-90Q-20-108 0-108Q20-108 32-90Q42-72 28-55Q17-46 16-34z', Y, 5) + hi('M13-101Q25-96 29-83', Y, 4) + screen(-23, -88, 46, 30, 12) + eye(-9, -74) + eye(9, -74) + smile(-4, -65)],
    drip: [128, 'Drip', 'He likes rain.', () => line('M-9-12V-6M9-12V-6', K, 6) + p(rr(-21, -8, 18, 8, 4), K_, 0) + p(rr(3, -8, 18, 8, 4), K_, 0) + line('M0-54V-126', K, 6)
      + p('M-54-72Q-50-118 0-120Q50-118 54-72Q45-82 36-72Q27-82 18-72Q9-82 0-72Q-9-82-18-72Q-27-82-36-72Q-45-82-54-72z', R, 5) + only(line('M0-118Q-20-100-18-76M0-118Q20-100 18-76', R[1], 3)) + hi('M30-107Q41-100 45-88', R, 4)
      + p('M0-62Q30-44 30-30Q28-8 0-8Q-28-8-30-30Q-30-44 0-62z', S, 4) + screen(-20, -42, 40, 25, 10) + eye(-8, -30) + eye(9, -30) + smile(-4, -22)],
    otto: [100, 'Otto', 'He has a letter.', () => line('M0-34V-14', K, 7) + wheel(0, -13, 13) + p('M-32-30V-68Q-32-98-2-98H4Q34-98 34-68V-30z', B, 5) + hi('M12-92Q27-90 28-74', B, 4) + screen(-23, -84, 46, 27, 9) + eye(-8, -71) + eye(10, -71) + smile(-3, -63)
      + flat(rr(-22, -50, 46, 8, 3), N[1]) + p('M-13-46H15V-26H-13z', C, 0) + only(line('M-12-44L1-34L14-44', C[1], 3)) + line('M35-52H46V-84', K, 5) + p(rr(44, -98, 20, 15, 2), R, 2)],
    max: [128, 'Max', 'He can write.', () => line('M-8-24V-10M8-24V-10', K, 6) + p(rr(-21, -10, 18, 10, 4), K_, 0) + p(rr(3, -10, 18, 10, 4), K_, 0) + tube('M-18-56L-36-44M18-56L36-72', K_, 6) + p('M-21-90L0-128L21-90z', ['#f4cf96', '#d8a767'], 4) + flat('M-7-115.300L0-128L7-115.300z', K)
      + p(rr(-21, -92, 42, 60, 0), Y, 5) + p(rr(-21, -40, 42, 9, 0), M, 2) + p('M-21-32H21V-28Q21-20 13-20H-13Q-21-20-21-28z', R, 3) + screen(-17, -84, 34, 26, 8) + eye(-7, -71, 0.9) + eye(7, -71, 0.9) + smile(-4, -63, 8)],
    wobble: [122, 'Wobble', 'She has one wheel.', () => line(el(0, -30, 25), N[0], 10) + only(line(spokes(0, -30, 6, 20, 6), M[1], 3)) + line('M0-30V-66', M[1], 8) + flat(el(0, -30, 7), O[0]) + tube('M-26-84L-46-76L-56-88M26-84L46-92L58-82', K_, 6)
      + p(rr(-30, -108, 60, 42, 15), PINK, 5) + hi('M14-102Q24-101 25-92', PINK, 4) + screen(-21, -100, 42, 27, 10) + eye(-8, -87) + eye(9, -87) + smile(-4, -79) + line('M0-108V-116', K, 4) + flat(el(0, -118, 5), Y[0])],

    /* supers */
    jet: [150, 'Jet', 'He can go to space.', () => p('M-20-30Q-24-14 0 0Q24-14 20-30z', O, 0) + only(flat('M-10-30Q-12-18 0-10Q12-18 10-30z', Y[0])) + p('M-26-66L-54-34V-14L-22-30zM28-66L56-34V-14L24-30z', R, 4) + p(rr(-24, -34, 50, 9, 3), N, 2)
      + p('M-28-32Q-36-104 1-150Q38-104 30-32z', ICE, 6) + only(clip('M-28-32Q-36-104 1-150Q38-104 30-32z', flat('M-40-150H40V-118Q0-110-40-118z', R[0]))) + screen(-22, -98, 46, 30, 12) + eye(-8, -83) + eye(11, -83) + smile(-3, -75) + flat(el(1, -50, 8), N[1]) + flat(el(1, -50, 5), Y[0])],
    melody: [150, 'Melody', 'She can sing.', () => p('M-34-44Q-44-86-8-94Q24-102 30-148L64-64Q30-78 4-68Q-14-62-14-44z', V, 6) + hi('M-20-80Q10-88 22-112', V, 4) + turn(-22, 47, -106, flat(el(47, -106, 15, 47), V[2]) + flat(el(49, -106, 11, 40), V[1]) + flat(el(50, -106, 6, 24), N[1]))
      + line('M40-24H56V-38', K, 5) + flat(el(56, -40, 5), Y[0]) + flat(rr(-34, -7, 18, 7, 3) + rr(18, -7, 18, 7, 3), K) + p(rr(-42, -48, 84, 43, 7), W, 5) + p(rr(-46, -52, 92, 8, 3), COCOA, 2) + screen(-25, -40, 50, 28, 10) + eye(-9, -26) + eye(10, -26) + only(`<ellipse cx="0.500" cy="-18" rx="3.500" ry="3" fill="${K}"/>`)],
    tuba: [124, 'Tuba', 'She has a long nose.', () => line('M-52-64Q-66-58-62-42', M[1], 6) + p(rr(-26, -34, 17, 30, 3), STEEL, 0) + p(rr(18, -34, 17, 30, 3), STEEL, 0) + p(rr(-54, -84, 88, 54, 24), M, 5) + p(rr(-46, -36, 19, 34, 3), M, 3) + p(rr(0, -36, 19, 34, 3), M, 3) + flat(rr(-48, -8, 23, 8, 3) + rr(-2, -8, 23, 8, 3) + rr(-27, -8, 19, 8, 3) + rr(17, -8, 20, 8, 3), K)
      + tube('M50-66Q78-54 78-80Q78-96 72-104', M, 14) + p('M62-104L56-124Q72-118 88-124L82-103z', Y, 3) + p(rr(12, -110, 56, 56, 22), M, 5) + p('M22-108Q-12-120-18-88Q-16-58 14-62Q24-84 22-108z', V, 4) + screen(26, -98, 36, 27, 9) + eye(37, -85) + eye(52, -85) + smile(40, -77, 8)],
    kiko: [122, 'Kiko', 'He likes bananas.', () => tube('M18-16Q66-6 62-40Q58-62 42-52Q36-42 48-38', W, 8) + tube('M-20-52Q-52-52-48-86', W, 10) + p('M-68-96Q-66-116-40-118Q-34-116-38-111Q-54-108-56-90Q-62-84-68-96z', Y, 3) + flat(el(-48, -88, 7), K) + tube('M20-50Q38-40 26-22', W, 10) + p(rr(-24, -60, 48, 54, 20), W, 5) + flat(el(1, -30, 14, 17), C[1]) + p(rr(-32, -12, 27, 12, 6), K_, 0) + p(rr(6, -12, 27, 12, 6), K_, 0)
      + p(el(-30, -86, 13), W, 3) + p(el(32, -86, 13), W, 3) + flat(el(-30, -86, 7) + el(32, -86, 7), C[1]) + p(rr(-30, -114, 62, 54, 24), W, 5) + screen(-23, -102, 48, 32, 13) + eye(-8, -87) + eye(10, -87) + smile(-4, -78, 10)],

    /* epics */
    dozer: [146, 'Dozer', 'He can lift a car.', () => tube('M-42-96V-122', M, 9) + p('M18-82L46-134L62-128L38-72z', Y, 5) + p('M44-134L54-146L88-108L78-98z', Y, 5) + flat(el(53, -134, 8), N[1]) + flat(el(53, -134, 3.500), M[0]) + line('M66-66L60-57M78-62L74-52M90-66L89-55', M[0], 6) + p('M66-106H100L96-72Q82-58 62-66z', N, 4)
      + p('M-58-36V-90Q-58-104-44-104H16Q28-104 32-90L40-56V-36z', Y, 6) + hi('M8-98H14Q22-97 25-88', Y, 4) + screen(-46, -94, 64, 38, 11) + eye(-25, -75, 1.2) + eye(-1, -75, 1.2) + smile(-18, -64, 11) + p(rr(-72, -40, 124, 40, 20), N, 5) + flat(el(-52, -20, 11) + el(-24, -20, 11) + el(4, -20, 11) + el(32, -20, 11), M[0]) + flat(el(-52, -20, 4) + el(-24, -20, 4) + el(4, -20, 4) + el(32, -20, 4), N[1])],
    spike: [134, 'Spike', 'He has three horns.', () => p('M-54-78L-52-98L-34-88L-26-108L-10-92L0-112L14-94V-70z', N, 3) + p('M-82-22Q-58-32-54-56Q-48-90-8-90Q26-90 32-66V-28H-46Q-60-16-82-22z', G, 6) + p(rr(-46, -38, 28, 38, 6), G, 4) + p(rr(4, -38, 28, 38, 6), G, 4) + flat(rr(-49, -9, 34, 9, 4) + rr(1, -9, 34, 9, 4), K) + flat(el(-32, -58, 6) + el(-14, -66, 5), G[1])
      + p('M12-58Q-8-74 2-86Q-6-100 10-106Q12-120 28-116Q38-124 46-112L56-58z', N, 4) + flat(el(10, -88, 4) + el(16, -103, 4) + el(30, -109, 4), GLOW) + p('M32-86L44-142L54-86zM54-86L82-130L74-82z', ICE, 4) + p(rr(18, -92, 58, 48, 16), G, 5) + p('M70-72L90-90L82-56z', ICE, 3) + p('M66-60H80Q88-56 82-44H64z', K_, 0) + screen(25, -83, 42, 28, 9) + eye(38, -69) + eye(54, -69) + smile(41, -61)],
    storm: [158, 'Storm', 'He has big wings.', () => p('M-14-34L-28-10L-10-16L0-8L10-16L28-10L14-34z', S, 3) + line('M-12-32V-6M12-32V-6', Y[1], 7) + line('M-20-3H-4M4-3H20', Y[1], 6)
      + [[62, 52], [36, 60], [11, 66], [-14, 68], [-38, 64]].map(([a, L], i) => feather(14, -92, a, L, 19, i % 2 ? S : B) + feather(-14, -92, 180 - a, L, 19, i % 2 ? S : B)).join('')
      + p('M-24-104H24V-62Q22-36 0-24Q-22-36-24-62z', B, 6) + flat('M5-88L-11-64H-2L-6-44L12-70H3z', GLOW) + p('M-14-134L-22-152L-4-142L2-158L10-142L26-150L18-134z', S, 3) + p(rr(-28, -140, 56, 44, 16), B, 5) + screen(-21, -132, 42, 26, 10) + eye(-9, -120) + eye(9, -120) + p('M-9-110H9L0-94z', Y, 3)],
    hutch: [160, 'Hutch', 'He has a door.', () => tube('M30-112V-146', M, 11) + p(rr(21, -154, 18, 8, 3), N, 2) + tube('M-24-46L-50-32L-40-10', T, 14) + tube('M24-46L50-32L40-10', T, 14) + flat(el(-50, -32, 8) + el(50, -32, 8), K) + p('M-64 0Q-64-18-44-18H-36Q-20-18-20 0z', T, 4) + p('M64 0Q64-18 44-18H36Q20-18 20 0z', T, 4) + flat(rr(-67, -6, 49, 6, 3) + rr(18, -6, 49, 6, 3), K)
      + p('M-52-60H52Q48-34 0-34Q-48-34-52-60z', U, 5) + flat(el(-26, -49, 5) + el(0, -46, 5) + el(26, -49, 5), GLOW) + p('M-44-60V-112L-2-148L44-112V-60z', C, 5) + p(rr(-64, -66, 128, 9, 3), N, 3) + line('M-61-66V-80H-48M61-66V-80H48', N[0], 4)
      + p('M-58-106L-8-152Q-2-157 4-152L58-106L50-97L-2-140L-50-97z', R, 4) + flat(rr(-29, -120, 58, 34, 9), N[1]) + screen(-25, -116, 50, 26, 7) + eye(-9, -103) + eye(10, -103) + p('M-10-66V-74Q-10-84 0-84T10-74V-66z', W, 2)],
    gigi: [150, 'Gigi', 'She goes round.', () => { let s = tube('M-6-84L-40-6M6-84L40-6', N, 9) + p(rr(-56, -10, 112, 10, 4), N, 3) + line(el(0, -88, 49), V[0], 7) + line(spokes(0, -88, 20, 49, 8, Math.PI / 8), V[1], 4); [R, Y, G, S, R, Y, G, S].forEach((c, i) => { const a = Math.PI / 8 + i * Math.PI / 4; s += cabin(r1(49 * Math.cos(a)), r1(-88 + 49 * Math.sin(a)), c); }); return s + p(el(0, -88, 29), V, 4) + screen(-21, -102, 42, 28, 11) + eye(-8, -88) + eye(9, -88) + smile(-4, -80); }],
    willa: [150, 'Willa', 'She can make rain.', () => line('M14-100V-126M14-124Q12-144-8-138M14-124Q16-148 38-138', S[0], 8) + p('M-44-48Q-68-60-66-90Q-86-92-88-116Q-68-120-58-104Q-46-120-28-112Q-32-92-50-88Q-48-72-28-66z', T, 5)
      + wheel(-18, -11, 11) + wheel(12, -11, 11) + wheel(42, -11, 11) + p('M-56-60Q-42-64-32-80Q-16-104 20-104Q72-102 72-58Q70-16 14-16Q-38-16-56-60z', T, 6) + only(clip('M-56-60Q-42-64-32-80Q-16-104 20-104Q72-102 72-58Q70-16 14-16Q-38-16-56-60z', flat('M-60-44Q10-26 80-48V0H-60z', C[1]) + line('M-18-32V-14M4-30V-14M26-31V-14M48-34V-16', '#cfa97a', 3))) + hi('M42-94Q58-88 62-74', T, 4) + screen(16, -86, 48, 31, 12) + eye(32, -70) + eye(50, -70) + smile(36, -61, 10) + p('M-16-50Q-34-40-34-22Q-12-24-2-46z', N, 3)],

    /* legends: they fill the whole box, and each has light coming out of it */
    ember: [162, 'Ember', 'She is not scared.', () => tube('M18-12Q74-2 70-34Q66-52 54-44', DARK, 13) + p('M60-36Q44-34 38-46Q46-50 44-68Q60-66 68-50Q68-40 60-36z', NEON, 3)
      + p('M-10-84Q-26-138-66-150Q-60-130-74-116Q-64-108-72-88Q-58-90-54-72Q-40-80-32-62Q-22-68-10-58z', DARK, 5) + p('M10-84Q26-138 66-150Q60-130 74-116Q64-108 72-88Q58-90 54-72Q40-80 32-62Q22-68 10-58z', DARK, 5)
      + flat('M-16-84Q-30-122-56-136Q-52-122-61-112Q-40-104-16-84zM-18-78Q-38-98-61-104Q-60-98-62-96Q-48-96-46-82Q-32-84-18-78zM16-84Q30-122 56-136Q52-122 61-112Q40-104 16-84zM18-78Q38-98 61-104Q60-98 62-96Q48-96 46-82Q32-84 18-78z', NEON[0])
      + p('M-32-6Q-42-56-16-84H16Q42-56 32-6z', DARK, 6) + flat('M0-76Q22-62 20-34Q18-10 0-6Q-18-10-20-34Q-22-62 0-76z', DARK[2]) + flat(starry(0, -44, 14, 7, 4), GLOW) + p(rr(-46, -18, 36, 18, 8), DARK, 4) + p(rr(10, -18, 36, 18, 8), DARK, 4) + line('M-40-3V-4M-30-3V-4M-20-3V-4M20-3V-4M30-3V-4M40-3V-4', NEON[0], 6)
      + p('M-20-118Q-42-132-32-160Q-18-150-6-130zM20-118Q42-132 32-160Q18-150 6-130z', NEON, 4) + p('M-9-126L0-150L9-126z', NEON, 3) + p('M-34-112Q-34-132-14-132H14Q34-132 34-112V-100Q34-78 12-78H-12Q-34-78-34-100z', DARK, 5) + hi('M16-126Q27-125 28-114', DARK, 4) + screen(-25, -120, 50, 29, 11) + eye(-10, -106) + eye(11, -106) + smile(-5, -97, 11) + only(line('M-7-84H-6M7-84H8', NEON[0], 4))],
    nova: [162, 'Nova', 'She has the stars.', () => p(starry(0, -98, 65, 41, 8), PINK, 5) + flat(starry(0, -98, 53, 36, 8), GLOW)
      + tube('M-14-52Q-34-28-52-36M14-52Q34-28 52-36', DARK, 10) + p('M-44 0Q-14-24-17-62H17Q14-24 44 0z', DARK, 6) + flat(el(-8, -40, 2.500) + el(8, -28, 3) + el(-16, -14, 3) + el(20, -10, 2.500) + el(2, -12, 2), '#fff') + flat(starry(-2, -26, 7, 3, 4), NEON[0])
      + p(starry(-56, -42, 20, 9.500, 5), NEON, 3) + p('M58-64Q40-54 44-36Q52-22 72-30Q58-34 57-46Q56-56 66-62Q62-65 58-64z', NEON, 3)
      + p(el(0, -98, 35), DARK, 5) + flat(el(-22, -114, 2.500) + el(24, -80, 2.500) + el(-12, -126, 2) + el(14, -123, 3), '#fff') + screen(-25, -113, 50, 32, 14) + eye(-9, -97) + eye(11, -97) + smile(-4, -88, 10)],
    king: [164, 'King Cog', 'He is the king.', () => flat(cogTeeth(0, -76, 49, 64, 12, Math.PI / 12), T[1]) + line(el(0, -76, 49), T[0], 11) + only(line(el(0, -76, 49), NEON[0], 4))
      + p('M-24-68Q-34-34-68 0H68Q34-34 24-68z', R, 6) + only(flat('M-68 0L-59-10H59L68 0z', C[0]) + line('M-48-5H-47M48-5H49', K, 4)) + flat(rr(-10, -78, 20, 12, 2), K) + p('M-27-70H27L22-18H-22z', GOLD, 5) + flat(el(0, -42, 14), N[1]) + flat(el(0, -42, 10), NEON[0]) + only(line(spokes(0, -42, 3, 7, 6), N[1], 3)) + flat(rr(-22, -20, 19, 20, 3) + rr(3, -20, 19, 20, 3), N[0]) + flat(rr(-27, -8, 26, 8, 4) + rr(1, -8, 26, 8, 4), K)
      + tube('M25-62Q46-56 38-36', GOLD, 11) + flat(el(37, -34, 7), K) + tube('M-25-62Q-46-56-38-36', GOLD, 11) + flat(el(-37, -34, 7), K)
      + p('M-27-112L-38-152L-17-136L0-166L17-136L38-152L27-112z', GOLD, 4) + flat(el(0, -130, 5.500), R[0]) + flat(el(-19, -126, 4) + el(19, -126, 4), NEON[0]) + p(rr(-30, -116, 60, 44, 14), GOLD, 5) + hi('M15-111Q24-110 25-101', GOLD, 4) + screen(-23, -108, 46, 29, 10) + eye(-9, -94) + eye(10, -94) + smile(-5, -86, 11)]
  };

  /* the tier sets the price. A higher tier is a bigger, busier shadow. fit = [scale, nudge] inside the 150 x 180 box */
  const TIERS = [
    { id: 'helper', name: 'Helper', nameKo: '도우미', price: 500 }, { id: 'super', name: 'Super', nameKo: '슈퍼', price: 800 },
    { id: 'epic', name: 'Epic', nameKo: '에픽', price: 2500 }, { id: 'legend', name: 'Legend', nameKo: '전설', price: 8000 }
  ];
  const ROBOTS = [
    ['digby', 0, '땅을 팔 수 있어요.', 'It goes under the ground.', '땅속으로 들어가요.', 0.78, -7],
    ['pogo', 0, '점프할 수 있어요.', 'It goes up and down.', '위아래로 움직여요.', 0.84, -3],
    ['toasty', 0, '토스트를 만들어요.', 'It is hot inside.', '안이 뜨거워요.', 0.82, 0],
    ['rusty', 0, '빨리 달릴 수 있어요.', 'It has four legs.', '다리가 네 개예요.', 0.76, -5],
    ['fern', 0, '꽃에 물을 줘요.', 'Plants love it.', '식물들이 아주 좋아해요.', 0.76, 0],
    ['blink', 0, '불빛이 있어요.', 'You need it at night.', '밤에 필요해요.', 0.88, 0],
    ['drip', 0, '비를 좋아해요.', 'Open it on a wet day.', '비 오는 날에 펴요.', 0.8, 0],
    ['otto', 0, '편지가 있어요.', 'It says, “Here you are.”', '“여기 있어요.” 하고 말해요.', 0.9, -8],
    ['max', 0, '글씨를 쓸 수 있어요.', 'It is in your school bag.', '책가방 안에 있어요.', 0.8, 0],
    ['wobble', 0, '바퀴가 하나 있어요.', 'It can’t stand still.', '가만히 서 있지 못해요.', 0.84, 0],
    ['zuzu', 1, '날 수 있어요.', 'It is up in the sky.', '하늘에 있어요.', 1.12, 0],
    ['boom', 1, '소리가 아주 커요!', 'It likes music.', '음악을 좋아해요.', 1, 1],
    ['luna', 1, '멀리까지 볼 수 있어요.', 'It has one big eye.', '큰 눈이 하나 있어요.', 0.98, 0],
    ['finn', 1, '수영할 수 있어요.', 'It goes under the water.', '물속으로 들어가요.', 0.98, 5],
    ['dot', 1, '그림을 그릴 수 있어요.', 'It has many arms.', '팔이 많아요.', 1, 0],
    ['stretch', 1, '키가 아주 커요.', 'It has a long neck.', '목이 길어요.', 0.82, -5],
    ['jet', 1, '우주에 갈 수 있어요.', 'Three, two, one, go!', '셋, 둘, 하나, 출발!', 0.9, -1],
    ['melody', 1, '노래를 할 수 있어요.', 'It is very, very old.', '아주아주 오래됐어요.', 0.92, -6],
    ['tuba', 1, '코가 길어요.', 'It has big ears.', '귀가 커요.', 0.84, -11],
    ['kiko', 1, '바나나를 좋아해요.', 'It lives in a tree.', '나무에서 살아요.', 0.98, 1],
    ['mo', 2, '힘이 아주 세요.', 'It has big hands.', '손이 커요.', 0.86, 0],
    ['dozer', 2, '자동차를 들 수 있어요.', 'It works on the road.', '길에서 일해요.', 0.82, -11],
    ['spike', 2, '뿔이 세 개 있어요.', 'It eats leaves.', '나뭇잎을 먹어요.', 0.82, -3],
    ['storm', 2, '날개가 커요.', 'It sees you from the sky.', '하늘에서 여러분을 봐요.', 0.86, 0],
    ['hutch', 2, '문이 있어요.', 'You can go in it.', '안에 들어갈 수 있어요.', 0.94, 0],
    ['gigi', 2, '빙글빙글 돌아요.', 'You can ride it.', '탈 수 있어요.', 0.98, 0],
    ['willa', 2, '비를 내리게 할 수 있어요.', 'It is very big and blue.', '아주 크고 파래요.', 0.86, 6],
    ['ember', 3, '무서워하지 않아요.', 'It is in old stories.', '옛날이야기에 나와요.', 0.93, 0],
    ['nova', 3, '별을 가지고 있어요.', 'It comes out at night.', '밤에 나와요.', 0.94, 0],
    ['king', 3, '왕이에요.', 'Look at its head!', '머리를 보세요!', 0.92, 0]
  ].map(([id, t, lineKo, clue, clueKo, s, dx]) => ({ id, name: DRAW[id][1], line: DRAW[id][2], lineKo, clue, clueKo, tier: TIERS[t].id, price: TIERS[t].price, fit: [s, dx] }));
  /* light behind a legend, for the arch d: rays when it is built, a faint version while it is a shadow. Draw it before the robot */
  const legendLight = (d, lit) => clip(d, flat('M0 0H150V160H0z', lit ? '#3a160a' : '#26150d') + Array.from({ length: 9 }, (_, i) => { const a = Math.PI + (i + 0.5) * Math.PI / 9, q = t => `${r1(75 + 190 * Math.cos(t))} ${r1(112 + 190 * Math.sin(t))}`; return flat(`M75 112L${q(a - 0.09)}L${q(a + 0.09)}z`, lit ? '#74330f' : '#40230f'); }).join('') + flat(el(75, 78, 50), lit ? '#74330f' : '#40230f'));
  const drawn = (f, state) => { ghost = state === 'shadow' ? SH : null; const s = f(); ghost = null; return s; };
  /* a robot on its own, standing on 0,0, to place inside a scene */
  const figure = (id, x, y, s, state) => `<g data-robot="${id}" transform="translate(${x} ${y}) scale(${s})">${drawn(DRAW[id][3], state)}</g>`;
  const inBox = (id, state) => { const { fit: [s, dx] } = ROBOTS.find(q => q.id === id); return figure(id, 75 + dx, 160, s, state); };
  /* the glow around an epic or a legend: its own shape in one color, made soft by the filter #hAura (in house.js). It pulses in house.css */
  const tierNo = id => TIERS.findIndex(t => t.id === ROBOTS.find(q => q.id === id).tier);
  const spark = (x, y, r) => `M${x} ${y - r}Q${x} ${y} ${x + r} ${y}Q${x} ${y} ${x} ${y + r}Q${x} ${y} ${x - r} ${y}Q${x} ${y} ${x} ${y - r}z`;
  /* one glow color for each rarity: epic purple, legend gold. What is behind is dark: on a pale color the glow looks cheap, on a similar shade it cannot be seen */
  function aura(id, x, y, s, edge = g => g) {
    const t = tierNo(id); if (t < 2) return '';
    ghost = t === 3 ? '#ffc83d' : '#b678ff'; const a = DRAW[id][3](); ghost = null;
    return `<g class="haura t${t}">${edge(`<g filter="url(#hAura)" opacity="${t === 3 ? .46 : .42}"><g transform="translate(${x} ${y}) scale(${s})">${a}</g></g>`)}${t === 3 ? flat(spark(x - 50 * s, y - 124 * s, 10) + spark(x + 58 * s, y - 100 * s, 8) + spark(x + 38 * s, y - 146 * s, 7) + spark(x - 64 * s, y - 62 * s, 7), '#fff') : ''}</g>`;
  }

  /* lets the glow fade out before the edge of the arch, so there is no hard line */
  const soft = s => { const id = 'sl' + (++n); return `<mask id="${id}" maskUnits="userSpaceOnUse" x="0" y="0" width="150" height="196"><path d="M17 230V70Q17 19 75 19T133 70V230z" fill="#fff" filter="url(#hSoft)"/></mask><g mask="url(#${id})">${s}</g>`; };

  /* one place on the shelf, 150 x 196: an arch, the board, and under it a strip in the tier's color where the price or the name goes.
     Side by side they make one long shelf. card = only the arch and the board, for a small picture.
     split = three pictures on top of each other, so that only the glow in the middle has to move */
  const BAY = 196, STRIP = ['#854a25', '#2437b8', '#6a3fb5', '#8a5406'];
  function bay({ lit = false, tier = 0, id, state, card, split } = {}) {
    const d = 'M9 160V62Q9 8 75 8T141 62V160z';
    const open = `<svg viewBox="0 0 150 ${card ? 171 : BAY}" aria-hidden="true">`, cut = split && tier > 1 ? '</svg>' + open : '', f = id && ROBOTS.find(q => q.id === id).fit;
    return open + flat('M0 0H150V160H0z', '#1f4a55') + flat('M3 160V62Q3 2 75 2T147 62V160z', '#183d47') + flat(d, lit ? (tier === 2 ? '#17123a' : '#f4cd92') : '#112c33')
      + (tier === 3 ? legendLight(d, lit) : lit ? clip(d, flat('M9 160V84L120 160z', tier === 2 ? '#110d2d' : '#e6b06c')) : '') + cut + (id && tier > 1 ? aura(id, 75 + f[1], 160, f[0], soft) : '') + cut + (id ? inBox(id, state || (lit ? 'built' : 'shadow')) : '')
      + flat('M0 160H150V167H0z', W[2]) + flat(`M0 167H150V${BAY}H0z`, STRIP[tier]) + '</svg>';
  }

  /* ---------- the house on the hill. 0,0 = the middle of the crest ---------- */
  const GL = '#ffe1a3', GL2 = '#ffc26b';
  const pane = (x, y, w, h, bar) => flat(rr(x - 3, y - 3, w + 6, h + 6, 3), N[1]) + clip(rr(x, y, w, h, 1.5), flat(rr(x, y, w, h, 0), GL) + flat(`M${x} ${y + h}V${y + h * 0.35}L${x + w * 0.7} ${y + h}z`, GL2)) + (bar ? line(`M${x + w / 2} ${y}V${y + h}`, N[1], 3) : '');
  const port = (x, y, r, rim = N[1], b = 4) => flat(el(x, y, r + b), rim) + clip(el(x, y, r), flat(el(x, y, r), GL) + flat(`M${x - r} ${y + r}V${y - r * 0.2}L${x + r * 0.6} ${y + r}z`, GL2));
  const gear = (x, y, r, c, teeth = 8) => { let d = ''; for (let i = 0; i < teeth; i++) { const a = i * 2 * Math.PI / teeth + 0.2; d += `M${r1(x + r * 0.7 * Math.cos(a))} ${r1(y + r * 0.7 * Math.sin(a))}L${r1(x + r * Math.cos(a))} ${r1(y + r * Math.sin(a))}`; } return line(d, c[1], r * 0.36) + p(el(x, y, r * 0.82), c, r * 0.12) + flat(el(x, y, r * 0.32), N[1]); };
  function hillHouse({ lab } = {}) {
    const PARTS = '<g data-part="parts">' + p(rr(16, -20, 27, 22, 2), W, 3) + line('M20-9H39', W[1], 3) + gear(27, -29, 12, T) + '</g>';
    const s = PARTS + '<g data-part="home">' + line('M-36-132V-150', K, 5) + flat(el(-36, -156, 8.5), O[1]) + flat(el(-35, -157, 7), O[0]) + flat(el(-33, -160, 2), O[2])
      + flat('M-94-42L-78-37V1L-94-5z', '#c9a679') + p('M-78 1V-38L-23-122L12-82V1z', C, 5)
      + flat('M-87-35L-23-131L-41-137L-105-41z', B[1]) + line('M-92-57L-73-51M-78-78L-59-72M-64-99L-45-93', '#17298a', 3) + p('M-90-36L-27-131Q-23-136-19-131L20-86Q22-83 20-81L15-76Q13-74 11-76L-22-114L-79-28Q-81-26-84-28L-89-32Q-91-34-90-36z', B, 3) + hi('M-12-119L9-94', B, 3)
      + flat(el(-24, -72, 21), O[1]) + flat(el(-23, -73, 19), O[0]) + port(-23, -73, 12.5, K, 2.5) + line('M-23-85V-61M-35-73H-11', K, 2.6)
      + pane(-61, -31, 24, 15, 1) + p('M-22 1V-24Q-22-39-9-39T4-24V1z', O, 3) + flat(el(-9, -23, 5), K) + flat(el(-9, -23, 3.4), GL) + flat(el(0, -14, 1.8), K) + flat(rr(-78, -4, 90, 5, 0), W[1]) + flat(rr(-26, -3, 34, 5, 1.5), M[1]) + '</g>';
    let out = `<ellipse cx="51" cy="27" rx="77" ry="7" fill="var(--hillShade,#1f34a3)"/><g transform="translate(78 26)">${s}</g>`;
    if (lab) out += `<g data-part="lab"><ellipse cx="-42" cy="36" rx="42" ry="4" fill="var(--hillShade,#1f34a3)"/>` + p('M-66 36V15A27 26 0 0 1-12 15V36z', T, 4) + clip('M-59 36V16A20 19 0 0 1-19 16V36z', flat('M-66-12H-6V38H-66z', GL) + flat('M-66 38V10L-32 38z', GL2) + line('M-46-6V40M-32-6V40M-46 9H-32M-46 20H-32M-46 31H-32', W[1], 3.4)) + p('M-62 36V-4Q-80 0-80 18V40z', O, 3) + line('M-73 16V24', K, 3) + '</g>';
    return `<g class="hillhouse">${out}</g>`;
  }

  /* ---------- the lab, 390 wide. The shelf goes in the empty band; LAYOUT says where ---------- */
  const LAYOUT = rows => ({ w: 390, h: 44 + rows * BAY + 216, shelf: [44, rows * BAY], build: [306, 44 + rows * BAY + 170] });
  function lab({ bolt: mood = 'ready', rows = 2, robot: made, state } = {}) {
    const { h, build: [bx, by] } = LAYOUT(rows), y = 44 + rows * BAY;
    let s = flat(`M0 0H390V${h}H0z`, '#1f4a55') + flat('M0 0H390V26Q350 34 318 26T250 30T170 24T90 32T0 24z', '#132f37') + flat('M286 0H338L352 44H272z', '#f4cd92', 0.28) + line('M301 0V44M323 0V44M301 12H323M301 28H323', W[0], 4)
      + flat(`M0 ${y}H390V${y + 20}H0z`, '#183d47') + flat(`M0 ${y + 78}H390V${h}H0z`, '#3d7078') + flat(`M0 ${y + 70}H390V${y + 79}H0z`, '#132f37') + line(`M150 ${y + 116}H226M16 ${y + 204}H96M190 ${y + 204}H250`, '#33626a', 4);
    /* the spot where a new robot is built */
    s += `<ellipse cx="${bx}" cy="${by + 6}" rx="74" ry="17" fill="${N[1]}"/><ellipse cx="${bx}" cy="${by}" rx="74" ry="17" fill="${T[0]}"/><ellipse cx="${bx}" cy="${by}" rx="58" ry="12" fill="#f4cd92"/>` + tube(`M${bx + 74} ${by - 2}V${by - 128}Q${bx + 74} ${by - 146} ${bx + 52} ${by - 146}`, T, 9) + turn(28, bx + 44, by - 142, p(`M${bx + 32} ${by - 152}H${bx + 56}L${bx + 64} ${by - 130}H${bx + 24}z`, O, 3)) + flat(`M${bx + 24} ${by - 134}L${bx + 52} ${by - 122}L${bx + 50} ${by + 6}L${bx - 56} ${by + 2}z`, '#fff0c4', made ? 0.12 : 0.2);
    if (made) s += `<g data-spot="build">${state === 'shadow' ? '' : aura(made, bx, by + 4, 0.86 * ROBOTS.find(q => q.id === made).fit[0])}${figure(made, bx, by + 4, 0.86 * ROBOTS.find(q => q.id === made).fit[0], state)}</g>`; else s += `<g data-spot="build" transform="translate(${bx} ${by + 4})"></g>`;
    /* the bench */
    s += shadow(68, y + 196, 62) + line(`M22 ${y + 140}V${y + 194}M114 ${y + 140}V${y + 194}`, N[1], 9) + p(rr(6, y + 128, 126, 14, 3), W, 4) + tube(`M22 ${y + 128}L14 ${y + 92}L40 ${y + 68}`, M, 6) + turn(30, 44, y + 68, p(`M34 ${y + 62}H56L64 ${y + 82}H26z`, O, 3)) + gear(110, y + 113, 14, U) + p(rr(56, y + 106, 34, 22, 6), S, 3) + screen(62, y + 110, 21, 13, 4);
    return `<svg class="llab" viewBox="0 0 390 ${h}" role="img" aria-label="Bolt's lab" style="--bShadow:rgba(10,20,30,.35)">${s}${mood ? bolt(mood, 182, y + 200, 118) : ''}</svg>`;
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
  const ROOMS = [{ id: 'lab', name: 'the lab', nameKo: '연구실', price: 1200, clue: 'It is under Bolt’s house.', clueKo: '볼트의 집 아래에 있어요.' }];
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

  g.HOUSE_ART = { hillHouse, house, item, lab, LAYOUT, bay, ITEMS, ROOMS, ROBOTS, TIERS };
})(window);
