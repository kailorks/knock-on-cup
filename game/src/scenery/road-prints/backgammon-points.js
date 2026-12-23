// The long points of a backgammon board, on oxblood leather.
export function backgammonPoints(c, w, h) {
  c.fillStyle = '#6a2338'; c.fillRect(0, 0, w, h); for (let i = 0; i < 2600; i++) { c.fillStyle = i % 2 ? 'rgba(255,220,200,.05)' : 'rgba(20,0,8,.09)'; c.fillRect((i * 397) % w, (i * 811) % h, 5, 5); }
  const rows = 12, b = h / rows; for (let y = 0; y < rows; y++) for (const side of [0, 1]) { c.fillStyle = (y + side) % 2 ? '#d9b077' : '#8f3a4f'; c.beginPath(); c.moveTo(side ? w - 26 : 26, y * b + 10); c.lineTo(side ? w * 0.6 : w * 0.4, (y + 0.5) * b); c.lineTo(side ? w - 26 : 26, (y + 1) * b - 10); c.fill(); }
  return { long: 33, rough: 0.55 };
}
