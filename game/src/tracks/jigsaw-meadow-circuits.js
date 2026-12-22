// Jigsaw Meadow: a field with a few pieces missing.
import { nameTheCorners, shareOut } from './name-the-corners.js';
const names = nameTheCorners(['Edge Piece', 'Blank', 'Knob', 'Socket', 'Sky', 'Missing', 'Spare', 'Wrong Way', 'Sofa', 'Border', 'Box Lid', 'Last'], ['Bend', 'Twist', 'Fit', 'Corner']);
export const jigsawMeadowCircuits = [
  { key: 'edge', name: 'Edge Piece Park', points: [[-160, 100], [-60, 100], [-30, 60], [10, 60], [40, 100], [140, 100], [164, 56], [120, 20], [120, -20], [164, -56], [140, -106], [40, -104], [10, -64], [-30, -64], [-60, -104], [-150, -102], [-176, -40], [-176, 50]], cornerNames: shareOut(names, 0) },
  { key: 'missing', name: 'The Missing Piece', points: [[-150, 126], [-20, 128], [100, 126], [164, 104], [160, 48], [96, 40], [60, 4], [90, -40], [150, -62], [140, -118], [70, -132], [24, -88], [-30, -70], [-50, -14], [-20, 36], [-62, 66], [-112, 34], [-116, -40], [-160, -56], [-192, 0], [-190, 84]], cornerNames: shareOut(names, 1) },
  { key: 'boxlid', name: 'Box Lid Loop', points: [[-170, 80], [-70, 82], [40, 78], [130, 88], [176, 40], [140, -4], [76, 6], [20, -20], [50, -66], [120, -74], [130, -122], [60, -144], [-40, -130], [-70, -80], [-40, -30], [-90, 6], [-150, -26], [-196, 10]], cornerNames: shareOut(names, 2) },
];
