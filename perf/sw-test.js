// sw.js 測試：第一次開啟 → 離線重開 → 弱網（伺服器延遲 10 秒）重開，確認後兩種都能在幾秒內用快取開起來。
// 用法：在 repo 根目錄 node perf/sw-test.js（腳本自己開一個只在測試期間存在的靜態伺服器）
const { chromium, devices } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..');
let delay = 0;
const server = http.createServer((req, res) => {
  const p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  const f = path.join(ROOT, p === '/' ? 'index.html' : p);
  const send = () => {
    if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); res.end(); return; }
    const type = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.png': 'image/png', '.webmanifest': 'application/manifest+json' }[path.extname(f)] || 'application/octet-stream';
    res.writeHead(200, { 'Content-Type': type, 'Cache-Control': 'no-cache' });
    res.end(fs.readFileSync(f));
  };
  if (delay && !p.endsWith('sw.js')) setTimeout(send, delay); else send();
});
(async () => {
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  const url = `http://127.0.0.1:${server.address().port}/`;
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ ...devices['iPhone 13'] });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  const timed = async label => {
    const t0 = Date.now();
    await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 30000 });
    await page.waitForFunction(() => !document.getElementById('loader'), null, { timeout: 30000 });
    const ok = await page.evaluate(() => typeof window.AUDIO_MAP === 'object' && window.AUDIO_MAP_M === window.AUDIO_MAP);
    console.log(label, (Date.now() - t0) + 'ms', 'audio-map-alias:', ok);
  };
  await timed('1. 第一次開啟');
  await page.waitForFunction(() => navigator.serviceWorker.controller !== null || navigator.serviceWorker.ready.then(() => true), null, { timeout: 15000 });
  await page.reload({ waitUntil: 'load' });   // 讓 SW 接管後，把 audio/manifest.js 等也存進快取
  await page.waitForTimeout(1000);
  console.log('   快取：', await page.evaluate(async () => (await Promise.all((await caches.keys()).map(async k => k + ':' + (await (await caches.open(k)).keys()).length))).join(' ')));
  await ctx.setOffline(true);
  await timed('2. 離線重開');
  await ctx.setOffline(false);
  delay = 10000;
  await timed('3. 弱網重開（伺服器每個請求延遲 10 秒）');
  delay = 0;
  console.log('頁面錯誤：', errors.length ? errors : '無');
  await browser.close();
  server.close();
})();
