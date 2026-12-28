# Echo Reading

Listen, say it back, hear yourself. Two sections of reading practice for young ESL readers. Beginner: 12 units of very short first sentences. Intermediate: five levels with easy sound-pattern sentences, big words, two-sentence phonics practice, and short stories.

- `index.html`: the whole app (no build step)
- `starter.js`: the Beginner units: each sentence, its Korean meaning and its "Now you!" frame
- `passages.js`: every Intermediate sentence and story, in reading order
- `vocab.js`: words students may not know, with Korean and how to say them
- `words.html`: printable word lists by level or passage
- `audit.html`: the teacher listens to new recordings here and marks each one OK or Redo
- `review/`: recordings waiting for that check; the app only plays them on `index.html?preview=1`
- `tools/publish.py`: puts the approved ones live (`python3 tools/publish.py results.txt`, using the text from "Copy results")
- `p/`: recorded passages and words (natural American voice)
- `w/`: single-word clips for tap-to-hear
- `audio.json`: sentence timings and the word-to-file map

The reader's own recordings stay in the browser's memory only and are never uploaded or saved.
