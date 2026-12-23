// Penny Pawn: a soapbox with a round nose and a cream stripe.
import { block, deck, egg, pair } from './bench.js';
export const soapbox = ({ colour, trim }) => [deck(1.3, 2.7, 0.44, colour, 0.46, -1.3), egg(colour, 0, 0.6, 1.25, 0.62, 0.36, 0.72), deck(0.3, 2.1, 0.1, trim, 0.76, 0.0, 0, 0.12), egg(trim, 0, 0.7, 1.82, 0.17, 0.17, 0.17), block(1.24, 0.74, 0.26, colour, 0, 0.62, -0.98, 0.2), ...pair((s) => [deck(0.44, 1.3, 0.34, trim, 0.5, -0.66, s * 0.8), egg('#d8b04a', s * 0.8, 0.72, 0.3, 0.12, 0.08, 0.12)])];
