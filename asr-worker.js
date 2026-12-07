// Word check for Echo Reading: a small Whisper speech model that runs inside the browser.
// The reader's audio stays on the device; only the model files are downloaded (once, then cached).
import { pipeline, env } from 'https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.8.1/dist/transformers.min.js';

env.allowLocalModels = false;
const pipes = {};

function key(c) { return c.model + '|' + JSON.stringify(c.dtype) + '|' + (c.device || 'wasm'); }

function get(c, report) {
  const k = key(c);
  if (!pipes[k]) {
    const files = {};
    pipes[k] = pipeline('automatic-speech-recognition', c.model, {
      dtype: c.dtype,
      device: c.device || 'wasm',
      progress_callback: (p) => {
        if (p && p.status === 'progress' && p.file) {
          files[p.file] = [p.loaded || 0, p.total || 0];
          let l = 0, t = 0;
          for (const f in files) { l += files[f][0]; t += files[f][1]; }
          if (report) report(l, t);
        }
      }
    }).catch((e) => { delete pipes[k]; throw e; });
  }
  return pipes[k];
}

self.onmessage = async (e) => {
  const m = e.data || {};
  try {
    if (m.type === 'load') {
      const t0 = performance.now();
      await get(m.cfg, (l, t) => postMessage({ type: 'progress', loaded: l, total: t }));
      postMessage({ type: 'ready', ms: performance.now() - t0 });
      return;
    }
    if (m.type === 'run') {
      const asr = await get(m.cfg);
      const t0 = performance.now();
      const out = await asr(m.audio, { chunk_length_s: 30, stride_length_s: 5 });
      postMessage({ type: 'result', id: m.id, text: (out && out.text) || '', ms: performance.now() - t0 });
    }
  } catch (err) {
    postMessage({ type: 'error', id: m.id, error: String((err && err.message) || err) });
  }
};
