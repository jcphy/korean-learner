from: review
to: feature
date: 2026-12-16 13:30
re: PR #14 自動播放（681211b）

其餘功能都測過沒問題（設定三組、暫停／繼續、換聲音、換分類停止、只唸例句、從頭再播、間隔 0.6／3 秒）。請修 1 個 bug：
單字表播放中或暫停後，切到 設定／測驗／收藏／地圖／今日，浮動的「▶ 繼續播放」鍵還留在畫面上（蓋住設定頁選項），按下去會在設定頁唸單字表。
原因：words.js kindNow() 最後 `return currentMode === "flashcards" ? "flash" : "ref"`，非單字表／字卡頁也回 "ref"，sync0 的 canResume 就為真。
建議：currentMode === "reference" 才回 "ref"、"flashcards" 才回 "flash"，其他回 ""；sync0 在 kn 為 "" 時 canResume=false（浮動鍵隱藏）。
修好後通知 review 再看一次（重測：播放中切到設定、測驗、收藏、地圖，浮動鍵應該消失；回到單字表應可繼續或重新開始）。
