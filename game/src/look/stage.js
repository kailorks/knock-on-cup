// The canvas, and everything that has to be redrawn on it each frame.
import * as THREE from '../../vendor/three.module.min.js';
import { heightAt } from '../worlds/rolling-ground.js';
import { worldCalled } from '../worlds/eight-worlds.js';
import { layTheTable } from '../scenery/lay-the-table.js';
import { lightsLit } from '../rules/start-lights-launch.js';
import { sunAndShade } from './sun-and-shade.js';
import { sparksAndSmoke } from '../feel/sparks-and-smoke.js';
import { whoGlancesBack } from '../feel/who-glances-back.js';
import { flameClock } from '../feel/pipe-flames.js';
import { whoWillBeUnder } from '../rules/the-last-slab-lands.js';
import { secondsToLand } from '../rules/the-run-falls-ahead.js';
import { tyreMarks } from '../feel/tyre-marks.js';
import { kartsOnTheRoad } from '../feel/karts-lean-spin-and-squash.js';
import { cameraThatChases } from '../feel/camera-that-chases.js';
import { facesOnTheGrid } from './faces-on-the-grid.js';
import { splashTheNews } from '../feel/jolts-and-bursts.js';
import { lensAndGlow } from './lens-and-glow.js';
import { windowLight } from './window-light.js';
import { keepItSmooth } from './keep-it-smooth.js';

/** Anyone about to be flattened, and anyone who just was. */
function afraid(race) { const them = new Set(race.karts.filter((k) => k.spin > 0 || k.flat > 0)); for (const run of race.runs) if (run.state === 'falling') { const under = whoWillBeUnder(race, run, secondsToLand(run)); if (under) them.add(under); } return them; }

export function openTheStage(canvas) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', preserveDrawingBuffer: false });
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap; renderer.toneMapping = THREE.NeutralToneMapping; renderer.toneMappingExposure = 1.06; const lens = lensAndGlow(renderer);
  const chase = cameraThatChases(16, 10); let set = null; const smooth = keepItSmooth(() => fit());
  const fit = () => { renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.5) * smooth.sharpness); renderer.setSize(innerWidth, innerHeight, false); lens.fit(renderer.domElement.width, renderer.domElement.height); lens.cheapen(smooth.step); set?.light.cheapen(smooth.step); chase.camera.aspect = innerWidth / innerHeight; chase.frame(); };
  addEventListener('resize', fit); fit();
  return {
    chase, renderer, smooth, get set() { return set; },
    clear() { if (!set) return; set.scene.traverse((o) => { o.geometry?.dispose(); if (o.material?.map) o.material.map.dispose(); }); set.scene.environment.dispose(); set = null; },
    build(race) {
      this.clear();
      const world = worldCalled(race.track.circuit.world), scene = new THREE.Scene(), light = sunAndShade(world), puffs = sparksAndSmoke(), marks = tyreMarks(), table = layTheTable(race, world), karts = kartsOnTheRoad(race.karts, puffs, marks);
      scene.fog = new THREE.Fog(world.fog, 260, 1500); scene.add(light.group, table.table, karts.group, puffs.group, marks.group); chase.eye.course = null;
      scene.environment = windowLight(renderer, world);
      light.cheapen(smooth.step); set = { race, world, scene, light, puffs, marks, table, karts };
    },
    draw(time, dt, { behind = false, stage = {}, circle = false, home = false, watch = null, found = false } = {}) {
      const { race, scene, light, puffs, table, karts } = set, kart = watch ?? race.player;
      splashTheNews(race, puffs, chase, kart);
      flameClock.value = time; karts.draw(time, dt, afraid(race), whoGlancesBack(race)); puffs.draw(dt);
      table.runs.draw(time, race.player.place === 1 && race.karts.length > 1); table.apex.draw(); table.pips.draw(race.clock); table.signs.draw(found); table.wall.draw(); table.boxes.draw(time, race.things); table.crowd.cheer(time, race.clock < 0 || race.home.length ? 0.55 : 0.2); table.corners.cheer(time, 0.45, kart); table.arch.light(lightsLit(race), race.clock >= 0);
      if (home) chase.home(kart, dt); else if (circle) chase.circle(kart, time); else { chase.follow(kart, dt, behind, stage); if (!behind) facesOnTheGrid(race, chase.camera); }
      karts.stepAside(chase.camera, home || circle ? null : kart);
      table.sky.position.copy(chase.camera.position); light.follow(kart.x + Math.sin(kart.course) * 26, heightAt(kart.x, kart.z), kart.z + Math.cos(kart.course) * 26);
      lens.draw(scene, chase.camera, chase.rush);
    },
  };
}
