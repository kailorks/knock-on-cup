// CROWN: for five seconds nothing can hit you, and everyone you touch spins.
import { tellEveryone } from '../race/tell-everyone.js';
export const KING_SECONDS = 5.2;
export const crown = {
  key: 'crown', name: 'CROWN', colour: '#ffb300', says: 'King for five seconds: faster, and nothing sticks.',
  use(race, kart) { kart.king = KING_SECONDS; kart.sand = 0; tellEveryone(race, 'king', kart); },
  worthIt: () => true,
};
