// CROWN: for five seconds nothing can hit you, and everyone you touch spins.
import { tellEveryone } from '../race/tell-everyone.js';
export const KING_SECONDS = 5.2;
export const crown = {
  key: 'crown', name: 'CROWN', colour: '#ffb300', says: 'King for five seconds: faster, and nothing sticks.',
  use(race, kart, double) { kart.king = KING_SECONDS * (double ? 1.7 : 1); kart.sand = 0; tellEveryone(race, 'king', kart); },
  worthIt: () => true,
};
