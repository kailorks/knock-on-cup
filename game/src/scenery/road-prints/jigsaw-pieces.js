// Every piece is cut to fit the next, knob into socket, and the pattern meets itself end to end.
export function jigsawPieces(c, w, h) {
  const across = 4, rows = 8, a = w / across, b = h / rows, tones = ['#5661c9', '#6a74dc', '#4a55b6', '#7a6fd8', '#5b7ad6'];
  for (let y = 0; y < rows; y++) for (let x = 0; x < across; x++) { c.fillStyle = tones[(x * 3 + y * 2) % tones.length]; c.fillRect(x * a, y * b, a + 1, b + 1); }
  const knob = (d, fill) => { c.beginPath(); c.moveTo(...d(0.4, 0)); c.bezierCurveTo(...d(0.24, 0.3), ...d(0.76, 0.3), ...d(0.6, 0)); c.closePath(); c.fillStyle = fill; c.fill(); };
  const cut = (d) => { c.beginPath(); c.moveTo(...d(0, 0)); c.lineTo(...d(0.4, 0)); c.bezierCurveTo(...d(0.24, 0.3), ...d(0.76, 0.3), ...d(0.6, 0)); c.lineTo(...d(1, 0)); };
  for (const [shift, ink, wide] of [[0, 'rgba(24,20,70,.62)', 9], [4, 'rgba(255,255,255,.3)', 4]]) for (let y = 0; y <= rows; y++) for (let x = 0; x < across; x++) {
    const way = (x + y % rows) % 2 ? 1 : -1, row = way > 0 ? y - 1 : y, d = (t, o) => [(x + t) * a + shift, y * b + o * b * way + shift]; if (!shift) knob(d, tones[(x * 3 + ((row + rows) % rows) * 2) % tones.length]); c.strokeStyle = ink; c.lineWidth = wide; cut(d); c.stroke();
    if (y === rows || !x) continue; const side = (x + y) % 2 ? 1 : -1, col = side > 0 ? x - 1 : x, e = (t, o) => [x * a + o * a * side + shift, (y + t) * b + shift]; if (!shift) knob(e, tones[(col * 3 + y * 2) % tones.length]); c.strokeStyle = ink; c.lineWidth = wide; cut(e); c.stroke();
  }
  return { long: 30, rough: 0.42 };
}
