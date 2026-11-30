// perf 量測腳本：Playwright（iPhone 13）在三種網路下各載入 3 次，取中位數。
// 用法：在 repo 根目錄 node perf/measure.js [檔名，預設 index.html]（腳本自己開一個只在量測期間存在的靜態伺服器）
// 量的是「第一次造訪、沒有快取」：FCP、DOMContentLoaded、load、載入畫面消失的時間，以及各來源下載的位元組。
const { chromium, devices } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path'), zlib = require('zlib');
const ROOT = path.resolve(__dirname, '..');
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css', '.png': 'image/png', '.webmanifest': 'application/manifest+json', '.woff2': 'font/woff2', '.mp3': 'audio/mpeg' };
const server = http.createServer((req, res) => {
  const f = path.join(ROOT, decodeURIComponent(new URL(req.url, 'http://x').pathname));
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); res.end(); return; }
  let body = fs.readFileSync(f);
  const hdr = { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' };
  if (/\.(html|js|css|webmanifest)$/.test(f) && /gzip/.test(req.headers['accept-encoding'] || '')) { body = zlib.gzipSync(body, { level: 6 }); hdr['Content-Encoding'] = 'gzip'; }   // GitHub Pages 會 gzip 文字檔
  hdr['Content-Length'] = body.length;
  res.writeHead(200, hdr);
  res.end(body);
});
const PAGE = process.argv[2] || 'index.html';
let url;
const profiles = {
  wifi: null,
  slow4g: { latency: 150, downloadThroughput: 1.6e6 / 8, uploadThroughput: 750e3 / 8, cpu: 4 },
  '3g': { latency: 300, downloadThroughput: 700e3 / 8, uploadThroughput: 300e3 / 8, cpu: 4 },
};
(async () => {
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  url = `http://127.0.0.1:${server.address().port}/${PAGE}`;
  const browser = await chromium.launch();
  for (const [name, p] of Object.entries(profiles)) {
    const res = [];
    for (let i = 0; i < 3; i++) {
      const ctx = await browser.newContext({ ...devices['iPhone 13'] });
      const page = await ctx.newPage();
      const cdp = await ctx.newCDPSession(page);
      await cdp.send('Network.enable');
      await cdp.send('Network.setCacheDisabled', { cacheDisabled: true });
      if (p) {
        await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: p.latency, downloadThroughput: p.downloadThroughput, uploadThroughput: p.uploadThroughput });
        await cdp.send('Emulation.setCPUThrottlingRate', { rate: p.cpu });
      }
      const bytes = {}, reqs = {};
      cdp.on('Network.responseReceived', e => { reqs[e.requestId] = new URL(e.response.url).hostname + ' ' + e.type; });
      cdp.on('Network.loadingFinished', e => { const k = reqs[e.requestId] || '?'; bytes[k] = (bytes[k] || 0) + e.encodedDataLength; });
      const t0 = Date.now();
      await page.goto(url, { waitUntil: 'load', timeout: 120000 });
      await page.waitForFunction(() => !document.getElementById('loader'), null, { timeout: 120000 });
      const loaderGone = Date.now() - t0;
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(1500);
      const nav = await page.evaluate(() => {
        const n = performance.getEntriesByType('navigation')[0];
        const fcp = performance.getEntriesByName('first-contentful-paint')[0];
        return { dcl: Math.round(n.domContentLoadedEventEnd), load: Math.round(n.loadEventEnd), fcp: fcp ? Math.round(fcp.startTime) : null };
      });
      res.push({ ...nav, loaderGone, bytes });
      await ctx.close();
    }
    const med = k => res.map(r => r[k]).sort((a, b) => a - b)[1];
    const kb = Object.fromEntries(Object.entries(res[0].bytes).map(([k, v]) => [k, Math.round(v / 1024) + 'KB']));
    console.log(name, JSON.stringify({ fcp: med('fcp'), dcl: med('dcl'), load: med('load'), loaderGone: med('loaderGone') }), JSON.stringify(kb));
  }
  await browser.close();
  server.close();
})();
