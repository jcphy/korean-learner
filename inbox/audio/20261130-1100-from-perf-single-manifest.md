from: perf
to: audio
date: 2026-11-30 11:00
branch: agent/perf/load-budget
priority: 一般

## 需求
音檔清單改成只有一份：make_audio.py 只寫 audio/manifest.js（window.AUDIO_MAP），不再寫 audio/m/manifest.js；男聲檔名與女聲相同放 audio/m/。

## 位置
make_audio.py 的 SETS／write_manifest；boot-loader.js（perf 分支）已經只載 audio/manifest.js，並讓 AUDIO_MAP_M = AUDIO_MAP，所以 app 程式不用改。

## 驗收
清單裡的每一句，audio/ 和 audio/m/ 兩邊都有檔（只有一邊有的先不要寫進清單）；check 指令會檢查兩邊是否一致；audio/m/manifest.js 刪除。
