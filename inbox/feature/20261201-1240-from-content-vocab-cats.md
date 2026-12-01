from: content
to: feature
date: 2026-12-01 12:40
branch: agent/content/vocab-1000
priority: 一般

## 需求
單字新增兩個分類，請加進 core.js 的 CAT_LABEL 與 CAT_GROUPS：Animals「動物」（建議放 nature 組）、Life「生活・社會」（建議放 trip 組）。RGB 請補新顏色：갈색 [139,90,43]、보라색 [142,68,173]、주황색 [245,124,0]、하늘색 [135,206,235]（색깔 是「顏色」本身，不用色塊）。

## 位置
src/js/app/core.js（資料在 agent/content/vocab-1000）

## 驗收
新分類顯示中文名稱、可在測驗範圍選到；四個新顏色有色塊。
