// Billiard Green: baize, brass and chalk under a long lamp.
import { nameTheCorners, shareOut } from './name-the-corners.js';
const names = nameTheCorners(['Chalk', 'Cushion', 'Pocket', 'Cue Ball', 'Spider', 'Baulk', 'Black Ball', 'Snooker', 'Side Spin', 'Rest', 'Screw', 'Break'], ['Corner', 'Cannon', 'Angle', 'Kiss']);
export const billiardGreenCircuits = [
  { key: 'break', name: 'Break Shot Bowl', points: [[-190, 100], [-70, 104], [60, 100], [180, 102], [208, 56], [170, 16], [90, 20], [40, -14], [80, -54], [170, -58], [196, -104], [130, -130], [10, -124], [-60, -90], [-60, -30], [-110, 10], [-170, -10], [-214, 40]], cornerNames: shareOut(names, 0) },
  { key: 'pocket', name: 'Corner Pocket', points: [[-150, 110], [-50, 112], [60, 112], [150, 104], [178, 60], [140, 28], [70, 40], [24, 4], [50, -44], [130, -48], [170, -88], [130, -130], [40, -122], [-20, -72], [-84, -100], [-150, -118], [-190, -74], [-160, -28], [-96, -10], [-88, 34], [-140, 44], [-186, 74]], cornerNames: shareOut(names, 1) },
  { key: 'baulk', name: 'Baulk Line', points: [[-170, 60], [-60, 66], [50, 60], [140, 70], [190, 30], [160, -20], [90, -24], [50, -70], [80, -122], [20, -150], [-40, -112], [-30, -50], [-84, -20], [-120, -66], [-176, -80], [-204, -20]], cornerNames: shareOut(names, 2) },
];
