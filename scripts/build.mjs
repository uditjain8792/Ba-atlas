// Builds the deployable web app into ./www (used by the web host and by Capacitor).
import { readFileSync, writeFileSync, mkdirSync, cpSync } from 'node:fs';
const map = readFileSync('src/map.json', 'utf8').trim();
const html = readFileSync('src/index.html', 'utf8').replace('/*MAP*/{}', map);
mkdirSync('www/icons', { recursive: true });
writeFileSync('www/index.html', html);
for (const f of ['manifest.webmanifest', 'sw.js']) cpSync('src/' + f, 'www/' + f);
cpSync('src/icons', 'www/icons', { recursive: true });
console.log('Built www/ (' + (html.length / 1024).toFixed(0) + ' KB index.html)');
