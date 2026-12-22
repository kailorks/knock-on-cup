// Chessboard Downs: chequered lawns and clipped kings.
import { nameTheCorners, shareOut } from './name-the-corners.js';
const names = nameTheCorners(["Pawn's", "Bishop's", 'Castle', "Knight's", "Queen's", "King's", 'Gambit', 'Stalemate', 'Check', 'Rank', 'File', 'Endgame'], ['Elbow', 'Bend', 'Hook', 'Corner']);
export const chessboardDownsCircuits = [
  { key: 'opening', name: 'Opening Gambit', points: [[-150, 90], [-60, 96], [40, 92], [120, 84], [150, 40], [112, 4], [52, 6], [30, -30], [66, -66], [60, -112], [0, -124], [-44, -92], [-50, -36], [-92, -14], [-150, -20], [-180, 34]], cornerNames: shareOut(names, 0) },
  { key: 'castling', name: 'Castling Lane', points: [[-160, 110], [-40, 112], [90, 110], [150, 84], [148, 30], [92, 22], [20, 34], [-26, 10], [-10, -36], [50, -44], [100, -40], [140, -76], [110, -124], [50, -118], [10, -90], [-40, -96], [-70, -140], [-130, -136], [-150, -84], [-120, -40], [-140, 4], [-184, 40], [-190, 90]], cornerNames: shareOut(names, 1) },
  { key: 'endgame', name: 'Endgame Hill', points: [[-120, 128], [0, 124], [92, 128], [150, 92], [130, 40], [156, -20], [128, -78], [66, -88], [40, -44], [0, -30], [-36, -64], [-40, -118], [-96, -138], [-146, -102], [-136, -40], [-170, 14], [-166, 88]], cornerNames: shareOut(names, 2) },
];
