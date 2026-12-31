# Echo Reading: notes for the design agents

What both design agents need to know about this app. The agents themselves are general; everything that is only true here lives in this file. Add a line when the teacher gives feedback that will matter again.

## What it is

A phone-first web app where Korean children (about 6 to 11, many of them complete beginners in English) hear a short sentence, read it aloud and race Bolt the robot for points. The child is usually alone with a phone. The teacher has separate pages.

In three words: playful, clear, encouraging.

Guide to use: `.claude/ui-guides/children.md`.

Designers that suit it: `andy-j-pizza` (ideas and characters), `zenvironments` (places and hidden details, nature side only), `chris-do` (type and contrast). The music sources (`goodhertz`, `teenage-engineering`, `winamp-skins`, `robert-beatty`, `studio-moross`) are for other projects; borrow from them here only if it stays gentle and clear for a 6-year-old.

## What the teacher has told us

- Too much on one screen is the first thing to fix. Cut before you add.
- Points should be big and exciting, not a line of small text.
- Text must never be covered or overlap, on any phone size.
- No mystery marks. If a child would ask "what is that?", explain it or remove it.
- Keep Bolt's look and personality. He is the star.
- Voices and art should feel gentle enough for children.
- Show three or four concepts first, then make mock-ups of the one the teacher picks.
- Art should feel slightly older: right for 8 and 9, still fine for 6. Go easy on smiley furniture, pink and baby pastels.
- Bolt's house: the teacher chose the Secret Lab (see `.claude/design-ideas/bolts-house/`). Things not bought yet are a clear shadow: the exact shape, flat and pale, with no inner detail. The first house on the hill looked amateurish: a flat, even box with matching windows.
- Anything that can be tapped must look like it from the first draft. Bolt's house looked like scenery until the teacher asked for a glow, a first-time tooltip and a hint that there is something to buy inside.
- The designers in `.claude/designers/` are visual taste. Their work may not be good design for an app screen.

## When two good ideas clash

In this order: the teacher's feedback, then a child can read it and knows what to tap, then the idea and the feeling, then polish.

## Bolt, his world and the rewards

- Bolt is always the same orange robot from `bolt.js`. Use its poses and faces; a new pose is fine, a new Bolt is not. He is flat and two-tone.
- He should be reacting to this child, now. Tapping him makes him jump.
- The home screen is a picture of the child's points as a hill with Bolt on top. The hill never gets smaller.
- Rich, detailed art belongs in Bolt's world: his home, a store, unit scenes, big wins. Line drawing goes in the world around him, in `--bInk` brown, never on him.
- Never draw an echo as colored rings round an open mouth. Andy J. Pizza has a character like that.
- Nothing creepy. Creatures are silly and friendly enough for a 6-year-old.
- No guilt: no lost streaks, sad faces or shrinking progress.

## Fixed rules

- Blue is the reader, orange is Bolt, yellow is the one main button and today's points. Red is only for the live microphone and for problems. Colors are the variables in `:root` in `index.html`; use them.
- Andika for text the child reads aloud. Lexend for everything else. No new fonts.
- One obvious thing to tap per screen. On a screen for choosing, that means one highlighted choice (the child's next unit) and the rest quieter. Buttons at least 48px high.
- English for children: very short, everyday words, with Korean help beside it. Korean is never smaller than 14px, and 16px or more on buttons. It must go away when Korean help is turned off.
- Must work at 390x844, 360x640, 320x568 and 1280x800, in light and dark, and with reduced motion.
- Pictures come from `pic/` through `pics.js`. Students only see a picture the teacher has approved on `pictures.html`, so a design must still work without it.
- No build step, no new libraries. Inline SVG and CSS.

## Ideas pitched, not built

For the home screen, best first. The teacher has not chosen any of these yet.

1. Today's points become a sun in the sky, so the main button is the only yellow thing on the hill.
2. After the points count up, Bolt looks down at the button, so the child looks there too.
3. In dark mode the hill gets darker. At the moment it is brighter than in light mode.

## Known problems

None at the moment.
