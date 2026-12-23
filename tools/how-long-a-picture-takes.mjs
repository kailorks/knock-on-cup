// Times one picture in Chrome with parts of it switched off, to find what is dear.
//   node tools/how-long-a-picture-takes.mjs [circuit]
import { openChrome } from './headless-chrome.mjs';
const chrome = await openChrome({ width: 1280, height: 800, most: 90 });
await chrome.go(''); if (!(await chrome.until("document.body?.dataset.ready === 'yes'", 40))) { console.log('never opened', chrome.problems); process.exit(1); }
await chrome.run(`document.querySelector('[data-play=race]').click()`);
console.log(await chrome.run(`(async () => {
  const { stage, now, stepTheRace } = window.knockOn, gl = stage.renderer.getContext(), dot = new Uint8Array(4), out = [], race = now.race; now.paused = true;
  for (let i = 0; i < 700; i++) stepTheRace(race); race.news.length = 0;
  const time = (name, set, back) => { set?.(); const t = []; for (let i = 0; i < 9; i++) { const a = performance.now(); stage.draw(9 + i / 60, 0.016, {}); const b = performance.now(); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, dot); t.push([performance.now() - a, b - a]); } back?.(); t.sort((x, y) => x[0] - y[0]); out.push(name + ': ' + t[4][0].toFixed(1) + ' ms, of which our own code ' + t[4][1].toFixed(1)); };
  stage.renderer.info.autoReset = false; stage.renderer.info.reset(); stage.draw(9, 0.016, {}); out.push('calls ' + stage.renderer.info.render.calls + ', triangles ' + stage.renderer.info.render.triangles); stage.renderer.info.autoReset = true;
  const { set } = stage, r = stage.renderer; time('all'); time('all again');
  time('no shadows', () => { r.shadowMap.autoUpdate = false; }, () => { r.shadowMap.autoUpdate = true; });
  time('no karts', () => { set.karts.group.visible = false; }, () => { set.karts.group.visible = true; });
  set.table.table.children.forEach((c, i) => { let n = 0; c.traverse((o) => { if (o.geometry) n += (o.geometry.index?.count ?? o.geometry.attributes.position.count) / 3 * (o.count ?? 1); }); if (n > 15000) out.push('  table part ' + i + ' triangles ' + Math.round(n)); });
  const count = (g) => { let n = 0, meshes = 0, k = 0; g.traverse((o) => { if (o.geometry && o.visible) { const t = (o.geometry.index?.count ?? o.geometry.attributes.position.count) / 3 * (o.count ?? 1); n += t; meshes++; if (o.castShadow) k += t; } }); return Math.round(n) + ' in ' + meshes + ' meshes, casting ' + Math.round(k); };
  for (const g of ['karts', 'puffs', 'marks']) out.push(g + ' ' + count(set[g].group)); out.push('one kart: ' + set.karts.group.children[0].children[0].children.map((c) => count(c)).join(' | '));
  time('no table', () => { set.table.table.visible = false; }, () => { set.table.table.visible = true; });
  for (const step of [1, 2, 3]) time('smooth step ' + step, () => { stage.smooth.step = step; stage.draw(9, 0.016, {}); });
  const gpu = gl.getExtension('WEBGL_debug_renderer_info'); out.push(gl.getParameter(gpu.UNMASKED_RENDERER_WEBGL)); return out.join('\\n'); })()`));
await chrome.close();
