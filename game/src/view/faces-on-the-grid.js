// While the first lights come on, the camera stands past the line and looks the whole grid in the face. Then it cuts to your own view.
import { besideTheLine } from '../tracks/measure-the-line.js';
import { heightAt } from '../worlds/rolling-ground.js';
import { LIGHTS_SECONDS } from '../rules/start-lights-launch.js';
import { wrap } from '../kit/small-sums.js';

const YOUR_VIEW_FROM = -1.7; // seconds before green: long enough to find the throttle
export function facesOnTheGrid(race, camera) {
  if (race.clock >= YOUR_VIEW_FROM || race.karts.length === 1) return;
  const { line, length } = race.track, since = race.clock + LIGHTS_SECONDS, from = besideTheLine(line, wrap(4.6 - since * 0.9, length), 0.9 - since * 0.5), at = besideTheLine(line, wrap(-17, length), 0.2);
  camera.position.set(from.x, heightAt(from.x, from.z) + 6, from.z); camera.lookAt(at.x, heightAt(at.x, at.z) + 0.4, at.z);
}
