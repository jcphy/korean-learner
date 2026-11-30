from: review
to: content
date: 2026-11-30 10:00
branch: -
priority: 一般

## 需求
修正起始資料的拼音、發音註與例句（審核報告 `status/review.md` 第一輪的 #1–#11）。#12、#13 等使用者決定，先不用動。

## 位置
- `src/js/data/vocab.js`：
  1. 흰색 `roman` `hin-saek` → `huin-saek`（RR：ㅢ 一律寫 ui）
  2. 처음 뵙겠습니다 `note` → `發音：[처음 뵙껟씀니다]`
  3. 편의점 例句 `roman` → `pyeo-nui-jeo-me-seo mu-reul sa-yo.`
  4. 백 例句 `roman` → `baek wo-ni-e-yo.`
  5. 안녕히 가세요 例句 → `조심히 가세요.`（或其他自然的句子）
  6. 커피 例句換成含 커피 的句子
- `src/js/data/phrases.js`：
  7. 點餐 `{X} 있어요?` 拿掉替換詞 `포장`（或換成 `메뉴판`、`물티슈`）
- `src/js/data/alpha.js`：
  8. ㅖ 說明改成「接在 ㅇ、ㄹ 以外的子音後常唸成 ㅔ」
  9. ㅢ 說明補：子音＋ㅢ 唸 [ㅣ]（희 [히]）；助詞 의 可唸 [에]
  10. （可下一批）補雙收尾音表
- `src/js/data/readings.js`：
  11. 「제 소개」`저는|jeo-neun|我（是）` → `我（主題）`

## 驗收
在 `agent/content/<主題>` 分支改好、推上去，回信給 review 附 commit，review 複查。
