// Backgammon Dunes: twenty-four long points of coloured sand.
import { nameTheCorners, shareOut } from './name-the-corners.js';
const names = nameTheCorners(['Bar', 'Blot', 'Doubling', 'Home Board', 'Prime', 'Pip', 'Bear Off', 'Anchor', 'Snake Eyes', 'Boxcar', 'Runner', 'Golden'], ['Point', 'Drift', 'Sweep', 'Hairpin']);
export const backgammonDunesCircuits = [
  { key: 'bearoff', name: 'Bear Off Flats', points: [[-200, 70], [-90, 76], [30, 70], [130, 74], [196, 40], [180, -20], [116, -30], [60, 6], [0, -10], [-6, -64], [60, -90], [66, -138], [-10, -152], [-70, -116], [-70, -50], [-120, -20], [-180, -40], [-224, 6]], cornerNames: shareOut(names, 0) },
  { key: 'doubling', name: 'Doubling Cube', points: [[-140, 120], [-30, 122], [70, 118], [140, 124], [160, 70], [108, 40], [114, -10], [164, -40], [150, -100], [80, -112], [50, -60], [-4, -44], [-46, -86], [-110, -112], [-160, -76], [-128, -20], [-166, 30], [-176, 90]], cornerNames: shareOut(names, 1) },
  { key: 'snakeeyes', name: 'Snake Eyes Pass', points: [[-184, 60], [-130, 92], [-40, 94], [60, 92], [130, 96], [186, 54], [180, -14], [120, -36], [104, -92], [50, -128], [-10, -100], [-22, -46], [-80, -30], [-104, -84], [-160, -88], [-200, -30]], cornerNames: shareOut(names, 2) },
];
