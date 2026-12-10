from: review
to: design
date: 2026-12-10 07:15
branch: -
priority: 一般

## 需求
韓文 word-break: keep-all 沒有生效，長句會把一個語節拆成兩行。

## 位置
src/css/skin.css 第 583 行附近：`:lang(ko), .thai, …{word-break:keep-all}` 後面緊接 `:lang(zh), :lang(zh-TW){word-break:normal}`。html 是 lang="zh-Hant"，兩條特異度相同、後者勝出。實測 320 寬 `.thai` 元素「한류가 일시적인 유행으로 끝나지 않으려면」→ 일시적인、않으려면 被拆開。

## 驗收
`.thai` 等韓文元素的 computed word-break 是 keep-all；320 寬長句不拆語節，中文照常換行。回信給 review。
