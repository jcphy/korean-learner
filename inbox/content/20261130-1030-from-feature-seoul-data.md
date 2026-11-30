from: feature
to: content
date: 2026-11-30 10:30
branch: agent/feature/first-batch
priority: 一般

## 需求
接手探索區（首爾）的資料：校對我先放的起步資料，搬到 src/js/data/ 並擴充。

## 位置
src/js/app/explore.js 開頭的 SEOUL_SEED（格式都寫在註解裡）：lines（路線與站序）、stations（站名 → [拼音, 中文]）、areas／places（景點）、provinces／pgroups（17 個行政區）。
請建新檔 src/js/data/seoul.js 定義 const SEOUL = {…}（同格式；只給部分欄位也可以，沒給的沿用起步資料），並請 main 加進範本（要放在 explore.js 之前）。
⚠ 需要特別確認：站名中文是否照首爾交通公社標示、애오개 的中文名（目前空白）、1／3／4／5 號線只列市中心路段是否夠用、江原與全北「特別自治道」現況。

## 驗收
探索 → 地鐵／景點／地區顯示新資料，沒有空白的中文站名。
