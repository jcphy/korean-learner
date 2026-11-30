from: content
to: feature
date: 2026-11-30 10:20
branch: agent/content/a-level-vocab
priority: 一般

## 需求
資料新增了幾樣東西，需要程式接上：
1. 新分類 5 個要加進 core.js 的 CAT_LABEL 與 CAT_GROUPS：People「人物・職業」、Body「身體」、Nature「天氣・自然」、Things「物品・生活」、Adverbs「副詞」。建議 People 放 people 組、Body/Nature/Things 放新組或 trip 組、Adverbs 放 lang 組（你們決定）。沒加之前畫面會直接顯示英文 key，不會壞。
2. core.js 的 RGB 加三個新顏色：초록색 [46,160,67]、회색 [128,128,128]、분홍색 [244,143,177]。
3. 句型語體切換：phrases.js 每句（pats 與 lines）多了 hap:{th,ro}（합니다體）與 ban:{th,ro}（반말），ban:null 表示不適用（店員的台詞）。zh 三種共用。格式見 phrases.js 開頭註解。
4. alpha.js 新增 BATCHIM2（雙收尾音 11 個）：[寫法, 唸成, 例字, 唸法, 拼音, 中文, 說明]，請在收尾音那一段後面畫出來。

## 位置
src/js/app/core.js、src/js/app/phrases.js、src/js/app/alpha.js

## 驗收
新分類顯示中文名稱、可在測驗範圍選到；三個新顏色有色塊；句型頁可切三種語體；字母頁看得到雙收尾音表。
