// While the first lights come on, the camera stands past the line and looks the whole grid in the face. Then it cuts to your own view.
import { besideTheLine } from '../tracks/measure-the-line.js';
import { heightAt } from '../worlds/rolling-ground.js';
import { LIGHTS_SECONDS } from '../rules/start-lights-launch.js';
import { wrap } from '../kit/small-sums.js';

const YOUR_VIEW_FROM = -1.7; // seconds before green: long enough to find the throttle
export function facesOnTheGrid(race, camera) {
  if (race.clock >= YOUR_VIEW_FROM || race.karts.length === 1) return;
  const { line, length } = race.track, since = race.clock + LIGHTS_SECONDS, from = besideTheLine(line, wrap(1.2 - since * 0.7, length), 0.9 - since * 0.4), at = besideTheLine(line, wrap(-14, length), 0);
  camera.position.set(from.x, heightAt(from.x, from.z) + 5.1, from.z); camera.lookAt(at.x, heightAt(at.x, at.z) + 2.5, at.z);
}
