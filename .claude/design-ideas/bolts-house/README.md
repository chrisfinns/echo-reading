# Bolt's house: the points store

The store plan for the next phase. Mock-ups only; nothing here is built.

## Decided by the teacher, 31 December 2026

- A house beside Bolt on the points hill. Tap it to go inside, on its own screen.
- Three things to save up for: new rooms, furniture and a toy collection.
- Rooms are the big prizes. Furniture and toys are quick wins.
- The hill shows every point ever earned. It never shrinks when points are spent.
- Things not bought yet are a mystery: a dotted outline or a very faded silhouette. A coloring-book version, with clear outlines, was turned down.
- Students buy the lab with points. Nothing in the house ever earns points; only reading does.
- The robots live on a robot shelf that scrolls. The next part shows at the edge, because young children may not scroll unless they can see more.
- The look is slightly older than the first drawings.
- Bolt is an engineer with a lab, and he builds other robots. The collection is those robots, because the students like Pokemon. Ours are original: no known characters or look-alikes, and no random draws.
- The teacher picks one of the art director's concepts before any more mock-ups.

## How it would be built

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

## How many robots (proposed, not decided)

Five is too few to be exciting. Plan for 24 at launch in four sets of 6, with new sets added later.

| Set | Opens with | Price for each robot | Whole set |
|---|---|---|---|
| 1 | the lab | about 150 | 900 |
| 2 | the second room | about 250 | 1,500 |
| 3 | the third room | about 400 | 2,400 |
| 4 | the fourth room | about 600 | 3,600 |

All 24 cost about 8,400 points. At a guess of 300 points a day that is 28 days of reading, before the lab, rooms and furniture. Check the guess against real students first.

24 robots also makes two for each of the 12 Beginner units, so a robot's line can use a sentence from that unit ("I can jump.").
