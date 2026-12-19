#!/usr/bin/env node
// Renders the favicon set from the "OY" monogram. Not part of the build and not published (only site/ is deployed).
// Zero dependencies: it uses an installed Chrome (or Edge) in headless mode to rasterize the SVGs.
//
//   node src/icons/render-icons.mjs            (Git Bash, from the repository root)
//
// Inputs:  site/assets/img/favicon.svg  → favicon.ico (16, 32, 48), icon-192.png, icon-512.png
//          src/icons/apple-touch-icon.svg → apple-touch-icon.png (180)
// Outputs: site/favicon.ico, site/apple-touch-icon.png, site/assets/img/icon-192.png, site/assets/img/icon-512.png
// Images are cached for a year (site/_headers): after a design change, also rename the PNGs (e.g. icon-192-2.png)
// and update their paths in src/template.html, src/thanks.html, src/404.html and site/site.webmanifest.

import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..');
const BROWSERS = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/usr/bin/google-chrome',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
].filter(Boolean);
const browser = BROWSERS.find((p) => existsSync(p));
if (!browser) {
  console.error('No Chrome or Edge found. Set CHROME_PATH to the browser executable.');
  process.exit(1);
}

const svgData = (file) => `data:image/svg+xml;base64,${readFileSync(join(ROOT, file)).toString('base64')}`;
const JOBS = [
  { src: 'site/assets/img/favicon.svg', size: 16, key: 'ico16' },
  { src: 'site/assets/img/favicon.svg', size: 32, key: 'ico32' },
  { src: 'site/assets/img/favicon.svg', size: 48, key: 'ico48' },
  { src: 'site/assets/img/favicon.svg', size: 192, key: 'icon192', out: 'site/assets/img/icon-192.png' },
  { src: 'site/assets/img/favicon.svg', size: 512, key: 'icon512', out: 'site/assets/img/icon-512.png' },
  { src: 'src/icons/apple-touch-icon.svg', size: 180, key: 'apple', out: 'site/apple-touch-icon.png' },
];

// A data: image never taints the canvas, so toDataURL works on a file:// page.
const page = `<!DOCTYPE html><meta charset="utf-8"><pre id="out"></pre><script>
const jobs = ${JSON.stringify(JOBS.map((j) => ({ key: j.key, size: j.size, url: svgData(j.src) })))};
(async () => {
  const result = {};
  for (const j of jobs) {
    const img = new Image();
    img.src = j.url;
    await img.decode();
    const c = document.createElement('canvas');
    c.width = c.height = j.size;
    c.getContext('2d').drawImage(img, 0, 0, j.size, j.size);
    result[j.key] = c.toDataURL('image/png').split(',')[1];
  }
  document.getElementById('out').textContent = 'ICONS:' + JSON.stringify(result) + ':END';
})();
</script>`;

const tmp = mkdtempSync(join(tmpdir(), 'oy-icons-'));
try {
  const html = join(tmp, 'render.html');
  writeFileSync(html, page);
  const dom = execFileSync(browser, ['--headless=new', '--disable-gpu', '--virtual-time-budget=5000', '--dump-dom', pathToFileURL(html).href], {
    encoding: 'utf8',
    maxBuffer: 64 * 1024 * 1024,
    stdio: ['ignore', 'pipe', 'ignore'],
  });
  const m = /ICONS:(\{.*\}):END/s.exec(dom);
  if (!m) throw new Error('The browser did not return the rendered icons.');
  const png = Object.fromEntries(Object.entries(JSON.parse(m[1])).map(([k, v]) => [k, Buffer.from(v, 'base64')]));

  for (const j of JOBS.filter((x) => x.out)) {
    writeFileSync(join(ROOT, j.out), png[j.key]);
    console.log(`${j.out}  ${j.size}×${j.size}  ${png[j.key].length} bytes`);
  }

  // ICO with PNG-compressed entries (supported by every current browser and by Windows Vista+).
  const entries = [16, 32, 48].map((size) => ({ size, data: png[`ico${size}`] }));
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2); // type: icon
  header.writeUInt16LE(entries.length, 4);
  let offset = 6 + 16 * entries.length;
  const dir = entries.map(({ size, data }) => {
    const e = Buffer.alloc(16);
    e.writeUInt8(size, 0);
    e.writeUInt8(size, 1);
    e.writeUInt8(0, 2); // no palette
    e.writeUInt8(0, 3);
    e.writeUInt16LE(1, 4); // colour planes
    e.writeUInt16LE(32, 6); // bits per pixel
    e.writeUInt32LE(data.length, 8);
    e.writeUInt32LE(offset, 12);
    offset += data.length;
    return e;
  });
  const ico = Buffer.concat([header, ...dir, ...entries.map((e) => e.data)]);
  writeFileSync(join(ROOT, 'site/favicon.ico'), ico);
  console.log(`site/favicon.ico  16/32/48  ${ico.length} bytes`);
} finally {
  rmSync(tmp, { recursive: true, force: true });
}
