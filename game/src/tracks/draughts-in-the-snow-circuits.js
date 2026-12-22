// Draughts in the Snow: red men, black men, white drifts.
import { nameTheCorners, shareOut } from './name-the-corners.js';
const names = nameTheCorners(['Huff', 'Double Jump', 'Crown Me', 'Back Row', 'Red Man', 'Black Man', 'Frost', 'Single Corner', 'Double Corner', 'Trap', 'Move', 'King Row'], ['Slide', 'Bend', 'Skid', 'Turn']);
export const draughtsInTheSnowCircuits = [
  { key: 'crownme', name: 'Crown Me Ridge', points: [[-150, 116], [-40, 120], [70, 116], [140, 124], [184, 78], [150, 30], [84, 34], [50, -6], [96, -40], [160, -60], [150, -116], [80, -130], [10, -104], [-10, -50], [-60, -20], [-110, -56], [-160, -40], [-150, 20], [-190, 70]], cornerNames: shareOut(names, 0) },
  { key: 'huff', name: 'Huff and Puff', points: [[-200, 20], [-170, 84], [-90, 96], [0, 90], [90, 96], [170, 80], [196, 20], [150, -14], [96, 14], [36, 10], [20, -44], [74, -70], [80, -124], [14, -144], [-40, -108], [-50, -40], [-100, -14], [-150, -44]], cornerNames: shareOut(names, 1) },
  { key: 'doublejump', name: 'Double Jump', points: [[-130, 134], [-20, 136], [80, 132], [130, 96], [104, 50], [112, 0], [164, -30], [180, -84], [130, -120], [66, -92], [16, -44], [-36, -76], [-40, -132], [-100, -150], [-146, -110], [-124, -54], [-150, -4], [-126, 44], [-150, 96]], cornerNames: shareOut(names, 2) },
];
