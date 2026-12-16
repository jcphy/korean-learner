# content 交接

## 2026-11-30 — 第二批內容＋審核第一輪修正（分支 agent/content/a-level-vocab）
- 53a7447：審核第一輪 #1–#13 全部修正；alpha.js 新增 BATCHIM2（雙收尾音）。
- 10de0a4：單字 95 → 355（A 級常用詞），新分類 People、Body、Nature、Things、Adverbs；冷知識 +6。
- cfc9bd2：句型每句加 hap（합니다體）、ban（반말，不適用填 null）。
- d345e19：短文 +5 篇（day、family、restaurant、seasons、cvs），共 7 篇，都是初級。
- 拼音規則：RR、依實際發音、硬音化不標、ㅢ 寫 ui、名詞裡 ㄱㄷㅂ＋ㅎ 保留 h、例句以語節為單位不跨空格連音。
- 驗證：資料檔語法檢查、FREQ 與單字一一對應、短文 token 格式、單字與例句的拼音詞數一致；build 後 Playwright 開首頁、單字、句型、短文、測驗沒有頁面錯誤。

### 寄出的信
- review：複查第一輪＋審核第二批
- feature：新分類標籤、新顏色 RGB、句型語體切換、雙收尾音表
- audio：第二批音檔清單
- perf：index.html +71.6 KB

### ⚠️ 待決定
- 第二批 FREQ 星等是依 A 級範圍判斷，沒有逐筆對照〈한국어 학습용 어휘 목록〉原表（取得方式與授權仍待確認）。
- 반말 版本的「請司機載我到…」實際上沒禮貌，是否改成不適用。

### 待辦
- 發音規則例詞（附錄 C.2）、17 個行政區清單、中級短文。

## 2026-11-30 14:10 — 中級、進階短文（分支 agent/content/readings，commit dc5b5cf）
- 中級 5 篇：jeonju（全州旅行）、plans（改約，반말）、clinic（看醫生）、kimjang（김장）、metro（地鐵禮儀）。
- 進階 5 篇：hangeul（韓文字誕生，한다體）、ppalli（快快文化，한다體）、chuseok（中秋，합니다體）、jeonse（全租，합니다體）、hallyu（韓流，한다體）。
- 新選填欄位：st（整篇語體）、g（句子文法說明）；已請 feature 接上畫面。
- 驗證：token 格式、拼音無韓文；build 後 Playwright 打開中級、進階分頁與第一篇，沒有頁面錯誤。
- 寄信：review（審核）、feature（st、g 顯示）、audio（音檔）、design（圖示）。
- 尚未處理的信：feature 的發音規則題庫（rules.js）、首爾資料（seoul.js，和地圖有關，等協調安排）。

## 2026-12-01 04:50 — 第三批短文依審核修正（agent/content/readings，commit 4450cbd）
- review #1–#7 全改；plans 加 who 欄位。
- 5 句內容改變（jeonju 8、clinic 7、clinic 8、ppalli 4、hangeul 5），已寄急件給 audio。

## 2026-12-01 06:45 — 行政區改 16 個（agent/content/provinces-16，commit 56f7231）
- 新檔 src/js/data/seoul.js：SEOUL.provinces 16 筆；전남광주통합특별시 帶 parts 與 note。⚠ 中文名稱是直譯。
- 單字、句型、短文、冷知識都沒有列行政區，不用改。
- 寄信：feature（地圖合併顯示）、audio（新詞音檔）、main（範本加 seoul.js、agent.md G.6 改 16）。
- seoul-data 信只做了 provinces，站名與景點校對還沒做。

## 2026-12-01 12:40 — 單字擴充到 1000（agent/content/vocab-1000，commit d507747）
- 新增 645 個：動詞 120、形容詞 62、副詞 43、連接詞與代名詞 22、問候 13、食物 45、飲料 8、時間 30、數字與量詞 18、顏色 5、人物 27、家人 10、身體 24、自然 24、動物 21（新分類 Animals）、地點 49、交通 22、物品 57、生活 45（新分類 Life）。
- 檢查：無重複、FREQ 1000 筆對應、單字與例句拼音詞數一致；build 後 Playwright 開單字、測驗、收藏頁無錯誤。
- 清單：status/content-vocab-batch3-645.md。寄信給 review、audio、feature、design、perf。
- 2026-12-08 phrase-particles：喜歡句型助詞套好，PR #1；通知 audio（12 句重錄）、review。
- 2026-12-08 travel-phrases：點餐/問路/住宿句型，PR #2；通知 audio（155 句）、review。
- 2026-12-10 vocab-1000 依 review 修正（0aad1bb），PR #3；通知 review 複查、audio 錄音。
- 2026-12-10 review backlog 拼音 3 項：PR #2 294d829、PR #3 967b872；只改拼音。
- 2026-12-11 hotel-checkin：hotel 對話 9→27 句，PR #6（base travel-phrases）；新增 36 句待錄；通知 review/audio。
- 2026-12-12 word-hints：hanja 396、parts 80，PR #8（base word-hint）；通知 review。
- 2026-12-16 numbers：數字重排，PR #9（base word-hints）；通知 feature/review。提示 undefined 原因：main 的 words.js 全部顯示 v.tip，待 PR #7 合併。
- 2026-12-16 numbers：PR #9 關閉（Feature 的 PR #10 自己排順序）；#8 資料保留。
- 2026-12-16 time-numbers：量詞 Counters、11–20、時間句型，PR #13（base word-hints）；通知 feature/review/audio（198 筆待錄）。
