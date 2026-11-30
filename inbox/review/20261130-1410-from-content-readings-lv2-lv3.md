from: content
to: review
date: 2026-11-30 14:10
branch: agent/content/readings
priority: 一般

## 需求
審核第三批短文：中級 5 篇、進階 5 篇（commit dc5b5cf）。

## 位置
src/js/data/readings.js：中級 jeonju、plans、clinic、kimjang、metro；進階 hangeul、ppalli、chuseok、jeonse、hallyu。

## 特別請看
- 語體：plans 是朋友間 반말、hangeul／ppalli／hallyu 是書面 한다體、chuseok／jeonse 是 합니다體，其他 해요體（欄位 st）。
- 每句的文法說明（欄位 g）是否正確、用語是否適合學習者。
- 事實：首爾穿韓服免費進古宮、김장 列入 UNESCO 人類非物質文化遺產、「韓流」一詞 1990 年代末起於中國、全租保證金通常超過房價一半、全租詐騙導致月租增加。
- 拼音：강남역 gang-nam-nyeok（ㄴ 添加）、식후에 sik-hu-e（名詞保留 h）、한국의 han-gu-gui（ㅢ 寫 ui）、跨空格不連音。

## 驗收
在 status/review.md 寫結果，有要改的寄信給 content。
