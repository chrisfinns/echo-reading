// Turns one long recording of a Beginner unit into finished clips.
//   node tools/cut-take.mjs <recording> <unit, e.g. u1> [--save]
// Read the list on record.html ("Read it all in one take") with a short pause between lines. Repeats, coughs and
// skipped lines are fine: the last good reading of each line is kept.
// 1 cleans up steady background noise, 2 cuts at the pauses, 3 hears what each piece is, 4 lines the pieces up with
// the list, 5 trims and makes every clip equally loud. Without --save it only reports. With --save the clips go into
// review/ as the teacher's voice (words in t/, so they are only heard in units the teacher reads), and wait for the
// check on audit.html like any other recording.
// Needs ffmpeg, and @huggingface/transformers in the folder named by ASR_DIR (a temporary folder, not this project):
//   mkdir -p /tmp/asr && cd /tmp/asr && npm i @huggingface/transformers   then   ASR_DIR=/tmp/asr node tools/cut-take.mjs ...
import fs from 'fs'; import path from 'path'; import os from 'os'; import { createHash } from 'crypto'; import { execFileSync } from 'child_process'; import { createRequire } from 'module'; import { fileURLToPath, pathToFileURL } from 'url';
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), SR = 24000, MODEL = process.env.ASR_MODEL || 'onnx-community/whisper-small.en';
const [file, unit] = process.argv.slice(2), SAVE = process.argv.includes('--save');
if (!file || !unit) { console.log('node tools/cut-take.mjs <recording> <unit, e.g. u1> [--save]'); process.exit(1); }

