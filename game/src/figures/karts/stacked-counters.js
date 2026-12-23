// Mungo Stack: draughtsmen, fore and aft.
import { drum, lathe } from '../build-from-parts.js';
import { deck } from './bench.js';
const man = (paint, x, y, z, k) => [[lathe([[0, 0], [0.92, 0], [1, 0.08], [1, 0.26], [0.92, 0.34], [0, 0.34]], 28), paint, x, y, z, 0, 0, 0, [k, 1, k]], [lathe([[0.5, 0.34], [0.56, 0.39], [0.62, 0.34]], 28), paint, x, y, z, 0, 0, 0, [k, 1, k]]];
export const stackedCounters = ({ colour, trim }) => [...man(colour, 0, 0.26, -0.62, 0.92), ...man(trim, 0, 0.6, -0.72, 0.84), ...man(colour, 0, 0.26, 1.02, 0.78), ...man(trim, 0, 0.6, 1.02, 0.56), deck(1.0, 1.4, 0.34, colour, 0.44, -0.3), [drum(0.2, 0.2, 0.12, 16), '#d8b04a', 0, 0.98, 1.02]];
