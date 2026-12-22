// One slot, one button.
import { tellEveryone } from '../race/tell-everyone.js';
import { eightItems } from './eight-items.js';
export function useTheHeldItem(race, kart, input, dt) {
  if (kart.item) kart.heldFor += dt;
  const pressed = input.use && !kart.usePressed;
  kart.usePressed = input.use;
  if (!pressed || !kart.item || kart.spin > 0 || kart.fly || kart.finished) return;
  const item = eightItems[kart.item];
  if (item.use(race, kart) === false) return;
  kart.item = null; kart.count.items++;
  tellEveryone(race, 'used', kart, { key: item.key });
}
