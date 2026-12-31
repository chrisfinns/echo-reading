// Shared by api/progress.mjs and api/teacher.mjs: the database, PINs, and limits on guessing.
import pg from 'pg';
import { createHash, randomBytes, randomInt, scryptSync, timingSafeEqual } from 'node:crypto';

const URL_ = process.env.DATABASE_URL || process.env.POSTGRES_URL || '';
export const hasDb = !!URL_;
let pool = null, setup = null;

const SCHEMA = `
select pg_advisory_xact_lock(724001);
create table if not exists students(
  id text primary key, name text not null, nkey text not null,
  salt text not null, pin text not null,
  v integer not null default 0, sids jsonb not null default '[]', data jsonb not null default '{}',
  created timestamptz not null default now(), seen timestamptz not null default now());
create index if not exists students_nkey on students(nkey);
create table if not exists sessions(
  token text primary key, student text not null references students(id) on delete cascade,
  used timestamptz not null default now());
create index if not exists sessions_student on sessions(student);
create table if not exists tries(k text primary key, n integer not null, until timestamptz not null);`;

export async function q(text, args) {
  if (!pool) {
    pool = new pg.Pool({ connectionString: URL_, max: 3, idleTimeoutMillis: 5000, connectionTimeoutMillis: 8000 });
    pool.on('error', () => {});
  }
  if (!setup) setup = pool.query(SCHEMA).catch(e => { setup = null; throw e; });
  await setup;
  return (await pool.query(text, args)).rows;
}

export const sha = s => createHash('sha256').update(String(s)).digest('hex');
export const rand = n => randomBytes(n).toString('base64url');
export const hashPin = (pin, salt) => scryptSync(pin, salt, 32).toString('hex');
export const same = (a, b) => timingSafeEqual(Buffer.from(sha(a)), Buffer.from(sha(b)));
export const ipOf = req => 'ip' + sha((req.headers.get('x-real-ip') || req.headers.get('x-forwarded-for') || '').split(',')[0].trim()).slice(0, 24);
export const reply = (status, body) => Response.json(body, { status, headers: { 'cache-control': 'no-store' } });

export async function readBody(req, max = 40000) {
  const t = await req.text();
  if (t.length > max) return null;
  try { const b = JSON.parse(t); return b && typeof b === 'object' && !Array.isArray(b) ? b : null; } catch { return null; }
}

/* limits: [key, how many, minutes]. Counted before the PIN is checked, so parallel guesses count too */
export async function over(limits) {
  let hit = false;
  for (const [k, max, min] of limits) {
    const [r] = await q(`insert into tries(k,n,until) values($1,1,now()+$2*interval '1 minute')
      on conflict(k) do update set n=case when tries.until<now() then 1 else tries.n+1 end,
      until=case when tries.until<now() then excluded.until else tries.until end returning n`, [k, min]);
    if (r.n > max) hit = true;
  }
  return hit;
}
export const forgive = keys => q('update tries set n=greatest(n-1,0) where k=any($1)', [keys]);

/* students: the same name can be used more than once, each with a different PIN */
export const tidy = n => String(n || '').normalize('NFKC').replace(/[\u0000-\u001f\u007f]/g, '').replace(/\s+/g, ' ').trim().slice(0, 20);
export async function room(nkey) {
  const [c] = await q('select count(*)::int n, count(*) filter(where nkey=$1)::int m from students', [nkey]);
  return c.n < 2000 && c.m < 20;
}
export async function addStudent(name, pin) {
  const id = rand(9), salt = rand(12);
  await q('insert into students(id,name,nkey,salt,pin) values($1,$2,$3,$4,$5)', [id, name, name.toLowerCase(), salt, hashPin(pin, salt)]);
  return id;
}
/* a PIN nobody else with this name has */
export async function freePin(nkey, notId) {
  const others = await q('select salt,pin from students where nkey=$1 and id<>$2', [nkey, notId || '']);
  let pin; do pin = String(randomInt(10000)).padStart(4, '0'); while (others.some(o => same(hashPin(pin, o.salt), o.pin)));
  return pin;
}

/* keep only what the app saves, as plain numbers and known-looking ids: the teacher page shows it to someone else */
const num = (x, max = 1e7) => { x = Math.round(Number(x)); return Number.isFinite(x) ? Math.max(0, Math.min(max, x)) : 0; };
const map = (o, key, max, cap) => { const r = {}; if (o && typeof o === 'object') for (const k of Object.keys(o).slice(0, cap)) if (key.test(k)) r[k] = num(o[k], max); return r; };
const arr = (a, f, cap) => Array.isArray(a) ? a.slice(-cap).map(f) : [];
const ID = /^[a-z0-9]{1,6}-\d{1,4}$/, DAY = /^\d{4}-\d\d-\d\d$/, res = x => ['y', 'b', 'd'].includes(x) ? x : 'd';
export function clean(d) {
  d = d && typeof d === 'object' ? d : {};
  const m = d.match || {}, t = d.tt || {}, days = map(d.days, DAY, 1e6, 5000), o = {
    pts: num(d.pts), best: map(d.best, ID, 100, 2000), days,
    tt: { d: DAY.test(t.d) ? t.d : '', m: map(t.m, ID, 1000, 500) },
    takes: num(d.takes), rounds: num(d.rounds), real: num(d.real), hist: arr(d.hist, x => num(x, 100), 10), last: arr(d.last, res, 5),
    match: { n: Math.max(1, num(m.n)), res: arr(m.res, res, 5), my: arr(m.my, x => num(x, 100), 5), bot: arr(m.bot, x => num(x, 100), 5) },
    mw: num(d.mw), ml: num(d.ml), md: num(d.md) };
  const own = map(d.own, /^[a-z]{2,16}$/, 1e5, 200);   /* Bolt's house: thing -> points paid */
  if (Object.keys(own).length) o.own = own;
  if (ID.test(d.at)) o.at = d.at;
  if (d.rs) o.rs = num(d.rs, 1e14);
  return o;
}
