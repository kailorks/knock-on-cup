// The motor: two reeds and a filter, following the speed.
import { workshop } from './the-workshop.js';
export function engineHum() {
  let parts = null;
  return {
    follow(kart, on) {
      const w = workshop(); if (!w) return;
      if (!parts) { const { ctx, out } = w, a = ctx.createOscillator(), b = ctx.createOscillator(), f = ctx.createBiquadFilter(), g = ctx.createGain(); a.type = 'sawtooth'; b.type = 'square'; f.type = 'lowpass'; g.gain.value = 0; a.connect(f); b.connect(f); f.connect(g).connect(out); a.start(); b.start(); parts = { a, b, f, g }; }
      const t = w.ctx.currentTime, v = Math.abs(kart?.speed ?? 0), gear = v % 11, pitch = 52 + v * 1.5 + gear * 4 + (kart?.boost > 0 ? 34 : 0); parts.a.frequency.setTargetAtTime(pitch, t, 0.04); parts.b.frequency.setTargetAtTime(pitch * 0.502, t, 0.04); parts.f.frequency.setTargetAtTime(260 + v * 24 + (kart?.boost > 0 ? 900 : 0), t, 0.05); parts.g.gain.setTargetAtTime(on ? 0.055 + (kart?.pressing?.gas ? 0.03 : 0) : 0, t, 0.08);
    },
  };
}
