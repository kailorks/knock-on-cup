// The whole atlas: eight worlds, three circuits each, all raced both ways.
import { chessboardDownsCircuits } from './chessboard-downs-circuits.js';
import { houseOfCardsCircuits } from './house-of-cards-circuits.js';
import { marbleQuayCircuits } from './marble-quay-circuits.js';
import { jigsawMeadowCircuits } from './jigsaw-meadow-circuits.js';
import { backgammonDunesCircuits } from './backgammon-dunes-circuits.js';
import { billiardGreenCircuits } from './billiard-green-circuits.js';
import { draughtsInTheSnowCircuits } from './draughts-in-the-snow-circuits.js';
import { skittleAlleyCircuits } from './skittle-alley-circuits.js';

const at = (world, list) => list.map((c) => ({ ...c, world }));
export const twentyFourCircuits = [
  ...at('downs', chessboardDownsCircuits), ...at('cards', houseOfCardsCircuits), ...at('quay', marbleQuayCircuits), ...at('jigsaw', jigsawMeadowCircuits),
  ...at('dunes', backgammonDunesCircuits), ...at('baize', billiardGreenCircuits), ...at('snow', draughtsInTheSnowCircuits), ...at('alley', skittleAlleyCircuits),
];
export const circuitCalled = (key) => twentyFourCircuits.find((c) => c.key === key) ?? twentyFourCircuits[0];
