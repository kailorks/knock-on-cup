// The handful of sums every other file needs.
export const TAU = Math.PI * 2;
export const clamp = (v, low, high) => (v < low ? low : v > high ? high : v);
export const mix = (a, b, t) => a + (b - a) * t;
export const ease = (t) => { const c = clamp(t, 0, 1); return c * c * (3 - 2 * c); };
export const turnBetween = (from, to) => { let d = (to - from) % TAU; if (d > Math.PI) d -= TAU; if (d < -Math.PI) d += TAU; return d; };
export const toward = (value, goal, rate, dt) => goal + (value - goal) * Math.exp(-rate * dt);
export const wrap = (v, size) => ((v % size) + size) % size;
/** The short way round a closed loop, from a to b, signed. */
export const loopGap = (a, b, size) => { const d = wrap(b - a, size); return d > size / 2 ? d - size : d; };
