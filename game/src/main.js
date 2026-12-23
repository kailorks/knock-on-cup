// Knock-On Cup. Clip the tile at the apex: the run falls ahead of you, and its last slab lands on the leaders.
import { clipApexTiles } from './rules/clip-the-apex-tile.js';
import './house-rules/last-place-picks-the-rule.js';
import { stepTheRace } from './race/step-the-race.js';
import { openTheStage } from './look/stage.js';
import { setUpARace } from './race/set-up-a-race.js';
import { playARace } from './race/play-a-race.js';
import { scoreTheRound, startACup } from './race/eight-cups.js';
import { layOutACircuit } from './tracks/lay-out-a-circuit.js';
import { circuitCalled } from './tracks/twenty-four-circuits.js';
import { layoutKey } from './tracks/layout-facts.js';
import { keysAndMouse } from './drive/keys-and-mouse.js';
import { ghostKart } from './look/ghost-kart.js';
import { scoreboard } from './hud/scoreboard.js';
import { labelsOverKarts } from './hud/labels-over-karts.js';
import { theCupboard, medalFor } from './menus/the-cupboard.js';
import { theFinishCard } from './menus/the-finish-card.js';
import { portraitsOfTheTwelve } from './menus/portraits-of-the-twelve.js';
import { keep, won } from './saves/what-you-have-won.js';
import { ghostOfYourBestLap } from './saves/ghost-of-your-best-lap.js';
import { openTheWorkshop, setLoudness } from './sound/the-workshop.js';
import { noisesOfARace } from './sound/noises-of-a-race.js';
import { engineHum } from './sound/engine-hum.js';
import { xylophoneTune } from './sound/xylophone-tune.js';
import { readTheAddress, takeAPhotograph } from './photo/take-a-photograph.js';

const $ = (id) => document.getElementById(id), shot = readTheAddress(location.search);
const stage = openTheStage($('picture')), board = scoreboard($('board')), over = labelsOverKarts($('over-picture')), noises = noisesOfARace(), hum = engineHum(), tune = xylophoneTune();
const fitTheBoard = () => { for (const id of ['board', 'cupboard']) $(id).style.zoom = Math.min(1.5, innerWidth / 1280, innerHeight / 800); };
const now = { mode: 'menu', race: null, play: null, cup: null, ghost: null, ghostModel: null, kind: 'race', paused: false, homeFor: 0, key: '' };
let cupboard = null, last = performance.now(), seed = (Date.now() % 100000) + 1;

function setTheTable(options, circuit, backwards) {
  const race = setUpARace(layOutACircuit(circuit, backwards), options);
  stage.build(race); Object.assign(now, { race, play: playARace(race), key: layoutKey(circuit, backwards), homeFor: 0, paused: false, ghost: null, ghostModel: null });
  return race;
}
function lookAtTheBoard(what) { if (what === 'sound') return setLoudness(won().sound ? 0.5 : 0); const w = won(); const race = setTheTable({ player: w.racer, pace: w.pace, seed: ++seed }, circuitCalled(w.circuit), w.backwards); race.clock = 0; now.mode = 'menu'; }
function begin(kind) {
  const w = won(); openTheWorkshop(); setLoudness(w.sound ? 0.5 : 0);
  if (kind === 'cup' && !now.cup) now.cup = startACup(circuitCalled(w.circuit).world, w.backwards); if (kind !== 'cup') now.cup = null;
  const circuit = now.cup ? now.cup.rounds[now.cup.round] : circuitCalled(w.circuit), alone = kind === 'time';
  setTheTable({ player: w.racer, pace: w.pace, seed: ++seed, alone }, circuit, w.backwards);
  if (alone) { now.ghost = ghostOfYourBestLap(now.key); now.ghostModel = ghostKart(now.race.player.racer); stage.set.scene.add(now.ghostModel.group); }
  now.kind = kind; now.mode = 'race'; cupboard.close(); board.show(true);
}
function toTheMenu() { now.cup = null; board.show(false); lookAtTheBoard(); cupboard.open(); }

function rememberTheRace() {
  for (const n of now.race.news) {
    if (n.kept || !n.kart?.isPlayer) continue; n.kept = true;
    if (n.what === 'wall' && !won().found[now.key]) keep({ found: { ...won().found, [now.key]: true } });
    if (['lap', 'last-lap', 'finish'].includes(n.what)) { const t = now.race.player.laps.at(-1); if (now.ghost?.lapDone(t)) board.calls.say('BEST LAP', `${t.toFixed(2)} s`, 'good'); if (!(won().laps[now.key] <= t)) { keep({ laps: { ...won().laps, [now.key]: t } }); now.freshLap = t; } }
  }
}
function showTheFinish() {
  now.mode = 'home'; const { race, cup } = now, fresh = []; let table = null;
  if (cup) { table = scoreTheRound(cup, race.order); if (cup.round === 3) { const place = table.findIndex(([k]) => k === race.player.racer.key) + 1; fresh.push(place === 1 ? 'You take the cup' : `Cup finished, place ${place}`); if (!(won().cups[cup.key] <= place)) keep({ cups: { ...won().cups, [cup.key]: place } }); } }
  if (race.player.place === 1 && race.karts.length > 1) keep({ won: { ...won().won, [now.key]: true } });
  $('cupboard').hidden = false; $('cupboard').className = ''; $('cupboard').innerHTML = theFinishCard(race, { cup, table, medal: medalFor(now.key), fresh });
}
function pause(on) { if (now.mode !== 'race') return; now.paused = on; $('cupboard').hidden = !on; $('cupboard').className = ''; $('cupboard').innerHTML = on ? '<div class="paused"><h2>Paused</h2><div class="play"><button class="big" data-after="resume">Carry on</button><button data-after="again">Start again</button><button data-after="menu">Cupboard</button></div></div>' : ''; }

