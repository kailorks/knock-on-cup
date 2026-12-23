// The numbers printed along the foot are counted from the game itself, never typed in.
import { twentyFourCircuits } from '../tracks/twenty-four-circuits.js';
import { twelveRacers } from '../racers/twelve-racers.js';
import { eightItems } from '../items/eight-items.js';
import { eightWorlds } from '../worlds/eight-worlds.js';
import { eightHouseRules } from '../house-rules/eight-house-rules.js';
import { eightCups } from '../race/eight-cups.js';
import { layoutFacts } from '../tracks/layout-facts.js';

export const trueCounts = {
  worlds: eightWorlds.length, cups: eightCups.length, rules: eightHouseRules.length, circuits: twentyFourCircuits.length, layouts: twentyFourCircuits.length * 2, racers: twelveRacers.length, items: Object.keys(eightItems).length,
  corners: Object.entries(layoutFacts).reduce((n, [key, f]) => n + (key.endsWith('-back') ? 0 : f.corners), 0), runs: Object.values(layoutFacts).reduce((n, f) => n + f.runs, 0), shortcuts: Object.values(layoutFacts).reduce((n, f) => n + f.shortcuts, 0), medals: twentyFourCircuits.length * 6,
};
export const countsLine = () => { const t = trueCounts; return `${t.layouts} LAYOUTS IN ${t.worlds} WORLDS · ${t.runs} DOMINO RUNS · ${t.shortcuts} SHORTCUTS · ${t.corners} NAMED CORNERS · ${t.racers} RACERS · ${t.items} ITEMS · ${t.rules} HOUSE RULES · ${t.cups} CUPS · ${t.medals} MEDALS`; };
