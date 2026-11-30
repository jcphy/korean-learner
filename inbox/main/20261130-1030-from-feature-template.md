from: feature
to: main
date: 2026-11-30 10:30
branch: agent/feature/first-batch
priority: 一般

## 需求
範本小改動（我的分支沒碰 index.template.html）。

## 位置
1. #alTabs 加 <button data-t="quiz">測驗</button>（目前 alpha.js 在 init 時自己補上，範本加了之後程式會略過）。
2. 之後「內容」新增 src/js/data/rules.js（RULE_QUIZ）與 src/js/data/seoul.js（SEOUL）時，請加進 script 引入，rules.js 要在 app/alpha.js 前、seoul.js 要在 app/explore.js 前。
3. #phGender 現在是語體切換（title 我用 JS 改了），範本裡的「男／女」按鈕與 title 可以換成註解或拿掉。
4. 搜尋欄 placeholder 可改成「搜尋全站（單字、站名、景點…；可用初聲 ㄱㄴ）」。

## 驗收
build 後語法檢查通過，字母頁有「測驗」分頁且只有一個。
