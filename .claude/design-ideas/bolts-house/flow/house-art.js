/* Bolt's house, the points store. Load after bolt.js. Same flat two-tone style: shade lower left, glint upper right.
   Things not bought yet are brown line on paper; things bought are in full color. One drawing serves both.
   HOUSE.houseSmall({owned})                the house on the hill, one window per room
   HOUSE.room(name,{owned,bolt,open})       a full scene, 390 x 520. Every thing is <g data-item="id">
   HOUSE.houseCut({owned,items,bolt})       the house cut open, 390 x 520. Every room is <g data-room="id">
   HOUSE.item(id,{owned})                   one thing alone
   HOUSE.painting(id,p)                     one thing, part painted, p from 0 to 1 (the moment of buying)
   HOUSE.pot(p)                             the paint pot that holds the points to spend, p = how full
   HOUSE.ITEMS, HOUSE.ROOMS                 names and prices */
(function (g) {
  const K = 'var(--bInk,#4a2a17)', PAPER = 'var(--hPaper,#fffaf0)';
  /* crayons: [light, shade, glint] */
  const O = ['var(--bLit,#f47b20)', 'var(--bShade,#d65f12)', 'var(--bHi,#ffad66)'],
    B = ['var(--hBlue,#2d48d2)', 'var(--hBlueShade,#1f34a3)', '#8fa0ff'],
    C = ['var(--bFace,#fff2de)', 'var(--bFaceShade,#efd9b8)', '#fff'],
    G = ['#43a883', '#2d7f63', '#93dcc0'], P = ['#f48fa9', '#d5647f', '#ffc9d5'], V = ['#8a6bd1', '#6549ab', '#c0abf0'],
    S = ['#9cc3ff', '#6f9ae8', '#dbe9ff'], W = ['#c07b45', '#935629', '#e5ae7c'], Y = ['#ffdc85', '#e8b04f', '#fff4d2'], E = ['#f7cba3', '#dd9f75', '#ffe9d6'];

  const ROOMS = [
    { id: 'living', en: 'living room', ko: '거실', price: 0 },
    { id: 'toys', en: 'toy room', ko: '장난감 방', price: 0 },
    { id: 'kitchen', en: 'kitchen', ko: '부엌', price: 1500 },
    { id: 'bedroom', en: 'bedroom', ko: '침실', price: 3000 }
  ];
  const ITEMS = [
    ['lamp', 'living', 'a tall lamp', '키 큰 램프', 120], ['plant', 'living', 'a happy plant', '행복한 화분', 120],
    ['clock', 'living', 'a sleepy clock', '졸린 시계', 150], ['rug', 'living', 'a round rug', '동그란 러그', 200],
    ['tv', 'living', 'a small TV', '작은 텔레비전', 300], ['window', 'living', 'a sunny window', '햇빛 드는 창문', 350],
    ['sofa', 'living', 'a big sofa', '큰 소파', 500],
    ['duck', 'toys', 'a duck in boots', '장화 신은 오리', 40], ['fish', 'toys', 'a fish in a hat', '모자 쓴 물고기', 40],
    ['egg', 'toys', 'an egg in bed', '침대에 누운 달걀', 50], ['cactus', 'toys', 'a cactus in socks', '양말 신은 선인장', 60],
    ['snail', 'toys', 'a snail with a door', '문 달린 달팽이', 60], ['pizza', 'toys', 'a pizza with legs', '다리 달린 피자', 80],
    ['frog', 'toys', 'a frog on a ball', '공 위에 앉은 개구리', 100], ['dino', 'toys', 'a dinosaur with an umbrella', '우산 쓴 공룡', 120],
    ['table', 'kitchen', 'a long table', '긴 식탁', 200], ['cake', 'kitchen', 'a yummy cake', '맛있는 케이크', 250],
    ['oven', 'kitchen', 'a hot oven', '뜨거운 오븐', 300], ['fridge', 'kitchen', 'a cold fridge', '차가운 냉장고', 400],
    ['slippers', 'bedroom', 'bunny slippers', '토끼 슬리퍼', 150], ['book', 'bedroom', 'a fun book', '재미있는 책', 150],
    ['moon', 'bedroom', 'a moon lamp', '달 램프', 300], ['bed', 'bedroom', 'a soft bed', '푹신한 침대', 500]
  ].map(([id, room, en, ko, price]) => ({ id, room, en, ko, price }));

  /* ---------- pens. `on` = painted, `lw` = outline width in the units being drawn ---------- */
  let on = true, lw = 3.6, n = 0;
  const r1 = v => Math.round(v * 10) / 10;
  const rr = (x, y, w, h, r) => { r = Math.min(r, w / 2, h / 2); return `M${x + r} ${y}h${r1(w - 2 * r)}q${r} 0 ${r} ${r}v${r1(h - 2 * r)}q0 ${r}-${r} ${r}h-${r1(w - 2 * r)}q-${r} 0-${r}-${r}v-${r1(h - 2 * r)}q0-${r} ${r}-${r}z`; };
  const el = (x, y, a, b = a) => `M${r1(x - a)} ${y}a${a} ${b} 0 1 0 ${2 * a} 0a${a} ${b} 0 1 0-${2 * a} 0z`;
  /* a filled part. o = how far the shade shows */
  function p(d, c, o = 4) {
    if (!on) return `<path d="${d}" fill="${PAPER}" stroke="${K}" stroke-width="${lw}" stroke-linejoin="round"/>`;
    if (!o) return `<path d="${d}" fill="${c[0]}"/>`;
    const id = 'hs' + (++n);
    return `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})"><path d="${d}" fill="${c[1]}"/><path d="${d}" transform="translate(${o} -${o})" fill="${c[0]}"/></g>`;
  }
  /* a tube: poles, legs, stems */
  function tube(d, c, w) {
    const s = (col, k, t = '') => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${r1(k)}" stroke-linecap="round" stroke-linejoin="round"${t}/>`;
    return on ? s(c[1], w) + s(c[0], w * 0.62, ` transform="translate(${r1(w * 0.13)} -${r1(w * 0.13)})"`) : s(K, w + lw * 0.8) + s(PAPER, Math.max(1, w - lw * 1.2));
  }
  const hi = (d, c, w = 4) => on ? `<path d="${d}" fill="none" stroke="${c[2]}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>` : '';
  /* a mark: a color when painted, brown line when not */
  const mark = (d, col, w = 4) => `<path d="${d}" fill="none" stroke="${on ? col : K}" stroke-width="${on ? w : lw * 0.8}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const only = s => on ? s : '';
  const ink = (d, w = 3.6) => `<path d="${d}" fill="none" stroke="${K}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const eye = (x, y, s = 1) => `<ellipse cx="${x}" cy="${y}" rx="${r1(3.6 * s)}" ry="${r1(4.6 * s)}" fill="${K}"/><circle cx="${r1(x + 1.3 * s)}" cy="${r1(y - 1.7 * s)}" r="${r1(1.3 * s)}" fill="#fff"/>`;
  const grin = (x, y, w = 8, d = 5) => ink(`M${x - w} ${y}q${w} ${d * 1.6} ${2 * w} 0`, 3.4);
  const turn = (a, x, y, s) => `<g transform="rotate(${a} ${x} ${y})">${s}</g>`;

  /* ---------- the things. x is centered, y goes up from 0 (what it stands on). [width, height, draw] ---------- */
  const leaf = (x, y, a, L, w) => turn(a, x, y, p(`M${x} ${y}Q${x - w} ${y - L * 0.55} ${x} ${y - L}Q${x + w} ${y - L * 0.55} ${x} ${y}z`, G, 3) + mark(`M${x} ${y - 8}V${y - L * 0.62}`, G[1], 3));
  const ART = {
    sofa: [222, 128, () => p(rr(-90, -14, 16, 14, 4), W, 2) + p(rr(74, -14, 16, 14, 4), W, 2)
      + p(rr(-94, -126, 188, 100, 30), B, 5) + mark('M0-114V-64', B[1], 4) + hi('M58-116Q80-114 84-98', B, 5)
      + p(rr(-76, -62, 76, 42, 12), B, 5) + p(rr(0, -62, 76, 42, 12), B, 5)
      + p(rr(-110, -84, 42, 76, 20), B, 5) + p(rr(68, -84, 42, 76, 20), B, 5) + hi('M92-77Q101-75 102-66', B, 4)
      + turn(14, 42, -76, p(rr(20, -100, 46, 46, 13), P, 4) + p('M43-88l3.8 7.6 8.4 1.2-6 6 1.4 8.4-7.6-4-7.6 4 1.4-8.4-6-6 8.4-1.2z', C, 0))],
    lamp: [84, 206, () => only(`<path d="M-30-140H30L62-6H-62z" fill="#fff8d8" opacity=".5"/>`) + p(rr(-28, -14, 56, 14, 7), W, 3) + tube('M0-16V-140', W, 9)
      + p('M-20-200Q-22-204-16-204H16Q22-204 23-199L39-138Q40-132 33-132H-33Q-40-132-39-138z', P, 5) + hi('M19-194L28-160', P, 5) + mark('M-33-148H34', C[0], 6)
      + tube('M18-128V-112', W, 3) + p(el(18, -108, 5), O, 0)],
    rug: [262, 62, () => p(el(0, -30, 129, 29), P, 4) + p(el(0, -31, 98, 20), C, 0) + p(el(0, -31, 66, 12), V, 0)],
    clock: [92, 122, () => p(el(0, -44, 43), V, 5) + hi('M23-77Q34-70 37-58', V, 4) + p(el(0, -44, 32), C, 3)
      + mark('M0-70V-67M26-44H23M0-18V-21M-26-44H-23', C[1], 4) + ink('M0-50V-63M0-50L9-55', 3.6)
      + ink('M-19-44q5.5 5.5 11 0M8-44q5.5 5.5 11 0', 3.4) + `<ellipse cx="0" cy="-31" rx="4" ry="3.4" fill="${K}"/>`
      + p('M-31-79Q-20-114 14-116Q42-114 45-92Q30-100 24-94Q30-84 31-79Q0-92-31-79z', B, 4) + p(rr(-37, -88, 74, 15, 7), S, 3) + p(el(45, -88, 9), P, 3)],
    plant: [96, 164, () => leaf(-6, -58, -62, 60, 20) + leaf(6, -58, 60, 62, 20) + leaf(-4, -60, -28, 88, 24) + leaf(4, -60, 30, 84, 24) + leaf(0, -60, 0, 100, 24)
      + p('M-32-56H32L25-6Q24 0 17 0H-17Q-24 0-25-6z', O, 5) + p(rr(-38, -68, 76, 18, 7), O, 4) + hi('M20-62H30', O, 4) + eye(-10, -34, 0.95) + eye(12, -34, 0.95) + grin(1, -23, 7, 5)],
    tv: [108, 116, () => tube('M-30-14L-36-4M30-14L36-4', W, 8) + ink('M-2-84L-22-110M2-84L20-104', 4) + p(el(-22, -110, 5.5), P, 0) + p(el(20, -105, 5.5), P, 0)
      + p(rr(-52, -88, 104, 76, 16), V, 5) + hi('M36-82Q45-80 46-70', V, 4) + p(rr(-42, -78, 66, 56, 12), S, 0)
      + p('M-24-50Q-10-68 6-52L16-60V-40L6-48Q-10-34-24-50z', O, 3) + eye(-13, -52, 0.62)
      + p(el(37, -62, 6.5), C, 0) + p(el(37, -42, 6.5), C, 0)],
    window: [172, 136, () => p(rr(-74, -134, 148, 126, 16), C, 4) + p(rr(-62, -122, 124, 104, 8), S, 0)
      + (on ? `<path d="M-62-46Q0-84 62-50V-26Q62-18 54-18H-54Q-62-18-62-26z" fill="${B[0]}"/><circle cx="34" cy="-92" r="15" fill="${Y[0]}"/>` : ink('M-62-46Q0-84 62-50', 2.8) + ink(el(34, -92, 14), 2.8))
      + p('M-46-88Q-46-98-36-97Q-31-108-20-101Q-8-102-9-91Q-8-84-16-84H-38Q-46-84-46-88z', [ '#fff', '#dbe9ff', '#fff'], 2)
      + p(rr(-4, -124, 8, 108, 0), C, 0) + p(rr(-84, -20, 168, 20, 8), W, 4) + hi('M60-14H74', W, 4)],

    duck: [92, 108, () => tube('M-12-40V-30M14-40V-30', O, 8) + p('M-24-34H-3V-16Q14-16 14-4Q14 0 9 0H-19Q-24 0-24-5z', B, 4) + p('M5-34H26V-16Q43-16 43-4Q43 0 38 0H10Q5 0 5-5z', B, 4)
      + p('M-46-70Q-34-66-22-68Q-10-76 4-74Q4-104 25-104Q45-104 45-84Q45-74 38-67Q42-34 4-34Q-40-34-46-70z', Y, 5)
      + p('M42-90Q58-90 56-81Q53-75 41-77z', O, 2) + eye(29, -88, 1) + mark('M-20-58Q-12-42 6-52', Y[1], 5)],
    fish: [100, 106, () => p('M-24-34L-46-56Q-52-34-46-10z', G, 4) + p(el(8, -31, 40, 30), G, 5) + p('M-8-28Q-20-16-6-8Q6-12 4-26z', G, 3) + eye(28, -38, 1.25) + grin(36, -22, 6, 4)
      + mark('M10-46Q2-32 10-18', G[1], 4)
      + turn(-7, 8, -58, p('M-12-62L-15-94Q-15-100-9-100H25Q31-100 31-94L28-62z', V, 4) + p('M-13-72H29L28-62H-12z', P, 0) + p(rr(-28, -66, 72, 11, 5.5), V, 3))],
    egg: [102, 104, () => p(rr(-48, -88, 96, 80, 20), W, 5) + hi('M30-82Q41-80 42-68', W, 4) + p(rr(-48, -20, 12, 20, 4), W, 2) + p(rr(36, -20, 12, 20, 4), W, 2)
      + p(rr(-36, -76, 72, 40, 14), S, 3) + p('M0-100Q26-98 26-60Q26-30 0-30Q-26-30-26-60Q-26-98 0-100z', E, 5) + hi('M9-91Q16-86 18-76', E, 4)
      + ink('M-15-62q5 5 10 0M6-62q5 5 10 0', 3.4) + `<ellipse cx="0" cy="-53" rx="3" ry="2.8" fill="${K}"/>`
      + p(rr(-46, -46, 92, 40, 10), P, 4) + p(rr(-48, -48, 96, 15, 7), C, 3) + only(`<g fill="${P[2]}"><circle cx="-24" cy="-20" r="5"/><circle cx="2" cy="-20" r="5"/><circle cx="28" cy="-20" r="5"/></g>`)],
    cactus: [92, 118, () => tube('M-11-36V-22M12-36V-22', G, 10)
      + p('M-20-30H-3V-14Q8-13 8-4Q8 0 3 0H-15Q-20 0-20-5z', V, 3) + p('M4-30H21V-14Q32-13 32-4Q32 0 27 0H9Q4 0 4-5z', V, 3) + only(`<path d="M-18-24H-4M6-24H20" stroke="${C[0]}" stroke-width="5"/>`)
      + tube('M-20-58H-36V-76M22-66H38V-86', G, 15) + p(rr(-22, -106, 45, 72, 22), G, 5) + mark('M-10-92V-84M12-92V-86', G[2], 3.6)
      + eye(-8, -72) + eye(10, -72) + grin(1, -61, 7, 5) + mark('M-10-46V-42M12-46V-42', G[2], 3.6)
      + p(el(-7, -108, 7), P, 0) + p(el(9, -108, 7), P, 0) + p(el(1, -113, 7), P, 0) + p(el(1, -106, 5), Y, 0)],
    snail: [106, 96, () => tube('M36-30L30-64M42-30L46-66', E, 6) + p('M-52-4Q-46-18-20-20H20Q26-20 27-32Q29-46 41-45Q53-43 52-26Q50 0 28 0H-48Q-54 0-52-4z', E, 4)
      + eye(30, -66, 1.35) + eye(47, -68, 1.35) + grin(42, -24, 5, 4)
      + p(el(-12, -48, 38), V, 5) + hi('M8-78Q18-71 21-60', V, 4) + mark('M-36-34Q-46-68-16-76Q6-78 13-56', V[1], 5)
      + p('M-25-12V-42Q-25-56-11-56Q3-56 3-42V-12z', O, 3) + p(el(-3, -32, 3), C, 0) + p(rr(-31, -13, 40, 8, 4), C, 0)],
    pizza: [94, 116, () => tube('M-15-34V-12M15-34V-12', W, 8) + p('M-27-4Q-27-14-14-14H-8V0H-23Q-27 0-27-4z', B, 2) + p('M27-4Q27-14 14-14H8V0H23Q27 0 27-4z', B, 2)
      + p('M-6-110Q0-118 6-110L42-44Q36-34 28-42Q22-28 12-40Q4-30-6-40Q-14-28-22-40Q-34-32-42-44z', Y, 5) + p(rr(-47, -48, 94, 18, 9), W, 4) + hi('M30-43H38', W, 4)
      + p(el(1, -91, 7.5), O, 2) + p(el(-22, -56, 7.5), O, 2) + p(el(24, -58, 7.5), O, 2) + eye(-8, -72) + eye(9, -72) + grin(1, -61, 7, 5)],
    frog: [104, 146, () => p(el(0, -40, 40), P, 5) + hi('M20-71Q30-65 33-54', P, 4) + p('M0-61l5.6 11.4 12.6 1.8-9.1 8.9 2.1 12.5-11.2-5.9-11.2 5.9 2.1-12.5-9.1-8.9 12.6-1.8z', C, 0)
      + p('M-16-98Q-46-112-50-88Q-51-78-40-74H-20z', G, 3) + p('M16-98Q46-112 50-88Q51-78 40-74H20z', G, 3) + p('M-24-80Q-24-108 0-108T24-80Q24-70 0-70T-24-80z', G, 3) + p(rr(-46, -77, 32, 11, 5.5), G, 2) + p(rr(14, -77, 32, 11, 5.5), G, 2)
      + p(el(-17, -130, 13), G, 3) + p(el(17, -130, 13), G, 3) + p(el(0, -110, 34, 22), G, 4) + p(el(-17, -130, 8.5), C, 0) + p(el(17, -130, 8.5), C, 0) + eye(-16, -129, 1.1) + eye(18, -129, 1.1) + ink('M-17-111Q0-96 17-111', 3.6)],
    dino: [138, 172, () => tube('M34-60V-140', W, 6) + p('M-18-128Q-16-172 34-172Q84-172 86-128Q78-136 69-128Q60-138 51-128Q42-138 34-128Q25-138 16-128Q8-138-1-128Q-10-136-18-128z', B, 5) + hi('M56-163Q70-157 75-144', B, 4)
      + p('M-24-50L-54-60L-24-76zM-14-72L-44-84L-14-96zM-10-90L-34-108L0-114z', V, 0)
      + p('M-62-8Q-38-14-34-46Q-30-68-20-78Q-24-116 10-116Q42-114 44-92Q44-78 26-77Q34-60 33-40L34-6Q34 0 28 0H12Q8 0 8-6V-14H-12V-6Q-12 0-18 0H-34Q-39 0-39-6V-12Q-48-2-62-2Q-68-4-62-8z', S, 5)
      + p('M0-66Q26-64 25-38Q24-20 6-18Q-6-40 0-66z', C, 0) + eye(14, -98, 1.2) + ink('M22-86Q32-82 38-88', 3.4) + tube('M10-58Q22-50 33-60', S, 9)],

    table: [176, 92, () => p(rr(-74, -70, 14, 70, 5), W, 3) + p(rr(60, -70, 14, 70, 5), W, 3) + p('M-86-78H86V-46Q75-36 64-46Q53-36 43-46Q32-36 21-46Q11-36 0-46Q-11-36-21-46Q-32-36-43-46Q-53-36-64-46Q-75-36-86-46z', B, 4) + p(rr(-88, -90, 176, 16, 7), W, 4) + hi('M62-85H76', W, 4)],
    cake: [92, 112, () => p(rr(-46, -8, 92, 8, 4), S, 0) + p(rr(-40, -44, 80, 38, 8), P, 4) + p(rr(-28, -76, 56, 36, 8), P, 4) + mark('M-34-32Q-26-20-17-32Q-8-20 0-32Q8-20 17-32Q26-20 34-32', C[0], 6) + mark('M-22-64Q-14-54-7-64Q0-54 7-64Q14-54 22-64', C[0], 6)
      + tube('M0-78V-92', B, 7) + p('M0-112Q9-102 0-95Q-9-102 0-112z', O, 0)],
    oven: [112, 138, () => p(rr(-54, -108, 108, 108, 12), G, 5) + p(rr(-41, -70, 82, 56, 10), C, 0) + p(rr(-34, -63, 68, 42, 7), O, 0) + p('M-18-21Q-26-38-12-52Q-8-42-2-44Q0-56 8-58Q8-46 16-44Q24-34 16-21z', Y, 0)
      + p(el(-32, -89, 7), C, 0) + p(el(-10, -89, 7), C, 0) + mark('M12-89H38', C[0], 6) + p('M-32-130H12V-118Q12-108 2-108H-22Q-32-108-32-118z', V, 3) + tube('M14-124H38', V, 7)],
    fridge: [98, 196, () => p(rr(-47, -182, 94, 178, 18), S, 5) + p(rr(-38, -6, 16, 6, 2), W, 0) + p(rr(22, -6, 16, 6, 2), W, 0) + mark('M-44-118H46', S[1], 5) + mark('M-32-150V-134M-32-100V-66', B[0], 7)
      + p('M-51-172Q-52-194-30-191Q-18-202-2-194Q14-203 27-193Q52-194 51-172Q48-160 40-170Q34-154 26-168Q14-160 8-170Q-4-158-12-170Q-22-150-31-169Q-42-160-51-172z', ['#fff', '#cfe0ff', '#fff'], 3)
      + eye(2, -92, 1.1) + eye(24, -92, 1.1) + ink('M6-78q3.5-4 7 0t7 0', 3.4) + p(rr(-8, -52, 28, 28, 4), Y, 0) + mark('M0-36q6-9 12 0', K, 3)],
    slippers: [96, 62, () => [-24, 24].map(x => p(`M${x - 13}-26Q${x - 23}-58 ${x - 13}-60Q${x - 3}-58 ${x - 4}-28z`, P, 3) + p(`M${x + 13}-26Q${x + 23}-58 ${x + 13}-60Q${x + 3}-58 ${x + 4}-28z`, P, 3) + p(el(x, -18, 21, 18), P, 4) + p(el(x, -31, 11, 4.5), V, 0) + eye(x - 7, -19, 0.75) + eye(x + 8, -19, 0.75) + ink(`M${x - 3}-10q3.5 3.5 7 0`, 3)).join('')],
    book: [96, 74, () => p('M-46-60Q-20-72 0-58Q20-72 46-60V-4Q20-14 0 0Q-20-14-46-4z', O, 4) + p('M-39-64Q-18-74 0-60V-9Q-18-20-39-12z', C, 0) + p('M39-64Q18-74 0-60V-9Q18-20 39-12z', C, 0) + mark('M-30-52Q-18-56-9-50M-30-38Q-18-42-9-36M-30-25Q-18-29-9-23', S[1], 4) + p('M21-52l4 8 8.6 1.2-6.2 6 1.4 8.4-7.8-4-7.8 4 1.4-8.4-6.2-6 8.6-1.2z', V, 0)],
    moon: [100, 134, () => ink('M8-132V-96', 4) + only(`<circle cx="0" cy="-50" r="50" fill="${Y[2]}" opacity=".22"/>`) + p('M12-96Q-42-92-42-48Q-40-4 8-4Q32-6 42-28Q22-20 6-34Q-12-54 12-96z', Y, 5) + ink('M-24-52q5 5 10 0', 3.4) + ink('M-14-34q5 5 9 1', 3.2) + p('M32-78l4 8 9 1.3-6.5 6.3 1.5 9-8-4.2-8 4.2 1.5-9-6.5-6.3 9-1.3z', Y, 2)],
    bed: [212, 128, () => p(rr(-104, -126, 24, 126, 11), W, 4) + p(rr(82, -70, 22, 70, 10), W, 4) + p(rr(-86, -42, 176, 26, 6), W, 4) + p(rr(-84, -66, 172, 30, 12), C, 3) + p(rr(-80, -92, 62, 32, 15), C, 4)
      + p('M-34-78Q-34-84-26-84H62Q88-84 88-56V-30Q78-20 68-30Q58-20 48-30Q38-20 28-30Q18-20 7-30Q-4-20-14-30Q-24-20-34-30z', B, 5) + p(rr(-38, -88, 26, 64, 10), P, 4) + hi('M62-77Q78-76 80-62', B, 4) + only(`<g fill="${S[0]}"><circle cx="8" cy="-60" r="5"/><circle cx="36" cy="-60" r="5"/><circle cx="22" cy="-43" r="5"/><circle cx="52" cy="-43" r="5"/></g>`)]
  };

  /* one thing at x,y (what it stands on), scaled. Its tap box is never under 60 wide or tall at the size drawn */
  function put(id, x, y, s, own, line = 3.6, tap = true) {
    const [w, h, draw] = ART[id];
    on = own; lw = r1(line / s);
    const W2 = Math.max(w, 60 / s), H2 = Math.max(h, 60 / s);
    const art = draw(); on = true; lw = 3.6;
    return `<g ${tap ? 'data-item' : 'data-art'}="${id}" class="${own ? 'got' : 'todo'}" transform="translate(${r1(x)} ${r1(y)}) scale(${s})">${tap ? `<rect x="${r1(-W2 / 2)}" y="${r1(-(H2 + h) / 2)}" width="${r1(W2)}" height="${r1(H2)}" fill="none" pointer-events="all"/>` : ''}${art}</g>`;
  }
  /* Bolt with his feet at x,y */
  const bolt = (mood, x, y, w) => g.boltSVG && mood ? `<g data-bolt="">${g.boltSVG(mood, { at: [r1(x - w / 2), r1(y - w * 155 / 120), w] })}</g>` : '';
  /* a mouse who hides somewhere in every room */
  const mouse = (x, y, s = 1) => `<g data-find="mouse" transform="translate(${x} ${y}) scale(${s})"><circle cx="-11" cy="-26" r="9" fill="#8d7a86"/><circle cx="11" cy="-26" r="9" fill="#8d7a86"/><circle cx="-11" cy="-26" r="4.6" fill="${P[0]}"/><circle cx="11" cy="-26" r="4.6" fill="${P[0]}"/><path d="M-15 0V-14Q-15-28 0-28T15-14V0z" fill="#a896a1"/>${eye(-5.5, -15, 0.75)}${eye(6.5, -15, 0.75)}<circle cx="0.5" cy="-8.5" r="2.4" fill="${K}"/></g>`;

  /* ---------- rooms ---------- */
  const LOOK = {
    living: { wall: '#cbe7da', band: '#b3d9c8', floor: '#ecc99b', floor2: '#dcb27f' },
    toys: { wall: '#ded3f7', band: '#cbbcef', floor: '#f3cdb0', floor2: '#e3b491' },
    kitchen: { wall: '#ffdcdb', band: '#f8c3c6', floor: '#fff2de', floor2: '#efd1bd' },
    bedroom: { wall: '#33448f', band: '#2a3878', floor: '#6272c4', floor2: '#5261b0' }
  };
  const planks = (y, col) => `<path d="M0 ${y + 40}H390M0 ${y + 88}H390M90 ${y}V${y + 40}M280 ${y}V${y + 40}M170 ${y + 40}V${y + 88}M330 ${y + 40}V${y + 88}M60 ${y + 88}V520M240 ${y + 88}V520" stroke="${col}" stroke-width="3.5" fill="none"/>`;
  const shelf = (y, open) => { on = open; const s = p(rr(40, y + 4, 14, 26, 5), W, 2) + p(rr(336, y + 4, 14, 26, 5), W, 2) + p(rr(12, y, 366, 14, 6), W, 4); on = true; return s; };
  const SCENE = {
    living: { y: 372, back: () => '', things: [['window', 122, 184, 1], ['clock', 306, 172, 1], ['lamp', 42, 398, 0.92], ['plant', 340, 396, 0.86], ['sofa', 186, 400, 0.98], ['MOUSE', 72, 372, 0.8], ['rug', 150, 500, 1], ['BOLT', 150, 476, 118], ['tv', 328, 510, 0.94]] },
    toys: { y: 384, back: o => shelf(160, o) + shelf(296, o), things: [['duck', 66, 162, 1.06], ['egg', 196, 162, 1.02], ['cactus', 326, 162, 1], ['fish', 70, 298, 1.04], ['pizza', 192, 298, 0.98], ['MOUSE', 252, 297, 0.7], ['snail', 324, 298, 1.02], ['dino', 70, 482, 0.94], ['frog', 330, 486, 1], ['BOLT', 202, 484, 118]] },
    kitchen: { y: 372, back: o => { on = o; const s = '<g transform="translate(0 44)">' + p(rr(150, 96, 210, 13, 6), W, 3) + p(el(190, 78, 16), C, 3) + p(el(226, 78, 16), S, 3) + p('M262 60H292V90Q292 96 286 96H268Q262 96 262 90z', O, 3) + tube('M293 68Q304 68 303 77T293 85', O, 6) + p(rr(318, 56, 22, 40, 8), V, 3) + '</g>'; on = true; return s; }, things: [['fridge', 64, 400, 1.14], ['oven', 236, 398, 1.02], ['MOUSE', 128, 508, 0.9], ['table', 128, 510, 1], ['cake', 150, 420, 0.76], ['BOLT', 328, 476, 118]] },
    bedroom: { y: 372, back: o => o ? `<g fill="${Y[2]}"><circle cx="50" cy="70" r="4"/><circle cx="150" cy="44" r="3.4"/><circle cx="216" cy="120" r="4"/><circle cx="96" cy="150" r="3.4"/><circle cx="350" cy="186" r="4"/><circle cx="36" cy="214" r="3.4"/><circle cx="224" cy="40" r="3.4"/></g>` : '', things: [['moon', 304, 150, 1.12], ['MOUSE', 262, 417, 0.86], ['bed', 236, 402, 1.32], ['book', 330, 500, 1.02], ['slippers', 214, 506, 1], ['BOLT', 72, 478, 118]] }
  };
  function room(name, o = {}) {
    const L = LOOK[name], R = SCENE[name], own = o.owned || [], open = o.open !== false, y = R.y;
    const base = open
      ? `<rect width="390" height="520" fill="${L.wall}"/><rect y="${y}" width="390" height="${520 - y}" fill="${L.floor}"/>${name === 'kitchen' ? tiles(0, y, 390, 520 - y, L.floor2) : planks(y, L.floor2)}<rect y="${y - 14}" width="390" height="14" fill="${L.band}"/>`
      : `<rect width="390" height="520" fill="${PAPER}"/><path d="M0 ${y}H390M0 ${y - 14}H390" stroke="${K}" stroke-width="3.6"/>`;
    let s = base + R.back(open);
    for (const [id, x, yy, k] of R.things) s += id === 'BOLT' ? (open ? bolt(o.bolt === undefined ? 'happy' : o.bolt, x, yy, k) : '') : id === 'MOUSE' ? (open ? mouse(x, yy, k) : '') : put(id, x, yy, k, open && own.includes(id));
    return `<svg class="hroom ${name}" viewBox="0 0 390 520" style="--bShadow:${name === 'bedroom' ? '#3c4a96' : 'rgba(74,42,23,.24)'};--bg:${PAPER}" role="img" aria-label="${ROOMS.find(q => q.id === name).en}">${s}</svg>`;
  }
  function tiles(x, y, w, h, col) {
    let s = '';
    for (let j = 0; j * 37 < h; j++) for (let i = 0; i < w / 65; i++) if ((i + j) % 2) s += `M${x + i * 65} ${y + j * 37}h${Math.min(65, w - i * 65)}v${Math.min(37, h - j * 37)}h-${Math.min(65, w - i * 65)}z`;
    return `<path d="${s}" fill="${col}"/>`;
  }

  /* ---------- the whole house ---------- */
  const MINI = {
    toys: [['shelf', 82, 66], ['duck', 34, 66, 0.44], ['cactus', 82, 66, 0.42], ['snail', 130, 66, 0.44], ['dino', 40, 144, 0.42], ['frog', 124, 146, 0.46]],
    bedroom: [['moon', 128, 66, 0.46], ['bed', 82, 140, 0.62]],
    living: [['window', 48, 72, 0.44], ['clock', 128, 68, 0.44], ['lamp', 18, 136, 0.46], ['sofa', 88, 138, 0.52]],
    kitchen: [['fridge', 30, 136, 0.52], ['oven', 127, 136, 0.5], ['table', 78, 154, 0.36], ['cake', 78, 121.5, 0.42]]
  };
  const WHERE = { toys: [30, 158], bedroom: [201, 158], living: [30, 332], kitchen: [201, 332] };
  function antenna(x, y, s) { return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0V-22" stroke="${K}" stroke-width="7" stroke-linecap="round"/><circle cx="0" cy="-30" r="12" fill="${O[1]}"/><circle cx="1.6" cy="-31.6" r="10" fill="${O[0]}"/><circle cx="5" cy="-35" r="2.8" fill="${O[2]}"/></g>`; }
  function houseCut(o = {}) {
    const own = o.owned || ['living', 'toys'], things = o.items, w = 159, h = 164;
    let s = antenna(306, 74, 1.1) + p(rr(18, 130, 354, 384, 16), C, 6)
      + p('M172 26Q195 10 218 26L382 128Q392 138 380 146H10Q-2 138 8 128z', B, 7) + hi('M236 46L300 86', B, 6)
      + `<path d="M150 70q11 12 22 0t22 0t22 0t22 0M106 104q11 12 22 0t22 0t22 0t22 0t22 0t22 0t22 0t22 0" fill="none" stroke="${B[1]}" stroke-width="5" stroke-linecap="round"/>`;
    for (const { id } of ROOMS) {
      const [x, y] = WHERE[id], L = LOOK[id], has = own.includes(id), c = 'hs' + (++n), fy = 122;
      let r = has ? `<rect width="${w}" height="${h}" fill="${L.wall}"/><rect y="${fy}" width="${w}" height="${h - fy}" fill="${id === 'kitchen' ? L.floor2 : L.floor}"/><rect y="${fy - 6}" width="${w}" height="6" fill="${L.band}"/>` : `<rect width="${w}" height="${h}" fill="${PAPER}"/><path d="M0 ${fy}H${w}" stroke="${K}" stroke-width="2.6"/>`;
      for (const [k, kx, ky, ks] of MINI[id]) {
        if (k === 'shelf') { on = has; lw = 2.6; r += p(rr(8, ky, w - 16, 7, 3), W, 2); on = true; lw = 3.6; }
        else r += put(k, kx, ky, ks, has && (!things || things.includes(k)), 2.6, false);
      }
      if (has && id === (o.room || 'living')) r += bolt(o.bolt === undefined ? 'wave' : o.bolt, 72, 157, 56);
      s += `<g data-room="${id}" class="${has ? 'got' : 'todo'}" transform="translate(${x} ${y})"><clipPath id="${c}"><rect width="${w}" height="${h}" rx="9"/></clipPath><g clip-path="url(#${c})">${r}</g><rect width="${w}" height="${h}" rx="9" fill="none" stroke="${has ? C[1] : K}" stroke-width="${has ? 3 : 3.6}"/></g>`;
    }
    return `<svg class="hcut" viewBox="0 0 390 520" style="--bShadow:rgba(74,42,23,.24)" role="img" aria-label="Bolt's house">${s}</svg>`;
  }
  function houseSmall(o = {}) {
    const own = o.owned || ['living', 'toys'], at = { toys: [24, 62], bedroom: [76, 62], living: [24, 88], kitchen: [76, 88] };
    const win = id => { const [x, y] = at[id], has = own.includes(id); return `<rect x="${x - 10}" y="${y - 9}" width="20" height="18" rx="5" fill="${K}"/><rect x="${x - 7}" y="${y - 6}" width="14" height="12" rx="2.5" fill="${has ? LOOK[id].glow || LOOK[id].wall : PAPER}"/>`; };
    LOOK.living.glow = '#7fd6b4'; LOOK.toys.glow = '#b79df0'; LOOK.kitchen.glow = '#ff9fb2'; LOOK.bedroom.glow = '#7d92f5';
    return `<svg class="hsmall" viewBox="0 0 100 112" aria-hidden="true">${antenna(76, 26, 0.46)}${p(rr(8, 34, 84, 76, 8), C, 4)}`
      + p('M43 11Q50 5 57 11L97 38Q102 45 94 47H6Q-2 45 3 38z', B, 3.4) + hi('M62 20L78 31', B, 3.4)
      + win('toys') + win('bedroom') + win('living') + win('kitchen')
      + p('M37 110V84Q37 71 50 71T63 84V110z', O, 3) + `<circle cx="57.5" cy="93" r="2.6" fill="${K}"/>` + '</svg>';
  }

  /* ---------- one thing, and the moment of buying ---------- */
  const solo = (id, inner) => { const [w, h] = ART[id], a = Math.max(w, h) + 24, e = r1(-a / 2); return `<svg class="hitem ${id}" viewBox="${e} ${r1(-h / 2 - a / 2)} ${a} ${a}" aria-hidden="true">${inner}</svg>`; };
  const item = (id, o = {}) => solo(id, put(id, 0, 0, 1, o.owned !== false, Math.max(3.2, ART[id][0] / 36)));
  function painting(id, k) {
    if (k <= 0 || k >= 1) return item(id, { owned: k >= 1 });
    const [w, h] = ART[id], c = 'hs' + (++n), y = r1(-h * k), x = -w / 2 - 20;
    const wave = `M${x} ${y}` + `q${r1((w + 40) / 8)}-10 ${r1((w + 40) / 4)} 0t${r1((w + 40) / 4)} 0t${r1((w + 40) / 4)} 0t${r1((w + 40) / 4)} 0V20H${x}z`;
    return solo(id, put(id, 0, 0, 1, false, Math.max(3.2, w / 36), false) + `<clipPath id="${c}"><path class="tide" d="${wave}"/></clipPath><g clip-path="url(#${c})">${put(id, 0, 0, 1, true, 3.6, false)}</g>`);
  }
  function pot(k = 0.7) {
    const y = r1(88 - 62 * Math.max(0, Math.min(1, k)));
    const id = 'hs' + (++n), body = 'M14 30H86L80 88Q79 96 71 96H29Q21 96 20 88z';
    return `<svg class="hpot" viewBox="0 0 100 100" aria-hidden="true"><path d="M16 32Q50-22 84 32" fill="none" stroke="${K}" stroke-width="5"/><clipPath id="${id}"><path d="${body}"/></clipPath><g clip-path="url(#${id})"><path d="${body}" fill="${C[1]}"/><path d="${body}" transform="translate(5 -3)" fill="${C[0]}"/><path d="M0 ${y}q12-7 25 0t25 0t25 0t25 0V100H0z" fill="var(--sun,#ffcf4a)"/></g><path d="${body}" fill="none" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><rect x="9" y="25" width="82" height="11" rx="5.5" fill="${K}"/></svg>`;
  }

  g.HOUSE = { houseSmall, room, houseCut, item, painting, pot, ITEMS, ROOMS };
})(typeof window !== 'undefined' ? window : globalThis);
