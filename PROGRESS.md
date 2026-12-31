# Progress

Last updated: 31 December 2026. Work is on the branch `claude/ecstatic-hawking-hc1mj1`. The preview has everything students and the teacher use. The public site is still the version from 8 December.

## Next step

**Teacher: open `record.html`, press Read Unit 1 in one take, read the page from top to bottom, press Stop and save, then Download, and give Claude the file.** Claude cuts it into clips, cleans it, evens out the volume and adds it to the preview.

## Done

- Beginner section: 12 units, 120 sentences, all with Korean. Levels 1 to 5 are now Intermediate.
- Name and PIN sign-in, with progress saved online, and a teacher page for adding students and new PINs. It links to recording, the audio check and the picture check, and they link back.
- Home screen: points as a hill with Bolt on top. The covered text on small phones is fixed.
- Pictures for the 120 Beginner sentences: all checked by the teacher. 119 approved; "I like Pikachu." has no picture, because Pikachu himself cannot be used (copyright).
- Recording page: a whole unit in one take, or line by line. Tested with recorded voices, not yet with a real microphone.
- `tools/cut-take.mjs` turns one take into finished clips. Tested on two pretend takes with repeats, a cough, a skipped word and background noise.
- All 120 Beginner sentences and their 167 words in the Heart voice, until the teacher's own recordings replace them. Intermediate stays in Michael's voice (the teacher's decision).
- Two design agents for Claude Code: `art-director` for the big idea and `ui-designer` for layout and building. They learn from eight designers and sources in `.claude/designers/`.

## Waiting for the teacher

- [ ] Try Bolt's room, the lab and the robots on the preview, and check their 75 clips on the audit page (Bolt's house)
- [ ] Record Unit 1 in one take
- [ ] Check Beginner in the Heart voice on `audit.html`. Listen closely to no, know, he and who.
- [ ] Remove the test student "ZZ Test" on `teacher.html`
- [ ] Try one unit with a real student. The word check has only been tested with computer voices.
- [ ] Decide when to update the public site

Students see "Coming soon" in Beginner until recordings are approved. If the teacher records Beginner, the computer-voice Beginner clips do not need checking.

## Waiting for Claude

- [ ] Put approved recordings and pictures live: `python3 tools/publish.py results.txt`
- [ ] Cut the teacher's take: `node tools/cut-take.mjs <file> u1 --save`
- [x] The lab (1,200 points) and 30 robots: Helper 500, Super 800, Epic 2,500, Legend 8,000. On the preview
- [ ] Bolt's house, later: the tower and the kitchen, after real students have tried the lab
- [ ] Delete `voices.html` once the voices are settled

## Bolt's house (the points store)

The plan, the teacher's decisions and the tappable mock-up (`lab.html`) are in `.claude/design-ideas/bolts-house/`. Built: the house on the hill, Bolt's room with six things to buy, and the lab under the hill with a shelf of 30 robots (`house.js`, `house-art.js`, `house.css`). It only shows with `?preview=1`. To show it to everyone, set `OPEN` to `true` in `house.js`, after its 75 voice clips are approved on the audit page.

## Ideas, not agreed yet

- "Choose a unit" screen: the current unit as one big card with a Go! button, a picture for each unit, and no "0/10" on units not started
- Three small home screen ideas, listed in `.claude/app-notes.md`

The SongMatch practice screen in `.claude/design-ideas/` belongs to another project and is only stored here.
