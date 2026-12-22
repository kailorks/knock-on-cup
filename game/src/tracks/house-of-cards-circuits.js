// House of Cards: a canyon of leaning court cards.
import { nameTheCorners, shareOut } from './name-the-corners.js';
const names = nameTheCorners(['Deuce', 'Trey', 'Jack', 'Trump', 'Spade', 'Club', 'Heart', 'Diamond', 'Joker', 'Flush', 'Cut', 'Ace'], ['Corner', 'Fold', 'Turn', 'Bluff']);
export const houseOfCardsCircuits = [
  { key: 'shuffle', name: 'Riffle Canyon', points: [[-170, 60], [-90, 64], [0, 60], [84, 66], [150, 100], [190, 62], [168, 4], [104, -10], [84, -58], [130, -104], [90, -142], [22, -120], [0, -62], [-52, -48], [-96, -86], [-150, -92], [-184, -46], [-196, 20]], cornerNames: shareOut(names, 0) },
  { key: 'tower', name: 'Card Tower', points: [[-140, 130], [-20, 134], [110, 130], [146, 88], [106, 50], [40, 54], [6, 20], [40, -14], [110, -10], [150, -50], [118, -96], [30, -98], [-50, -92], [-84, -130], [-140, -122], [-160, -60], [-128, -6], [-166, 50], [-172, 104]], cornerNames: shareOut(names, 1) },
  { key: 'ace', name: 'Ace High', points: [[-90, 140], [20, 140], [110, 138], [156, 100], [138, 40], [84, 14], [90, -40], [140, -84], [106, -130], [40, -128], [0, -84], [-40, -128], [-106, -130], [-140, -84], [-90, -40], [-84, 14], [-138, 40], [-150, 104]], cornerNames: shareOut(names, 2) },
];
