// A rival with you on its tail looks over its shoulder, now and then, for a second and a half.
const EVERY = 3.2, FOR = 1.7, FROM = 2.5, TO = 17, ASIDE = 6;
export function whoGlancesBack(race) {
  const me = race.player, them = new Set(); if (race.clock < 1) return them;
  for (const kart of race.karts) {
    const gap = kart.covered - me.covered; if (kart === me || gap < FROM || gap > TO || Math.abs(kart.side - me.side) > ASIDE || kart.spin > 0) continue;
    if ((race.clock + kart.racer.key.length * 0.45) % EVERY < FOR) them.add(kart);
  }
  return them;
}
