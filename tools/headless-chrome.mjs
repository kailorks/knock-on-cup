// Serves game/ and drives it in headless Chrome over the DevTools protocol: used to photograph and to play-test.
import { spawn } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { extname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(fileURLToPath(new URL('../game', import.meta.url)));
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.woff2': 'font/woff2' };
const chromes = [process.env.CHROME, 'C:/Program Files/Google/Chrome/Application/chrome.exe', '/usr/bin/google-chrome', '/usr/bin/chromium', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'];
export const sleep = (ms) => new Promise((done) => setTimeout(done, ms));

/** Chrome is shut down after `most` seconds whatever happens, so a page that runs away cannot take the computer with it. */
export async function openChrome({ width = 1280, height = 800, most = 100 } = {}) {
  const problems = [];
  const server = createServer((req, res) => {
    const name = decodeURIComponent(new URL(req.url, 'http://x').pathname), file = join(root, name === '/' ? 'index.html' : name);
    if (!file.startsWith(root) || !existsSync(file) || !statSync(file).isFile()) { if (name !== '/favicon.ico') problems.push(`missing file ${name}`); return void res.writeHead(404).end(); }
    res.writeHead(200, { 'content-type': types[extname(file)] ?? 'application/octet-stream', 'cache-control': 'no-store' }).end(readFileSync(file));
  });
  await new Promise((done) => server.listen(0, '127.0.0.1', done));
  const profile = mkdtempSync(join(tmpdir(), 'knockon-')), port = 9300 + Math.floor(Math.random() * 600);
  const chrome = spawn(chromes.find((p) => p && existsSync(p)), ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`, `--window-size=${width},${height}`, '--use-angle=d3d11', '--ignore-gpu-blocklist', '--mute-audio', '--js-flags=--max-old-space-size=700', '--disable-extensions', '--no-first-run', '--hide-scrollbars', '--force-device-scale-factor=1', '--autoplay-policy=no-user-gesture-required', 'about:blank'], { stdio: 'ignore' });
  const stop = () => { try { chrome.kill(); } catch { /* already gone */ } }, watchdog = setTimeout(() => { console.error('Chrome ran too long and was stopped'); stop(); process.exit(1); }, most * 1000); process.on('exit', stop);
  let address;
  for (let i = 0; i < 150 && !address; i++) { await sleep(100); address = await fetch(`http://127.0.0.1:${port}/json/list`).then((r) => r.json()).then((l) => l.find((t) => t.type === 'page')?.webSocketDebuggerUrl).catch(() => null); }
  if (!address) throw new Error('Chrome did not start');
  const socket = new WebSocket(address), waiting = new Map();
  let id = 0;
  await new Promise((done) => socket.addEventListener('open', done, { once: true }));
  socket.addEventListener('message', ({ data }) => {
    const m = JSON.parse(data);
    if (m.id) { waiting.get(m.id)?.(m); waiting.delete(m.id); }
    if (m.method === 'Runtime.exceptionThrown') problems.push(m.params.exceptionDetails.exception?.description ?? m.params.exceptionDetails.text);
    if (m.method === 'Runtime.consoleAPICalled' && /error|warning/.test(m.params.type)) problems.push(m.params.args.map((a) => a.value ?? a.description).join(' '));
  });
  const send = (method, params = {}) => new Promise((done) => { waiting.set(++id, done); socket.send(JSON.stringify({ id, method, params })); });
  const run = async (expression) => { const { result } = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true }); if (result.exceptionDetails) throw new Error(result.exceptionDetails.exception?.description ?? result.exceptionDetails.text); return result.result.value; };
  await send('Runtime.enable'); await send('Page.enable');
  await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: false });
  return {
    problems, run,
    go: (path) => send('Page.navigate', { url: /^(file|data|http):/.test(path) ? path : `http://127.0.0.1:${server.address().port}/${path}` }),
    async until(expression, seconds = 30) { for (const end = Date.now() + seconds * 1000; Date.now() < end; await sleep(60)) if (await run(expression).catch(() => false)) return true; return false; },
    async photograph(quality = 92) { return Buffer.from((await send('Page.captureScreenshot', { format: 'jpeg', quality })).result.data, 'base64'); },
    keyDown: (code, key = code.replace(/^Key|^Digit/, '').toLowerCase()) => send('Input.dispatchKeyEvent', { type: 'rawKeyDown', code, key }),
    keyUp: (code, key = code.replace(/^Key|^Digit/, '').toLowerCase()) => send('Input.dispatchKeyEvent', { type: 'keyUp', code, key }),
    async click(x, y) { for (const type of ['mouseMoved', 'mousePressed', 'mouseReleased']) await send('Input.dispatchMouseEvent', { type, x, y, button: type === 'mouseMoved' ? 'none' : 'left', clickCount: 1 }); },
    async close() { clearTimeout(watchdog); socket.close(); chrome.kill(); server.close(); await sleep(250); try { rmSync(profile, { recursive: true, force: true }); } catch { /* Chrome lets go late */ } },
  };
}
