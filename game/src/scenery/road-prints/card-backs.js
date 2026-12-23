// Playing cards laid end to end, face down.
export function cardBacks(c, w, h) {
  c.fillStyle = '#f6ead2'; c.fillRect(0, 0, w, h);
  [['#a51f3a', '#d9596b', '#ffd9c2'], ['#263a86', '#5c74c8', '#dfe6ff']].forEach(([base, lace, light], k) => {
    const y = k * h / 2, m = 30, deep = h / 2, card = (inset, r) => { c.beginPath(); c.roundRect(inset, y + inset, w - inset * 2, deep - inset * 2, r); };
    card(m, 60); c.fillStyle = base; c.fill(); c.save(); c.clip(); c.strokeStyle = lace; c.lineWidth = 5; c.globalAlpha = 0.55;
    for (let i = -20; i < 40; i++) { c.beginPath(); c.moveTo(i * 64, y); c.lineTo(i * 64 + deep, y + deep); c.moveTo(i * 64, y); c.lineTo(i * 64 - deep, y + deep); c.stroke(); }
    c.restore(); card(m + 26, 44); c.strokeStyle = light; c.globalAlpha = 0.6; c.lineWidth = 8; c.stroke();
    for (const [r, wide] of [[250, 10], [205, 5], [92, 12]]) { c.beginPath(); c.arc(w / 2, y + deep / 2, r, 0, 7); if (r === 250) { c.fillStyle = base; c.globalAlpha = 0.95; c.fill(); } c.globalAlpha = 0.55; c.strokeStyle = light; c.lineWidth = wide; c.stroke(); }
    c.fillStyle = light; c.globalAlpha = 0.5; for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; c.beginPath(); c.ellipse(w / 2 + Math.sin(a) * 150, y + deep / 2 + Math.cos(a) * 150, 20, 44, -a, 0, 7); c.fill(); } c.globalAlpha = 1;
  });
  return { long: 44, rough: 0.34 };
}
