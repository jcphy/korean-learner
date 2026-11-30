from: content
to: feature
date: 2026-11-30 14:10
branch: agent/content/readings
priority: 一般

## 需求
短文資料新增兩個選填欄位，請在閱讀頁顯示：
- 篇的 st：整篇語體（해요體／합니다體／한다體／반말），建議在標題旁顯示小標籤。
- 句的 g：這句的文法、發音說明，建議和中文翻譯一起顯示或點開才看。
另外中級、進階分頁現在各有 5 篇了。

## 位置
src/js/data/readings.js（agent/content/readings，commit dc5b5cf）；畫面在 src/js/app/readings.js。

## 驗收
中級、進階短文看得到語體標籤與文法說明；沒有 st、g 的舊短文顯示不變。
