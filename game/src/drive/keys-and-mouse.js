// Reads the keyboard and the mouse. Take hold with the mouse and it steers; touch an arrow and the keys have it back.
import { clamp } from '../kit/small-sums.js';
const drive = { ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right', ArrowUp: 'gas', KeyW: 'gas', ArrowDown: 'brake', KeyS: 'brake', Space: 'drift', ShiftLeft: 'drift', ShiftRight: 'drift', KeyE: 'use', Enter: 'use', ControlLeft: 'use', KeyQ: 'behind', KeyC: 'behind', Digit1: 'one', Digit2: 'two' };
export function keysAndMouse(onKey) {
  const held = {}, mouse = { on: false, x: 0, left: false, right: false };
  addEventListener('keydown', (e) => { if (drive[e.code]) { held[drive[e.code]] = true; if (['left', 'right'].includes(drive[e.code])) mouse.on = false; if (e.code.startsWith('Arrow') || e.code === 'Space') e.preventDefault(); } if (!e.repeat) onKey(e.code, e); });
  addEventListener('keyup', (e) => { if (drive[e.code]) held[drive[e.code]] = false; });
  addEventListener('blur', () => { for (const k in held) held[k] = false; mouse.left = mouse.right = false; });
  addEventListener('mousemove', (e) => { mouse.x = (e.clientX / innerWidth) * 2 - 1; });
  addEventListener('mousedown', (e) => { if (e.target.closest?.('#cupboard')) return; if (e.button === 0) { mouse.left = true; mouse.on = true; } if (e.button === 2) mouse.right = true; });
  addEventListener('mouseup', (e) => { if (e.button === 0) mouse.left = false; if (e.button === 2) mouse.right = false; });
  addEventListener('contextmenu', (e) => e.preventDefault());
  const input = { steer: 0, gas: false, brake: false, drift: false, use: false, behind: false, pick: 0 };
  return {
    /** Left button: throttle. Right button: drift. Wheel or E: throw. */
    read() {
      const keys = (held.right ? 1 : 0) - (held.left ? 1 : 0);
      input.steer = mouse.on && !keys ? clamp(mouse.x * 2.1, -1, 1) : keys;
      input.gas = Boolean(held.gas || (mouse.on && mouse.left)); input.brake = Boolean(held.brake); input.drift = Boolean(held.drift || (mouse.on && mouse.right)); input.use = Boolean(held.use || mouse.wheel); input.behind = Boolean(held.behind); input.pick = held.one ? 1 : held.two ? 2 : 0;
      mouse.wheel = false; return input;
    },
    wheel() { mouse.wheel = true; },
  };
}
