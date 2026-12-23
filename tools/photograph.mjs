// Photographs the running game.
//   node tools/photograph.mjs                              the four in shots.json, into screenshots/
//   node tools/photograph.mjs '?shot=cover' a.jpg ...      any address to any file, in pairs
import { readFileSync, writeFileSync } from 'node:fs';
import { openChrome, sleep } from './headless-chrome.mjs';

const args = process.argv.slice(2), list = args.length ? args.flatMap((a, i) => (i % 2 ? [] : [{ query: a, file: args[i + 1] }])) : JSON.parse(readFileSync('shots.json', 'utf8')).map((s) => ({ query: s.query, file: `screenshots/${s.name}` }));
const chrome = await openChrome({ most: 60 + list.length * 45 });
for (const { query, file } of list) {
  await chrome.go(query); await sleep(200);
  if (!(await chrome.until("document.body?.dataset.ready === 'yes'", 40))) { console.log(file, 'never got ready\n', chrome.problems.join('\n').slice(0, 2500)); process.exitCode = 1; break; }
  await sleep(query.includes('cupboard') ? 900 : 200);
  let quality = 94, picture = await chrome.photograph(quality);
  while (picture.length > 254 * 1024 && quality > 50) picture = await chrome.photograph((quality -= 3));
  writeFileSync(file, picture); console.log(file, `${Math.round(picture.length / 1024)} KB at ${quality}`);
  if (chrome.problems.length) { console.log([...new Set(chrome.problems)].join('\n').slice(0, 2000)); chrome.problems.length = 0; }
}
await chrome.close();
