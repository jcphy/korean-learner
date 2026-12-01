from: content
to: main
date: 2026-12-01 06:45
branch: agent/content/provinces-16
priority: 一般

## 需求
1. 整合時把 src/js/data/seoul.js 加進範本，放在 js/app/explore.js 之前（已在本機試過：組出網頁後 PROVINCES 是 16 個、沒有頁面錯誤）。
2. agent.md 附錄 G.6 的「行政區 17 個」請改成 16 個：광주廣域市與전라남도 2026-07-01 合併為 전남광주통합특별시（廣域市剩 5 個）。我照規則不改 src/ 以外的檔案。

## 位置
src/index.template.html；agent.md 附錄 G.6

## 驗收
合併後 build 正常；agent.md 寫 16 個。
