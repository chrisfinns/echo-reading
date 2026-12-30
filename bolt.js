/* Bolt, the robot reader. Flat shapes with two-tone shading (a darker band on the shadow side,
   a small glint on the lit side), lit from the top right. One construction, many moods.
   boltSVG(mood, {head:true})  head only: top bar, race lanes
   boltSVG(mood)               full body: splashes
   boltSVG(mood, {at:[x,y,w]}) full body placed inside a scene
   BOLT_SCENES.*               the splash pictures (340 x 236); all words stay in the page
   Colours are CSS variables, so dark mode needs no second file:
   --bLit --bShade --bHi (orange), --bFace --bFaceShade (screen), --bInk (brown),
   --you --youShade --youText (the reader's blue), --bShadow (floor) */
(function (g) {
  const O = 'var(--bLit)', OS = 'var(--bShade)', OH = 'var(--bHi)', F = 'var(--bFace)', FS = 'var(--bFaceShade)',
    K = 'var(--bInk)', B = 'var(--you)', BS = 'var(--youShade)', SH = 'var(--bShadow)';
  const r = n => Math.round(n * 10) / 10;
  const P = (x, y) => `${r(x)} ${r(y)}`;
  const line = w => `fill="none" stroke="${K}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`;

  /* faces, on the screen (x 30-88, y 27-66) */
  const eyeDot = (x, y, s = 1) => `<ellipse cx="${x}" cy="${y}" rx="${r(4.2 * s)}" ry="${r(5.3 * s)}" fill="${K}"/><circle cx="${r(x + 1.5 * s)}" cy="${r(y - 2 * s)}" r="${r(1.4 * s)}" fill="${F}"/>`;
  const eyeArc = (x, y) => `<path d="M${x - 6} ${y + 2.5}q6-9.5 12 0" ${line(3.8)}/>`;
  const eyeRing = (x, y) => `<circle cx="${x}" cy="${y}" r="5" ${line(3.2)}/>`;
  const wink = (x, y) => `<path d="M${x - 5} ${y - 4.5}l9.5 4.5-9.5 4.5" ${line(3.6)}/>`;
  const mouthOpen = (cx, cy, w) => `<path d="M${cx - w} ${cy}h${2 * w}q-1 ${r(w * 1.1)} -${w} ${r(w * 1.1)}t-${w} -${r(w * 1.1)}z" fill="${K}"/><ellipse cx="${cx}" cy="${r(cy + w * 0.78)}" rx="${r(w * 0.5)}" ry="${r(w * 0.27)}" fill="${O}"/>`;
  const FACES = {
    ready:     () => eyeDot(48, 43) + eyeDot(71, 43) + `<path d="M53 54q6.5 5.5 13 0" ${line(3.4)}/>`,
    listening: () => eyeDot(49, 42, 1.1) + eyeDot(72, 42, 1.1) + `<ellipse cx="60.5" cy="55.5" rx="3" ry="2.6" fill="${K}"/>`,
    thinking:  () => eyeDot(51, 40) + eyeDot(74, 40) + `<path d="M54 56.5l12-2.6" ${line(3.4)}/>`,
    happy:     () => eyeArc(47, 43) + eyeArc(71, 43) + mouthOpen(59.5, 50.5, 9),
    goodsport: () => wink(46, 43) + eyeArc(71, 43) + `<path d="M50.5 53q9 8 18 0" ${line(3.6)}/>`,
    surprised: () => eyeRing(48, 42) + eyeRing(71, 42) + `<ellipse cx="59.5" cy="56.5" rx="4" ry="4.8" fill="${K}"/>`,
    rest:      () => `<path d="M42 44h11M66 44h11" ${line(3.6)}/><path d="M54 55q5.5 3.5 11 0" ${line(3.2)}/>`,
    /* downloading: eyes on the bar, and the bar fills with --p (0 to 1) */
    loading:   () => eyeDot(48, 39.5, 0.9) + eyeDot(71, 39.5, 0.9) + `<rect x="39.5" y="50" width="40" height="8" rx="2" fill="${FS}"/><rect class="lbar" x="39.5" y="50" width="40" height="8" rx="2" fill="${B}"/>`
  };

  function head(mood, tilt = 0, small = false) {
    const face = (FACES[mood] || FACES.ready)();
    return `<g class="head" transform="rotate(${tilt} 60 46)">
<g class="antenna"><path d="M60 19V8" stroke="${K}" stroke-width="4" stroke-linecap="round"/><circle cx="60" cy="6" r="6.5" fill="${OS}"/><circle cx="61" cy="5" r="5.3" fill="${O}"/><circle cx="62.6" cy="3.3" r="1.6" fill="${OH}"/></g>
<g class="ears"><rect x="13.5" y="33" width="13" height="27" rx="6" fill="${OS}"/><rect x="16" y="37" width="8" height="19" rx="4" fill="${K}"/><rect x="93.5" y="33" width="13" height="27" rx="6" fill="${OS}"/><rect x="96" y="37" width="8" height="19" rx="4" fill="${K}"/></g>
<rect x="22" y="18" width="76" height="56" rx="16" fill="${OS}"/><rect x="25" y="18" width="73" height="52" rx="15" fill="${O}"/>
<path d="M81 21.8Q93.5 21.6 94.3 31" fill="none" stroke="${OH}" stroke-width="3" stroke-linecap="round"/>
<rect x="30" y="25" width="60" height="41" rx="11" fill="${FS}"/><rect x="30" y="27" width="58" height="39" rx="10.5" fill="${F}"/>
<g class="face"${small ? ' transform="translate(59.5 46) scale(1.12) translate(-59.5 -46)"' : ''}>${face}</g></g>`;
  }

  /* a star with a shaded edge; used as a prop and in the scenes */
  function starPath(cx, cy, R) {
    let d = '';
    for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? R * 0.47 : R; d += (i ? 'L' : 'M') + P(cx + rr * Math.cos(a), cy + rr * Math.sin(a)); }
    return d + 'z';
  }
  function star(cx, cy, R, fill = B, shade = BS, cls = 'star') {
    return `<g class="${cls}"><path d="${starPath(cx, cy, R)}" fill="${shade}" stroke="${shade}" stroke-width="${r(R * 0.2)}" stroke-linejoin="round"/><path d="${starPath(cx + R * 0.07, cy - R * 0.08, R * 0.88)}" fill="${fill}" stroke="${fill}" stroke-width="${r(R * 0.15)}" stroke-linejoin="round"/></g>`;
  }

  /* an arm: shoulder S, elbow M, hand H. hand kinds: fist, thumb, open, star */
  function arm(S, M, H, kind = 'fist', side = 1) {
    const u = (a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1; return [dx / L, dy / L]; };
    const at = (p, d, k) => [p[0] + d[0] * k, p[1] + d[1] * k];
    const d1 = u(S, M), d2 = u(M, H), path = `M${P(...S)}L${P(...M)}L${P(...H)}`;
    const band = (a, b) => `<path d="M${P(...a)}L${P(...b)}" stroke="${K}" stroke-width="12.8"/>`;
    let s = `<path d="${path}" fill="none" stroke="${OS}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>
<path d="${path}" transform="translate(1.2 -1.2)" fill="none" stroke="${O}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>`;
    s += band(at(S, d1, 0.5), at(S, d1, 4.5)) + band(M, at(M, d2, 3.6)) + band(at(H, d2, -9.5), at(H, d2, -5.5));
    const [x, y] = H;
    s += `<circle cx="${x}" cy="${y}" r="8.4" fill="${OS}"/><circle cx="${r(x + 0.8)}" cy="${r(y - 0.8)}" r="7.2" fill="${O}"/>`;
    if (kind === 'fist') s += `<path d="M${P(x - 3.4 * side, y - 2.4)}q${r(2.2 * side)}-2.4 ${r(4.4 * side)} 0M${P(x - 3.4 * side, y + 1.6)}q${r(2.2 * side)}-2.4 ${r(4.4 * side)} 0" fill="none" stroke="${OS}" stroke-width="1.6" stroke-linecap="round"/>`;
    if (kind === 'thumb') s += `<rect x="${r(x - 5.2)}" y="${r(y - 17.5)}" width="8.4" height="15" rx="4.2" fill="${OS}"/><rect x="${r(x - 3.6)}" y="${r(y - 17.5)}" width="6.8" height="13.5" rx="3.4" fill="${O}"/><path d="M${P(x - 4.6, y - 0.6)}h9.6M${P(x - 4.2, y + 3.4)}h8.4" stroke="${OS}" stroke-width="1.6" stroke-linecap="round"/>`;
    if (kind === 'star') s += star(x + 3, y - 17, 15);
    return `<g class="arm">${s}</g>`;
  }

  /* a leg from the hip, turned by a degrees, toe pointing left (-1) or right (1) */
  function leg(hx, hy, a = 0, toe = 1) {
    return `<g class="leg" transform="translate(${hx} ${hy}) rotate(${a})"><rect x="-7.5" y="-2" width="15" height="7" rx="2" fill="${K}"/>
<rect x="-6.5" y="4" width="13" height="12" fill="${OS}"/><rect x="-4" y="4" width="10.5" height="12" fill="${O}"/>
<g transform="scale(${toe} 1)"><path d="M-9 30V24q0-9 9-9h2q10 0 12 15z" fill="${OS}"/><path d="M-6 27.5V23.5q0-6.5 7-6.5h1q8 0 9.8 10.5z" fill="${O}"/><rect x="-10" y="27" width="25" height="5.5" rx="2.75" fill="${K}"/></g></g>`;
  }

  const L0 = [37, 86], R0 = [83, 86], STAND = [[50, 114, 0, -1], [70, 114, 0, 1]];
  const POSES = {
    ready:     { arms: [[L0, [29, 97], [31, 108], 'fist', -1], [R0, [91, 97], [89, 108], 'fist', 1]], legs: STAND },
    wave:      { tilt: 3, head: 5, arms: [[L0, [29, 97], [31, 108], 'fist', -1], [R0, [101, 84], [108, 60], 'open', 1]], legs: STAND },
    listening: { tilt: -6, arms: [[L0, [29, 97], [31, 108], 'fist', -1], [R0, [99, 84], [104, 62], 'open', 1]], legs: STAND },
    thinking:  { arms: [[L0, [29, 97], [31, 108], 'fist', -1], [R0, [96, 100], [79, 78], 'fist', 1]], legs: STAND, extra: 'q' },
    happy:     { lift: 6, tilt: -4, head: -7, arms: [[L0, [24, 80], [19, 62], 'fist', -1], [R0, [96, 80], [101, 62], 'fist', 1]], legs: [[50, 114, 12, -1], [70, 114, -22, 1]] },
    star:      { lift: 6, tilt: -4, head: -7, arms: [[L0, [24, 80], [19, 62], 'fist', -1], [R0, [100, 76], [109, 56], 'star', 1]], legs: [[50, 114, 12, -1], [70, 114, -22, 1]] },
    goodsport: { arms: [[L0, [29, 97], [31, 108], 'fist', -1], [R0, [98, 97], [99, 79], 'thumb', 1]], legs: STAND },
    surprised: { arms: [[L0, [25, 93], [26, 76], 'open', -1], [R0, [95, 93], [94, 76], 'open', 1]], legs: STAND },
    rest:      { arms: [[L0, [29, 97], [31, 108], 'fist', -1], [R0, [91, 97], [89, 108], 'fist', 1]], legs: STAND }
  };

  function boltSVG(mood = 'ready', o = {}) {
    if (o.at) { const [x, y, w] = o.at; return boltSVG(mood).replace('<svg ', `<svg x="${x}" y="${y}" width="${w}" height="${r(w * 158 / 120)}" overflow="visible" `); }
    const face = mood === 'star' ? 'happy' : mood;
    if (o.head) return `<svg class="bolt-h ${mood}" viewBox="11 -2 98 78" aria-hidden="true">${head(face, 0, true)}</svg>`;
    const p = POSES[mood] || POSES.ready, lift = p.lift || 0;
    const arms = p.arms.map(a => arm(...a));
    const q = p.extra === 'q' ? `<g class="mark"><path d="M102 13q0-7 7-7t7 6.5q0 4-4.5 5.5t-3 6" fill="none" stroke="${B}" stroke-width="3.6" stroke-linecap="round"/><circle cx="108.6" cy="30" r="2.3" fill="${B}"/></g>` : '';
    const body = `<g class="body"><rect x="48" y="71" width="24" height="9" rx="2" fill="${K}"/><rect x="35" y="77" width="50" height="41" rx="12" fill="${OS}"/><rect x="38" y="77" width="47" height="37" rx="11" fill="${O}"/>
<circle cx="61.5" cy="96" r="11.5" fill="${FS}"/><circle cx="62.3" cy="95.2" r="10.4" fill="${F}"/><path d="M71.5 80.6Q80.5 80.8 81.6 88" fill="none" stroke="${OH}" stroke-width="2.6" stroke-linecap="round"/></g>`;
    return `<svg class="bolt-f ${mood}" viewBox="0 -8 120 158" overflow="visible" aria-hidden="true">
<ellipse cx="60" cy="147" rx="${lift ? 22 : 30}" ry="3.6" fill="${SH}"/>
<g class="fig"><g class="bolt" transform="translate(0 ${-lift}) rotate(${p.tilt || 0} 60 140)">
<g class="legs">${p.legs.map(l => leg(...l)).join('')}</g><g class="arms-back">${arms[0]}</g>${body}${head(face, p.head || 0)}<g class="arms">${arms[1]}</g></g></g>${q}</svg>`;
  }

  /* ---------- props and scenes ---------- */
  function rays(cx, cy, R, n, col = B, len = 12, from = -150, to = -30) {
    let s = '';
    for (let i = 0; i < n; i++) { const a = (from + (to - from) * i / Math.max(1, n - 1)) * Math.PI / 180; s += `<path class="ray" d="M${P(cx + R * Math.cos(a), cy + R * Math.sin(a))}L${P(cx + (R + len) * Math.cos(a), cy + (R + len) * Math.sin(a))}" stroke="${col}" stroke-width="5" stroke-linecap="round"/>`; }
    return s;
  }
  function trophy(cx, cy, s = 1) {
    const cup = (fill, dx, dy, k) => `<g transform="translate(${r(cx + dx)} ${r(cy + dy)}) scale(${r(s * k * 100) / 100})"><path d="M-22-28H22V-14Q22 8 0 8Q-22 8-22-14Z" fill="${fill}"/><rect x="-5.5" y="6" width="11" height="12" fill="${fill}"/><rect x="-17" y="17" width="34" height="10" rx="2" fill="${fill}"/></g>`;
    return `<g class="trophy"><path d="M${P(cx - 21 * s, cy - 22 * s)}H${r(cx - 29 * s)}Q${P(cx - 37 * s, cy - 22 * s)} ${P(cx - 34 * s, cy - 11 * s)}Q${P(cx - 31 * s, cy - 2 * s)} ${P(cx - 18 * s, cy - 2 * s)}M${P(cx + 21 * s, cy - 22 * s)}H${r(cx + 29 * s)}Q${P(cx + 37 * s, cy - 22 * s)} ${P(cx + 34 * s, cy - 11 * s)}Q${P(cx + 31 * s, cy + -2 * s)} ${P(cx + 18 * s, cy - 2 * s)}" fill="none" stroke="${BS}" stroke-width="${r(5.5 * s)}" stroke-linecap="round"/>
${cup(BS, 0, 0, 1)}${cup(B, 1.4 * s, -1.6 * s, 0.93)}<path d="M${P(cx - 14 * s, cy - 21 * s)}V${r(cy - 12 * s)}Q${P(cx - 14 * s, cy - 3 * s)} ${P(cx - 7 * s, cy + 0 * s)}" fill="none" stroke="var(--youSoft)" stroke-width="${r(3 * s)}" stroke-linecap="round" opacity=".55"/>
${star(cx + 1 * s, cy - 12 * s, 8.5 * s, 'var(--bg)', 'var(--bg)', 'cut')}</g>`;
  }
  const CF = [[30, 44, 20], [62, 16, -30], [150, 10, -15], [174, 42, 35], [214, 14, -40], [258, 30, 15], [300, 12, -25], [326, 54, 30], [40, 98, 60], [18, 142, 25], [318, 128, -20], [160, 84, -45]];
  function confetti(cols) {
    return CF.map((c, i) => `<g transform="rotate(${c[2]} ${c[0] + 4} ${c[1] + 6})"><rect class="cf" style="--d:${(i % 6) * 40}ms" x="${c[0]}" y="${c[1]}" width="${i % 3 ? 8 : 6.5}" height="${i % 3 ? 14 : 11}" rx="1.5" fill="${cols[i % cols.length]}"/></g>`).join('');
  }
  const ground = (fill, fill2) => fill2
    ? `<path d="M-10 236Q170 176 350 236Z" fill="${fill}"/><path d="M170 206Q260 206 350 236H170Z" fill="${fill2}"/>`
    : `<path d="M-10 236Q170 176 350 236Z" fill="${fill}"/>`;
  const you = (cx, cy, R, ch) => `<g class="you"><circle cx="${cx}" cy="${cy}" r="${R}" fill="${BS}"/><circle cx="${r(cx + R * 0.05)}" cy="${r(cy - R * 0.06)}" r="${r(R * 0.93)}" fill="${B}"/><text x="${r(cx + R * 0.05)}" y="${r(cy + R * 0.3)}" text-anchor="middle" font-family="Lexend,system-ui,sans-serif" font-weight="600" font-size="${r(R * 0.98)}" fill="var(--youText)">${ch}</text></g>`;
  const wrap = (cls, inner) => `<svg class="scene ${cls}" viewBox="0 0 340 236" aria-hidden="true">${inner}</svg>`;
  const LO = 'var(--bLit)';

  const SCENES = {
    roundWon: ch => wrap('roundWon', ground(B) + confetti([B, LO]) + `<g class="pop">${star(110, 52, 15)}${rays(110, 52, 23, 4, B, 9, -165, -15)}</g>` + you(110, 140, 44, ch) + boltSVG('goodsport', { at: [182, 42, 140] })),
    matchWon: ch => wrap('matchWon', ground(B) + confetti([B, LO, B]) + `<g class="pop">${trophy(108, 64, 1.15)}${rays(108, 52, 50, 4, B, 10, -160, -20)}</g>` + you(108, 158, 38, ch) + boltSVG('goodsport', { at: [182, 42, 140] })),
    matchLost: ch => wrap('matchLost', ground(LO) + confetti([LO, B, LO]) + `<g class="pop">${star(104, 88, 12)}</g>` + you(104, 150, 38, ch) + boltSVG('star', { at: [168, 26, 154] })),
    matchTie: ch => wrap('matchTie', ground(B, LO) + confetti([B, LO]) + `<g class="pop">${star(100, 76, 12)}${star(286, 30, 12, LO, 'var(--bShade)')}</g>` + you(100, 144, 42, ch) + boltSVG('surprised', { at: [184, 42, 140] })),
    newBest: score => {
      const cx = 170, cy = 112, burst = (R1, R2, dx, dy) => { let d = ''; for (let i = 0; i < 24; i++) { const a = -Math.PI / 2 + i * Math.PI / 12, rr = i % 2 ? R2 : R1; d += (i ? 'L' : 'M') + P(cx + dx + rr * Math.cos(a), cy + dy + rr * Math.sin(a)); } return d + 'z'; };
      return wrap('newBest', confetti([B, B, LO]) + `<g class="pop"><path d="${burst(80, 67, 0, 0)}" fill="${BS}" stroke="${BS}" stroke-width="6" stroke-linejoin="round"/><path d="${burst(75, 63, 2, -2)}" fill="${B}" stroke="${B}" stroke-width="5" stroke-linejoin="round"/>
<circle cx="${cx + 1}" cy="${cy - 1}" r="53" fill="var(--bg)"/><text x="${cx + 1}" y="${cy + 17}" text-anchor="middle" font-family="Lexend,system-ui,sans-serif" font-weight="600" font-size="50" fill="${B}">${score}</text></g>` + rays(cx, cy, 98, 6, B, 12, -160, -20));
    }
  };

  g.boltSVG = boltSVG;
  g.BOLT_SCENES = SCENES;
  g.BOLT_MOODS = Object.keys(FACES);
})(typeof window !== 'undefined' ? window : globalThis);
