/* Echo Reading word check: runs a small Whisper model in a worker and compares what it heard with the passage. */
(function () {
  var DEFAULT = { model: 'onnx-community/whisper-tiny.en', dtype: { encoder_model: 'q8', decoder_model_merged: 'q8' }, device: 'wasm' };
  var w = null, cfg = DEFAULT, id = 0, cbs = {}, fns = [], readyWait = [];
  var A = { state: 'off', pct: 0, loadMs: 0 };

  function emit() { fns.forEach(function (f) { try { f(A.state, A.pct); } catch (e) {} }); }
  function settle(ok) { var r = readyWait; readyWait = []; r.forEach(function (f) { f(ok); }); }

  A.supported = function () { return !!(window.Worker && window.WebAssembly); };
  A.onchange = function (f) { fns.push(f); };
  A.init = function (c) {
    if (w) return;
    if (window.__asrStub) {            /* test hook: a fake checker that answers with the given text */
      w = { stub: true }; A.state = 'loading'; A.pct = 0.4; emit();
      setTimeout(function () { A.state = 'ready'; A.pct = 1; emit(); settle(true); }, 300);
      A.run = function () { return new Promise(function (res) { setTimeout(function () { res({ text: window.__asrStub(), ms: 5 }); }, window.__asrDelay || 400); }); };
      return;
    }
    if (c) cfg = c;
    if (!A.supported()) { A.state = 'unsupported'; emit(); settle(false); return; }
    try { w = new Worker('asr-worker.js', { type: 'module' }); }
    catch (e) { A.state = 'unsupported'; emit(); settle(false); return; }
    A.state = 'loading'; emit();
    w.onmessage = function (e) {
      var m = e.data || {};
      if (m.type === 'progress') { A.pct = m.total ? m.loaded / m.total : 0; emit(); }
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
  function lev(a, b) {
    var m = a.length, n = b.length, d = [], i, j;
    for (i = 0; i <= m; i++) d[i] = [i];
    for (j = 0; j <= n; j++) d[0][j] = j;
    for (i = 1; i <= m; i++) for (j = 1; j <= n; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    return d[m][n];
  }
  function same(a, b) {
    if (!a || !b) return false;
    if (a === b) return true;
    var sa = simp(a), sb = simp(b);
    if (sa === sb) return true;
    var L = Math.max(a.length, b.length);
    if (L < 5) return false;
    return lev(sa, sb) <= (L >= 9 ? 2 : 1);
  }
  function tokens(text) { return (String(text).match(/[A-Za-z0-9’']+/g) || []).map(norm).filter(Boolean); }
  A.tokens = tokens;
  A.check = function (target, text) {
    var T = Array.isArray(target) ? target.map(norm) : tokens(target), H = tokens(text), n = T.length, m = H.length, i, j;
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
