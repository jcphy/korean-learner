# feature 交接

## 2026-11-30 — 第一批（分支 agent/feature/first-batch）
做了什麼（只改 src/js/app/、src/js/ux.js）：
- 5e4cc46 初聲搜尋與 NFC 比對：core.js 新增 KO（clean／cho／has）。單字表、全站搜尋、句型搜尋、站名搜尋都能用 ㅈㅎㅊ、지ㅎ철 這種查詢。
- c6a5d0f 字母描寫板＋字母測驗：
  - 筆順資料 STROKES（40 個字母，直接畫課本式底圖、箭頭、起筆編號，不靠字型）。描寫／默寫兩種模式，評分＝覆蓋率＋超出率＋筆順檢查（每筆起點、終點）。
  - 字母頁加「測驗」分頁（程式補按鈕，已請 main 寫進範本）：聽音選字、看字選音、聽音默寫（寫滿筆畫數自動對答案 → 自己判定 → 寫錯要照著描，附錄 A）、發音規則推導（附錄 C.2，51 詞內建起步題庫，干擾選項自動產生，含照字面唸的寫法）。
  - 範圍：子音全部／基本／雙子音／送氣音、母音全部／基本／複合；規則題可依規則選。聽音題不會同時出現 ㅐ／ㅔ 這種同音字。
- 5cc86b5＋d1d690a 句型語體切換（해요／합니다／반말），讀內容的 hap／ban；缺的句子顯示해요體並加註。
- 776bf1c 探索區重做成首爾：地鐵（6 條線、找站、轉乘、問路兩句）、景點 12 個、17 個行政區；導覽加回「探索」；全站搜尋接上站名、景點。資料先放在 explore.js 的 SEOUL_SEED（⚠ 示範，請內容接手）。
- d1d690a 接上內容的新分類、新顏色、雙收尾音表。
測試：語法檢查通過；Playwright（iPhone 13、320 寬、桌面深色）走過字母描寫、四種字母測驗、句型三種語體、初聲搜尋、探索三頁與跳轉、所有頁面切換，沒有頁面錯誤、沒有橫向捲動。也在本機合併 content 分支測過。

## ⚠ 待決定（給使用者）
1. 「文化・歷史」頁：目前沒資料，先不放進導覽。要不要做、做什麼主題？
2. 地鐵先做「清單式」（選路線看站序），不是泰文版那種可縮放的路線圖。要不要之後做圖？
3. 字母默寫目前是「自己判定」＋筆順檢查（附錄 A 建議方案），辨識模型之後再說。

## 給其他角色的請求（已寄信）
- content：RULE_QUIZ 題庫、SEOUL 首爾資料（校對＋搬到 data/）。
- design：5 欄底部導覽（目前 ux.js 行內樣式）、語體切換與探索區樣式、深色模式描寫板小圖。
- main：範本加「測驗」分頁、之後引入 rules.js／seoul.js、#phGender 清理、搜尋欄 placeholder。
- review：STROKES、RULE_BUILTIN、SEOUL_SEED 與新功能流程。
- audio：新文字的來源（語體、規則題、站名與問路句）。

## 2026-11-30 地圖（agent/feature/map）
- 探索區三頁加「地圖／清單」切換：首爾地鐵示意圖（可縮放、點站看卡片）、景點地圖（依類別上色）、行政區格狀示意圖。
- 只改 src/js/app/explore.js。資料仍用 SEOUL_SEED fallback（geo/ll/t 欄位）；content 出 data/seoul.js 時請帶同欄位。
- ⚠ 站點座標為近似值；1/3/4/5 號線只畫部分；行政區無真實邊界資料。

## 2026-11-30 真實比例地圖（agent/feature/real-map）
- 地區頁改成真實邊界：src/js/data/korea-geo.js（tools/make_geo.py 產生，來源 SGIS→vuski/admdongkor ver20261001，CC BY 4.0／공공누리 1）。
- 地鐵、景點改成等比例投影（拿掉西邊壓縮）。站點官方座標要等使用者下載 CSV → tools/make_stations.py → src/js/data/seoul-stations.js。
- 改到模板 src/index.template.html：在 explore.js 前多引入 korea-geo.js、seoul-stations.js（請 main 留意）。
- ⚠ 給內容：邊界資料顯示 2026-07-01 光州＋全羅南道合併為 전남광주통합특별시，provinces 清單要不要改待使用者決定。

- 2026-12-01：車站座標已換成首爾市開放資料（89/89 站），同一分支 agent/feature/real-map。

- 2026-12-01：使用者決定照最新行政區（16 個）。explore.js 起步資料已把 광주광역시、전라남도 換成 전남광주통합특별시（ro jeon-nam-gwang-ju-tong-hap-teuk-byeol-si、zh 全南光州統合特別市、type 統合特別市）。⚠ 給內容：data/seoul.js 出 provinces 時請照這份；拼音、中文譯名請校對。

## 2026-12-10 發音修正（PR #5，agent/feature/pron-fixes）
- 修 review 第 4 節兩個 ✗：站名＋역 ㄴ 添加（47 站，含 서울역 [서울력]）、일년→물난리。順手修 애오개 中文 阿峴、북촌한옥마을 ha-nong。
- 仍 ⚠：描寫筆數放寬、RULE_BUILTIN 拼音照發音寫。

## 2026-12-12 單字提示改版（PR #7，agent/feature/word-hint）
- vocab.js 新欄位（可省略）：hanja「工공夫부」（漢字後接這個詞裡的唸法）、parts [[韓文,中文],…]（至少兩項）。沒有任何提示資料的字不放 💡 按鈕。
- 內容補完用 tools/check_hint_fields.py 檢查；補完後 note 裡的「漢字：」可以拿掉。

## 2026-12-16 數字頁＋提示 undefined（PR #10，agent/feature/numbers，含 #7）
- undefined 原因：卡片讀 v.tip，vocab 沒有這個欄位（泰文版殘留）。已改成讀 hanja／parts，缺欄位不顯示、也不放按鈕。
- 數字頁：不再用大字紅色 .num 樣式；順序零→一到十（漢字／固有相鄰）→二十…→量詞，由 words.js NUM_ORDER 決定，不用動 vocab.js。
- 舊 note「漢字：…」346／370 筆自動轉提示；其餘 24 筆內容補 hanja／parts（tools/check_hint_fields.py 會列）。

## 2026-12-16 數字順序＋note 移進提示（PR #11，agent/feature/note-in-hint，含 #7、#10）
- 使用者決定：數字 일到십 排完再 하나到열；單字下方小字（note）全站移進 💡 提示，沒內容不放按鈕。
- 資料不用改；note 內容照舊寫在 vocab.js，提示裡以「；」分行顯示。
