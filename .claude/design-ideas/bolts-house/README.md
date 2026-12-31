# Bolt's house: the points store

The store plan for the next phase. Mock-ups only; nothing here is built.

## Decided by the teacher, 31 December 2026

- A house beside Bolt on the points hill. Tap it to go inside, on its own screen.
- Three things to save up for: new rooms, furniture and a toy collection.
- Rooms are the big prizes. Furniture and toys are quick wins.
- The hill shows every point ever earned. It never shrinks when points are spent.
- Things not bought yet are a clear shadow: the exact shape, flat and pale, with no inner detail. A coloring-book version, with drawn outlines, was turned down.
- Students buy the lab with points. Nothing in the house ever earns points; only reading does.
- The robots live on a robot shelf that scrolls. The next part shows at the edge, because young children may not scroll unless they can see more.
- The look is slightly older than the first drawings.
- Bolt is an engineer with a lab, and he builds other robots. The collection is those robots, because the students like Pokemon. Ours are original: no known characters or look-alikes, and no random draws.
- The teacher picks one of the art director's concepts before any more mock-ups.

## How it would be built

**Built so far:** the house on the hill, Bolt's room with its six things, the lab with its door on the hill, and all 30 robots (`house.js`, `house-art.js`, `house.css` in the main folder). "New!" shows only when something can be bought that could not be at the last visit. The house appears after a reader's first sentence. The robots are drawn in `robots.js`, with sheets in `robots30.png` and `robots30-shadows.png`; the app's copy is in `house-art.js`. Not built: the tower and the kitchen.

**Points to spend are worked out, never stored.** Points to spend = all points earned, minus the price of everything owned. The hill keeps using all points earned, so spending cannot touch it, and points students already have count from day one.

1. **Save what is owned.** Add one list to each student's progress: item and price paid. Keeping the price means changing prices later cannot take anything away.
2. **Let the server keep it.** `clean()` in `api/_db.mjs` drops anything it does not know, so the new list has to be added there or purchases vanish at the next save.
3. **Join two devices.** `Sync.merge` in `sync.js` must keep the things bought on both. If a student spends the same points on two offline devices, they keep both things and "points to spend" shows 0 until they earn more. Nobody loses a toy.
4. **Draw the house** in a new file, `house.js`, in the same style as `bolt.js`: small drawings in code, so there are no pictures to download and it works offline.
5. **Add the screens:** the house on the home screen, the rooms, and the buying step.

Order: the living room with a few pieces of furniture first, tried with real students, then more rooms, then the toy room.

"Reset progress" also empties the house, because it clears the points. The warning there should say so.

## Prices

A round earns about 60 to 100 points, and the same sentence earns little after three tries on one day, so students cannot farm one line. Prices should give a new student something in the first session and make a room take about a week. Check them against real students' points on the teacher page before launch.

**Measured, 31 December.** The teacher got about 400 points for one good match of 5 rounds. By the scoring rules a perfect match on five different sentences gives about 600, and about 420 if the same sentence is read every round, because only the first three tries a day count in full. A reader who scores around 70 gets 300 to 450. So the lab (800) is only two matches, and everything drawn so far (8,250) is about 20. Proposed, not decided: lab 1,200, tower 4,000, kitchen 8,000, with furniture and first robots unchanged so the first match still buys something.

The teacher expects one or two matches a day, so 400 to 800 points. At the proposed prices the rooms (13,200), all 24 robots (8,400) and the furniture (1,050) come to 22,650 points: about 57 matches, or four to eight weeks.

## The 30 robots (decided)

The teacher wants 30, with the more epic ones costing more, and a helper should take one or two matches, and a legend about two weeks.

| Tier | Robots | Points each | Matches at 400 |
|---|---|---|---|
| Helper | 10 | 500 | 1 or 2 |
| Super | 10 | 800 | 2 |
| Epic | 7 | 2,500 | about 6 |
| Legend | 3 | 8,000 | 20 (about two weeks) |

The teacher asked for a pulsing aura on the epics, to sell their status. One color for each rarity: epics purple, legends gold with sparkles. Soft and see-through: about 45% at its strongest, and it fades to nothing before the edge of the arch, with no hard line. Each epic in its own color was tried first; the teacher prefers one color per rarity. What is behind it stays dark (midnight for epics, dark amber for legends): on a similar shade the glow cannot be seen, and on white the teacher found it cheap. The glow follows the robot's own shape, also around its shadow, and stands still for people who turn motion off (`aura` in `house-art.js`).

**The house and the lab's door on the hill** use the same idea to say "tap me": a warm light that pulses behind them and fades to nothing. The teacher turned down the earlier version, a thin pale outline: "The house should have a clicking aura not just outline."

All 30 cost 54,500 points: about 136 matches, or 10 to 20 weeks at one or two matches a day. The lab is 1,200. Check against real students' points.

## Chosen: concept 1, the Secret Lab

`concept-1.png`: a door in the hill, with the lab underneath. Turned down: the Tall Workshop (`concept-2.png`) and the Walking House (`concept-3.png`). Their robots can still be used.

**The door and the changing hill.** Tested on the real home screen at 85, 1,320 and 24,000 points and on four screen sizes (`hill-door.png`, `door.js`). Only the height of the hill changes, not its curve, so the house and door are one drawing hung from the top edge of the hill and move with it. The one tight spot is a low hill, where the door almost touches the points number: start the low hill about 20px higher, and use a smaller door on the smallest phones.

**Mysteries: clear shadow.** The teacher chose A in `fade.png` (`fade.js`): the exact shape in one flat, pale color. Building a robot turns the shadow into color. It is made from the real robot by a filter, so new robots need no extra drawing.

`concepts.js` draws all three, and needs `bolt.js`.

## The art

`secret-lab.js` draws everything (the functions are listed at its top); `lab-sheet.png` shows it all and `lab-home.png` shows it on the real home screen. There are 12 robots of the planned 24, six things for Bolt's room, and the house growing with the lab (800 points), the tower (1,500) and the kitchen (2,500). Still to draw: the insides of the tower and kitchen, and 12 more robots. A Korean speaker should check the Korean.

## The buying steps

`flow/` holds a mock-up you can tap through. It was tested for the steps only and its art is the old version that was turned down.

- Home, house, room, then tap a mystery: "What is it?", a clue, the price and "Open it!". The name appears only after buying.
- Not enough points: shows how many more are needed, and a "Race Bolt!" button.
- Suggested shelf: two robots across, about six on screen, next row half cut off, "7 of 24" at the top.
- Still to do: a real clue for every mystery.
