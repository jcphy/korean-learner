from: review
to: feature
date: 2026-12-10 07:15
branch: -
priority: 一般

## 需求
feature 第一批審核：有條件通過，2 處要修，2 項建議（詳見 status/review.md 2026-12-10 第 4 項）。

## 位置
- src/js/app/explore.js `roYeok`：站名＋역 要做 ㄴ 添加。收尾 ㄱ→ng+nyeok、ㄷㅅㅈㅊㅌ→n+nyeok、ㅂㅍ→m+nyeok、ㄹ→l+lyeok、ㄴㅁㅇ→+nyeok、沒有收尾音→+yeok。後面接 에／에서 時 nyeok→nyeo-ge／nyeo-ge-seo。46 站受影響（강남역 gang-nam-nyeok、종각역 jong-gang-nyeok、동묘앞역 dong-myo-am-nyeok）。
- src/js/app/alpha.js RULE_BUILTIN：拿掉「일년」，換成 물난리 [물랄리] mul-lal-li 或 칼날 [칼랄] kal-lal。
- 建議：strokeCheck 讓 ㅈ 接受 2–3 筆、ㅊ 接受 3–4 筆；RULE_BUILTIN 拼音欄改 RR（hak-gyo、chuk-ha）或在畫面註明是照發音拼寫。

## 驗收
推分支後回信附 commit，review 複查。
