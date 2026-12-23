// The last touch on every picture: corners darken, far things go soft as they do when you photograph something small, bright things glow, and a boost smears the edges.
import * as THREE from '../../vendor/three.module.min.js';
import { cornerShade } from './corner-shade.js';

const SHARP_TO = 70, SOFT_FROM = 420; // metres: all sharp nearer than the first, all soft beyond the second
const pane = 'varying vec2 at; void main(){ at = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }';
const softness = `uniform sampler2D deep; uniform float near; uniform float far;
float soft(vec2 p){ float z = texture2D(deep, p).x; return smoothstep(${SHARP_TO.toFixed(1)}, ${SOFT_FROM.toFixed(1)}, near * far / (far - z * (far - near))); }`;

export function lensAndGlow(renderer) {
  const eye = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), room = new THREE.Scene(), sheet = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); sheet.frustumCulled = false; room.add(sheet);
  const film = (more) => new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, depthBuffer: false, ...more });
  const whole = film({ samples: 4, depthBuffer: true, depthTexture: new THREE.DepthTexture(4, 4) }), softA = film(), softB = film(), glowA = film(), glowB = film(), shadeA = film(), shadeB = film(), deep = { value: whole.depthTexture }, near = { value: 0.4 }, far = { value: 2600 };
  const step = (fragmentShader, uniforms) => new THREE.ShaderMaterial({ vertexShader: pane, fragmentShader, uniforms, depthTest: false, depthWrite: false, toneMapped: false });
  const corners = step(cornerShade, { deep, unproject: { value: new THREE.Matrix4() }, texel: { value: new THREE.Vector2() }, tall: { value: 1 }, aspect: { value: 1.6 } });
  const shrink = step(`varying vec2 at; uniform sampler2D from; uniform vec2 texel; ${softness}
    void main(){ vec3 c = vec3(0.0); for (int i = 0; i < 4; i++) c += texture2D(from, at + texel * vec2(i < 2 ? -0.5 : 0.5, (i == 0 || i == 2) ? -0.5 : 0.5)).rgb; gl_FragColor = vec4(min(c * 0.25, vec3(8.0)), soft(at)); }`, { from: { value: whole.texture }, texel: { value: new THREE.Vector2() }, deep, near, far });
  const bright = step('varying vec2 at; uniform sampler2D from; void main(){ vec3 c = texture2D(from, at).rgb; float top = max(c.r, max(c.g, c.b)); gl_FragColor = vec4(c * smoothstep(1.35, 2.6, top), 1.0); }', { from: { value: softA.texture } });
  // near things are kept out of the soft picture, so a sharp kart never gets a halo
  const smear = step('varying vec2 at; uniform sampler2D from; uniform vec2 way; uniform float keepOut; void main(){ vec4 sum = vec4(0.0); float all = 0.0; for (int i = -6; i <= 6; i++) { float k = float(i); vec4 c = texture2D(from, at + way * k); float w = exp(-k * k / 14.0) * mix(1.0, 0.03 + c.a, keepOut); sum += c * w; all += w; } gl_FragColor = sum / all; }', { from: { value: null }, way: { value: new THREE.Vector2() }, keepOut: { value: 1 } });
  const develop = step(`varying vec2 at; uniform sampler2D sharp; uniform sampler2D blurred; uniform sampler2D glow; uniform sampler2D shade; uniform float rush; uniform vec2 ahead; ${softness}
    void main(){
      vec2 out_ = at - ahead; float edge = rush * smoothstep(0.22, 0.75, length(out_ * vec2(1.25, 1.0))); vec3 c = texture2D(sharp, at).rgb;
      if (edge > 0.002) { c = vec3(0.0); for (int i = 0; i < 10; i++) c += textureLod(sharp, at - out_ * edge * (float(i) / 9.0), 0.0).rgb; c *= 0.1; }
      c = mix(c * mix(vec3(1.0), texture2D(shade, at).rgb, 0.8), texture2D(blurred, at).rgb, soft(at)) + texture2D(glow, at).rgb * 0.5;
      vec2 off = at - 0.5; c *= 1.0 - 0.42 * smoothstep(0.22, 0.62, dot(off, off) * 1.35);
      gl_FragColor = vec4(c, 1.0);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`, { sharp: { value: whole.texture }, blurred: { value: softA.texture }, glow: { value: glowA.texture }, shade: { value: shadeA.texture }, rush: { value: 0 }, ahead: { value: new THREE.Vector2(0.5, 0.6) }, deep, near, far });
  develop.toneMapped = true;
  const print = (paint, to) => { sheet.material = paint; renderer.setRenderTarget(to); renderer.render(room, eye); };
  const spread = (a, b, x, y, keepOut) => { smear.uniforms.keepOut.value = keepOut; smear.uniforms.from.value = a.texture; smear.uniforms.way.value.set(x / a.width, 0); print(smear, b); smear.uniforms.from.value = b.texture; smear.uniforms.way.value.set(0, y / a.height); print(smear, a); };
  let cheap = 0;
  return {
    /** 0 is everything. 1 smooths edges half as finely. 2 and up also leaves out the shade in corners. */
    cheapen(step) { if (step === cheap) return; cheap = step; whole.samples = 2; whole.dispose(); if (step > 1) { const was = new THREE.Color(); renderer.getClearColor(was); const alpha = renderer.getClearAlpha(); renderer.setClearColor('#ffffff', 1); renderer.setRenderTarget(shadeA); renderer.clear(); renderer.setRenderTarget(null); renderer.setClearColor(was, alpha); } },
    fit(width, height) {
      whole.setSize(width, height); for (const f of [softA, softB, shadeA, shadeB]) f.setSize(Math.ceil(width / 2), Math.ceil(height / 2)); for (const f of [glowA, glowB]) f.setSize(Math.ceil(width / 6), Math.ceil(height / 6));
      shrink.uniforms.texel.value.set(1 / width, 1 / height); corners.uniforms.texel.value.set(2 / width, 2 / height); corners.uniforms.aspect.value = width / height;
    },
    /** `rush` smears the edges of the picture outward: nought standing still, about a tenth on full boost. */
    draw(scene, camera, rush = 0) {
      near.value = camera.near; far.value = camera.far; develop.uniforms.rush.value = rush; corners.uniforms.unproject.value.copy(camera.projectionMatrixInverse); corners.uniforms.tall.value = camera.projectionMatrix.elements[5];
      renderer.setRenderTarget(whole); renderer.render(scene, camera);
      if (cheap < 2) { print(corners, shadeA); spread(shadeA, shadeB, 0.55, 0.55, 0); }
      print(shrink, softA); print(bright, glowA); spread(softA, softB, 0.8, 0.8, 1); spread(glowA, glowB, 1.5, 1.5, 0);
      print(develop, null);
    },
  };
}
