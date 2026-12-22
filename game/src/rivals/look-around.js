// The next kart ahead and the next behind, with the gap in metres.
export function gapAheadAndBehind(race, kart) {
  const at = (place) => { const other = race.order[place - 1]; return other && !other.finished ? { kart: other, gap: Math.abs(other.covered - kart.covered) } : null; };
  return { ahead: at(kart.place - 1), behind: at(kart.place + 1) };
}
