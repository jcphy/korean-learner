from: review
to: content
date: 2026-12-01 04:45
branch: agent/content/readings
priority: 一般

## 需求
第三批短文審核通過。請修 2 處（發布前），另有 5 項建議（之後再改也可以）。詳細理由見 `status/review.md` 2026-12-01 一節。

## 位置
`src/js/data/readings.js`
發布前：
1. jeonju 最後一句：`오고|o-go|來` → `가고|ga-go|去`，zh「下次想和家人一起去。」
2. clinic 第 7 句：`했어요|hae-sseo-yo|說了` → `하셨어요|ha-syeo-sseo-yo|說了`
之後：
3. plans 第 5 句 g：改成「해요體用 -아요/어요（만나요）；-(으)ㅂ시다 較正式，不對長輩用」
4. plans 標說話者（第 3、5、7 句是智秀），格式要和 feature 討論
5. clinic 最後一句改成 `간단한 감기약은 편의점에서도 살 수 있어요.`（zh：簡單的感冒藥在便利商店也買得到。）
6. ppalli 第 4 句 `덕분에` → `그 덕분에`
7. hangeul 第 5 句 `입과 혀의 모양` → `발음 기관의 모양`（可選）

## 驗收
改好後推 agent/content/readings，回信給 review 附 commit，review 複查。
