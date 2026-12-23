// Puts each racer's model where the race says it is, with lean, wheels, spin, flames and squash.
import * as THREE from '../../vendor/three.module.min.js';
import { racerModel, SCALE } from '../figures/racer-model.js';
import { heightAt } from '../worlds/rolling-ground.js';
import { spinAngle } from '../rules/one-hit-one-spin.js';
import { ease, toward } from '../kit/small-sums.js';
import { crownModel, safeBubble, sandAbove } from '../look/marks-on-karts.js';

const PIP_COLOURS = ['#ffffff', '#59d0ff', '#59d0ff', '#ffb020', '#ffb020', '#ff4fd8', '#ff4fd8'];
export const pipColour = (pips) => PIP_COLOURS[Math.min(6, Math.floor(pips))];

const OVER_THE_SHOULDER = 2.25, LOOKS_BACK = 2.65; // the driver under a slab turns round to see it coming
export function kartsOnTheRoad(karts, puffs, marks) {
  const group = new THREE.Group(), models = karts.map((kart) => { const model = racerModel(kart.racer); model.crown = crownModel(); model.safe = safeBubble(); model.sand = sandAbove(); model.whole.add(model.crown, model.safe, model.sand); model.roll = 0; model.wheel = 0; group.add(model.whole); return model; });
  function wake(kart, y) {
    const back = [Math.sin(kart.course + kart.slide * -1), Math.cos(kart.course + kart.slide * -1)], right = [-back[1], back[0]];
    for (const w of [-1, 1]) {
      const x = kart.x - back[0] * 1.5 + right[0] * w * 1.15, z = kart.z - back[1] * 1.5 + right[1] * w * 1.15;
      if (kart.drift && !kart.fly) {
        marks.press(`${kart.id}${w}`, x, z, kart.course); const c = pipColour(kart.pips), hot = 0.55 + kart.pips * 0.11;
        for (let i = 0; i < 2; i++) if (Math.random() < hot) puffs.throwOne(x, y + 0.2, z, -back[0] * 7 + (Math.random() - 0.5) * 7 + right[0] * w * 4, 1.5 + Math.random() * 4.5, -back[1] * 7 + (Math.random() - 0.5) * 7 + right[1] * w * 4, { colour: c, size: 0.13 + kart.pips * 0.022, life: 0.36, fall: 13 });
        if (Math.random() < 0.55) puffs.throwOne(x, y + 0.35, z, -back[0] * 3 + right[0] * w, 1.2, -back[1] * 3 + right[1] * w, { kind: 'smoke', colour: '#ffffff', size: 0.45, grow: 2.6, life: 0.62, thick: 0.5 });
      } else marks.lift(`${kart.id}${w}`);
      if (kart.verge && kart.speed > 8 && Math.random() < 0.4) puffs.throwOne(x, y + 0.3, z, 0, 1.6, 0, { kind: 'smoke', colour: '#fff3d0', size: 0.4, grow: 2.2, life: 0.5, thick: 0.5 });
      if (kart.boost > 0 && Math.random() < 0.5) puffs.throwOne(x, y + 0.6, z, -back[0] * 10 + (Math.random() - 0.5) * 4, 1 + Math.random() * 2, -back[1] * 10 + (Math.random() - 0.5) * 4, { colour: Math.random() < 0.5 ? '#ffcf1a' : '#ff7a1a', size: 0.15, life: 0.32 });
    }
  }
  return {
    group, models,
    /** A rival sitting between the camera and your kart steps out of the picture until it moves on. */
    stepAside(camera, mine) { karts.forEach((kart, i) => { const at = models[i].whole.position; models[i].whole.visible = kart === mine || Math.hypot(at.x - camera.position.x, at.z - camera.position.z) > 7.6; }); },
    draw(time, dt, afraid, glancing) {
      karts.forEach((kart, i) => {
        const model = models[i], ground = heightAt(kart.x, kart.z), ahead = heightAt(kart.x + Math.sin(kart.course) * 2, kart.z + Math.cos(kart.course) * 2), hop = kart.hop > 0 ? Math.sin((1 - kart.hop / 0.55) * Math.PI) * 1.5 : 0, y = ground + 0.12 + kart.height + hop;
        model.whole.position.set(kart.x, y, kart.z); model.whole.rotation.set(0, kart.course - kart.slide + spinAngle(kart) * (kart.id % 2 ? 1 : -1), 0);
        model.roll = toward(model.roll, kart.drift ? -kart.drift * 0.1 : -kart.steer * 0.05, 8, dt || 0.016);
        model.tilt.rotation.set(-Math.atan2(ahead - ground, 2) + (kart.fly ? kart.flip * Math.PI * 2 : 0) - (kart.boost > 0 ? 0.05 : 0), 0, model.roll);
        model.feel(afraid.has(kart)); model.turned = toward(model.turned ?? 0, afraid.has(kart) && !kart.spin && !kart.flat ? LOOKS_BACK : glancing.has(kart) ? OVER_THE_SHOULDER : kart.drift ? -kart.drift * 0.55 : -kart.steer * 0.3, afraid.has(kart) ? 13 : 7, dt || 0.016); model.piece.rotation.y = model.turned; // it looks where it is going
        model.piece.rotation.z = -model.roll * 2.2; model.piece.rotation.x = kart.boost > 0 ? -0.14 : 0.03;
        const squash = kart.flat > 0 ? Math.min(1, (1.6 - kart.flat) < 0.12 ? (1.6 - kart.flat) / 0.12 : kart.flat / 0.5) : 0, bounce = 1 + Math.sin(time * 26 + i) * 0.012;
        model.whole.scale.set(SCALE * (1 + squash * 0.35), SCALE * (1 - squash * 0.72) * bounce, SCALE * (1 + squash * 0.35));
        model.wheel += kart.speed * (dt || 0) * 2.2; model.wheels.forEach((w) => { w.rotation.x = model.wheel; w.rotation.y = w.front ? -kart.steer * 0.42 + (kart.drift ? kart.slide * 0.6 : 0) : 0; });
        const fire = kart.boost > 0 ? 0.75 + 0.35 * Math.sin(time * 60 + i) + ease(kart.boost) * 0.45 : 0; model.flames.forEach((f) => { f.visible = fire > 0; f.scale.set(1, 1, Math.max(0.01, fire)); });
        model.crown.visible = kart.king > 0; model.crown.rotation.y = time * 3; model.safe.visible = kart.safe > 0; model.safe.rotation.y = time * 4; model.sand.visible = kart.sand > 0; model.sand.rotation.z = Math.sin(time * 5) * 0.4;
        if (dt > 0) wake(kart, y);
      });
    },
  };
}
