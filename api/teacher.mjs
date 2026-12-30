// The teacher's page: everyone's progress, adding students, a new PIN for a student who forgot theirs, and removing a student.
// The password is the TEACHER_PASSWORD environment variable on Vercel.
import { hasDb, q, rand, hashPin, same, ipOf, reply, readBody, over, forgive, tidy, room, addStudent, freePin } from './_db.mjs';

export async function POST(req) {
  const pw = process.env.TEACHER_PASSWORD || '';
  if (!hasDb) return reply(503, { error: 'nodb' });
  if (pw.length < 8) return reply(503, { error: 'nopass' });
  const b = await readBody(req, 2000);
  if (!b) return reply(400, { error: 'bad' });
  try {
    const keys = [ipOf(req) + ':t', 'teacher'];
    if (await over([[keys[0], 10, 15], [keys[1], 100, 15]])) return reply(429, { error: 'wait' });
    if (!same(String(b.key || ''), pw)) return reply(403, { error: 'key' });
    await forgive(keys);
    if (b.a === 'list') return reply(200, { students: await q('select id,name,data,created,seen from students order by nkey,created') });
    if (b.a === 'add') {
      const names = (Array.isArray(b.names) ? b.names : []).slice(0, 40).map(tidy).filter(Boolean), added = [];
      if (!names.length) return reply(400, { error: 'name' });
      for (const name of names) {
        const nkey = name.toLowerCase();
        if (!await room(nkey)) return reply(200, { added, full: name });
        const pin = await freePin(nkey);
        added.push({ id: await addStudent(name, pin), name, pin });
      }
      return reply(200, { added });
    }
    if (b.a === 'pin') {
      const [s] = await q('select nkey from students where id=$1', [String(b.id)]);
      if (!s) return reply(404, { error: 'gone' });
      const pin = await freePin(s.nkey, String(b.id)), salt = rand(12);
      await q('update students set salt=$2,pin=$3 where id=$1', [String(b.id), salt, hashPin(pin, salt)]);
      await q('delete from sessions where student=$1', [String(b.id)]);
      return reply(200, { pin });
    }
    if (b.a === 'remove') { await q('delete from students where id=$1', [String(b.id)]); return reply(200, {}); }
    return reply(400, { error: 'bad' });
  } catch (e) { console.error('teacher', b.a, e.message); return reply(500, { error: 'server' }); }
}
