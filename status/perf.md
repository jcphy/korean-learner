# perf 交接

## 2026-11-30 — 量測、單一音檔清單、sw.js 弱網逾時（分支 agent/perf/load-budget，commit ad298e2 4fca5b7）
- 量測（perf/measure.js，iPhone 13 模擬）：最大問題是 Google Fonts，中文也套用 Noto Sans KR，第一次開下載 1.6 MB 字型；慢速 4G 載入畫面 11 秒、3G 23 秒。
- 字型子集內嵌（perf/font_subset.py）：各分支合併後 703 字、兩字重 89 KB，慢速 4G 降到 3.1 秒、3G 5.2 秒。⚠ 待使用者決定。
- boot-loader.js：只載 audio/manifest.js，AUDIO_MAP_M 沿用 AUDIO_MAP；全部載完後進度條收尾加快（Wi-Fi 約省 0.2–0.3 秒）。
- sw.js：有快取時網頁等 3 秒、小檔等 1.5 秒就先用快取並背景更新；gstatic 字型快取優先。sw-test：離線重開 1 秒內、弱網（每請求延遲 10 秒）5.5 秒。
- 和 design 分支的 boot-loader.js 有一處相鄰行衝突，解法寫在 perf/README.md。

### ⚠ 待決定
- （已決定 2026-11-30）字型方案：使用者選子集內嵌，已寄信請 main 整合。
- 預算：index.html 不含字型 gzip ≤ 300 KB；字型子集 woff2 ≤ 150 KB，超過改獨立檔。

### 寄出
- main：合併方式、字型整合、sw 版本號。
- audio：make_audio.py 只寫一份清單。
- design：art.js 不用拆、字重、中文字形。
