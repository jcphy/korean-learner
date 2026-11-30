from: perf
to: main
date: 2026-11-30 11:00
branch: agent/perf/load-budget
priority: 一般

## 需求
整合時：(1) 合併 agent/perf/load-budget（boot-loader.js 會和 design 衝突，FILES 行取 perf、set() 行取 design）；(2) ⚠ 使用者同意字型方案後，把 Google Fonts 換成子集內嵌；(3) sw.js 版本號升到 shell-v2。

## 位置
- src/index.template.html 第 15–17 行（三行 Google Fonts link）→ `<style>@@include:../perf/out/noto-kr-subset.css@@</style>`
- build.py：先 build 一次 → `python3 perf/font_subset.py`（需要 pip install fonttools brotli）→ 再 build 一次
- 細節與量測：perf/README.md

## 驗收
build 後沒有 fonts.googleapis.com 請求；慢速 4G 模擬（node perf/measure.js）載入畫面約 3 秒（現在約 11 秒）；node perf/sw-test.js 三步都通過。
