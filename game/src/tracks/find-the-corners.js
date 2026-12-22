// A corner is a stretch that bends harder than an easy sweep; its apex is where it bends hardest.
export function findTheCorners(line, names) {
  const { n, bend, step } = line, hard = 1 / 72, corners = [];
  let start = 0;
  while (start < n && Math.abs(bend[start]) > hard) start++;
  for (let k = 0; k < n; k++) {
    const i = (start + k) % n;
    if (Math.abs(bend[i]) <= hard) continue;
    const way = Math.sign(bend[i]); let long = 0, apex = i;
    while (long < n && Math.abs(bend[(i + long) % n]) > hard && Math.sign(bend[(i + long) % n]) === way) { const j = (i + long) % n; if (Math.abs(bend[j]) > Math.abs(bend[apex])) apex = j; long++; }
    if (long * step >= 14) corners.push({ from: i * step, to: ((i + long) % n) * step, apex: apex * step, way, radius: 1 / Math.abs(bend[apex]) });
    k += long;
  }
  corners.sort((a, b) => a.apex - b.apex);
  corners.forEach((c, i) => { c.name = names[i % names.length]; c.number = i + 1; });
  return corners;
}
