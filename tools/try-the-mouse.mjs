// Holds the left button, steers with the pointer, drifts with the right button, pauses and carries on.
import { openChrome, sleep } from './headless-chrome.mjs';
const chrome = await openChrome({ width: 960, height: 600, most: 200 }), me = () => chrome.run('(() => { const { now } = window.knockOn, k = now.race.player; return { clock: +now.race.clock.toFixed(2), speed: +k.speed.toFixed(1), steer: k.steer, drift: k.drift, paused: now.paused, mode: now.mode }; })()');
const mouse = (type, x, button = 0, buttons = 0) => chrome.run(`document.getElementById('picture').dispatchEvent(new MouseEvent('${type}', { bubbles: true, clientX: ${x}, clientY: 300, button: ${button}, buttons: ${buttons} }))`);
await chrome.go(''); await chrome.until("document.body?.dataset.ready === 'yes'", 40); await sleep(300);
await chrome.run("document.querySelector('[data-play=time]').click()"); await chrome.until('window.knockOn.now.race.clock > -0.2', 20);
await mouse('mousemove', 480); await mouse('mousedown', 480); await sleep(1800); console.log('throttle', await me());
await mouse('mousemove', 760); await mouse('mousedown', 760, 2); await sleep(500); console.log('right and drift', await me());
await mouse('mouseup', 760, 2); await mouse('mousemove', 480); await sleep(300); console.log('straight', await me());
await chrome.keyDown('KeyP'); await chrome.keyUp('KeyP'); await sleep(200); const a = await me(); await sleep(500); const b = await me(); console.log('paused', a.paused, 'clock held', a.clock === b.clock);
await chrome.run("document.querySelector('[data-after=resume]').click()"); await sleep(400); console.log('carried on', (await me()).clock > b.clock); console.log('problems', chrome.problems.length ? chrome.problems : 'none');
await chrome.close();
