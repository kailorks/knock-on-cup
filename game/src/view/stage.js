// The canvas, and everything that has to be redrawn on it each frame.
import * as THREE from '../../vendor/three.module.min.js';
import { heightAt } from '../worlds/rolling-ground.js';
import { worldCalled } from '../worlds/eight-worlds.js';
import { layTheTable } from '../scenery/lay-the-table.js';
import { lightsLit } from '../rules/start-lights-launch.js';
import { sunAndShade } from './sun-and-shade.js';
import { puffsAndSparks } from './puffs-and-sparks.js';
import { tyreMarks } from './tyre-marks.js';
import { kartsOnTheRoad } from './karts-on-the-road.js';
import { cameraThatChases } from './camera-that-chases.js';
import { facesOnTheGrid } from './faces-on-the-grid.js';
import { splashTheNews } from './splash-the-news.js';

export function openTheStage(canvas) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance', preserveDrawingBuffer: false });
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap; renderer.toneMapping = THREE.NoToneMapping;
  const chase = cameraThatChases(16, 10); let set = null;
  const fit = () => { renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.5)); renderer.setSize(innerWidth, innerHeight, false); chase.camera.aspect = innerWidth / innerHeight; chase.frame(); };
  addEventListener('resize', fit); fit();
  return {
    chase, renderer, get set() { return set; },
    clear() { if (!set) return; set.scene.traverse((o) => { o.geometry?.dispose(); if (o.material?.map) o.material.map.dispose(); }); set = null; },
    build(race) {
      this.clear();
      const world = worldCalled(race.track.circuit.world), scene = new THREE.Scene(), light = sunAndShade(world), puffs = puffsAndSparks(), marks = tyreMarks(), table = layTheTable(race, world), karts = kartsOnTheRoad(race.karts, puffs, marks);
      scene.fog = new THREE.Fog(world.fog, 150, 620); scene.add(light.group, table.table, karts.group, puffs.group, marks.group); chase.eye.course = null;
      set = { race, world, scene, light, puffs, marks, table, karts };
    },
    draw(time, dt, { behind = false, stage = {}, circle = false, home = false, watch = null } = {}) {
      const { race, scene, light, puffs, table, karts } = set, kart = watch ?? race.player;
      splashTheNews(race, puffs, chase, kart);
      karts.draw(time, dt); puffs.draw(dt);
      table.runs.draw(time, race.player.place === 1 && race.karts.length > 1); table.apex.draw(); table.wall.draw(); table.boxes.draw(time, race.things); table.crowd.cheer(time, race.clock < 0 || race.home.length ? 0.55 : 0.2); table.corners.cheer(time, 0.45, kart); table.arch.light(lightsLit(race), race.clock >= 0);
      if (home) chase.home(kart, dt); else if (circle) chase.circle(kart, time); else { chase.follow(kart, dt, behind, stage); if (!behind) facesOnTheGrid(race, chase.camera); }
      karts.stepAside(chase.camera, home || circle ? null : kart);
      table.sky.position.copy(chase.camera.position); light.follow(kart.x + Math.sin(kart.course) * 26, heightAt(kart.x, kart.z), kart.z + Math.cos(kart.course) * 26);
      renderer.render(scene, chase.camera);
    },
  };
}
