/* Three concepts for Bolt's house. Needs bolt.js. CONCEPTS.picture(1|2|3) returns one tall picture, 390 x 836.
   CONCEPTS.building(1|2|3, dayOne), CONCEPTS.room(1|2|3), CONCEPTS.robot(name) are the parts, to finish later. */
(function (g) {
  const K = 'var(--bInk,#4a2a17)', K_ = [K, K];
  const O = ['var(--bLit,#f47b20)', 'var(--bShade,#d65f12)', 'var(--bHi,#ffad66)'], B = ['#2d48d2', '#1f34a3', '#8fa0ff'], C = ['#fff2de', '#e8cda6', '#fff'],
    G = ['#2f9c84', '#1d7364', '#86d6c0'], V = ['#7a5cc9', '#5a3fa3', '#b7a2ee'], S = ['#6fa3ee', '#4a7bd0', '#c3dcff'], W = ['#b06b3a', '#854a25', '#d99b67'],
    N = ['#2f3a6b', '#1f2750', '#7584c4'], M = ['#c3cde2', '#93a1c2', '#f0f4ff'], R = ['#e5616f', '#bb4153', '#ffa3ad'], Y = ['#ffd675', '#e3a540', '#fff0c4'], U = ['#c9764a', '#97502d', '#f0a97e'], GLOW = '#ffe1a3', GLOW2 = '#ffc26b';
  let n = 0;
  const r1 = v => Math.round(v * 10) / 10;
  const rr = (x, y, w, h, r) => { r = Math.min(r, w / 2, h / 2); return `M${r1(x + r)} ${r1(y)}h${r1(w - 2 * r)}q${r} 0 ${r} ${r}v${r1(h - 2 * r)}q0 ${r}-${r} ${r}h-${r1(w - 2 * r)}q-${r} 0-${r}-${r}v-${r1(h - 2 * r)}q0-${r} ${r}-${r}z`; };
  const el = (x, y, a, b = a) => `M${r1(x - a)} ${y}a${a} ${b} 0 1 1 ${2 * a} 0a${a} ${b} 0 1 1-${2 * a} 0z`;
  const flat = (d, c, a) => `<path d="${d}" fill="${c}"${a ? ` opacity="${a}"` : ''}/>`;
  const clip = (d, inner) => { const id = 'cc' + (++n); return `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`; };
  const p = (d, c, o = 4) => clip(d, flat(d, c[1]) + `<path d="${d}" transform="translate(${o} -${o})" fill="${c[0]}"/>`);
  const line = (d, col, w = 4) => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const tube = (d, c, w) => line(d, c[1], w) + `<g transform="translate(${r1(w * 0.12)} -${r1(w * 0.12)})">${line(d, c[0], r1(w * 0.64))}</g>`;
  const hi = (d, c, w = 4) => line(d, c[2], w);
  const at = (x, y, s, inner) => `<g transform="translate(${x} ${y}) scale(${s})">${inner}</g>`;
  const turn = (a, x, y, s) => `<g transform="rotate(${a} ${x} ${y})">${s}</g>`;
  const eye = (x, y, s = 1) => `<ellipse cx="${x}" cy="${y}" rx="${r1(3.7 * s)}" ry="${r1(4.7 * s)}" fill="${K}"/><circle cx="${r1(x + 1.3 * s)}" cy="${r1(y - 1.8 * s)}" r="${r1(1.3 * s)}" fill="#fff"/>`;
  const screen = (x, y, w, h, r) => flat(rr(x, y, w, h, r), C[1]) + flat(rr(x, y + 2, w - 2, h - 2, r), C[0]);
  const wheel = (x, y, r) => flat(el(x, y, r), K) + flat(el(x, y, r * 0.45), M[0]);
  const bolt = (mood, x, y, w) => g.boltSVG(mood, { at: [r1(x - w / 2), r1(y - w * 155 / 120), w] });
  const shadow = (x, y, w, c = 'rgba(20,14,40,.28)') => `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${r1(Math.max(3, w * 0.12))}" fill="${c}"/>`;

  /* ---------- robots: Bolt's relatives. Cream screen, brown joints, two tones. x centered, stands on 0. [height, name, line, draw] ---------- */
  const ROBOTS = {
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
    zuzu: [104, 'Zuzu', 'She can fly.', () => `<ellipse cx="0" cy="-2" rx="20" ry="3" fill="#000" opacity=".18"/>` + line('M-10-28V-16M10-28V-16', K, 5) + line('M0-82V-96', K, 5) + p(el(-26, -97, 26, 5), M, 2) + p(el(26, -97, 26, 5), M, 2) + flat(el(0, -97, 5), K)
      + p('M-30-46L-54-60L-50-40z', V, 2) + p(el(0, -54, 34, 28), V, 5) + clip(el(0, -54, 34, 28), flat('M-40-36H40V-28H-40z', N[0])) + hi('M14-76Q25-72 28-62', V, 4) + screen(-15, -72, 42, 28, 11) + eye(-1, -59) + eye(16, -59) + line('M4-50q4 3 8 0', K, 3)],
    toasty: [112, 'Toasty', 'He makes toast.', () => line('M-14-26V-10M14-26V-10', K, 7) + p(rr(-26, -10, 22, 10, 5), K_, 0) + p(rr(6, -10, 22, 10, 5), K_, 0) + turn(-8, -12, -86, p('M-28-72V-100Q-34-112-20-112H-2Q10-112 5-100V-72z', W, 3) + flat('M-23-72V-99Q-27-107-18-107H-4Q4-107 0-99V-72z', '#f4cf96'))
      + tube('M-42-50L-56-40L-50-28M42-52L56-62', K_, 6) + p(rr(-44, -84, 88, 60, 17), M, 6) + hi('M28-78Q37-77 38-68', M, 4) + flat(rr(-34, -86, 56, 7, 3), N[1]) + p(rr(43, -66, 10, 14, 4), R, 2) + screen(-28, -72, 56, 32, 10) + eye(-10, -57) + eye(11, -57) + line('M-6-48q6.500 5 13 0', K, 3)],
    finn: [92, 'Finn', 'He can swim.', () => p('M-46-40L-70-62V-14z', G, 4) + flat(rr(-30, -8, 60, 8, 4), K) + line('M-18-14V-8M18-14V-8', K, 6) + tube('M-4-66V-86H12', M, 8) + flat(el(14, -86, 5), N[1])
      + p('M-52-38Q-46-70 6-70Q58-68 60-38Q56-10 6-10Q-44-10-52-38z', G, 5) + p('M-18-68Q-14-80 2-80Q14-80 16-69z', G, 0) + hi('M32-63Q47-58 51-46', G, 4) + flat(el(28, -40, 23), N[0]) + flat(el(28, -40, 18), C[0]) + eye(22, -42) + eye(37, -42) + line('M26-32q4 3 8 0', K, 3) + p('M-24-34Q-14-40-4-34L-12-16H-26z', N, 2) + line('M-34-54H-20', G[1], 4)],
    boom: [122, 'Boom', 'He is loud!', () => line('M-16-20V-10M16-20V-10', K, 8) + p(rr(-30, -11, 26, 11, 5), K_, 0) + p(rr(6, -11, 26, 11, 5), K_, 0) + tube('M-34-62L-52-50L-58-72M34-62L54-74L48-94', K_, 6) + line('M-58-74L-46-96M48-96L34-108', Y[1], 5)
      + p(rr(-36, -118, 72, 100, 9), R, 5) + hi('M22-112Q30-111 30-103', R, 4) + screen(-25, -108, 50, 28, 8) + eye(-9, -95) + eye(9, -95) + `<ellipse cx="0" cy="-86" rx="5" ry="3" fill="${K}"/>` + flat(el(0, -48, 25), N[1]) + flat(el(1, -49, 19), N[0]) + flat(el(1, -49, 8), M[0])],
    luna: [136, 'Luna', 'She sees far.', () => tube('M-6-56L-36-3M6-56L36-3', N, 7) + tube('M0-56V-3', N, 7) + flat(rr(-44, -5, 16, 5, 2) + rr(28, -5, 16, 5, 2) + rr(-8, -5, 16, 5, 2), K)
      + turn(-24, 0, -90, p(rr(-48, -108, 34, 32, 6), N, 3) + p(rr(-32, -118, 62, 54, 15), V, 5) + p(rr(24, -122, 18, 62, 7), V, 4) + flat(el(6, -91, 21), N[1]) + flat(el(6, -91, 17), C[0]) + `<circle cx="9" cy="-92" r="7.500" fill="${K}"/><circle cx="12" cy="-95" r="2.500" fill="#fff"/>`) + p(el(0, -57, 11), W, 3)]
  };
  const robot = (id, x = 0, y = 0, s = 1) => at(x, y, s, ROBOTS[id][3]());

  /* ---------- mysteries: a lump and nothing else ---------- */
  const LUMP = {
    a: [[-42, 1], [-50, 36], [-34, 66], [-20, 97], [12, 95], [25, 64], [48, 46], [43, 1]], b: [[-45, 1], [-49, 58], [-24, 84], [1, 72], [25, 99], [49, 70], [44, 1]],
    c: [[-40, 1], [-48, 48], [-22, 97], [24, 92], [50, 42], [40, 1]], d: [[-46, 1], [-46, 42], [-16, 56], [2, 96], [36, 93], [50, 40], [44, 1]], e: [[-44, 1], [-50, 40], [-30, 62], [-32, 92], [4, 99], [22, 80], [46, 72], [46, 1]]
  };
  function lump(k, w, h, f = 1) {
    const q = LUMP[k].map(([x, y]) => [x * w / 100 * f, -y * h / 100]), m = q.length, t = 0.19;
    let d = `M${r1(q[0][0])} ${r1(q[0][1])}`;
    for (let i = 0; i < m - 1; i++) { const [a, b, c, e] = [q[(i + m - 1) % m], q[i], q[i + 1], q[(i + 2) % m]]; d += `C${r1(b[0] + (c[0] - a[0]) * t)} ${r1(Math.min(0, b[1] + (c[1] - a[1]) * t))} ${r1(c[0] - (e[0] - b[0]) * t)} ${r1(Math.min(0, c[1] - (e[1] - b[1]) * t))} ${r1(c[0])} ${r1(c[1])}`; }
    return d + 'z';
  }
  const faded = (x, y, k, w, h, f, col = '#fff', a = 0.17) => `<g transform="translate(${x} ${y})">${flat(lump(k, w, h, f), col, a)}</g>`;
  const dotted = (x, y, k, w, h, f, col = '#fff', a = 0.9) => `<g transform="translate(${x} ${y})"><path d="${lump(k, w, h, f)}" fill="none" stroke="${col}" stroke-width="4" stroke-linecap="round" stroke-dasharray="0.1 8.8" opacity="${a}"/></g>`;

  /* ---------- buildings. 0,0 is the ground under the middle ---------- */
  const pane = (x, y, w, h, bar) => flat(rr(x - 3, y - 3, w + 6, h + 6, 3), N[1]) + clip(rr(x, y, w, h, 1.5), flat(rr(x, y, w, h, 0), GLOW) + flat(`M${x} ${y + h}V${y + h * 0.35}L${x + w * 0.7} ${y + h}z`, GLOW2)) + (bar ? line(`M${x + w / 2} ${y}V${y + h}`, N[1], 3) : '');
  const port = (x, y, r) => flat(el(x, y, r + 4), N[1]) + clip(el(x, y, r), flat(el(x, y, r), GLOW) + flat(`M${x - r} ${y + r}V${y - r * 0.2}L${x + r * 0.6} ${y + r}z`, GLOW2));
  /* a gable roof seen a little from the left: the shaded side plane, then the front edge. l,r = eaves, e = eave height, a = ridge */
  const gable = (l, r, e, ax, ay, bx = 16, by = 5) => flat(`M${l} ${e}L${ax} ${ay}L${ax - bx} ${ay - by}L${l - bx} ${e - by}z`, B[1]) + p(`M${l - 3} ${e + 1}L${ax - 4} ${ay - 1}Q${ax} ${ay - 5} ${ax + 4} ${ay - 1}L${r + 3} ${e + 1}L${r - 4} ${e + 9}L${ax} ${ay + 12}L${l + 4} ${e + 9}z`, B, 3) + hi(`M${ax + 9} ${ay + 7}L${r - 7} ${e - 5}`, B, 3);
  const frontWall = (l, r, top, ax, ay) => p(`M${l} 1V${top}L${ax} ${ay}L${r} ${top}V1z`, C, 4);
  const boltDoor = (x, y, w, h) => p(`M${x} ${y}V${y - h + w / 2}Q${x} ${y - h} ${x + w / 2} ${y - h}T${x + w} ${y - h + w / 2}V${y}z`, O, 3) + flat(el(x + w - 6, y - h * 0.42, 2.2), K);

  function b1(day) {
    let s = '';
    if (!day) {
      s += tube('M88-40V-92Q88-100 97-100', M, 9) + p(rr(48, -54, 48, 56, 2), G, 5) + p('M44-62L98-56Q102-55 102-51V-46H44z', B, 3) + pane(62, -36, 22, 16, 1);
      s += p(rr(4, -142, 48, 144, 2), U, 7) + flat('M4-142H12V2H4z', U[1]) + port(30, -112, 7) + port(30, -84, 7);
      s += turn(-38, 28, -154, p(rr(30, -164, 58, 19, 3), N, 4) + p(rr(82, -168, 13, 27, 3), C, 3)) + p('M-4-140A32 33 0 0 1 60-140z', O, 5) + hi('M42-165Q51-159 53-149', O, 4) + p(rr(-8, -143, 72, 9, 3), N, 3) + flat('M22-172h10v28h-10z', N[1]);
      s += boltDoor(17, 2, 27, 48);
    }
    s += flat('M-78-82L-60-78V1L-78-5z', '#cfae83') + frontWall(-60, 10, -78, -25, -124) + gable(-68, 17, -80, -25, -136, 18, 5);
    s += port(-25, -88, 9) + (day ? boltDoor(-20, 1, 24, 44) + pane(-50, -36, 20, 18) : pane(-49, -46, 46, 24, 1)) + flat(rr(-60, -4, 70, 5, 0), W[1]);
    return s;
  }
  function b2(day) {
    const box = (x, y, w, h, c, side = 13) => flat(`M${x - side} ${y - 5}L${x} ${y}V${y + h}L${x - side} ${y + h - 5}z`, c[1]) + p(rr(x, y, w, h, 0), c, 4);
    const beam = (x, y, w) => p(rr(x, y, w, 8, 2), N, 2);
    let s = '', top = -64, l = -46, r = 40;
    if (!day) {
      /* crane on the lab roof */
      s += tube('M58-132V-196', M, 9) + tube('M42-196H112', M, 8) + line('M58-222L108-198M58-222V-196M58-222L44-198', N[0], 3) + line('M100-194V-176', K, 3) + p(rr(86, -176, 28, 20, 6), G, 3) + screen(92, -172, 17, 11, 3) + flat(rr(94, -156, 12, 5, 1), K);
      s += box(-24, -128, 96, 58, G) + clip(rr(-24, -128, 96, 58, 0), '') + flat(rr(-14, -119, 74, 40, 7), N[1]) + clip(rr(-10, -115, 66, 32, 4), flat(rr(-10, -115, 66, 32, 0), GLOW) + flat('M-10-83V-108L30-83z', GLOW2) + flat(rr(6, -104, 13, 24, 4) + el(12.500, -106, 7) + rr(32, -96, 20, 16, 3) + rr(37, -106, 10, 12, 3), N[0]));
      s += beam(-40, -136, 118) + box(-58, -186, 78, 50, V) + pane(-46, -172, 16, 22) + pane(-22, -172, 28, 22, 1) + line('M24-137V-154H52V-137M38-154V-137', K, 3);
      top = -186; l = -58; r = 20;
    }
    s += box(-46, -64, 88, 65, C) + (day ? '' : beam(-62, -72, 110));
    s += flat(rr(-36, -50, 48, 51, 2), N[1]) + clip(rr(-33, -47, 42, 48, 0), flat(rr(-33, -47, 42, 48, 0), GLOW) + flat('M-33 1V-20L-2 1z', GLOW2) + p(rr(-33, -47, 42, 24, 0), O, 0) + line('M-33-40H10M-33-32H10M-33-24H10', O[1], 3)) + port(27, -34, 7);
    const m = (l + r) / 2 - 6;
    s += flat(`M${l - 13} ${top - 5}L${l} ${top}V${top - 6}z`, C[1]) + p(`M${l} ${top + 1}L${m} ${top - 40}L${r} ${top + 1}z`, C, 3) + gable(l - 7, r + 7, top - 2, m, top - 50, 14, 5) + port(m, top - 16, 6);
    if (!day) s += line(`M${m} ${top - 54}V${top - 68}`, K, 4) + flat(`M${m + 2} ${top - 70}l16 5-16 5z`, O[0]);
    return s;
  }
  function b3(day) {
    let s = '';
    const lift = day ? 0 : -112;
    if (!day) {
      const leg = (d, fx, fy, a) => tube(d[0], O, 16) + line(d[1], K, 17) + at(fx, fy, 1, turn(a, 0, 0, flat('M-25-1Q-25-20-6-20H4Q24-20 28-1z', O[1]) + flat('M-20-4Q-19-17-5-17H4Q20-17 23-4z', O[0]) + flat(rr(-28, -5, 59, 8, 4), K)));
      s += leg(['M-26-72L-54-50L-42-18', 'M-55-50L-54-49'], -46, -12, 13) + leg(['M28-72L56-44L40-14', 'M55-45L56-44'], 44, 0, 0);
      s += p('M-64-108H62Q60-62 0-60Q-62-62-64-108z', U, 6) + line('M-56-90Q0-76 55-90', U[1], 4) + port(-28, -88, 10) + port(4, -84, 12) + port(35, -89, 8) + hi('M46-100Q51-99 52-96', U, 4);
      s += p(rr(-74, -116, 146, 10, 3), N, 3) + line('M-72-116V-132H-50M52-116V-132H70V-116M61-132V-116', N[0], 3.500);
      s += tube('M46-120V-184Q46-194 57-194', M, 11) + flat(el(62, -206, 7) + el(74, -214, 9) + el(90, -218, 6), '#fff');
    }
    let h = flat('M-60-54L-44-50V1L-60-4z', '#cfae83') + p('M-44 1V-50L-6-92L38-50V1z', C, 4) + gable(-52, 46, -52, -6, -102, 16, 5) + port(-6, -62, 9);
    h += boltDoor(10, 1, 20, 38) + pane(-34, -34, 30, 18, 1);
    s += `<g transform="translate(0 ${lift})">${h}</g>`;
    if (!day) s += line('M14-104V-34M27-104V-34', W[0], 3) + line('M14-92H27M14-78H27M14-64H27M14-50H27M14-36H27', W[0], 3);
    return s;
  }
  const BUILD = [b1, b2, b3];

  /* ---------- the hill, 390 x 280 ---------- */
  function hill(i) {
    let s = flat('M0 0H390V280H0z', '#cfe0ff');
    s += `<ellipse cx="195" cy="332" rx="284" ry="116" fill="#8fa0ff"/><ellipse cx="195" cy="332" rx="280" ry="110" fill="#2d48d2"/>`;
    const HS = '#1f34a3', PATH = '#5a70e6';
    if (i === 1) {
      s += flat('M298 253H270Q262 266 226 268L192 272V262Q226 260 240 253z', PATH) + `<ellipse cx="262" cy="253" rx="92" ry="8" fill="${HS}"/>` + at(274, 252, 1, b1())
        + `<ellipse cx="160" cy="274" rx="44" ry="5" fill="${HS}"/>` + p('M134 274V252A29 28 0 0 1 192 252V274z', N, 5) + clip('M141 274V253A22 21 0 0 1 185 253V274z', flat('M134 220H194V276H134z', GLOW) + flat('M134 276V244L172 276z', GLOW2) + line('M155 232V276M170 232V276M155 246H170M155 258H170M155 270H170', W[1], 3.500)) + p('M138 274V232Q120 236 120 256V278z', O, 3) + line('M127 254V262', K, 3);
    } else if (i === 2) s += `<ellipse cx="258" cy="252" rx="76" ry="9" fill="${HS}"/>` + at(268, 252, 0.95, b2()) + flat('M234 254H280Q276 268 240 282H176Q230 268 234 254z', PATH);
    else s += `<ellipse cx="230" cy="251" rx="42" ry="7" fill="${HS}"/><ellipse cx="318" cy="253" rx="42" ry="7" fill="${HS}"/>` + at(278, 252, 1, b3());
    return s + `<g style="--bShadow:${HS}">${bolt(['happy', 'wave', 'happy'][i - 1], i === 1 ? 74 : 84, i === 1 ? 242 : 246, i === 1 ? 134 : 142)}</g>`;
  }

  /* ---------- rooms, 390 x 360 ---------- */
  const KIND = ['a', 'b', 'd', 'c', 'e'];
  /* 1. shelves cut into the rock, going on along the tunnel */
  function r1_() {
    let s = flat('M0 0H390V360H0z', '#1f4a55') + flat('M0 0H390V20Q340 10 290 18T180 14T80 20T0 14z', '#16373f') + flat('M0 246H390V360H0z', '#3d7078') + flat('M0 240H390V248H0z', '#16373f') + line('M40 286H150M230 306H340M20 336H90M250 346H370', '#33626a', 4);
    const cell = (x, y, who, i, tone) => { const d = `M${x - 40} ${y}V${y - 62}Q${x - 40} ${y - 88} ${x} ${y - 88}T${x + 40} ${y - 62}V${y}z`; return flat(d, who ? '#f2c98c' : '#143139') + (who ? clip(d, flat(`M${x - 40} ${y}V${y - 40}L${x + 30} ${y}z`, '#e0a862')) + robot(who, x + (who === 'digby' ? -5 : -7), y, who === 'digby' ? 0.62 : 0.66) : faded(x, y, KIND[i % 5], 58 + (i * 7) % 12, 58 + (i * 11) % 16, i % 2 ? 1 : -1)) + flat(rr(x - 9, y + 4, 18, 4, 2), tone); };
    [[118, 0, S[0]], [226, 5, R[0]]].forEach(([y, k, tone]) => {
      s += p(rr(-10, y, 410, 12, 0), W, 4);
      [18, 108, 198, 288, 378].forEach((x, i) => { s += cell(x, y, { 1: 'pogo', 8: 'digby' }[k + i], k + i + (k ? 1 : 0), tone); });
    });
    /* the sliding ladder */
    s += line('M-4 26H394', M[1], 5) + tube('M144 26V244M163 26V244', M, 6) + line('M146 60H162M146 92H162M146 124H162M146 156H162M146 188H162M146 220H162', M[0], 5);
    /* bench, with one thing still to buy beside it */
    s += faded(146, 330, 'c', 84, 74, 1) + shadow(62, 346, 58) + line('M20 296V344M106 296V344', N[1], 9) + p(rr(6, 284, 114, 14, 3), W, 4) + tube('M24 284L16 252L40 232', M, 6) + turn(30, 44, 232, p('M34 226H56L64 246H26z', O, 3)) + flat('M40 252L66 284H16z', Y[2], 0.22)
      + p(rr(66, 262, 38, 22, 7), R, 3) + screen(73, 266, 23, 13, 4) + line('M58 280H50', M[0], 5);
    return s + shadow(320, 350, 54) + robot('mo', 320, 350, 0.78) + `<g style="--bShadow:rgba(10,20,30,.35)">${bolt('goodsport', 200, 352, 112)}</g>`;
  }
  /* 2. a rack that runs up through every floor of the tower */
  function r2_() {
    let s = flat('M0 0H390V360H0z', '#e8cda3') + flat('M0 292H390V360H0z', '#bd8453') + flat('M0 284H390V293H0z', '#d3b182') + line('M0 326H390M70 294V326M150 326V360', '#a87043', 3.500);
    /* window: we are high up */
s += p(rr(12, 26, 92, 118, 4), N, 4) + clip(rr(20, 34, 76, 102, 2), flat('M20 30H100V140H20z', '#a9cdfb') + flat(el(40, 76, 9) + el(53, 71, 13) + el(66, 78, 9) + rr(32, 76, 42, 11, 5), '#fff') + `<ellipse cx="70" cy="172" rx="100" ry="56" fill="${B[0]}"/>`) + line('M58 34V136', N[0], 5) + p(rr(6, 140, 104, 10, 3), W, 3) + dotted(147, 128, 'd', 58, 84, 1, K, 0.65);
    /* the rack */
    const X = [240, 336], Y0 = [66, 166, 266, 370];
    s += flat('M190 0H386V360H190z', '#2742bf') + line('M190 24H386M190 74H386M190 124H386M190 174H386M190 224H386M190 274H386M190 324H386M214 0V360M264 0V360M312 0V360M360 0V360', '#3a56d6', 2);
    let k = 0;
    for (const y of Y0) { for (const x of X) { const who = { 2: 'zuzu', 5: 'toasty' }[k]; if (who) s += flat(rr(x - 44, y - 90, 88, 90, 0), '#f7e2bd') + robot(who, x, y, 0.72); else s += dotted(x, y - 5, KIND[(k * 2 + 1) % 5], 60 + (k * 5) % 12, 62 + (k * 7) % 14, k % 2 ? 1 : -1); k++; } s += p(rr(186, y, 204, 10, 2), W, 3); }
    s += p(rr(184, -6, 11, 372, 2), N, 3) + p(rr(283, -6, 10, 372, 2), N, 3) + p(rr(381, -6, 11, 372, 2), N, 3);
    return s + shadow(148, 348, 32) + robot('stretch', 146, 348, 0.88) + `<g style="--bShadow:rgba(74,42,23,.3)">${bolt('ready', 60, 350, 112)}</g>`;
  }
  /* 3. a belt that carries the crew round the inside of the walking house */
  function r3_() {
    let s = flat('M0 0H390V360H0z', '#46315f') + line('M-20 380Q-10 120 60-20M130 380V-10M260 380V-10M410 380Q400 120 330-20', '#543d70', 14) + flat('M0 288H390V360H0z', '#6d5488') + flat('M0 280H390V290H0z', '#33224a') + line('M0 322H390M110 290V322M240 322V360M330 290V322', '#5e4678', 3.500);
    const gear = (x, y, r) => { let d = ''; for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 + 0.2; d += `M${r1(x + r * 0.7 * Math.cos(a))} ${r1(y + r * 0.7 * Math.sin(a))}L${r1(x + (r + 3) * Math.cos(a))} ${r1(y + (r + 3) * Math.sin(a))}`; } return line(d, U[1], 13) + p(el(x, y, r - 3), U, 5) + flat(el(x, y, r * 0.42), '#33224a') + flat(el(x, y, r * 0.18), U[0]); };
    /* the belt: along the top, round the gear, back underneath */
    s += line('M400 118H32A52 52 0 0 0 32 222H400', '#24163a', 14) + `<path d="M400 118H32A52 52 0 0 0 32 222H400" fill="none" stroke="${M[1]}" stroke-width="6" stroke-dasharray="10 7"/>` + gear(30, 170, 32);
    const cell = (x, y, who, i) => { const d = rr(x - 41, y - 92, 82, 88, 9); return p(rr(x - 46, y - 97, 92, 98, 12), who ? U : N, 4) + flat(d, who ? '#ffdf9f' : '#2a1b40') + (who ? clip(d, flat(`M${x - 41} ${y - 4}V${y - 50}L${x + 30} ${y - 4}z`, '#f7bd6c')) + robot(who, x + (who === 'finn' ? 4 : 0), y - 6, who === 'finn' ? 0.6 : 0.58) : faded(x, y - 6, KIND[(i * 3) % 5], 56 + (i * 5) % 12, 58 + (i * 7) % 16, i % 2 ? 1 : -1)); };
    [[116, 118], [212, 118], [308, 118], [404, 118], [116, 222], [212, 222], [308, 222], [404, 222]].forEach(([x, y], i) => { s += cell(x, y, { 0: 'finn', 6: 'luna' }[i], i); });
    /* the round window and the wheel that steers the house */
    s += p(el(48, 286, 45), U, 5) + clip(el(48, 286, 35), flat('M0 240H100V330H0z', '#a9cdfb') + flat(el(34, 276, 8) + el(46, 272, 11) + rr(28, 274, 32, 10, 5), '#fff') + `<ellipse cx="66" cy="330" rx="60" ry="32" fill="${B[0]}"/><ellipse cx="14" cy="334" rx="40" ry="28" fill="${G[0]}"/>`);
    s += faded(238, 332, 'e', 78, 74, -1);
    return s + shadow(322, 350, 38) + robot('boom', 322, 350, 0.98) + `<g style="--bShadow:rgba(20,10,30,.4)">${bolt('goodsport', 142, 352, 112)}</g>`;
  }
  const ROOM = [r1_, r2_, r3_];

  const SET = [['digby', 'pogo', 'mo'], ['stretch', 'zuzu', 'toasty'], ['finn', 'boom', 'luna']];
  const NAME = ['The Secret Lab', 'The Tall Workshop', 'The Walking House'], TINT = ['#e3efec', '#f8ead2', '#ece3f5'];
  const F = 'font-family="Lexend,system-ui,sans-serif"';
  function strip(i) {
    let s = flat('M0 0H390V150H0z', TINT[i - 1]);
    SET[i - 1].forEach((id, k) => { const [h, name, says] = ROBOTS[id], x = 65 + k * 130, sc = Math.min(0.8, 88 / h); s += shadow(x, 98, 32, 'rgba(74,42,23,.18)') + robot(id, x + ({ digby: -6, finn: 5 }[id] || 0), 98, sc) + `<text x="${x}" y="122" text-anchor="middle" ${F} font-weight="600" font-size="17" fill="#211f1b">${name}</text><text x="${x}" y="140" text-anchor="middle" ${F} font-size="14" fill="#4c463d">${says}</text>`; });
    return s;
  }
  function picture(i) {
    const part = (y, h, inner) => `<svg x="0" y="${y}" width="390" height="${h}" viewBox="0 0 390 ${h}">${inner}</svg>`;
    return `<svg class="concept" viewBox="0 0 390 850" width="390" height="850">` + part(0, 60, flat('M0 0H390V60H0z', '#fffaf0') + flat(el(34, 30, 17), K) + `<text x="34" y="37" text-anchor="middle" ${F} font-weight="600" font-size="20" fill="#fffaf0">${i}</text><text x="62" y="38" ${F} font-weight="600" font-size="22" fill="#211f1b">${NAME[i - 1]}</text><text x="322" y="35" text-anchor="end" ${F} font-size="13" fill="#4c463d">day 1</text>` + at(357, 51, i === 1 ? 0.31 : 0.35, BUILD[i - 1](true)))
      + part(60, 280, hill(i)) + part(340, 360, ROOM[i - 1]()) + part(700, 150, strip(i)) + '</svg>';
  }
  g.CONCEPTS = { picture, hill, building: (i, day) => BUILD[i - 1](day), room: i => ROOM[i - 1](), robot, ROBOTS, SET, NAME };
})(typeof window !== 'undefined' ? window : globalThis);
