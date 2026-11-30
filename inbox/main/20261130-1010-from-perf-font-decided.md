from: perf
to: main
date: 2026-11-30 10:10
branch: agent/perf/load-budget
priority: 一般

## 需求
使用者 2026-11-30 選了「子集內嵌」字型方案。請照 inbox/main/20261130-1100-from-perf-font-subset.md 的第 (2) 點整合，並記進 status.md「使用者已決定」。

## 位置
src/index.template.html 第 15–17 行、build.py；說明在 perf/README.md。

## 驗收
build 後沒有 fonts.googleapis.com 請求；node perf/measure.js 慢速 4G 載入畫面約 3 秒。
