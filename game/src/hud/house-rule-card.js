// The rule in force, who chose it, and the two cards when the choice is yours.
import { SECONDS_TO_CHOOSE } from '../house-rules/last-place-picks-the-rule.js';
import { sayThePlace } from './say-the-place.js';
export function houseRuleCard(race) {
  if (race.dealt && race.dealt.by !== race.player) return `<em>HOUSE RULE, LAP ${race.ruleLap}</em><b>...</b><span>${race.dealt.by.racer.short}, last, is choosing</span>`;
  if (!race.rule) return '<em>HOUSE RULE</em><b>ON LAP 2</b><span>last place picks it for everybody</span>';
  return `<em>HOUSE RULE, LAP ${race.ruleLap}</em><b>${race.rule.card.name}</b><span>${race.rule.card.says}</span><i>picked by ${race.rule.by.isPlayer ? 'you' : race.rule.by.racer.short}, last</i>`;
}
export const yourCall = (race) => (race.dealt?.by === race.player ? `<h3>YOU ARE ${sayThePlace(race.player.place)}. YOU PICK THE RULE</h3>${race.dealt.cards.map((c, i) => `<div><kbd>${i + 1}</kbd><b>${c.name}</b><span>${c.says}</span></div>`).join('')}<u style="width:${Math.max(0, race.dealt.left / SECONDS_TO_CHOOSE) * 100}%"></u>` : '');