const hands = keysAndMouse((code) => {
  if (code === 'KeyM') { keep({ sound: !won().sound }); setLoudness(won().sound ? 0.5 : 0); }
  if (code === 'KeyP' || code === 'Escape') pause(!now.paused);
  if (code === 'KeyR' && now.mode === 'race') begin(now.kind);
  if (code === 'Enter' && now.mode === 'home') document.querySelector('[data-after=next]')?.click();
});
addEventListener('wheel', () => hands.wheel(), { passive: true });
$('cupboard').addEventListener('click', (e) => { const after = e.target.closest('[data-after]')?.dataset.after; if (!after) return; if (after === 'resume') pause(false); if (after === 'again') { if (now.cup) now.cup.round = Math.min(now.cup.round, 2); begin(now.kind); } if (after === 'menu') toTheMenu(); if (after === 'next') { if (now.cup && now.cup.round >= 3) toTheMenu(); else begin(now.kind); } });

function frame(time) {
  requestAnimationFrame(frame);
  const dt = Math.min(0.05, (time - last) / 1000); const took = (time - last) / 1000; last = time; const { race } = now; if (!race) return; stage.smooth.note(took);
  const still = now.paused, input = hands.read();
  if (!still) now.play.forward(dt, now.mode === 'race' ? input : null, () => { if (now.mode === 'race') { rememberTheRace(); now.ghost?.note(race.player, race.clock); } });
  stage.draw(time / 1000, still ? 0 : dt, { behind: now.mode === 'race' && input.behind, home: now.mode !== 'menu' && race.player.finished, circle: now.mode !== 'race', found: Boolean(won().found[now.key]), watch: now.mode === 'menu' ? race.order[2] ?? race.player : race.player });
  if (now.mode !== 'menu') { board.draw(race, { found: won().found[now.key], ghost: now.ghost }); board.calls.tick(dt); }
  over.draw(race, stage.chase.camera, time / 1000, now.mode !== 'race' || race.player.finished);
  if (now.ghostModel) now.ghostModel.put(now.ghost.at(race.clock - race.player.lapFrom));
  if (now.mode !== 'menu') { noises.hear(race); hum.follow(race.player, now.mode === 'race' && !still); } tune.play(!still && won().sound && now.mode !== 'menu', race.player.lap === race.laps, seed);
  race.news.length = 0;
  if (now.mode === 'race' && race.player.finished && (now.homeFor += dt) > 1.6) showTheFinish();
  if (now.mode === 'menu' && race.home.length > 5) lookAtTheBoard();
}

async function open() {
  addEventListener('resize', fitTheBoard); fitTheBoard();
  await Promise.all(['700 20px "Passion One"', '900 20px "Passion One"', '600 20px "Barlow Condensed"', '700 20px "Barlow Condensed"'].map((f) => document.fonts.load(f)));
  if (shot && shot.name !== 'cupboard') {
    const race = setTheTable({ player: shot.player ?? 'pawn', pace: shot.pace ?? 'keen', seed: shot.seed ?? 1 }, circuitCalled(shot.circuit), Boolean(shot.back)); board.show(true);
    const view = { found: true, home: shot.at === 'finish', stage: shot.stage ?? { swing: shot.swing, back: shot.away, high: shot.high, side: shot.aside, far: shot.far, lookHigh: shot.look, wide: shot.wide } };
    for (const k in view.stage) if (view.stage[k] === undefined) delete view.stage[k];
    const draw = (t, dt) => { stage.draw(t, dt, view); board.draw(race, { found: true }); board.calls.tick(dt); };
    takeAPhotograph(shot, race, draw); stage.draw(race.clock, 0, view); board.draw(race, { found: true }); over.draw(race, stage.chase.camera, race.clock, shot.at === 'finish');
    if (shot.at === 'finish') { $('cupboard').hidden = false; $('cupboard').innerHTML = theFinishCard(race); }
    window.knockOn = { race, stage }; document.body.dataset.ready = 'yes'; return;
  }
  cupboard = theCupboard($('cupboard'), portraitsOfTheTwelve(), { onRace: begin, onLook: lookAtTheBoard });
  lookAtTheBoard(); cupboard.open(); window.knockOn = { now, begin, stage, stepTheRace, clipApexTiles }; requestAnimationFrame(frame); document.body.dataset.ready = 'yes';
}
open();
