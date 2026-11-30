# status.md — 進度與交接

每個角色只編輯自己的區塊。格式：日期 — 做了什麼（commit）／待辦／給其他角色的請求。
建議 repo 建好後改用 `status/<角色>.md`（一角色一檔，不會衝突），這份當總覽。

泰文版的進度在 `泰文版參考/status.md`，和這個專案無關，只供對照。

## 總覽（發布角色維護）

### 2026-11-30 現況
- 骨架完成：泰文版 `index.html` 拆成 `src/`＋`build.py`，再改成韓文（見 `agent.md` main 說明第 4 節）。檔案在使用者電腦的 Korean 資料夾。
- git：容器裡有兩個 commit，**還沒推上 GitHub**：Claude 的 GitHub App 沒裝在 `korean-learner`，推送被拒。
- 測試：語法檢查通過；Playwright（iPhone 13、320 寬、桌面深色）走過首頁、單字表、字卡、句型、字母、短文、測驗（含用螢幕鍵盤拼出 지하철）、設定、收藏、搜尋，沒有頁面錯誤。無頭瀏覽器沒有韓語語音，所以沒驗證發音。

### 使用者已決定
- 用泰文版 `index.html` 當骨架（2026-11-30）。
- 一開始就拆檔（2026-11-30）。

### ⚠️ 還要使用者決定的事
1. **`agent.md`、`status/` 公不公開**：GitHub Pages 發布根目錄時會被看到。
2. **手寫辨識**：先用「自己判定＋描寫底圖」，模型之後再做（建議），或一開始就找資料集訓練。
3. **羅馬拼音要不要用 `-` 分音節**（骨架先用 gung-mul 這種寫法）。
4. **短文的助詞要不要拆開**（附錄 G.4；骨架先不拆）。
5. **品牌色**：沿用泰文版紅綠，或換一套。

## 發布／GitHub（release）
- 待辦：GitHub App 裝好後推 main、建 `comms` 分支與 `pending.sh`；啟用 GitHub Pages。

## 設計（design）
- 待辦：選韓文字型（目前 Noto Sans KR）；決定品牌色；`word-break: keep-all`；`art.js` 的泰文插圖（食物、載入畫面的嘟嘟車）換成韓國主題或拿掉。

## 效能與容量（perf）
- 待辦：字型嵌入方案（子集化／Google Fonts／系統字型）量測與建議；訂 `index.html` 與音檔總量預算；音檔清單一開始只用一份；sw.js 弱網逾時。

## 內容（content）
- 待辦：字母資料、發音規則例詞（附錄 C.2）、第一批單字、句型（三種語體）、17 個行政區清單；確認常見度分級的資料來源與授權（附錄 G.3）；羅馬拼音產生方式（附錄 G.2）。

## 音訊（audio）
- 待辦：比較 Google Cloud TTS ko-KR 的女聲、男聲，請使用者試聽後決定；字母單獨唸的問題（改唸字母名稱或例字）；`make_audio.py` 從泰文版複製後改語言代碼。API key 仍由使用者自己執行。

## 功能開發（feature）
- 待辦：韓文 NFC 比對、兩벌式螢幕鍵盤、初聲搜尋、語體切換、發音規則推導題；字母測驗範圍改成韓文分類（附錄 C.1）。

## 審核（review）
- 待辦：第一批內容出來後驗收拼寫、拼音、實際發音、翻譯；確認附錄 C.3 的字母筆畫數。

## 整合紀錄（main）

### 2026-11-30 第一次整合（快速發布）
- 合併順序：content/a-level-vocab → audio/make-audio → feature/first-batch → design/korean-look → perf/load-budget。唯一衝突是 `boot-loader.js`（FILES 行取 perf、set() 行取 design）。
- 已處理 main 的 4 封信：載入畫面嘟嘟車標記刪除、字母頁加「測驗」分頁、字型改子集內嵌（`python3 build.py --font`）、`sw.js` 升到 shell-v2。
- 使用者決定：快速發布，不等 review 驗收；音檔第二次發布再加（目前用裝置內建韓語語音）。
- 沒做：review 的整合驗收、content 的 `rules.js`／`seoul.js` 的 script 引入（等 content 交出檔案）、agent.md 附錄 H 的品牌色更新（改成太極紅藍）。
