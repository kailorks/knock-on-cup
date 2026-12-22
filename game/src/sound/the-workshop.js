// One audio context, a few wooden and metal noises made from nothing.
let ctx = null, out = null, hiss = null;
export function openTheWorkshop() {
  if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return; }
  ctx = new AudioContext(); out = ctx.createGain(); out.gain.value = 0.5; const squeeze = ctx.createDynamicsCompressor(); out.connect(squeeze).connect(ctx.destination);
  hiss = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate); const d = hiss.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
}
export const workshop = () => (ctx ? { ctx, out } : null);
export const setLoudness = (v) => { if (out) out.gain.setTargetAtTime(v, ctx.currentTime, 0.05); };
export function knock(pitch, { loud = 0.25, long = 0.12, shape = 'triangle', slide = 0.6, wait = 0 } = {}) {
  if (!ctx) return; const t = ctx.currentTime + wait, o = ctx.createOscillator(), g = ctx.createGain(); o.type = shape; o.frequency.setValueAtTime(pitch, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, pitch * slide), t + long); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(loud, t + 0.004); g.gain.exponentialRampToValueAtTime(0.0001, t + long); o.connect(g).connect(out); o.start(t); o.stop(t + long + 0.02);
}
export function rush(pitch, { loud = 0.2, long = 0.3, slide = 0.5, tight = 1, wait = 0 } = {}) {
  if (!ctx) return; const t = ctx.currentTime + wait, s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain(); s.buffer = hiss; s.loop = true; f.type = 'bandpass'; f.Q.value = tight; f.frequency.setValueAtTime(pitch, t); f.frequency.exponentialRampToValueAtTime(Math.max(30, pitch * slide), t + long); g.gain.setValueAtTime(loud, t); g.gain.exponentialRampToValueAtTime(0.0001, t + long); s.connect(f).connect(g).connect(out); s.start(t); s.stop(t + long + 0.02);
}
