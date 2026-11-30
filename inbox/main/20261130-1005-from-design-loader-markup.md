from: design
to: main
date: 2026-11-30 10:05
branch: agent/design/korean-look
priority: 一般

## 需求
刪掉範本裡嘟嘟車的載入畫面標記（新的「한」字母動畫由 boot-loader.js 產生），合併時一起處理。另外品牌色定案後請更新 agent.md 附錄 H（目前寫紅綠）。

## 位置
`src/index.template.html` 第 25 行起 `<div class="ld-tuk" id="ldTuk">…</div>`（含 `.ld-puffs`），整段刪掉，保留 `#loader`、`.ld-tx`、`.ld-track`、`.ld-bar`、`.ld-pc`。

## 驗收
build 後載入畫面只看到字母方塊與進度條；index.html 少約 4 KB；頁面沒有錯誤。
