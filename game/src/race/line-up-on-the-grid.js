// Twelve karts, two by two, behind the line.
import { besideTheLine } from '../tracks/measure-the-line.js';
import { wrap } from '../kit/small-sums.js';
import { seededDice } from '../kit/seeded-dice.js';
import { freshMind } from '../rivals/drive-a-rival.js';

export const gridSlot = (place) => ({ back: 5 + (place - 1) * 4.3, side: place % 2 ? -3.4 : 3.4 });
const noughts = () => ({ drifts: 0, spins: 0, hits: 0, tips: 0, slabs: 0, bridges: 0, shortcuts: 0, apexes: 0, items: 0, tows: 0, passes: 0, lines: 0, matches: 0 });

export function lineUpOnTheGrid(track, racers, playerKey, seed, pace) {
  return racers.map((racer, i) => {
    const slot = gridSlot(i + 1), s = wrap(-slot.back, track.length), p = besideTheLine(track.line, s, slot.side), dice = seededDice(seed * 97 + i * 7919 + 13), isPlayer = racer.key === playerKey;
    return {
      id: i, racer, isPlayer, dice, mind: freshMind(dice, i), wary: dice(), pace: isPlayer ? 1 : pace * (0.985 + 0.022 * dice()), input: { steer: 0, gas: false, brake: false, drift: false, use: false },
      x: p.x, z: p.z, course: p.course, speed: 0, steer: 0, slide: 0, height: 0, flip: 0,
      s, wasS: s, side: slot.side, index: Math.round(s / track.line.step) % track.line.n, lane: null, laneIndex: 0, verge: false, covered: -slot.back,
      lap: 1, laps: [], lapFrom: 0, best: Infinity, place: i + 1, finished: false, time: 0,
      drift: 0, driftFor: 0, pips: 0, boost: 0, boostFull: 1, boostWhy: '', spin: 0, safe: 0, flat: 0, king: 0, sand: 0, hop: 0, rattle: 0, tow: 0, wheelspin: 0, fly: null,
      item: null, ends: null, nextPip: null, onLine: null, lastLine: null, drawing: null, heldFor: 0, usePressed: false, revved: null, launched: false, scraped: -9, count: noughts(), won: { drift: 0, line: 0, cut: 0 }, worst: i + 1,
    };
  });
}
