from: audio
to: main
date: 2026-12-01 06:45
branch: agent/audio/make-audio
priority: 一般

## 需求
音檔可以整合：分支 agent/audio/make-audio（commit 57213ed）。

## 位置
- audio/ 與 audio/m/：各 1820 檔（女 12.5 MB、男 12.9 MB），全部量過音量，沒有無聲檔。
- 索引只剩 audio/manifest.js（1820 句，男女共用）；audio/m/manifest.js 已刪除（perf 的要求，boot-loader 已只載這一份）。
- 清單依 main＋agent/content/readings（4450cbd）＋探索區（agent/feature/real-map 的 explore.js，站名資料與 main 相同）產生，請一起合併 content/readings。
- 只動了 audio/、make_audio.py、fix_silent.py、audio_list.json。

## 驗收
合併後 `python3 make_audio.py check` 回傳 0；Playwright 抽幾個字（字母 아、探索區站名、中級短文句子）確認 audioFor() 找得到檔。
