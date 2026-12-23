# Knock-On Cup

[![make.fun: best-kart-racer-game-20261222-1600](https://make.fun/badge/best-kart-racer-game-20261222-1600.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600)
[![rank](https://make.fun/badge/best-kart-racer-game-20261222-1600/kailorks/knock-on-cup/rank.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600/leaderboard)
[![reward](https://make.fun/badge/best-kart-racer-game-20261222-1600/kailorks/knock-on-cup/reward.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600)

**Clip the gold tile at the apex. The run falls ahead of you, and its last slab lands on the leaders.**

A kart racer in a games cupboard. Twelve board-game pieces race round eight worlds built of chessmen, cards, marbles, jigsaw pieces and dice. Along the inside of the best corners stand runs of dominoes. Drive the tight line, clip the gold tile, and the run goes down beside the road faster than any kart. The last tile is a red slab. It falls across the road, flattens whoever is under it, and lies there as a ramp for everyone behind.

The leader cannot tip a run. Only a chaser can. There is no rubber band, because the comeback is a corner taken well.

![You tipped the run from second. The slab is 0.3 seconds from the leader, who has turned round to look](screenshots/1-the-slab-lands-on-the-leader.jpg)

## Play

```sh
node serve.ts      # then open http://localhost:8080 in desktop Chrome
```

| Keys | Mouse | Does |
| --- | --- | --- |
| Up or W | left button | throttle |
| Left, Right or A, D | move | steer |
| Down or S | | brake, then reverse |
| Space or Shift, held | right button | drift |
| E or Enter | wheel | use the item |
| Q | | look back |
| 1, 2 | | pick the house rule, when you are last |
| P, R, M | | pause, restart, sound |

## What is in it

- 24 circuits, each both ways round: 48 layouts, 281 named corners, 192 domino runs.
- 96 shortcuts. One on each layout is hidden behind a wall of standing tiles, and costs you half your speed unless you arrive with a boost. The other crosses a ditch, and is open only while a run's slab is down as its bridge.
- 12 racers with their own top speed, grip and weight.
- 8 items: marble, spinning top, loaded dice, jacks, tile wall, crown, tiddlywink and sand timer. The further back you are, the better the draw.
- Every item comes on a domino with a number at each end. The last tile played leaves an open end on the table. If yours matches it, the item counts double: three marbles, two tops, a double wall.
- 8 house rules. Each time the leader starts a lap, whoever is last picks one of two cards, and it holds for everyone: slick felt, open gates, wild tiles, a heavy crown.
- The racing line is printed on the road as ivory pips. Run over six in ten of a corner's pips and it pays a boost on the way out, up to 0.55 seconds. The rivals drive it too.
- The last slab teeters for up to 0.6 seconds, and goes over when somebody is about to pass under it. The driver under it turns round to look.
- A drift fills pips on a domino, up to six. Each pip is 0.27 seconds of boost.
- Drivers have faces. A rival with you on its tail glances over its shoulder, and one under a falling slab turns right round to stare at it.
- One hit is one spin. After it nothing can touch you for two seconds.
- Before each start the camera looks the whole grid in the face. Pawns bank up at the corners and hop as the pack comes through.
- A single race, a three-round cup for each world, and a time trial with your ghost and three medals a layout.

## Where things are

`game/src/` has one folder for each part of the game, and one file for each rule.

| Folder | Holds |
| --- | --- |
| `rules/` | what makes it this game: apex tiles, falling runs, slabs, drift pips, one spin, slipstream, laps |
| `house-rules/` | the eight cards last place chooses from, one file each |
| `items/` | one file for each of the eight items |
| `tracks/` | the circuits as drawn points, and what turns them into roads, racing lines, corners, runs and shortcuts |
| `rivals/` | how the other eleven steer, choose a lane, throw and find shortcuts, with the same controls as you |
| `race/` | grid, steps, cups |
| `worlds/`, `scenery/`, `figures/` | the look: palettes, giant pieces, and the models, all made in code |
| `feel/` | the chasing camera, lean, spin and squash, sparks, smoke, flames, tyre marks |
| `look/` | lacquer paint, sun, window light, corner shade, lens and glow |
| `hud/`, `menus/` | dashboard, cupboard |
| `sound/` | every noise and the tune, made with Web Audio |

## Check it

```sh
node tools/inspect-every-circuit.mjs        # every layout: bends, runs, shortcuts, clear edges
node tools/race-every-layout.mjs 0 16       # twelve rivals race sixteen layouts to the flag
node tools/play-with-real-keys.mjs race     # drives a race in Chrome through the keyboard (or: time, cup)
node tools/try-the-mouse.mjs                # throttle, steering, drift and pause with the mouse
node tools/photograph.mjs                   # takes the four screenshots again
```

The screenshots are real races, replayed from a seed to one moment. Three.js (MIT), Passion One and Barlow Condensed (OFL) are vendored under `game/vendor/`. Everything else was written for this game. MIT.
