// Remembers medals, best laps, found shortcuts, cups and settings between visits.
const NAME = 'knock-on-cup';
const fresh = () => ({ racer: 'pawn', pace: 'gentle', circuit: 'opening', backwards: false, sound: true, laps: {}, ghosts: {}, found: {}, won: {}, cups: {} });
let kept = fresh();
try { kept = { ...fresh(), ...JSON.parse(localStorage.getItem(NAME) ?? '{}') }; } catch { /* a private window keeps nothing */ }
export const won = () => kept;
export function keep(change) { Object.assign(kept, change); try { localStorage.setItem(NAME, JSON.stringify(kept)); } catch { /* no room, no matter */ } }
