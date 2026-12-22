// Replays a race up to one moment and holds it there. Nothing is drawn that a player would not see.
import { stepTheRace, TICK } from '../race/step-the-race.js';
import { seededDice } from '../kit/seeded-dice.js';
import { fourPhotographs } from './four-photographs.js';

export function readTheAddress(query) {
  const asked = new URLSearchParams(query), name = asked.get('shot'); if (!name) return null;
  const shot = { ...(fourPhotographs[name] ?? {}), name };
  for (const [k, v] of asked) if (k !== 'shot') shot[k] = v === '' || Number.isNaN(Number(v)) ? v : Number(v);
  return shot;
}
export function takeAPhotograph(shot, race, draw) {
  Math.random = seededDice(shot.seed + 99);
  const past = shot.at === 'finish' ? () => race.player.finished && race.clock > race.player.time + (shot.after ?? 0.12) : () => race.clock >= shot.at;
  const runUp = [];
  while (!past() && race.clock < 240) {
    const close = shot.at === 'finish' ? race.player.covered > race.laps * race.track.length - 70 : race.clock > shot.at - 2.2;
    if (!close) race.news.length = 0;
    stepTheRace(race); runUp.push(0); if (close) draw(race.clock, TICK);
  }
  return race;
}
