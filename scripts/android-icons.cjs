// Writes BA Atlas launcher icons into the generated Android project.
const { chromium } = require('playwright'); const fs = require('fs');
const full = fs.readFileSync('src/icons/icon.svg', 'utf8');
// Foreground for adaptive icons: the hexagon mark only, inset in the 108dp safe zone.
const fg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><g transform="translate(256 256) scale(.62) translate(-256 -256)"><path d="M256 92l142 82v164l-142 82-142-82V174z" fill="none" stroke="#e6f5c8" stroke-width="22" stroke-linejoin="round"/><g stroke="#e6f5c8" stroke-opacity=".45" stroke-width="8"><path d="M256 92v328M114 174l284 164M398 174L114 338"/></g><circle cx="256" cy="256" r="58" fill="#ff6f59"/></g></svg>`;
const D = { mdpi: 48, hdpi: 72, xhdpi: 96, xxhdpi: 144, xxxhdpi: 192 };
(async () => { const b = await chromium.launch();
  const shot = async (svg, s, path, round) => { const p = await b.newPage({ viewport: { width: s, height: s } });
    await p.setContent(`<style>body{margin:0}svg{width:${s}px;height:${s}px;display:block;${round ? 'border-radius:50%' : ''}}</style>${svg}`);
    await p.screenshot({ path, omitBackground: true }); await p.close(); };
  for (const [d, s] of Object.entries(D)) { const dir = `android/app/src/main/res/mipmap-${d}/`;
    await shot(full, s, dir + 'ic_launcher.png'); await shot(full.replace('rx="112"', 'rx="256"'), s, dir + 'ic_launcher_round.png');
    await shot(fg, Math.round(s * 2.25), dir + 'ic_launcher_foreground.png'); }
  await b.close();
  fs.writeFileSync('android/app/src/main/res/values/ic_launcher_background.xml', '<?xml version="1.0" encoding="utf-8"?>\n<resources>\n    <color name="ic_launcher_background">#00463C</color>\n</resources>\n');
})();
