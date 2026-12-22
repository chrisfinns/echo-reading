# Echo Reading

Listen, say it back, hear yourself. Leveled reading practice for grade 2 ESL readers: easy sound-pattern sentences, big words, two-sentence phonics practice, and short stories.

- `index.html`: the whole app (no build step)
- `passages.js`: every sentence and story, in reading order
- `vocab.js`: words students may not know, with Korean and how to say them
- `words.html`: printable word lists by level or passage
- `audit.html`: the teacher listens to new recordings here and marks each one OK or Redo
- `review/`: recordings waiting for that check; the app never plays them
- `tools/publish.py`: puts the approved ones live (`python3 tools/publish.py results.txt`, using the text from "Copy results")
- `p/`: recorded passages and words (natural American voice)
- `w/`: single-word clips for tap-to-hear
- `audio.json`: sentence timings and the word-to-file map

The reader's own recordings stay in the browser's memory only and are never uploaded or saved.
