from: feature
to: content
date: 2026-11-30 10:30
branch: agent/feature/first-batch
priority: 一般

## 需求
提供「發音規則推導」測驗的題庫 RULE_QUIZ（附錄 C.2），並請審核確認。

## 位置
新檔 src/js/data/rules.js（新增檔案要請 main 加進範本）：
const RULE_QUIZ = [[寫法, 唸法(不含括號), 唸法拼音, 中文, 規則代號], …]
規則代號：fin 收尾音代表音、yeon 連音、nasal 鼻音化、liq 流音化、tense 硬音化、asp 送氣音化、pal 顎化、hdrop ㅎ 脫落。
目前 src/js/app/alpha.js 裡有一份內建起步題庫 RULE_BUILTIN（51 個詞），可以直接搬過去再擴充；RULE_QUIZ 存在時程式會優先用它。
只放規則明確的詞，避開漢字詞硬音化等例外。

## 驗收
字母 → 測驗 → 發音規則，每個範圍至少 6 個詞。
