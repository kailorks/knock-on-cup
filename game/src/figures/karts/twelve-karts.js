// Which kart each piece drives. No two are cut from the same pattern.
import { soapbox } from './soapbox.js';
import { rockingHorse } from './rocking-horse.js';
import { siegeTower } from './siege-tower.js';
import { royalCoach } from './royal-coach.js';
import { diceBox } from './dice-box.js';
import { rackedBalls } from './racked-balls.js';
import { bowlingShoe } from './bowling-shoe.js';
import { whirlingSaucer } from './whirling-saucer.js';
import { racket } from './racket.js';
import { stackedCounters } from './stacked-counters.js';
import { bottleCap } from './bottle-cap.js';
import { playingCard } from './playing-card.js';
import { runningGear } from './bench.js';
const twelveKarts = { pawn: soapbox, knight: rockingHorse, rook: siegeTower, queen: royalCoach, die: diceBox, eight: rackedBalls, skittle: bowlingShoe, top: whirlingSaucer, shuttle: racket, draught: stackedCounters, marble: bottleCap, joker: playingCard };
export const kartFor = (racer) => [...twelveKarts[racer.key](racer), ...runningGear(racer)];
