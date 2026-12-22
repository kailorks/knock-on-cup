// One onlooker. They come in the world's colours, and there are hundreds of them.
import { ball, lathe, weld } from '../figures/build-from-parts.js';
export const pawnInTheCrowd = () => weld([[lathe([[0, 0], [0.55, 0], [0.5, 0.2], [0.24, 0.9], [0.45, 1.0], [0.2, 1.1]], 8), '#ffffff'], [ball(0.44, 8, 6), '#ffffff', 0, 1.45, 0]]);
