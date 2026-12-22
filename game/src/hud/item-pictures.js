// A small flat picture of each item, for the slot and the rules card.
const i = '#1d2033', s = `stroke="${i}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"`;
export const itemPictures = {
  marble: `<circle cx="50" cy="50" r="36" fill="#2f7bff" ${s}/><path d="M20 62C38 40 62 78 82 38" fill="none" stroke="#fff" stroke-width="10"/><path d="M26 34C44 22 58 48 78 30" fill="none" stroke="#ffcf1a" stroke-width="8"/>`,
  top: `<path d="M50 94L14 48H86Z" fill="#ffcf1a" ${s}/><path d="M14 48C22 26 78 26 86 48Z" fill="#8f3ff0" ${s}/><path d="M50 32V10" ${s} stroke-width="9"/><circle cx="50" cy="10" r="6" fill="#e8322e" ${s}/>`,
  dice: `<rect x="16" y="16" width="68" height="68" rx="14" fill="#ee2f3c" ${s}/>${[[33, 32], [67, 32], [33, 50], [67, 50], [33, 68], [67, 68]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="#fff"/>`).join('')}`,
  jacks: `<path d="M50 10V90M14 32L86 68M14 68L86 32" stroke="${i}" stroke-width="20" stroke-linecap="round"/><path d="M50 10V90M14 32L86 68M14 68L86 32" stroke="#ffc400" stroke-width="11" stroke-linecap="round"/><circle cx="50" cy="50" r="12" fill="#e8322e" ${s}/>`,
  wall: [12, 38, 64].map((x) => `<rect x="${x}" y="18" width="24" height="64" rx="5" fill="#fff6df" ${s}/><path d="M${x + 4} 50h16" stroke="${i}" stroke-width="4"/><circle cx="${x + 12}" cy="34" r="5" fill="${i}"/><circle cx="${x + 12}" cy="66" r="5" fill="${i}"/>`).join(''),
  crown: `<path d="M12 78L8 30L31 50L50 16L69 50L92 30L88 78Z" fill="#ffb300" ${s}/><circle cx="50" cy="62" r="7" fill="#e8322e"/><circle cx="28" cy="64" r="5" fill="#fff"/><circle cx="72" cy="64" r="5" fill="#fff"/>`,
  wink: `<ellipse cx="50" cy="76" rx="38" ry="14" fill="#15803d" ${s}/><ellipse cx="50" cy="68" rx="38" ry="14" fill="#22c55e" ${s}/><path d="M50 52V14M34 28L50 12L66 28" fill="none" ${s} stroke-width="10"/>`,
  sand: `<path d="M22 14H78M22 86H78" ${s} stroke-width="11"/><path d="M28 18H72C72 40 56 44 56 50C56 56 72 60 72 82H28C28 60 44 56 44 50C44 44 28 40 28 18Z" fill="#fff" ${s}/><path d="M34 30H66C62 42 54 44 50 50C46 44 38 42 34 30ZM50 62L68 80H32Z" fill="#ff7a1a"/>`,
};
export const itemPicture = (key) => `<svg viewBox="0 0 100 100">${itemPictures[key] ?? ''}</svg>`;
