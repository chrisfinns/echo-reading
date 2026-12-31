/* node robots-sheet.js   puts robots.js into secret-lab.js (in memory only) and makes robots30.png and
   robots30-shadows.png, then prints checks. Needs playwright. Never writes to the main folder */
const fs = require('fs'), D = __dirname + '/', ROOT = D + '../../../', { chromium } = require('playwright');
let art = fs.readFileSync(D + 'secret-lab.js', 'utf8');
const a = art.indexOf('  /* ---------- robots:'), b = art.indexOf('  const drawn =');
art = art.slice(0, a) + fs.readFileSync(D + 'robots.js', 'utf8') + art.slice(b).replace('g.LAB = {', 'g.LAB = { TIERS, inBox, clip, flat, legendLight,');
const coin = fs.readFileSync(ROOT + 'house.js', 'utf8').match(/const COIN = '(.*)';/)[1], css = fs.readFileSync(ROOT + 'index.html', 'utf8').match(/:root\{[^}]*\}/)[0];
(async () => {
  const browser = await chromium.launch(), p = await browser.newPage({ viewport: { width: 800, height: 1000 }, deviceScaleFactor: 2 }); p.on('pageerror', e => { console.log('ERR', e.message); process.exitCode = 1; });
  await p.setContent(`<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Lexend:wght@400;600&display=swap"><style>${css}
    body{margin:0;background:#1f4a55;color:#fff;font:600 17px/1.2 Lexend,sans-serif}section{padding:0 25px 22px}header{padding:24px 25px 4px;font-size:30px}h2{display:flex;align-items:center;gap:12px;font-size:25px;margin:0;padding:16px 0 12px}
    h2 i{font-style:normal;display:inline-flex;align-items:center;gap:7px;padding:5px 16px 5px 8px;border-radius:99px;font-size:19px}.hcoin{width:24px;height:24px;flex:none;display:block}
    .row{display:flex;flex-wrap:wrap}.bay{width:150px;text-align:center;margin-bottom:12px}.bay>svg{display:block;width:150px}.cap{padding:9px 0 11px}.cap b{display:block;font-size:18px}.cap span{display:inline-flex;align-items:center;gap:6px;font-size:20px;color:#ffe08a}.cap b+span{margin-top:5px}</style><main></main>`);
  await p.addScriptTag({ path: ROOT + 'bolt.js' }); await p.addScriptTag({ content: art }); await p.evaluate(() => document.fonts.ready);
  for (const state of ['built', 'shadow']) {
    await p.evaluate(([state, coin]) => {
      const L = LAB, STRIP = ['#854a25', '#2437b8', '#6a3fb5', '#8a5406'], lit = state === 'built', d = 'M9 160V62Q9 8 75 8T141 62V160z';
      const bay = q => '<svg viewBox="0 0 150 167">' + L.flat('M0 0H150V160H0z', '#1f4a55') + L.flat('M3 160V62Q3 2 75 2T147 62V160z', '#183d47') + L.flat(d, lit ? '#f4cd92' : '#112c33') + (lit ? L.clip(d, L.flat('M9 160V84L120 160z', '#e6b06c')) : '') + (q.tier === 'legend' ? L.legendLight(d, lit) : '') + L.inBox(q.id, state) + L.flat('M0 160H150V167H0z', '#d99b67') + '</svg>';
      document.querySelector('main').innerHTML = `<header>${lit ? 'Bolt’s 30 robots' : 'Before they are built'}</header>` + L.TIERS.map((t, i) => `<section><h2>${t.name}<i style="background:${STRIP[i]}">${coin}${t.price.toLocaleString('en')}</i></h2><div class="row">${L.ROBOTS.filter(q => q.tier === t.id).map(q => `<div class="bay">${bay(q)}<div class="cap" style="background:${STRIP[i]}">${lit ? `<b>${q.name}</b>` : ''}<span>${coin}${q.price.toLocaleString('en')}</span></div></div>`).join('')}</div></section>`).join('');
    }, [state, coin]);
    await p.waitForTimeout(300); await p.screenshot({ path: D + (state === 'built' ? 'robots30.png' : 'robots30-shadows.png'), fullPage: true });
  }
  /* how much of the 150 x 180 place each one takes, and any repeated words */
  console.log(await p.evaluate(() => {
    const L = LAB, dup = k => { const v = L.ROBOTS.map(q => q[k]); return v.filter((x, i) => v.indexOf(x) !== i); }, s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); document.body.append(s);
    const size = q => { s.innerHTML = L.inBox(q.id, 'shadow'); const o = s.getBoundingClientRect(), z = [...s.querySelectorAll('path')].map(e => { const r = e.getBoundingClientRect(), w = (+e.getAttribute('stroke-width') || 0) * q.fit[0] / 2; return [r.left - o.left - w, r.top - o.top - w, r.right - o.left + w, r.bottom - o.top + w]; }); return [0, 1].map(i => Math.round(Math.min(...z.map(b => b[i])))).concat([2, 3].map(i => Math.round(Math.max(...z.map(b => b[i]))))); };
    return L.ROBOTS.length + ' robots. repeats: ' + JSON.stringify(['id', 'name', 'line', 'lineKo', 'clue', 'clueKo'].map(dup)) + '\n' + L.ROBOTS.map(q => { const [x, y, X, Y] = size(q); return `${q.tier[0]} ${q.id} x ${x}-${X} y ${y}-${Y}`; }).join(' | ');
  }));
  await browser.close();
})();
