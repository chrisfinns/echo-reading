/* Echo Reading: keeps a signed-in reader's progress the same on every device.
   The device copy is always written first, so reading works offline; changes go to api/progress when they can.
   Needs nothing from the page except the two hooks onData and onSignin. */
(function () {
  var LS = { get: function (k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} },
    del: function (k) { try { localStorage.removeItem(k); } catch (e) {} } };
  var K = function (id) { return { p: 'echo.v3.p.#' + id, base: 'echo.v3.b.#' + id, dirty: 'echo.v3.d.#' + id, sent: 'echo.v3.s.#' + id }; };
  var S = { ready: false, onData: function () {}, onSignin: function () {} };
  var copy = function (x) { return JSON.parse(JSON.stringify(x)); }, uid = function () { return Date.now().toString(36) + Math.random().toString(36).slice(2, 8); };

  /* base: what both sides had, local: this device, server: saved by another device since.
     Points and counts add up, things that were bought are kept, best scores keep the higher one, and where the reader is now follows this device. */
  S.merge = function (base, local, server) {
    base = base || {}; local = local || {}; server = server || {};
    if ((local.rs || 0) !== (base.rs || 0) && (local.rs || 0) >= (server.rs || 0)) return copy(local);   /* reset on this device */
    if ((server.rs || 0) !== (base.rs || 0)) return copy(server);                                       /* reset on the other one */
    var out = copy(Object.assign({}, server, local)), n = function (x) { return Number(x) || 0; };
    var add = function (b, l, s) { return Math.max(0, n(s) + n(l) - n(b)); };
    var each = function (f, a, b, c) { var r = {}; [a, b, c].forEach(function (o) { Object.keys(o || {}).forEach(function (k) { r[k] = 1; }); }); Object.keys(r).forEach(function (k) { r[k] = f(k); }); return r; };
    ['pts', 'takes', 'rounds', 'real', 'mw', 'ml', 'md'].forEach(function (k) { out[k] = add(base[k], local[k], server[k]); });
    var bd = base.days || {}, ld = local.days || {}, sd = server.days || {};
    out.days = each(function (k) { return add(bd[k], ld[k], sd[k]); }, bd, ld, sd);
    var lb = local.best || {}, sb = server.best || {};
    out.best = each(function (k) { return Math.max(n(lb[k]), n(sb[k])); }, lb, sb);
    /* things bought for Bolt's house on either device are all kept */
    out.own = Object.assign({}, server.own, local.own);
    var bt = base.tt || {}, lt = local.tt || {}, st = server.tt || {};
    if (lt.d && lt.d === st.d) { var bm = bt.d === lt.d ? bt.m || {} : {}; out.tt = { d: lt.d, m: each(function (k) { return add(bm[k], (lt.m || {})[k], (st.m || {})[k]); }, lt.m, st.m) }; }
    else out.tt = copy((lt.d || '') >= (st.d || '') ? lt : st);
    return out;
  };

  S.api = async function (body, o) {
    o = o || {}; var c = new AbortController(), t = setTimeout(function () { c.abort(); }, o.ms || 10000);
    try {
      var r = await fetch('api/progress', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body), signal: c.signal, keepalive: !!o.keep });
      return Object.assign(await r.json().catch(function () { return {}; }), { status: r.status });
    } catch (e) { return { status: 0 }; } finally { clearTimeout(t); }
  };
  S.check = async function () {
    try { var r = await fetch('api/progress', { cache: 'no-store' }); S.ready = r.ok && (await r.json()).ready === true; } catch (e) { S.ready = false; }
    return S.ready;
  };

  /* take in what the server has. A save that arrived although its answer got lost is recognised by its id, so nothing counts twice */
  function take(id, r) {
    var k = K(id), sent = LS.get(k.sent), base = LS.get(k.base) || { v: -1, data: {} }, arrived = sent && (r.sids || []).indexOf(sent.sid) >= 0;
    if (r.v === base.v) { LS.del(k.sent); return; }
    var local = LS.get(k.p), dirty = LS.get(k.dirty), out = dirty && local ? S.merge(arrived ? sent.data : base.data, local, r.data) : copy(r.data || {});
    LS.set(k.p, out); LS.set(k.base, { v: r.v, data: r.data || {} }); LS.del(k.sent);
    if (arrived && dirty === sent.dirty) LS.del(k.dirty);
    S.onData(id, out);
  }
  /* after signing in: r is the server's answer; extra is progress from before the reader had a PIN, added on top */
  S.start = function (r, extra) {
    var k = K(r.id); take(r.id, r);
    if (extra) { LS.set(k.p, S.merge({}, extra, LS.get(k.p) || {})); LS.set(k.dirty, uid()); }
    S.onData(r.id, LS.get(k.p) || {});
  };

  var busy = {}, timer = 0, retry = 0;
  S.changed = function (id, tok) { LS.set(K(id).dirty, uid()); clearTimeout(timer); timer = setTimeout(function () { S.push(id, tok); }, 1200); };
  S.push = function (id, tok, o) {
    if (busy[id]) return busy[id].then(function () { return S.push(id, tok, o); });
    var k = K(id); if (!tok || !LS.get(k.dirty)) return Promise.resolve(true);
    clearTimeout(timer); clearTimeout(retry);
    busy[id] = (async function () {
      for (var i = 0; i < 4; i++) {
        /* the last save got no answer: ask what the server has before saving again */
        if (LS.get(k.sent)) { var l = await S.api({ a: 'load', t: tok }, o); if (l.status === 401) { S.onSignin(id); return false; } if (l.status !== 200) break; take(id, l); }
        var mark = LS.get(k.dirty), data = LS.get(k.p), base = LS.get(k.base) || { v: -1, data: {} }, sid = uid();
        if (!mark) return true;
        LS.set(k.sent, { sid: sid, data: data, dirty: mark });
        var r = await S.api({ a: 'save', t: tok, v: base.v, sid: sid, data: data }, o);
        if (r.status === 200) { LS.set(k.base, { v: r.v, data: data }); LS.del(k.sent); if (LS.get(k.dirty) === mark) LS.del(k.dirty); return true; }
        if (r.status === 409) { take(id, r); continue; }
        if (r.status === 401) { S.onSignin(id); return false; }
        break;
      }
      retry = setTimeout(function () { S.push(id, tok); }, 30000); return false;
    })();
    var done = function (x) { delete busy[id]; return x; };
    return busy[id] = busy[id].then(done, function () { return done(false); });
  };
  S.pull = async function (id, tok) {
    if (busy[id]) await busy[id];
    var r = await S.api({ a: 'load', t: tok });
    if (r.status === 401) { S.onSignin(id); return false; }
    if (r.status !== 200) return false;
    take(id, r); if (LS.get(K(id).dirty)) S.push(id, tok);
    return true;
  };
  window.EchoSync = S;
})();
