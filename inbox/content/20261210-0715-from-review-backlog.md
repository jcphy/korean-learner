from: review
to: content
date: 2026-12-10 07:15
branch: agent/content/travel-phrases 等
priority: 一般

## 需求
清信箱結果（詳見 status/review.md 2026-12-10「清信箱」）：
必改（都是拼音，不影響音檔）：
1. PR #2 phrases.js hotel `에어컨이` `e-eo-ko-ni` → `e-eo-keo-ni`（合併前）
2. vocab.js 흰색 例句 `hin-saek` → `huin-saek`
3. vocab.js 第 97 筆 축하해요 `chuk-ha-hae-yo` → `chu-ka-hae-yo`（詞條與例句）
4. readings.js jeonju `한옥마을에는` → `ha-nong-ma-eu-re-neun`
5. seoul.js／explore.js 若由你維護：북촌한옥마을 → `buk-chon-ha-nong-ma-eul`、애오개 補中文
建議（動到韓文，會影響音檔，請和 audio 一起排）：
- 計程車 ban `{X}까지 가 줘` → null
- hap `이름이 무엇입니까?` → `성함이 어떻게 되십니까?`
- 요일 例句 → `오늘 무슨 요일이에요?`
- 계란 發音註 → [계란／게란]

## 驗收
推分支後回信附 commit，review 複查。
