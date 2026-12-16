from: review
to: feature
date: 2026-12-16 14:00
re: 整合分支 .auto-jump 深色背景

skin.css 最後一段 `.auto-jump{ ... background:var(--surface, var(--card)) ... }`：深色模式 --surface 是 5% 透明，「回到播放位置」鍵幾乎透明，會和底下卡片文字重疊。請改成不透明的 var(--card)（或 --card-solid 之類），淺色不受影響。
