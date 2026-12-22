// Everything a tile box can hold.
import { marble } from './marble-rolls-ahead.js';
import { spinningTop } from './spinning-top-hunts.js';
import { loadedDice } from './loaded-dice-boost.js';
import { jacks } from './jacks-on-the-road.js';
import { tileWall } from './tile-wall-stands-behind.js';
import { crown } from './crown-makes-a-king.js';
import { tiddlywink } from './tiddlywink-flips-you-over.js';
import { sandTimer } from './sand-timer-slows-the-front.js';
export const eightItems = { marble, top: spinningTop, dice: loadedDice, jacks, wall: tileWall, crown, wink: tiddlywink, sand: sandTimer };
