// Where the spots go on half a domino, from nought to six.
const a = 0.27;
const spots = { 0: [], 1: [[0, 0]], 2: [[-a, a], [a, -a]], 3: [[-a, a], [0, 0], [a, -a]], 4: [[-a, a], [a, a], [-a, -a], [a, -a]], 5: [[-a, a], [a, a], [0, 0], [-a, -a], [a, -a]], 6: [[-a, a], [a, a], [-a, 0], [a, 0], [-a, -a], [a, -a]] };
export const pipSpots = (n) => spots[n] ?? [];
