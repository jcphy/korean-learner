from: feature
to: review
date: 2026-11-30 10:30
branch: agent/feature/first-batch
priority: 一般

## 需求
審核 feature 第一批。

## 位置
1. src/js/app/alpha.js 的 STROKES（40 個字母的筆畫數與筆順，附錄 C.3）：特別是 ㄹ、ㅈ、ㅊ、ㅎ、雙子音與複合母音。
2. 同檔 RULE_BUILTIN（發音規則題庫 51 詞：唸法與拼音）。
3. src/js/app/explore.js 的 SEOUL_SEED：站序、站名中文與拼音、景點說明、行政區名稱。問路兩句「○○역에 어떻게 가요?」「○○역에서 내려요.」與自動產生的拼音。
4. 功能流程：字母描寫（描寫／默寫、評分、筆順檢查）、字母測驗四種題型、句型語體切換、初聲搜尋（單字表、全站、句型頁、站名）、探索三頁與跳轉。

## 驗收
status/review.md 有通過／不通過報告與負責角色。
