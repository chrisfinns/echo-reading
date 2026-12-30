// Students' saved progress. GET says whether the database is set up; POST {a: action, ...} does the rest.
import { hasDb, q, sha, rand, hashPin, same, ipOf, reply, readBody, over, forgive, clean } from './_db.mjs';

const MAX_STUDENTS = 2000, SAME_NAME = 20;
const tidy = n => String(n || '').normalize('NFKC').replace(/[\u0000-\u001f\u007f]/g, '').replace(/\s+/g, ' ').trim().slice(0, 20);
const PIN = /^\d{4}$/;

export async function GET() {
  if (!hasDb) return reply(200, { ready: false });
  try { await q('select 1'); return reply(200, { ready: true }); }
  catch (e) { console.error('database', e.message); return reply(200, { ready: false }); }
}

async function session(id) {
  const t = rand(32);
  await q("delete from sessions where used<now()-interval '180 days'");
  await q('delete from tries where until<now()');
  await q('insert into sessions(token,student) values($1,$2)', [sha(t), id]);
  return t;
}

export async function POST(req) {
  if (!hasDb) return reply(503, { error: 'off' });
  const b = await readBody(req);
  if (!b) return reply(400, { error: 'bad' });
  try {
    if (b.a === 'load' || b.a === 'save' || b.a === 'signout') {
      const tok = sha(b.t || '');
      if (b.a === 'signout') { await q('delete from sessions where token=$1', [tok]); return reply(200, {}); }
      const [s] = await q('update sessions set used=now() where token=$1 returning student', [tok]);
      if (!s) return reply(401, { error: 'signin' });
      if (b.a === 'save') {
        const sid = String(b.sid || '').slice(0, 24);
        /* v: the version this device last saw. When another device saved since, nothing is written and the app merges */
        const [w] = await q(`update students set data=$3,v=v+1,seen=now(),
          sids=(select coalesce(jsonb_agg(x),'[]') from (select x from jsonb_array_elements(jsonb_build_array($4::text)||sids) x limit 10) y)
          where id=$1 and v=$2 returning v`, [s.student, Number.isInteger(b.v) ? b.v : -1, JSON.stringify(clean(b.data)), sid]);
        if (w) return reply(200, { v: w.v });
      }
      const [d] = await q('select name,v,data,sids from students where id=$1', [s.student]);
      return reply(b.a === 'save' ? 409 : 200, d);
    }

    const name = tidy(b.name), nkey = name.toLowerCase(), ip = ipOf(req);
    if (!name) return reply(400, { error: 'name' });
    if (b.a === 'exists') {
      if (await over([[ip + ':look', 300, 15]])) return reply(429, { error: 'wait' });
      const [r] = await q('select count(*)::int n from students where nkey=$1', [nkey]);
      return reply(200, { exists: r.n > 0 });
    }
    const pin = String(b.pin || '');
    if (!PIN.test(pin)) return reply(400, { error: 'pin' });
    const find = async () => (await q('select id,name,salt,pin,v,data,sids from students where nkey=$1', [nkey])).find(r => same(hashPin(pin, r.salt), r.pin));

    if (b.a === 'signin') {
      const keys = ['n' + sha(nkey).slice(0, 24), ip + ':in'];
      if (await over([[keys[0], 10, 15], [keys[1], 60, 15]])) return reply(429, { error: 'wait' });
      const s = await find();
      if (!s) return reply(403, { error: 'pin' });
      await forgive(keys);
      return reply(200, { id: s.id, name: s.name, t: await session(s.id), v: s.v, data: s.data, sids: s.sids });
    }
    if (b.a === 'signup') {
      if (await over([[ip + ':up', 60, 1440]])) return reply(429, { error: 'wait' });
      const [c] = await q('select count(*)::int n, count(*) filter(where nkey=$1)::int m from students', [nkey]);
      if (c.n >= MAX_STUDENTS || c.m >= SAME_NAME) return reply(409, { error: 'full' });
      if (await find()) return reply(409, { error: 'taken' });
      const id = rand(9), salt = rand(12);
      await q('insert into students(id,name,nkey,salt,pin) values($1,$2,$3,$4,$5)', [id, name, nkey, salt, hashPin(pin, salt)]);
      return reply(200, { id, name, t: await session(id), v: 0, data: {}, sids: [] });
    }
    return reply(400, { error: 'bad' });
  } catch (e) { console.error('progress', b.a, e.message); return reply(500, { error: 'server' }); }
}
