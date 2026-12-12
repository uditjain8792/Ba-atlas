// Renders the SVG icon to PNGs with the preinstalled Playwright.
const { chromium } = require('playwright'); const fs = require('fs');
(async () => { const b = await chromium.launch(); const svg = fs.readFileSync('src/icons/icon.svg', 'utf8');
  for (const s of [192, 512]) { const p = await b.newPage({ viewport: { width: s, height: s } });
    await p.setContent(`<style>body{margin:0}svg{width:${s}px;height:${s}px;display:block}</style>${svg}`);
    await p.screenshot({ path: `src/icons/icon-${s}.png`, omitBackground: true }); }
  await b.close(); })();
