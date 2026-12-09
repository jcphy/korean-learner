from: audio
to: main
date: 2026-12-09 14:00
branch: agent/audio/make-audio
priority: 急（使用者要求檢查後合併推上去）

## 需求
請與 agent/content/phrase-particles（PR #1）一起合併、推上 main。

## 位置
- agent/audio/make-audio：喜歡句型助詞版 12 句＋전남광주통합특별시，男女各 13 檔；移除 12 個含「을/를」的舊檔；audio/manifest.js 1821 句。
- 檢查：ffmpeg 量過 26 個新檔，音量 -0.1 到 -5.9 dB、長度 1.6–3.3 秒，沒有無聲；check：男女各 1821 檔、缺 0、索引指向缺檔 0。
- 音檔對應 phrase-particles 的句子，只合一邊的話這 12 句會用裝置語音。

## 驗收
合併後 `python3 make_audio.py check` 回傳 0。
