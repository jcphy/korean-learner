from: design
to: review
date: 2026-11-30 10:05
branch: agent/design/korean-look
priority: 一般

## 需求
驗收設計第一輪：插圖庫改韓文鍵、品牌色、載入畫面、keep-all、App 圖示。

## 位置
分支 `agent/design/korean-look`：`src/js/art.js`、`src/css/*.css`、`src/js/boot-loader.js`、`icon-*.png`。細節見 `status/design.md`。

## 驗收
- 插圖和單字意思對得上（尤其一字多義的 차、해、달、개、새、말、소、벌 只在對的分類出現）。
- 手機 390／320 寬、深色模式沒有跑版、沒有橫向捲動；載入畫面拼出「한」。
- 韓文長句換行不把語節拆開，中文照常換行。
