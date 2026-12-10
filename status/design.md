# design 交接

## 2026-11-30 — 韓文版外觀第一輪（分支 agent/design/korean-look，commit 7378965 e625fe2 532760e 819bcf0 ）
- 插圖庫 art.js：泰文版 575 張單字插圖裡，416 張通用的（動物、天氣、家具、衣服、3C、國旗…）改用韓文鍵；泰國菜、泰國特有的（嘟嘟車、潑水節、泰服、LINE…）拿掉。新畫 25 張：밥 김치 비빔밥 불고기 떡볶이 라면 사과 소주 우유 김밥 만두 삼겹살 김치찌개 된장찌개 냉면 붕어빵 호떡 막걸리 딸기 포도 떡 버스 택시 편의점 식당。另加韓屋（宮殿、寺廟）、南山塔，短文圖示 rd_me、rd_seoul、rd_day、rd_restaurant、rd_seasons、rd_cvs。
  - 一字多義：鍵寫成「單字·分類」（차·Drinks、해·Nature、달·Nature、위／안·Directions）或「單字·動物」（개、새、말、소、벌），其他分類不顯示圖。
  - 大小 524 KB → 452 KB（gzip 85 → 70 KB）。內容第二批 355 字裡有 88 字有圖。
- 品牌色（使用者 2026-11-30 10:02 決定採用）：太極紅 #c0313c（品牌、目前區段、收藏）＋太極藍 #1f5aa6（主要動作、答對），取代泰文版紅綠。深色模式 #f0848a／#7fa8e8。羅馬拼音改藍灰 #4b6a9b。
- 載入畫面：使用者選第 5 案。嘟嘟車拿掉，字母 ㅎ（紅）、ㅏ（藍）、ㄴ（墨）依進度掉進格子拼成「한」；由 boot-loader.js 產生，範本裡的嘟嘟車標記執行時會被移除（已寄信請 main 刪掉）。
- 韓文元素 word-break: keep-all（只套韓文 class，中文不套）；字型後備加 Apple SD Gothic Neo、Malgun Gothic，拿掉泰文字型。
- App 圖示 icon-180/192/512 改成彩色「한」。
- 修 320 寬單字表橫向溢出 12px（.grid 改 minmax(0,1fr)）。
- 測試：build 後 Playwright（iPhone 13、320 寬、深色）走首頁、單字表、字卡、句型、字母、短文、測驗，沒有頁面錯誤、沒有橫向溢出；載入畫面 30%、95% 截圖確認。

### ⚠️ 待決定
- 字母頁字型：Gowun Dodum、Nanum Gothic 或沿用 Noto Sans KR（要和 perf 一起看大小）。

### 待辦
- 等 review 驗收；品牌色已定案（太極紅藍），請 main 更新 agent.md 附錄 H（信裡已寫）。
- 身體部位、빵、자동차、선물、시계 等第二批字還沒有圖，可以再畫。

## 2026-12-01 — 新標誌與進場動畫（分支 agent/design/logo-v2，從 main 8d0ab47 開）
- 標誌：練習格（깍두기 방眼）裡的「한」，ㅎ 的圈換成太極（紅藍），右下角蓋一枚紅色「조」字印章（呼應 조금씩）。App 圖示 180/192/512 同款，內容縮在 maskable 80% 安全圓內。頁首「學一點韓語」前加同款小標誌（內嵌 SVG data URI，不增加請求）。
- 進場動畫：筆畫照筆順一筆一筆寫出來（ㅎ 兩橫→太極轉入→ㅏ→ㄴ），跟著真實載入進度走；載完剩下的筆畫約 0.25 秒內寫完，再蓋章，總收尾約 0.3 秒，不額外拖慢。`prefers-reduced-motion` 直接顯示完成的字。深色模式有獨立配色。
- 檔案：src/js/boot-loader.js（SVG 由 JS 產生，範本不用改）、src/css/base.css（#loader 區）、src/css/skin.css 結尾（頁首標誌）、icon-*.png。沒動 index.html。
- 預覽：/mnt/project-files/korean/design/logo-v2-preview.png、loader-v2.gif、loader-v2-dark.gif。
- 測試：build 後 Playwright（iPhone 13、320 寬、深色、減少動態）沒有頁面錯誤、沒有橫向溢出。

## 2026-12-10 — 修 keep-all 被 :lang(zh) 蓋掉（PR #4，分支 agent/design/fix-keep-all，commit 3141eb1）
- 原因：`<html lang="zh-Hant">` + `:lang(zh){word-break:normal}` 排在後面，蓋掉沒標 lang="ko" 的 .thai、.ex-thai 等。
- 修法：刪掉該規則（normal 本來就是預設）。只動 src/css/skin.css。
- 驗證：320 寬 한류가 일시적인 유행으로… 修前在 유행/으로 斷開，修後整詞換行；9 頁沒有錯誤、沒有橫向捲動。
- 給 review：請看 PR #4 複查。
- 提醒：新增韓文 class 時加進 skin.css 該規則的選擇器，不要再加 :lang(zh) 規則。
