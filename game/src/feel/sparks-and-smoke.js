// Everything small that flies: soft smoke, sparks drawn out by their own speed, and chips of coloured card. One mesh holds them all.
import * as THREE from '../../vendor/three.module.min.js';
const MOST = 700, KINDS = { smoke: 0, spark: 1, chip: 2 };
const vertex = `attribute vec4 place; attribute vec4 going; attribute vec4 tint; varying vec2 at; varying vec4 colour; varying float kind;
void main(){
  at = position.xy; colour = tint; kind = going.w; vec4 v = modelViewMatrix * vec4(place.xyz, 1.0);
  if (kind > 0.5 && kind < 1.5) { vec3 way = (modelViewMatrix * vec4(going.xyz, 0.0)).xyz; float fast = length(way.xy); vec2 along = fast > 0.01 ? way.xy / fast : vec2(1.0, 0.0); v.xy += along * position.x * (place.w + fast * 0.03) + vec2(-along.y, along.x) * position.y * place.w * 0.5; }
  else if (kind > 1.5) { float a = place.x * 3.0 + place.y * 5.0; v.xy += mat2(cos(a), sin(a), -sin(a), cos(a)) * position.xy * vec2(1.0, 0.35 + 0.65 * abs(sin(a * 1.7))) * place.w; }
  else v.xy += position.xy * place.w;
  gl_Position = projectionMatrix * v;
}`;
const fragment = `varying vec2 at; varying vec4 colour; varying float kind;
void main(){
  float r = length(at);
  if (kind > 1.5) { gl_FragColor = vec4(colour.rgb, 1.0) * step(max(abs(at.x), abs(at.y)), 0.92); if (gl_FragColor.a < 0.5) discard; }
  else if (kind > 0.5) { float body = smoothstep(1.0, 0.1, r), heart = smoothstep(0.55, 0.0, r); gl_FragColor = vec4((colour.rgb * 2.6 + vec3(2.0) * heart) * body * colour.a, 0.0); }
  else { float puff = smoothstep(1.0, 0.35, r + 0.12 * sin(at.x * 5.0 + colour.r * 9.0) * cos(at.y * 6.0)) * colour.a; vec3 lit = colour.rgb * mix(0.62, 1.08, smoothstep(-0.8, 0.7, at.y - at.x * 0.4)); gl_FragColor = vec4(lit * puff, puff); }
}`;
export function sparksAndSmoke() {
  const shape = new THREE.InstancedBufferGeometry(), plane = new THREE.PlaneGeometry(2, 2); shape.index = plane.index; shape.setAttribute('position', plane.attributes.position);
  const sheets = Object.fromEntries(['place', 'going', 'tint'].map((name) => { const a = new THREE.InstancedBufferAttribute(new Float32Array(MOST * 4), 4); a.setUsage(THREE.DynamicDrawUsage); shape.setAttribute(name, a); return [name, a]; }));
  const mesh = new THREE.Mesh(shape, new THREE.ShaderMaterial({ vertexShader: vertex, fragmentShader: fragment, transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendEquation: THREE.AddEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor })), bits = Array.from({ length: MOST }, () => ({ life: 0 })), c = new THREE.Color(), paints = new Map(); let next = 0;
  mesh.frustumCulled = false; mesh.renderOrder = 5; shape.instanceCount = 0;
  const paint = (name) => { if (!paints.has(name)) { c.set(name); paints.set(name, [c.r, c.g, c.b]); } return paints.get(name); };
  return {
    group: mesh,
    throwOne(x, y, z, vx, vy, vz, { colour = '#ffffff', size = 0.3, grow = 0, life = 0.5, fall = 0, kind = 'spark', thick = 0.6 } = {}) { const b = bits[next]; Object.assign(b, { x, y, z, vx, vy, vz, size, grow, life, full: life, fall, colour: paint(colour), kind: KINDS[kind], thick }); next = (next + 1) % MOST; },
    draw(dt) {
      let seen = 0; // only the ones still in the air are sent to be drawn
      for (const b of bits) {
        if (!(b.life > 0)) continue; b.life -= dt; b.x += b.vx * dt; b.y += b.vy * dt; b.z += b.vz * dt; b.vy -= b.fall * dt; b.size += b.grow * dt; if (b.life <= 0) continue;
        const left = b.life / b.full; sheets.place.setXYZW(seen, b.x, b.y, b.z, b.kind ? b.size * Math.min(1, left * 2) : b.size); sheets.going.setXYZW(seen, b.vx, b.vy, b.vz, b.kind); sheets.tint.setXYZW(seen, ...b.colour, b.kind ? 1 : left * b.thick); seen++;
      }
      shape.instanceCount = seen; for (const name in sheets) sheets[name].needsUpdate = true;
    },
  };
}
