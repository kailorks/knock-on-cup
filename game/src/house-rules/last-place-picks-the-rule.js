// As the leader starts a new lap, whoever is last is dealt two house rules and plays one. It holds for everyone until the next lap.
import { tellEveryone } from '../race/tell-everyone.js';
import { eightHouseRules, PLAIN } from './eight-house-rules.js';

export const SECONDS_TO_CHOOSE = 4;
export const freshHouse = () => ({ ...PLAIN });

function play(race, card, by) {
  Object.assign(race.house, PLAIN, card.sets);
  race.rule = { card, by, at: race.clock }; race.dealt = null; race.usedRules.push(card.key);
  tellEveryone(race, 'house-rule', by, { card });
}
export function lastPlacePicksTheRule(race, input, dt) {
  const lead = race.order[0];
  if (race.karts.length > 1 && lead && !lead.finished && lead.lap > race.ruleLap) {
    race.ruleLap = lead.lap;
    const left = eightHouseRules.filter((c) => !race.usedRules.includes(c.key)), first = left.splice(Math.floor(race.dice() * left.length), 1)[0], second = left[Math.floor(race.dice() * left.length)], by = race.order.findLast((k) => !k.finished);
    race.dealt = { cards: [first, second], by, left: by.isPlayer ? SECONDS_TO_CHOOSE : 0.8 + race.dice(), favourite: race.dice() < 0.5 ? 0 : 1 };
    tellEveryone(race, 'dealt', by, { cards: race.dealt.cards });
  }
  const { dealt } = race; if (!dealt) return;
  if (dealt.by.isPlayer && input?.pick) return play(race, dealt.cards[input.pick - 1], dealt.by);
  dealt.left -= dt; if (dealt.left <= 0) play(race, dealt.cards[dealt.favourite], dealt.by);
}
