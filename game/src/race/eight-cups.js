// A cup is a world's three circuits in a row. Points go to every place, and the last race can still turn it over.
import { twentyFourCircuits } from '../tracks/twenty-four-circuits.js';
import { eightWorlds } from '../worlds/eight-worlds.js';
export const POINTS = [15, 12, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1];
export const eightCups = eightWorlds.map((world) => ({ key: world.key, name: `${world.name} Cup`, rounds: twentyFourCircuits.filter((c) => c.world === world.key) }));
export function startACup(key, backwards) { const cup = eightCups.find((c) => c.key === key) ?? eightCups[0]; return { ...cup, backwards, round: 0, points: {} }; }
export function scoreTheRound(cup, order) { order.forEach((kart, i) => { cup.points[kart.racer.key] = (cup.points[kart.racer.key] ?? 0) + POINTS[i]; }); cup.round++; return Object.entries(cup.points).sort((a, b) => b[1] - a[1]); }
