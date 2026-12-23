// Watches how long pictures take. On a slow machine it draws fewer dots, a step at a time, and never goes back and forth.
const STEPS = [1, 0.8, 0.64, 0.5], TOO_SLOW = 1 / 42, LOOK_AT = 45;
export function keepItSmooth(onChange) {
  let step = 0, total = 0, seen = 0;
  return {
    get step() { return step; }, set step(to) { step = to; onChange(); },
    get sharpness() { return STEPS[step]; },
    /** `seconds` since the last picture. Long gaps are a hidden tab or a new race being built, not a slow machine. */
    note(seconds) {
      if (seconds > 0.4 || step === STEPS.length - 1) return;
      total += seconds; if (++seen < LOOK_AT) return;
      if (total / seen > TOO_SLOW) { step++; onChange(); }
      total = seen = 0;
    },
  };
}
