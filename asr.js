/* Echo Reading word check: runs a small Whisper model in a worker and compares what it heard with the passage. */
(function () {
  var DEFAULT = { model: 'onnx-community/whisper-tiny.en', dtype: { encoder_model: 'q8', decoder_model_merged: 'q8' }, device: 'wasm' };
  var w = null, cfg = DEFAULT, id = 0, cbs = {}, fns = [], readyWait = [];
  var A = { state: 'off', pct: 0, loaded: 0, total: 0, loadMs: 0 };
  /* the model files come to about 43 MB; until every file has started, use that as the total
     so the percentage only ever goes up */
  var EXPECTED = 42e6;
  function progress(loaded, total) {
    A.loaded = loaded; A.total = Math.max(total || 0, EXPECTED);
    var p = Math.min(1, loaded / A.total); if (p > A.pct) A.pct = p;
    if (total > 30e6 && loaded >= total) A.pct = 1;   /* every file is in; what is left is starting it up */
  }

  function emit() { fns.forEach(function (f) { try { f(A.state, A.pct); } catch (e) {} }); }
  function settle(ok) { var r = readyWait; readyWait = []; r.forEach(function (f) { f(ok); }); }

  A.supported = function () { return !!(window.Worker && window.WebAssembly); };
  A.onchange = function (f) { fns.push(f); };
  A.init = function (c) {
    if (w) return;
    if (window.__asrStub) {            /* test hook: a fake checker that answers with the given text */
      w = { stub: true }; A.state = 'loading'; A.pct = 0; emit();
      var slow = window.__asrSlow || 0, t0 = Date.now();
      if (!slow) setTimeout(function () { A.state = 'ready'; A.pct = 1; emit(); settle(true); }, 300);
      else (function tick() {          /* a pretend download of 43 MB taking `slow` ms */
        var f = Math.min(1, (Date.now() - t0) / slow); progress(f * 43.1e6, f < .3 ? 2.4e6 + f * 1e8 : 43.1e6); emit();
        if (f < 1) return setTimeout(tick, 120);
        setTimeout(function () {
          if (window.__asrFail) { A.state = 'error'; w = null; emit(); settle(false); return; }
          A.state = 'ready'; A.pct = 1; emit(); settle(true);
        }, 900);
      })();
      A.run = function () { return new Promise(function (res) { setTimeout(function () { res({ text: window.__asrStub(), ms: 5 }); }, window.__asrDelay || 400); }); };
      return;
    }
    if (c) cfg = c;
    if (!A.supported()) { A.state = 'unsupported'; emit(); settle(false); return; }
    try { w = new Worker('asr-worker.js', { type: 'module' }); }
    catch (e) { A.state = 'unsupported'; emit(); settle(false); return; }
    A.state = 'loading'; A.pct = 0; A.loaded = 0; A.total = 0; emit();
    w.onmessage = function (e) {
      var m = e.data || {};
      if (m.type === 'progress') { progress(m.loaded, m.total); emit(); }
      else if (m.type === 'ready') { A.state = 'ready'; A.pct = 1; A.loadMs = m.ms; emit(); settle(true); }
      else if (m.type === 'result' || m.type === 'error') {
        if (m.type === 'error' && m.id == null) { A.state = 'error'; A.err = m.error; w = null; emit(); settle(false); }
        var f = cbs[m.id]; delete cbs[m.id]; if (f) f(m);
      }
    };
    w.onerror = function (e) {
      A.state = 'error'; A.err = (e && e.message) || 'worker failed'; emit(); settle(false);
      Object.keys(cbs).forEach(function (k) { cbs[k]({ type: 'error' }); }); cbs = {}; w = null;
    };
    w.postMessage({ type: 'load', cfg: cfg });
  };
  A.ready = function () {
    if (A.state === 'ready') return Promise.resolve(true);
    if (A.state === 'error' || A.state === 'unsupported') return Promise.resolve(false);
    return new Promise(function (r) { readyWait.push(r); });
  };
  A.run = function (f32) {
    return new Promise(function (res) {
      if (!w || A.state === 'error' || A.state === 'unsupported') return res(null);
      var i = ++id;
      cbs[i] = function (m) { res(m.type === 'result' ? m : null); };
      w.postMessage({ type: 'run', id: i, cfg: cfg, audio: f32 }, [f32.buffer]);
    });
  };

  /* audio: any sample rate to 16 kHz mono by averaging (a simple low-pass), as Whisper expects */
  A.resample = function (x, sr) {
    if (sr === 16000) return new Float32Array(x);
    var r = sr / 16000, n = Math.floor(x.length / r), out = new Float32Array(n);
    for (var i = 0; i < n; i++) {
      var a = Math.floor(i * r), b = Math.max(a + 1, Math.floor((i + 1) * r)), s = 0;
      for (var j = a; j < b && j < x.length; j++) s += x[j];
      out[i] = s / (b - a);
    }
    return out;
  };
  A.join = function (chunks) {
    var n = 0, o = 0; chunks.forEach(function (c) { n += c.length; });
    var out = new Float32Array(n); chunks.forEach(function (c) { out.set(c, o); o += c.length; });
    return out;
  };

  /* comparing what was heard with the passage */
  var NUM = { '0': 'zero', '1': 'one', '2': 'two', '3': 'three', '4': 'four', '5': 'five', '6': 'six', '7': 'seven', '8': 'eight', '9': 'nine', '10': 'ten', '11': 'eleven', '12': 'twelve', '20': 'twenty', '100': 'hundred' };
  function norm(t) { t = String(t).toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9]/g, ''); return NUM[t] || t; }
  function simp(t) { return t.replace(/ph/g, 'f').replace(/ck/g, 'k').replace(/(.)\1+/g, '$1').replace(/h$/, ''); }
  /* words that sound the same, so the checker's spelling is only a guess
     (lice/rice: the common Korean l/r slip, not worth failing a beginner for) */
  var HOM = { eye: 'i', high: 'hi', sea: 'see', to: 'two', too: 'two', ate: 'eight', no: 'know', four: 'for', bye: 'by', buy: 'by', meat: 'meet', lice: 'rice', ok: 'okay', peekachew: 'pikachu', pikachew: 'pikachu' };
  /* on two- and three-word sentences the model often mishears these openers; accept its usual guesses */
  var NEAR = { can: ' cant ', im: ' time sign aim ime ' };
  function hom(t) { return HOM.hasOwnProperty(t) ? HOM[t] : t; }
  function lev(a, b) {
    var m = a.length, n = b.length, d = [], i, j;
    for (i = 0; i <= m; i++) d[i] = [i];
    for (j = 0; j <= n; j++) d[0][j] = j;
    for (i = 1; i <= m; i++) for (j = 1; j <= n; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    return d[m][n];
  }
  function same(a, b) {
    if (!a || !b) return false;
    if (a === b || hom(a) === hom(b)) return true;
    if (NEAR.hasOwnProperty(a) && NEAR[a].indexOf(' ' + b + ' ') >= 0) return true;   /* a: the passage, b: what was heard */
    var sa = simp(a), sb = simp(b);
    if (sa === sb) return true;
    var L = Math.max(a.length, b.length);
    if (L < 5) return false;
    return lev(sa, sb) <= (L >= 9 ? 2 : 1);
  }
  function tokens(text) { return (String(text).match(/[A-Za-z0-9’']+/g) || []).map(norm).filter(Boolean); }
  A.tokens = tokens;
  /* line up what was heard with how the passage writes it: "I am" for "I'm" (and back), "good bye" for "goodbye" */
  var SHORT = { im: 'i am', whats: 'what is', its: 'it is', dont: 'do not', lets: 'let us', cant: 'can not', were: 'we are', theyre: 'they are',
    hes: 'he is', shes: 'she is', whos: 'who is', wheres: 'where is', thats: 'that is', youre: 'you are', isnt: 'is not', visit: 'is it' };
  function align(T, H) {
    var has = {}, out = [], i, p, all = ' ' + T.join(' ') + ' ';
    T.forEach(function (t) { has[t] = true; });
    for (i = 0; i < H.length; i++) {
      p = i + 1 < H.length ? H[i] + H[i + 1] : '';
      var c = i + 1 < H.length ? Object.keys(SHORT).filter(function (k) { return has[k] && SHORT[k] === H[i] + ' ' + H[i + 1] && all.indexOf(' ' + SHORT[k] + ' ') < 0; })[0] : null;
      if (c) { out.push(c); i++; }
      else if (p.length >= 5 && has[p]) { out.push(p); i++; }
      else if (!has[H[i]] && SHORT.hasOwnProperty(H[i]) && all.indexOf(' ' + SHORT[H[i]] + ' ') >= 0) out.push.apply(out, SHORT[H[i]].split(' '));
      else out.push(H[i]);
    }
    return out;
  }
  A.check = function (target, text) {
    var T = Array.isArray(target) ? target.map(norm) : tokens(target), H = align(T, tokens(text)), n = T.length, m = H.length, i, j;
    var dp = []; for (i = 0; i <= n; i++) { dp[i] = new Array(m + 1).fill(0); }
    for (i = 1; i <= n; i++) for (j = 1; j <= m; j++) dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1], same(T[i - 1], H[j - 1]) ? dp[i - 1][j - 1] + 1 : 0);
    var hit = new Array(n).fill(false); i = n; j = m;
    while (i > 0 && j > 0) {
      if (same(T[i - 1], H[j - 1]) && dp[i][j] === dp[i - 1][j - 1] + 1) { hit[i - 1] = true; i--; j--; }
      else if (dp[i - 1][j] >= dp[i][j - 1]) i--; else j--;
    }
    var got = hit.filter(Boolean).length;
    return { acc: n ? got / n : 0, got: got, n: n, hit: hit, heard: H };
  };

  window.EchoASR = A;
})();
