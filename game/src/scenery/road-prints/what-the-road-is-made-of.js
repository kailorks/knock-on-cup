// Each world lays its road from its own game.
import { chessSquares } from './chess-squares.js';
import { cardBacks } from './card-backs.js';
import { pierPlanks } from './pier-planks.js';
import { jigsawPieces } from './jigsaw-pieces.js';
import { backgammonPoints } from './backgammon-points.js';
import { inlaidMahogany } from './inlaid-mahogany.js';
import { draughtsSquares } from './draughts-squares.js';
import { bowlingLane } from './bowling-lane.js';
export const whatTheRoadIsMadeOf = { downs: chessSquares, cards: cardBacks, quay: pierPlanks, jigsaw: jigsawPieces, dunes: backgammonPoints, baize: inlaidMahogany, snow: draughtsSquares, alley: bowlingLane };
