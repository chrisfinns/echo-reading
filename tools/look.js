// Lets the art-director agent see the designers' real work.
//   node tools/look.js                  every designer in .claude/designers
//   node tools/look.js andy-j-pizza     one designer
//   node tools/look.js --one <picture>  one picture, large (use a link from pictures/<name>/list.txt)
// Reads the links under "## Look at" in each designer's file. For each page it saves four screens of the
// layout, sheets of nine pictures, and the page's words. Everything goes in .claude/designers/pictures/,
// which git ignores: the art belongs to the designers, so it must never be committed or used in the app.
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');

const DIR = path.join(__dirname, '..', '.claude', 'designers');
const OUT = path.join(DIR, 'pictures');
const PER_SHEET = 9, MAX_PICTURES = 27, AT_ONCE = 6;

const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const sized = (url, w) => /squarespace-cdn\.com/.test(url) ? url.split('?')[0] + '?format=' + w + 'w' : url;

function links(name) {
  const text = fs.readFileSync(path.join(DIR, name + '.md'), 'utf8');
  const part = (text.split(/^## Look at\s*$/m)[1] || '').split(/^## /m)[0];
  return part.match(/https?:\/\/[^\s)>]+/g) || [];
}

async function sheet(browser, file, pictures, from) {
  const page = await browser.newPage({ viewport: { width: 1500, height: 1500 } });
  await page.setContent(`<style>body{margin:0;background:#fff;font:15px sans-serif}
    main{display:grid;grid-template-columns:repeat(3,500px);grid-auto-rows:500px}
    figure{margin:0;padding:8px;box-sizing:border-box;height:500px}
    img{width:484px;height:460px;object-fit:contain;display:block}</style><main>` +
    pictures.map((u, i) => `<figure><img src="${esc(sized(u, 750))}"><b>${from + i + 1}</b></figure>`).join('') + '</main>');
  await page.waitForFunction(() => [...document.images].every(i => i.complete), null, { timeout: 20000 }).catch(() => {});
  const missing = await page.evaluate(() => [...document.images].filter(i => !i.naturalWidth).length);
  await page.screenshot({ path: file, type: 'jpeg', quality: 82, fullPage: true });
  await page.close();
  return missing;
}

async function look(browser, name, url) {
  const u = new URL(url);
  const slug = (u.pathname.replace(/^\/|\/$/g, '').replace(/[^a-z0-9]+/gi, '-') || 'home').toLowerCase();
  const base = path.join(OUT, name, slug);
  const page = await browser.newPage({ viewport: { width: 1280, height: 1000 } });
  try {
    const answer = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 25000 });
    if (!answer || !answer.ok()) throw new Error('the site answered ' + (answer && answer.status()));
    await page.waitForTimeout(2000);
    for (const n of [1, 2, 3, 4]) {
      await page.evaluate(y => scrollTo(0, y), (n - 1) * 950);
      await page.waitForTimeout(600);
      await page.screenshot({ path: `${base}-screen${n}.jpg`, type: 'jpeg', quality: 72 });
    }
    fs.writeFileSync(base + '.txt', url + '\n\n' + await page.evaluate(() => (document.querySelector('main,article') || document.body).innerText));
    // Pictures can be plain images, CSS backgrounds, or tucked inside custom elements (shadow roots).
    const found = await page.evaluate(() => {
      const out = [];
      const walk = root => root.querySelectorAll('*').forEach(e => {
        if (e.tagName === 'IMG') {
          // Lazy images keep the real link in a data attribute, and only a tiny blur in src.
          const set = (e.dataset.srcset || e.srcset || '').trim().split(/,\s+/).pop().split(' ')[0];
          const lazy = [e.dataset.image, e.dataset.src, set].filter(Boolean).map(u => new URL(u, location.href).href).find(u => /^http/.test(u));
          out.push({ url: lazy || e.currentSrc || e.src, w: lazy ? 0 : e.naturalWidth });
        }
        const bg = getComputedStyle(e).backgroundImage.match(/url\("(https?:[^"]+)"\)/);
        if (bg && e.getBoundingClientRect().width > 160) out.push({ url: bg[1], w: 0 });
        if (e.shadowRoot) walk(e.shadowRoot);
      });
      walk(document);
      return out.filter(p => /^https?:/.test(p.url) && !/\.svg|logo|favicon|avatar/i.test(p.url) && (p.w === 0 || p.w > 160)).map(p => p.url);
    });
    const all = [...new Map(found.map(p => [p.split('?')[0], p])).values()];
    const pictures = all.slice(0, MAX_PICTURES);
    let missing = 0;
    for (let i = 0; i < pictures.length; i += PER_SHEET)
      missing += await sheet(browser, `${base}-sheet${i / PER_SHEET + 1}.jpg`, pictures.slice(i, i + PER_SHEET), i);
    fs.appendFileSync(path.join(OUT, name, 'list.txt'), `\n${slug}\n` + pictures.map((p, i) => `${i + 1} ${p}`).join('\n') + '\n');
    return `ok    ${name}/${slug}: ${pictures.length} of ${all.length} pictures` + (missing ? `, ${missing} did not load` : '');
  } catch (e) {
    return `FAIL  ${name}/${slug}: ${e.message.split('\n')[0]}`;
  } finally { await page.close(); }
}

(async () => {
  const args = process.argv.slice(2);
  const browser = await chromium.launch();
  try {
    if (args[0] === '--one') {
      if (!args[1]) throw new Error('Give the link of one picture.');
      fs.mkdirSync(OUT, { recursive: true });
      const page = await browser.newPage({ viewport: { width: 1500, height: 1500 } });
      await page.setContent(`<body style="margin:0"><img style="width:1500px;height:1500px;object-fit:contain" src="${esc(sized(args[1], 1500))}">`);
      await page.waitForFunction(() => document.images[0].complete, null, { timeout: 25000 });
      if (!await page.evaluate(() => document.images[0].naturalWidth)) throw new Error('That picture did not load.');
      await page.screenshot({ path: path.join(OUT, 'one.jpg'), type: 'jpeg', quality: 88 });
      return console.log('Saved ' + path.join(OUT, 'one.jpg'));
    }
    const names = args.length ? args : fs.readdirSync(DIR).filter(f => /^[^_].*\.md$/.test(f)).map(f => f.slice(0, -3));
    const jobs = [];
    for (const name of names) {
      const pages = links(name);
      if (!pages.length) console.log(`none  ${name}: no links under "## Look at"`);
      fs.rmSync(path.join(OUT, name), { recursive: true, force: true });
      fs.mkdirSync(path.join(OUT, name), { recursive: true });
      pages.forEach(url => jobs.push([name, url]));
    }
    let failed = 0;
    await Promise.all(Array.from({ length: AT_ONCE }, async () => {
      for (let job; (job = jobs.shift());) {
        const line = await look(browser, ...job);
        if (line.startsWith('FAIL')) failed++;
        console.log(line);
      }
    }));
    console.log('Pictures are in ' + OUT);
    if (failed) process.exitCode = 1;
  } finally { await browser.close(); }
})().catch(e => { console.error(e.message); process.exitCode = 1; });