/* ---------- what should be in the recording: the same list as record.html */
globalThis.window = { LV: [], PASSAGES: [] };
for (const f of ['passages.js', 'starter.js']) (0, eval)(fs.readFileSync(path.join(ROOT, f), 'utf8'));
const seen = new Set(); let LIST = null;
for (const l of window.LV.filter(l => l.sec === 'b')) {
  const p = window.PASSAGES.filter(d => d.lv === l.n), words = [];
  for (const d of p) for (const x of d.x.match(/[A-Za-z’']+/g) || []) { const k = x.toLowerCase().replace(/’/g, "'"); if (!seen.has(k)) { seen.add(k); words.push({ kind: 'w', id: k, text: k }); } }
  if (l.n === unit) LIST = [...p.map(d => ({ kind: 'p', id: d.id, text: d.x, parts: (d.x.match(/[^.!?]+[.!?]+/g) || [d.x]).length })), ...words];
}
if (!LIST) { console.log('No Beginner unit called', unit); process.exit(1); }

/* ---------- 1. read and clean */
const ff = (args, input) => execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', ...args], { input, maxBuffer: 2e9 });
const pcm = (args, input) => { const b = ff([...args, '-ac', '1', '-ar', String(SR), '-f', 'f32le', '-'], input); return new Float32Array(b.buffer.slice(b.byteOffset, b.byteOffset + b.length)); };
const HOP = SR / 100, db = x => 20 * Math.log10(Math.max(x, 1e-7));
const levels = a => { const n = Math.floor(a.length / HOP), r = new Float32Array(n); for (let i = 0; i < n; i++) { let s = 0; for (let k = i * HOP; k < (i + 1) * HOP; k++) s += a[k] * a[k]; r[i] = Math.sqrt(s / HOP); } return r; };
const pick = (a, q) => Float32Array.from(a).sort()[Math.floor((a.length - 1) * q)];
const raw = pcm(['-i', file, '-af', 'highpass=f=75']), rawLv = levels(raw), noise = db(pick(rawLv.filter(x => x > 1e-6), .1)), voice = db(pick(rawLv, .9));
const nr = voice - noise > 50 ? 0 : 12;   /* already quiet: leave the voice alone */
const a = nr ? pcm(['-f', 'f32le', '-ar', String(SR), '-ac', '1', '-i', '-', '-af', `afftdn=nr=${nr}:nf=${Math.max(-80, Math.min(-20, noise)).toFixed(1)}:tn=1`], Buffer.from(raw.buffer)) : raw;
const lv = levels(a), floor = pick(lv.filter(x => x > 1e-7), .1), top = pick(lv, .92);
let clipped = 0; for (const x of raw) if (Math.abs(x) > .985) clipped++;

/* ---------- 2. cut at the pauses. Pieces are short on purpose; step 4 can join up to three of them */
const on = Math.max(floor * 4, top * .06), off = Math.max(floor * 2.2, top * .025), P = [];
for (let i = 0; i < lv.length; i++) if (lv[i] > on) {
  let s = i, e = i, q = 0; while (s > 0 && lv[s - 1] > off) s--;
  for (let k = i; k < lv.length && q < 28; k++) if (lv[k] > off) { e = k; q = 0; } else q++;
  let loud = 0; for (let k = s; k <= e; k++) if (lv[k] > on) loud++;
  if (loud >= 7) P.push({ s, e: e + 1 }); i = e + 1;
}

/* ---------- 3. hear each piece */
const req = createRequire(path.join(process.env.ASR_DIR || '/tmp/asr', 'x.js'));
const T = await import(pathToFileURL(req.resolve('@huggingface/transformers')).href), { pipeline, env } = T.env ? T : T.default; env.cacheDir = path.join(process.env.ASR_DIR || '/tmp/asr', 'models');
const asr = await pipeline('automatic-speech-recognition', MODEL, { dtype: 'q8' });
const NUM = { 1: 'one', 2: 'two', 3: 'three', 4: 'four', 5: 'five', 6: 'six', 7: 'seven', 8: 'eight', 9: 'nine', 10: 'ten' };
const clean = t => t.toLowerCase().replace(/’/g, "'").replace(/\[.*?\]|\(.*?\)/g, ' ').replace(/\d+/g, d => NUM[d] || d).replace(/[^a-z' ]/g, ' ').replace(/\s+/g, ' ').trim();
const hear = async (s, e) => { const from = Math.max(0, s - 12) * HOP, to = Math.min(a.length, (e + 12) * HOP), x = a.subarray(from, to), m = x.reduce((q, v) => Math.max(q, Math.abs(v)), 1e-6);
  const y = new Float32Array(Math.round((x.length / SR + 1.6) * 16000)); for (let i = 0; i < x.length * 16000 / SR; i++) { const p = i * SR / 16000, k = Math.floor(p), f = p - k; y[8000 + i] = ((x[k] || 0) * (1 - f) + (x[k + 1] || 0) * f) * .7 / m; }
  return clean((await asr(y)).text); };
for (const p of P) p.t = await hear(p.s, p.e);

/* ---------- 4. line the pieces up with the list, in order */
const SOUND = { u: 'you', 'im': "i'm", hey: 'hi', high: 'hi', mi: 'me', eye: 'i', aye: 'i', uh: 'a', ah: 'a', duh: 'the', thuh: 'the', for: 'four', to: 'two', too: 'two', won: 'one', ate: 'eight', read: 'red', no: 'know', buy: 'by', bye: 'by', meet: 'meat', sea: 'see', son: 'sun', their: 'there', its: "it's" };
const norm = t => clean(t).split(' ').map(w => SOUND[w] || w).join(' ');
const edit = (x, y) => { let r = Array.from({ length: y.length + 1 }, (_, i) => i); for (let i = 1; i <= x.length; i++) { let d = r[0]; r[0] = i; for (let j = 1; j <= y.length; j++) { const t = r[j]; r[j] = Math.min(r[j] + 1, r[j - 1] + 1, d + (x[i - 1] !== y[j - 1])); d = t; } } return r[y.length]; };
const like = (x, y) => { x = norm(x); y = norm(y); return 1 - edit(x, y) / Math.max(x.length, y.length, 1); };
const n = P.length, m = LIST.length, best = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(Infinity)), from = Array.from({ length: n + 1 }, () => new Array(m + 1));
best[0][0] = 0;
for (let i = 0; i <= n; i++) for (let j = 0; j <= m; j++) {
  const c = best[i][j]; if (c === Infinity) continue; const go = (x, y, v, how) => { if (v < best[x][y] - 1e-9) { best[x][y] = v; from[x][y] = how; } };
  if (i < n) go(i + 1, j, c + .3, { extra: 1 });
  if (j < m) go(i, j + 1, c + .75, { missing: 1 });
  if (j < m) for (let k = 1; k <= 3 && i + k <= n; k++) {
    if (k > 1 && (P[i + k - 1].s - P[i + k - 2].e > 130 || LIST[j].kind === 'w')) break;
    const s = like(P.slice(i, i + k).map(p => p.t).join(' '), LIST[j].text), sec = (P[i + k - 1].e - P[i].s) / 100;
    const odd = LIST[j].kind === 'w' ? (sec > 1.6 ? .4 : 0) : (sec < .15 * LIST[j].text.split(' ').length ? .3 : 0);
    go(i + k, j + 1, c + (1 - s) + odd + (k - 1) * (LIST[j].parts > 1 ? .02 : .16) - i * 1e-5, { k, s });   /* the tiny part prefers the later of two equal readings */
  }
}
const take = new Array(m), extra = []; for (let i = n, j = m; i || j;) { const h = from[i][j]; if (h.extra) extra.push(P[--i]); else if (h.missing) j--; else { take[--j] = { s: P[i - h.k].s, e: P[i - 1].e, k: h.k, like: h.s, t: P.slice(i - h.k, i).map(p => p.t).join(' ') }; i -= h.k; } }
extra.reverse();

/* ---------- 5. trim, level, save */
const rms = x => { let s = 0, c = 0; for (const v of x) if (Math.abs(v) > .01) { s += v * v; c++; } return Math.sqrt(s / Math.max(c, 1)); };
const mid = l => l.sort((x, y) => x - y)[l.length >> 1], level = l => mid(l.map(f => rms(pcm(['-i', path.join(ROOT, f)]))));
const GOAL = { p: level(Array.from({ length: 11 }, (_, i) => `p/e-${i + 1}.mp3`)), w: level(['cat', 'dog', 'happy', 'milk'].map(w => `w/${w}.mp3`)) };
const OUT = SAVE ? path.join(ROOT, 'review') : fs.mkdtempSync(path.join(os.tmpdir(), 'take-')), rev = path.join(ROOT, 'review/audio.json'), J = JSON.parse(fs.readFileSync(rev, 'utf8'));
for (const d of ['p', 't']) fs.mkdirSync(path.join(OUT, d), { recursive: true });
const report = [], gone = [];
LIST.forEach((it, j) => {
  const t = take[j]; if (!t) { gone.push(it.text); return; }
  const s = Math.max(0, t.s - 4) * HOP, e = Math.min(a.length, (t.e + 7) * HOP), x = a.slice(s, e), fi = Math.round(.015 * SR), fo = Math.round(.06 * SR);
  for (let i = 0; i < fi; i++) x[i] *= i / fi; for (let i = 0; i < fo; i++) x[x.length - 1 - i] *= i / fo;
  /* gain, then a limiter for single peaks, then the last bit of gain it took away */
  let g = GOAL[it.kind] / rms(x), y = x; for (let r = 0; r < 3; r++) { y = x.map(v => { const z = v * g, m = Math.abs(z); return m <= .7 ? z : Math.sign(z) * (.7 + .25 * Math.tanh((m - .7) / .25)); }); g *= GOAL[it.kind] / rms(y); }
  const [pre, post] = it.kind === 'p' ? [.15, .3] : [.05, .08], full = new Float32Array(Math.round(pre * SR) + y.length + Math.round(post * SR)); full.set(y, Math.round(pre * SR));
  const name = it.id, f = path.join(OUT, it.kind === 'w' ? 't' : 'p', name + '.mp3'); ff(['-y', '-f', 'f32le', '-ar', String(SR), '-ac', '1', '-i', '-', '-b:a', '64k', f], Buffer.from(full.buffer));
  const c = { f: name, v: createHash('sha1').update(fs.readFileSync(f)).digest('hex').slice(0, 5) };
  if (it.kind === 'p') { c.d = +(full.length / SR).toFixed(3); const ps = P.filter(p => p.s >= t.s && p.e <= t.e), at = v => +(pre + (v * HOP - s) / SR).toFixed(3);
    c.s = it.parts > 1 && ps.length === it.parts ? ps.map(p => [at(p.s), at(p.e)]) : [[pre, +(pre + y.length / SR).toFixed(3)]]; }
  const why = []; if (t.like < .75) why.push(`heard "${t.t}"`); let hot = 0; for (let i = s; i < e; i++) if (Math.abs(raw[i]) > .985) hot++; if (hot > 3) why.push('too loud in the recording');
  if (why.length) c.chk = t.like < .75 ? t.t || 'nothing' : 'too loud';
  if (it.kind === 'p') c.vo = 't';
  J.clips[`${it.kind === 'w' ? 't' : 'p'}:${it.id}`] = c; report.push({ text: it.text, at: (t.s / 100).toFixed(1), sec: ((t.e - t.s) / 100).toFixed(2), like: +t.like.toFixed(2), level: +db(rms(y)).toFixed(1), why: why.join(', ') });
});
if (SAVE) fs.writeFileSync(rev, JSON.stringify(J));
console.log(JSON.stringify({ seconds: +(a.length / SR).toFixed(1), voice: +voice.toFixed(1), noiseBefore: +noise.toFixed(1), noiseAfter: +db(floor).toFixed(1), clippedSamples: clipped, pieces: n, found: `${report.length} of ${m}`, missing: gone, listenTo: report.filter(r => r.why).map(r => `${r.text}: ${r.why}`), leftOut: extra.map(p => `${(p.s / 100).toFixed(1)}s "${p.t}"`), clips: OUT }, null, 1));
if (process.env.FULL) for (const r of report) console.log(r.at, r.text, '|', r.sec + 's', r.like, r.level + 'dB');
