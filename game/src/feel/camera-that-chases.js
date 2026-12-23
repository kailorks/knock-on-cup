// Sits behind and above, looks past the kart to the corner, and drops back when the boost comes in.
import * as THREE from '../../vendor/three.module.min.js';
import { heightAt } from '../worlds/rolling-ground.js';
import { toward, turnBetween } from '../kit/small-sums.js';

/** The picture is drawn a little high, so the dashboard never covers your own wheels. */
const LIFT = 0.085;
export const HOME = { swing: 2.86, back: 8.6, high: 2.7, far: 3, side: -3.2, lookHigh: 3.5, wide: 64 };

export function cameraThatChases(width, height) {
  const camera = new THREE.PerspectiveCamera(62, width / height, 0.4, 2600), eye = { course: null, back: 8.6, shake: 0, wide: 62, rush: 0 }, look = new THREE.Vector3();
  return {
    camera, eye, get rush() { return eye.rush; },
    /** `lift` slides the whole picture up by that much of its height. */
    frame(lift = LIFT) { camera.setViewOffset(innerWidth, innerHeight, 0, innerHeight * lift, innerWidth, innerHeight); },
    jolt(how) { eye.shake = Math.max(eye.shake, how); },
    follow(kart, dt, behind = false, stage = {}) {
      if (eye.course === null) eye.course = kart.course;
      eye.course += turnBetween(eye.course, kart.course) * (1 - Math.exp(-6.2 * dt));
      eye.back = toward(eye.back, kart.boost > 0 ? 9.8 : 8.6, 5, dt); eye.rush = toward(eye.rush, kart.boost > 0 ? 0.085 : kart.speed > 26 ? 0.045 : 0, 6, dt); eye.wide = toward(eye.wide, kart.boost > 0 ? 73 : 62, 5, dt); eye.shake = toward(eye.shake, 0, 6, dt);
      const c = eye.course + (behind ? Math.PI : 0) + (stage.swing ?? 0), back = stage.back ?? eye.back, high = (stage.high ?? 4.7) + kart.height * 0.55, x = kart.x - Math.sin(c) * back, z = kart.z - Math.cos(c) * back;
      const y = Math.max(heightAt(x, z), heightAt(kart.x, kart.z)) + high, far = stage.far ?? 13, side = stage.side ?? 0, lx = kart.x + Math.sin(c) * far + Math.cos(c) * side, lz = kart.z + Math.cos(c) * far - Math.sin(c) * side;
      camera.position.set(x + (Math.random() - 0.5) * eye.shake, y + (Math.random() - 0.5) * eye.shake, z + (Math.random() - 0.5) * eye.shake);
      look.set(lx, heightAt(kart.x, kart.z) + (stage.lookHigh ?? 1.7) + kart.height * 0.4, lz); camera.lookAt(look);
      const wide = stage.wide ?? eye.wide; if (Math.abs(camera.fov - wide) > 0.05) { camera.fov = wide; camera.updateProjectionMatrix(); }
    },
    /** Past the line the camera runs ahead and looks back at the banner and whoever you beat. */
    home(kart, dt) { this.follow(kart, dt, false, HOME); },
    circle(kart, time) { const a = kart.course + 2.5 + Math.sin(time * 0.35) * 0.7, x = kart.x + Math.sin(a) * 8.5, z = kart.z + Math.cos(a) * 8.5; camera.position.set(x, heightAt(x, z) + 3.6, z); camera.lookAt(kart.x, heightAt(kart.x, kart.z) + 1.8, kart.z); if (camera.fov !== 55) { camera.fov = 55; camera.updateProjectionMatrix(); } },
  };
}
