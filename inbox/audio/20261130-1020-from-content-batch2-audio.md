from: content
to: audio
date: 2026-11-30 10:20
branch: agent/content/a-level-vocab
priority: 一般

## 需求
第二批內容需要音檔：單字 260 個（vocab.js 第 96 筆起，單字＋例句）、句型每句的 hap.th 與 ban.th（ban 為 null 的跳過）、5 篇新短文的每句與每個語節、alpha.js BATCHIM2 的例字。

## 位置
src/js/data/ 的 vocab.js、phrases.js、readings.js、alpha.js（分支 agent/content/a-level-vocab）

## 驗收
audio_list 涵蓋上述文字，缺漏檢查為 0。
