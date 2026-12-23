// The cards last place chooses from. Each one changes a number or two for a lap, for everybody.
import { doublePips } from './double-pips.js';
import { slickFelt } from './slick-felt.js';
import { longTow } from './long-tow.js';
import { everyTileMatches } from './every-tile-matches.js';
import { openGates } from './open-gates.js';
import { heavyCrown } from './heavy-crown.js';
import { fastTable } from './fast-table.js';
import { quickFuse } from './quick-fuse.js';
export const eightHouseRules = [doublePips, slickFelt, longTow, everyTileMatches, openGates, heavyCrown, fastTable, quickFuse];
export const PLAIN = { pipRate: 1, grip: 1, towReach: 1, towPays: 1, everyTileMatches: false, openGates: false, leaderPace: 1, boostLasts: 1, standsUp: 1 };
