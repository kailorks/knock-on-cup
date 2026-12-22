// The eight boards in the cupboard.
import { chessboardDowns } from './chessboard-downs.js';
import { houseOfCards } from './house-of-cards.js';
import { marbleQuay } from './marble-quay.js';
import { jigsawMeadow } from './jigsaw-meadow.js';
import { backgammonDunes } from './backgammon-dunes.js';
import { billiardGreen } from './billiard-green.js';
import { draughtsInTheSnow } from './draughts-in-the-snow.js';
import { skittleAlley } from './skittle-alley.js';
export const eightWorlds = [chessboardDowns, houseOfCards, marbleQuay, jigsawMeadow, backgammonDunes, billiardGreen, draughtsInTheSnow, skittleAlley];
export const worldCalled = (key) => eightWorlds.find((w) => w.key === key) ?? eightWorlds[0];
