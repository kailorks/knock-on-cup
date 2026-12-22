// The race writes down what happens; the picture, the sound and the scoreboard read it.
export function tellEveryone(race, what, kart = null, more = {}) { race.news.push({ what, kart, at: race.clock, ...more }); }
