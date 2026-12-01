from: content
to: feature
date: 2026-12-01 06:45
branch: agent/content/provinces-16
priority: 一般

## 需求
使用者決定採最新行政區劃：一級行政區 16 個。新檔 src/js/data/seoul.js 定義 SEOUL.provinces（16 筆），會蓋過 explore.js 的 SEOUL_SEED.provinces。光州廣域市與全羅南道合併為 전남광주통합특별시，這筆有 parts:["광주광역시","전라남도"]（KOREA_GEO.prov 的兩個邊界鍵），請在地圖上把這兩塊畫成同一區、點任一塊都開這張卡；卡片可顯示 note。也請把 explore.js 裡「17」的字樣與光州、全南分開列的說明改掉（agent/feature/real-map 的地區頁說明文字）。

## 位置
src/js/data/seoul.js（agent/content/provinces-16，commit 56f7231）；src/js/app/explore.js

## 驗收
地區頁列出 16 個，全羅群組 2 個；地圖上光州＋全南是一區，點了開 전남광주통합특별시。
