# Progress

Last updated: 30 December 2026. Work is on the branch `claude/ecstatic-hawking-hc1mj1`. The preview has everything students and the teacher use. The public site is still the version from 8 December.

## Next step

**Teacher: record Unit 1 on `record.html` (35 lines), press Download Unit 1, and give Claude the zip.** Claude then trims it, evens out the volume and adds it to the app.

## Done

- Beginner section: 12 units, 120 sentences, all with Korean. Levels 1 to 5 are now Intermediate.
- Name and PIN sign-in, with progress saved online, and a teacher page for adding students and new PINs
- Home screen: points as a hill with Bolt on top. The covered text on small phones is fixed.
- Pictures for all 120 Beginner sentences
- Hands-free recording page. Tested with recorded voices, not yet with a real microphone.
- Level 1 re-recorded in the softer Heart voice: 37 sentences and 123 words
- Two design agents for Claude Code: `art-director` for the big idea and `ui-designer` for layout and building. They learn from eight designers and sources in `.claude/designers/`.

## Waiting for the teacher

- [ ] Record Unit 1
- [ ] Check the Unit 1 pictures on `pictures.html` and paste the results
- [ ] Check Level 1 in the Heart voice on `audit.html` and paste the results. 12 clips need close listening.
- [ ] Remove the test student "ZZ Test" on `teacher.html`
- [ ] Try one unit with a real student. The word check has only been tested with computer voices.
- [ ] Decide when to update the public site

Students see "Coming soon" in Beginner until recordings are approved. If the teacher records Beginner, the computer-voice Beginner clips do not need checking.

## Waiting for Claude

- [ ] Put approved recordings and pictures live: `python3 tools/publish.py results.txt`
- [ ] Write the step that turns the recording zip into app audio. Not built yet.
- [ ] Make the level button 48px high on the smallest phones (it is 44px)
- [ ] Delete `voices.html` once the voices are settled

## Ideas, not agreed yet

- "Choose a unit" screen: the current unit as one big card with a Go! button, a picture for each unit, and no "0/10" on units not started
- Store where points buy things for Bolt's home. Spending must not shrink the hill.
- Three small home screen ideas, listed in `.claude/app-notes.md`

The SongMatch practice screen in `.claude/design-ideas/` belongs to another project and is only stored here.
