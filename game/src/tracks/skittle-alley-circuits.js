// Skittle Alley: polished lanes after closing time.
import { nameTheCorners, shareOut } from './name-the-corners.js';
const names = nameTheCorners(['Gutter', 'Kingpin', 'Spare', 'Strike', 'Split', 'Turkey', 'Headpin', 'Foul Line', 'Pocket', 'Sleeper', 'Seven Ten', 'Perfect'], ['Hook', 'Lane', 'Curl', 'Bend']);
export const skittleAlleyCircuits = [
  { key: 'strike', name: 'Strike Alley', points: [[-190, 90], [-60, 92], [70, 90], [180, 94], [210, 46], [160, 12], [60, 20], [0, 24], [-40, -14], [0, -50], [90, -44], [160, -66], [150, -116], [60, -126], [-50, -112], [-110, -70], [-120, -10], [-180, 16], [-220, 50]], cornerNames: shareOut(names, 0) },
  { key: 'gutter', name: 'Gutter Ball', points: [[-160, 80], [-90, 116], [0, 112], [90, 118], [160, 84], [150, 24], [90, 6], [80, -46], [136, -80], [110, -132], [40, -126], [20, -66], [-16, -14], [-70, -24], [-80, -80], [-130, -116], [-184, -80], [-176, -10], [-196, 40]], cornerNames: shareOut(names, 1) },
  { key: 'perfect', name: 'Perfect Game', points: [[-210, 60], [-120, 66], [-20, 62], [90, 66], [190, 60], [226, 10], [180, -30], [110, -20], [56, -50], [80, -104], [30, -142], [-30, -112], [-34, -50], [-90, -30], [-130, -78], [-190, -90], [-226, -30]], cornerNames: shareOut(names, 2) },
];
