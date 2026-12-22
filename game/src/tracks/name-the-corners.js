// Every corner in the cupboard has a name. A world gives its first words and its last words.
export function nameTheCorners(firsts, lasts) {
  const names = [];
  for (let k = 0; k < lasts.length; k++) for (let i = 0; i < firsts.length; i++) names.push(`${firsts[i]} ${lasts[(i + k) % lasts.length]}`);
  return names;
}
/** Shares a world's names out so its three circuits never repeat one. */
export const shareOut = (names, part) => names.slice(part * 16, part * 16 + 16);
