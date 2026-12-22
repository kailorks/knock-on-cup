// Marble Quay: glass marbles in green water.
import { nameTheCorners, shareOut } from './name-the-corners.js';
const names = nameTheCorners(["Cat's Eye", 'Glass', 'Alley', 'Shooter', 'Swirl', 'Pearl', 'Steely', 'Aggie', 'Oxblood', 'Ring', 'Keepsies', 'Bumbo'], ['Quay', 'Roll', 'Curve', 'Sweep']);
export const marbleQuayCircuits = [
  { key: 'catseye', name: "Cat's Eye Bay", points: [[-195, 21], [-107, 82], [-45, 117], [73, 97], [163, 79], [199, 0], [133, -20], [73, -17], [39, 10], [-29, 25], [-63, -32], [-9, -50], [62, -69], [97, -116], [32, -154], [-73, -132], [-120, -90], [-181, -41]], cornerNames: shareOut(names, 0) },
  { key: 'keepsies', name: 'Keepsies Pier', points: [[-150, 120], [-30, 122], [80, 118], [100, 74], [50, 50], [-20, 52], [-40, 10], [10, -12], [90, -6], [150, -30], [150, -90], [90, -120], [0, -100], [-70, -122], [-140, -110], [-162, -50], [-132, 0], [-176, 60]], cornerNames: shareOut(names, 1) },
  { key: 'shooter', name: 'Shooter Shoals', points: [[-200, 0], [-160, 80], [-80, 92], [10, 90], [110, 92], [184, 70], [196, 6], [140, -44], [70, -24], [16, -50], [30, -108], [-26, -142], [-80, -106], [-80, -44], [-130, -24], [-184, -52]], cornerNames: shareOut(names, 2) },
];
