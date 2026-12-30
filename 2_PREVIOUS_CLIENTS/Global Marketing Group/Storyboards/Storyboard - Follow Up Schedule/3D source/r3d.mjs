// node r3d.mjs stills A:1.1,A:2.9 outdir | clip A out.mp4 [fps]
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { spawn } from 'node:child_process'; import { createRequire } from 'node:module';
const B = 'C:/Users/Acer/AppData/Local/Temp/claude/c--Users-Acer-Documents-GlobelMarketing-Bookkeeping-Maria--Client-/bc2af6bb-feee-43e4-8627-e65e71713513/scratchpad/sb3d';
const require = createRequire(B + '/x.js'); const puppeteer = require('puppeteer-core'); const FFMPEG = B + '/ffmpeg.exe';
const HERE = path.dirname(new URL(import.meta.url).pathname).replace(/^\/([A-Za-z]:)/, '$1');
const TYPES = { '.html':'text/html', '.js':'text/javascript', '.png':'image/png', '.otf':'font/otf' };
const server = http.createServer((req, res) => { const u = decodeURIComponent(req.url.split('?')[0]); const p = u.startsWith('/node_modules/') ? path.join(B, u) : path.join(HERE, u);
  fs.readFile(p, (e, d) => { if (e) { res.writeHead(404); res.end(); return; } res.writeHead(200, { 'Content-Type': TYPES[path.extname(p)] || 'application/octet-stream' }); res.end(d); }); }).listen(0);
const browser = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new', protocolTimeout: 300000,
  args: ['--enable-gpu', '--ignore-gpu-blocklist', '--use-angle=d3d11', '--enable-unsafe-swiftshader', '--hide-scrollbars', '--force-color-profile=srgb'] });
const page = await browser.newPage();
page.on('console', m => { const t = m.text(); if (!/404|GPU stall|GL Driver/.test(t)) console.log('[page]', t.slice(0, 200)); }); page.on('pageerror', e => console.log('[pageerror]', e.message));
await page.setViewport({ width: 1920, height: 1080, deviceScaleFactor: 1 });
await page.goto(`http://127.0.0.1:${server.address().port}/index.html`);
await page.waitForFunction('window.__ready === true', { timeout: 120000 });
console.log(await page.evaluate(() => { const g = document.createElement('canvas').getContext('webgl2'); const e = g.getExtension('WEBGL_debug_renderer_info'); return g.getParameter(e.UNMASKED_RENDERER_WEBGL); }));
const shot = async (m, t) => { await page.evaluate((m, t) => window.__render(m, t), m, t); return page.screenshot({ type: 'jpeg', quality: 95 }); };
const mode = process.argv[2];
if (mode === 'stills') { const dir = process.argv[4]; fs.mkdirSync(dir, { recursive: true }); let i = 0; const t0 = Date.now();
  for (const s of process.argv[3].split(',')) { const [m, t] = s.split(':'); fs.writeFileSync(path.join(dir, `${String(++i).padStart(3, '0')}.jpg`), await shot(m, +t)); }
  console.log('ms per frame', (Date.now() - t0) / i | 0);
} else { const m = process.argv[3], out = process.argv[4], fps = +(process.argv[5] || 30), dur = await page.evaluate(m => window.__dur[m], m), N = Math.round(dur * fps);
  const ff = spawn(FFMPEG, ['-y','-loglevel','error','-f','image2pipe','-framerate',String(fps),'-c:v','mjpeg','-i','-','-vf','scale=in_range=pc:out_range=tv,format=yuv420p','-c:v','libx264','-preset','medium','-crf','17','-color_range','tv','-movflags','+faststart',out], { stdio: ['pipe','inherit','inherit'] });
  const t0 = Date.now(); for (let f = 0; f < N; f++) { const b = await shot(m, f / fps); if (!ff.stdin.write(b)) await new Promise(r => ff.stdin.once('drain', r)); if (f % 120 === 0) console.log(`frame ${f}/${N} ${((Date.now() - t0) / 1000) | 0}s`); }
  ff.stdin.end(); await new Promise(r => ff.on('close', r)); console.log('done', out); }
await browser.close(); server.close();
