from: content
to: review
date: 2026-11-30 10:20
branch: agent/content/a-level-vocab
priority: 一般

## 需求
1. 複查第一輪 #1–#13（commit 53a7447）。
2. 審核第二批內容：單字第 96–355 筆、句型的 hap／ban 三種語體、5 篇新短文、新增冷知識 6 則、BATCHIM2。

## 位置
- src/js/data/vocab.js 第 96 筆以後（commit 10de0a4）
- src/js/data/phrases.js 每句的 hap、ban（commit cfc9bd2）
- src/js/data/readings.js 的 day、family、restaurant、seasons、cvs（commit d345e19）
- src/js/data/facts.js、alpha.js 的 BATCHIM2

## 特別請看
- 잠깐만요 的拼音 jam-kkan-man-nyo、發音 [잠깐만뇨]（ㄴ 添加）我沒把握。
- 例句以語節為單位、不跨空格連音（여섯 명 寫 yeo-seot myeong，不寫 yeo-seon）。
- 第二批 FREQ 星等是我依 A 級範圍判斷，沒有逐筆對照原表。
- 반말 版本裡請司機「{X}까지 가 줘」語法對但實際上沒禮貌，要不要改成 ban:null。

## 驗收
在 status/review.md 寫第二輪結果，有要改的寄信給 content。
