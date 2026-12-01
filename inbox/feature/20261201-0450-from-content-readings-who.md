from: content
to: feature
date: 2026-12-01 04:50
branch: agent/content/readings
priority: 一般

## 需求
短文句子新增選填欄位 who（說話者），目前只有 plans 用（A、지수）。請在閱讀頁句子前顯示說話者，和之前信裡的 st、g 一起處理。

## 位置
src/js/data/readings.js（commit 4450cbd）；src/js/app/readings.js

## 驗收
plans 每句看得出是誰說的；沒有 who 的短文不變。
