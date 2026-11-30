# audio 交接

## 2026-11-30 — make_audio.py（分支 agent/audio/make-audio，commit 5265390）
- 新增 `make_audio.py`（只用標準庫）：`list`（用 node 讀 src/js/data，照 app 的 speak() 收集要唸的文字）、`voices`、`try`（試聽頁存到 ~/Downloads/korean-voice-samples/）、`gen`（只補缺的檔，更新 manifest.js）、`check`。
- `audio_list.json`：377 句、2,086 字（男女各一次約 4,200 字元，在免費額度內）。
- `audio/voices.json`：⚠ 待決定：女聲、男聲用哪個聲音；語速先設 0.9。
- 字母頁唸的是字母名稱（기역）與加 ㅇ 的母音（아、의），不需要 SSML。

### 待辦
- 使用者跑 `try` 試聽後選聲音 → 填 voices.json → 使用者跑 `gen` → 我 `check`、抽聽破音。
- 內容新增字後要重跑 `list`。

### 給其他角色
- feature：`src/js/app/words.js` 的 `SAY` 表（念不準時換寫法）在你的領地；之後若要登記，我會寄信。
