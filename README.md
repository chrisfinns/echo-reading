# Echo Reading

Listen, say it back, hear yourself. Two sections of reading practice for young ESL readers. Beginner: 12 units of very short first sentences. Intermediate: five levels with easy sound-pattern sentences, big words, two-sentence phonics practice, and short stories.

- `index.html`: the whole app (no build step)
- `starter.js`: the Beginner units: each sentence, its Korean meaning and its "Now you!" frame
- `passages.js`: every Intermediate sentence and story, in reading order
- `vocab.js`: words students may not know, with Korean and how to say them
- `words.html`: printable word lists by level or passage
- `audit.html`: the teacher listens to new recordings here and marks each one OK or Redo
- `pics.js`, `pic/`: a picture for each Beginner sentence
- `record.html`: the teacher records their own voice for the Beginner units, a whole unit in one take or line by line, and downloads it
- `voices.html`: samples of other computer voices, to delete once a voice is chosen
- `pictures.html`: the teacher marks each picture OK, Redo or No picture; students only see approved ones
- `review/`: recordings waiting for that check; the app only plays them on `index.html?preview=1`
- `house.js`, `house-art.js`, `house.css`: Bolt's house, where points buy things for his room, then the lab under the hill and 30 robots for its shelf. Names, clues and prices are in `house-art.js`. Bought things are saved as `own` (thing and price paid); points to spend are worked out from that, so `pts` and the hill never go down. Only on the preview until `OPEN` in `house.js` is `true`. Its voice clips are in `b/`
- `sync.js`: keeps a signed-in reader's progress the same on every device; reading still works offline
- `teacher.html`: the teacher's page: every student's progress, adding students, new PINs, removing a student
- `api/`: the small server behind those two (Vercel functions + Postgres). Tables are made on first use
- `.claude/agents/`: two Claude Code design agents. `art-director.md` finds the big idea, mood and rewards; `ui-designer.md` decides layout, buttons and text, and builds the screen
- `.claude/app-notes.md`: what both agents must know about this app: Bolt, his world, the fixed rules and the teacher's feedback
- `.claude/designers/`: the designers the art director learns from, one file each; copy `_template.md` to add another
- `.claude/ui-guides/`: research the UI designer works from, such as how children use screens
- `.claude/design-ideas/`: designs that are ideas only, not built. SongMatch's practice screen is here until it moves to its own project
- `tools/look.js`: lets the art director see the designers' real work. It saves pictures from their websites into `.claude/designers/pictures/`, which is never committed because the art is theirs
- `tools/publish.py`: puts the approved ones live (`python3 tools/publish.py results.txt`, using the text from "Copy results" on either check page)
- `tools/cut-take.mjs`: cuts one long recording from `record.html` into finished clips in the teacher's voice
- `h/` and `t/`: single words in the Heart voice and the teacher's voice, for sentences they read (`vo` in `audio.json`)
- `p/`: recorded passages and words (natural American voice)
- `w/`: single-word clips for tap-to-hear
- `audio.json`: sentence timings and the word-to-file map

The reader's own recordings stay in the browser's memory only and are never uploaded or saved.

## Progress database

Set on the Vercel project, then redeploy:

- `DATABASE_URL`: added by itself when a Neon Postgres database is connected to the project
- `TEACHER_PASSWORD`: 8 characters or more, opens `teacher.html`

Saved online: the name, a scrambled PIN, points, scores and reading days. Without `DATABASE_URL` the app works as before and keeps progress on the device only.
