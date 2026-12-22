// What a box gives depends on where you are. The leader draws tiles to defend with; the back draws comebacks.
//            front of the field ........ back of the field
const chances = {
  jacks: [34, 20, 8, 0], wall: [34, 18, 6, 0], marble: [22, 26, 18, 6], top: [0, 20, 22, 16],
  dice: [10, 16, 20, 22], wink: [0, 0, 12, 20], sand: [0, 0, 8, 18], crown: [0, 0, 6, 18],
};
export function drawAnItem(place, field, dice) {
  const back = ((place - 1) / Math.max(1, field - 1)) * 3, low = Math.floor(back), t = back - low;
  const odds = Object.entries(chances).map(([key, c]) => [key, c[low] * (1 - t) + c[Math.min(3, low + 1)] * t]);
  let left = dice() * odds.reduce((sum, [, o]) => sum + o, 0);
  for (const [key, o] of odds) { left -= o; if (left <= 0) return key; }
  return 'marble';
}
