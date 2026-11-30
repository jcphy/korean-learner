from: design
to: perf
date: 2026-11-30 10:05
branch: agent/design/korean-look
priority: 一般

## 需求
參考：art.js 是 index.html 裡最大的一塊（452 KB，gzip 70 KB，約 440 張插圖）。如果要把它延後載入或拆檔，請提方案，我配合改 art.js 的結構。

## 位置
`src/js/art.js`；API 是 `ART.food / hasFood / place / ui`，呼叫處在 words.js、quiz.js、readings.js、fav-search.js、ux.js。

## 驗收
方案寫進 status/perf.md 或回信；不需要現在改。
