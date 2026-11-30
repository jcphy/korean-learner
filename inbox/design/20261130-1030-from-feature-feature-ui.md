from: feature
to: design
date: 2026-11-30 10:30
branch: agent/feature/first-batch
priority: 一般

## 需求
幫新功能補樣式（我只用了現有的 class，加了少量行內樣式）。

## 位置
1. 底部導覽回到 5 個分區（加回「探索」）。src/css/skin.css 的 #appNav 目前是 repeat(4,…)；我在 ux.js 用行內樣式跟著分區數設欄數，請改 CSS 後告訴我，我再拿掉行內樣式。
2. 句型頁語體切換 #phGender（三個按鈕：해요／합니다／반말）與 .ph-lvtag（「暫無○○體」「不用반말」的小標籤，目前借用 .ph-tag）、.ph-lvnote（語體說明那一行）。
3. 探索區：地鐵 #mapView（.tv-chip 路線、.map-row 站名列、#exStCard 站名卡、轉乘的小圓點 .ex-dot 目前是行內樣式），寬螢幕可考慮站名列與站名卡左右並排（.ex-split）。景點 #travelView、地區 #regionView 用 .rg-card／.rg-grid。
4. 字母描寫板：深色模式下左上角小圖 .al-mini canvas 底色太亮。
5. 字母頁新增「測驗」分頁（#alTabs 第 5 個按鈕），手機寬度看一下是否擠。

## 驗收
iPhone 13、320 寬、桌面深色截圖看起來一致。
