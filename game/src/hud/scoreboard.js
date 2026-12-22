// The dashboard: a row of dominoes along the foot of the screen, the order on the left, the map on the right.
import { MOST_PIPS } from '../rules/drift-fills-pips.js';
import { SECONDS_A_PIP } from '../rules/pips-become-boost.js';
import { eightItems } from '../items/eight-items.js';
import { pipColour } from '../view/karts-on-the-road.js';
import { half, pipGauge } from './draw-a-domino.js';
import { itemPicture } from './item-pictures.js';
import { runHeadline } from './run-headline.js';
import { runningOrder, spread } from './running-order.js';
import { littleMap } from './little-map.js';
import { sayThePlace, sayTheTime } from './say-the-place.js';
import { countsLine } from './true-counts.js';
import { callOuts } from './call-outs.js';

const $ = (id) => document.getElementById(id);
export function scoreboard(root) {
  root.innerHTML = `
    <header id="name-plate"><h1>KNOCK-ON CUP</h1><p>Tip a run from behind. Its last slab lands on the leaders.</p></header>
    <ol id="running-order"></ol><p id="field-spread"></p>
    <div id="map-card"><canvas id="little-map" width="300" height="224"></canvas><strong id="map-name"></strong><span id="map-world"></span></div>
    <div id="call-out"></div>
    <footer id="dash">
      <div class="tile" id="place-tile"><b></b><span></span></div>
      <div class="tile" id="lap-tile"><svg viewBox="0 0 120 60"></svg><b></b></div>
      <div id="headline"><b></b><span></span></div>
      <div class="tile" id="item-tile"><div></div><b></b></div>
      <div class="tile" id="drift-tile"><div></div><b></b></div>
      <div id="speed"><b></b><span>KM/H</span><i><u></u></i></div>
    </footer>
    <div id="foot-line"></div>`;
  $('foot-line').textContent = countsLine();
  const map = littleMap($('little-map')), calls = callOuts($('call-out')), was = {};
  const set = (key, value, put) => { if (was[key] !== value) { was[key] = value; put(value); } };
  return {
    calls,
    show(on) { root.hidden = !on; },
    draw(race, { found = false, ghost = null } = {}) {
      const me = race.player, alone = race.karts.length === 1, lap = Math.min(race.laps, me.lap);
      set('place', alone ? 'SOLO' : sayThePlace(me.place), (v) => { $('place-tile').firstChild.textContent = v; $('place-tile').firstChild.style.fontSize = v.length > 3 ? '60px' : ''; });
      set('of', alone ? 'TIME TRIAL' : `OF ${race.karts.length}`, (v) => { $('place-tile').lastChild.textContent = v; });
      set('lap', `${lap}/${race.laps}`, (v) => { $('lap-tile').querySelector('b').textContent = `LAP ${v}`; $('lap-tile').querySelector('svg').innerHTML = `${half(lap, { size: 60, radius: 0.12, colour: lap === race.laps ? '#e8322e' : '#1d2033' })}<path d="M60 6V54" stroke="#1d2033" stroke-width="3"/>${half(race.laps, { x: 60, size: 60, radius: 0.12 })}`; });
      const head = alone ? { mood: 'calm', big: sayTheTime(Math.max(0, race.clock - me.lapFrom)), small: `Best lap ${sayTheTime(Math.min(me.best, ghost?.time ?? Infinity))}` } : runHeadline(race);
      set('head', head.big, (v) => { $('headline').firstChild.textContent = v; }); set('sub', head.small, (v) => { $('headline').lastChild.textContent = v; }); set('mood', head.mood, (v) => { $('headline').className = v; });
      const item = me.item ?? (me.drawing ? Object.keys(eightItems)[Math.floor(race.clock * 14) % 8] : null);
      set('item', `${item}${Boolean(me.drawing)}`, () => { $('item-tile').firstChild.innerHTML = item ? itemPicture(item) : ''; $('item-tile').className = `tile ${me.item ? 'full' : me.drawing ? 'turning' : ''}`; $('item-tile').lastChild.textContent = me.item ? eightItems[me.item].name : me.drawing ? 'TURNING' : 'NO ITEM'; });
      const pips = Math.floor(me.pips); set('pips', `${pips}${Boolean(me.drift)}${me.boost > 0}`, () => { $('drift-tile').firstChild.innerHTML = pipGauge(pips, pipColour(pips)); $('drift-tile').className = `tile ${me.drift ? 'on' : ''}`; $('drift-tile').lastChild.textContent = me.drift ? (pips ? `DRIFT +${(Math.min(MOST_PIPS, pips) * SECONDS_A_PIP).toFixed(1)} S` : 'DRIFTING') : 'DRIFT PIPS'; });
      set('speed', Math.round(Math.abs(me.speed) * 3.6), (v) => { $('speed').firstChild.textContent = v; }); $('speed').querySelector('u').style.width = `${me.boost > 0 ? Math.min(100, (me.boost / Math.max(me.boostFull, 0.1)) * 100) : (me.tow / 1.25) * 100}%`; set('why', me.boost > 0 ? me.boostWhy : me.tow > 0.15 ? 'IN THE TOW' : 'KM/H', (v) => { $('speed').children[1].textContent = v; $('speed').className = me.boost > 0 ? 'boost' : ''; });
      if (!alone) { set('order', runningOrder(race), (v) => { $('running-order').innerHTML = v; }); set('spread', race.clock < 0 ? '12 KARTS ON THE GRID' : `12 KARTS IN ${spread(race).toFixed(1)} S`, (v) => { $('field-spread').textContent = v; }); }
      $('running-order').hidden = $('field-spread').hidden = alone || me.finished; // the finish card has the whole order,
      for (const id of ['map-card', 'item-tile', 'drift-tile', 'speed']) $(id).classList.toggle('away', me.finished); // and stands where these were
      set('map', race.track.circuit.name, (v) => { $('map-name').textContent = v.toUpperCase(); }); map(race, found);
      set('world', race.track.backwards ? 'BACKWARDS' : 'FORWARDS', (v) => { $('map-world').textContent = v; });
      calls.hear(race);
    },
  };
}
