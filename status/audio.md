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

## 2026-11-30 10:30 — 選定聲音、清單納入第二批
- 使用者選：女 ko-KR-Chirp3-HD-Autonoe、男 ko-KR-Chirp3-HD-Enceladus；語速 0.9（使用者沒另外指定）。
- audio_list.json 改用 content 分支資料產生（`list --data`）：1094 句、7,036 字；句型含 hap／ban。
- 待辦：使用者執行 `gen` → 我 check、抽聽。注意：音檔要等 content 分支合併後，app 播放的文字才會對上。

## 2026-11-30 10:45 — 第一批音檔（commit ac8bb04）
- 使用者在 Korean/audio_agent/ 跑完 gen，我收回分支：女聲 1068、男聲 1082 句，共約 14.5 MB、約 60 分鐘。
- ffmpeg 量音量：38 個極短詞（多為單音節，如 아 어 이 국 그，還有 빨리）Chirp3-HD 產生的是幾乎無聲的檔（-37 dB 以下），其餘都在 -15 dB 以上。這 38 個先不放進 manifest，app 會改用裝置語音。
- 待辦：使用者跑 fix_silent.py（每詞 4 種候選：加句點、刪節號、驚嘆號、Neural2），我量完挑有聲音的放回。
- perf：音檔總量約 14.5 MB（兩套）。

## 2026-12-01 — 清單加入中級、進階 10 篇短文（commit 3e12607）
- 用 main＋agent/content/readings 的資料產生：1526 句（新增 432 句、2820 字，沒有刪除）。已放進使用者電腦 audio_agent/。
- 待辦：使用者跑 gen（只補缺的）＋ fix_silent.py → 我收回、量音量、補修。
- 未納入：探索區（explore.js）的站名、景點也會呼叫 speak()，但資料在 feature 的程式檔裡，collector 目前只讀 src/js/data。⚠ 待決定要不要做音檔。

## 2026-12-01 05:00 — 中高級短文音檔、無聲詞修補、單一索引（commit 01862c8）
- 收回使用者跑完的 432 句 × 2；ffmpeg 量音量，5 個沒聲音（날、두、해야、했어요／있어）。
- 第 1 輪 38 個無聲詞：候選中挑有聲音且長度 0.45–1.0 秒的 Chirp 版本（句點 11、刪節號 5），其餘 22 個改用 Neural2（女 A、男 C），音色會略不同。⚠ 待使用者抽聽。
- 照 perf：只剩 audio/manifest.js（1511 句）。
- 清單 1820 句（含探索區 294、審核後短文）。使用者電腦待跑：gen（305 句 × 2）＋ fix_silent.py（第 2 輪 4 句）。

## 2026-12-01 06:45 — 可以整合（commit 57213ed）
- 收回 305 句 × 2（探索區 294＋審核後短文），量音量：只有 4 個第 2 輪預期的無聲檔，已用候選修好（Chirp 刪節號 1、Neural2 3）。
- check：男女各 1820 檔、缺 0、索引 1820 句、只有一邊有檔 0。
- 已寄信給 main。⚠ 仍待使用者抽聽 Neural2 替代的 25 個極短詞。

## 2026-12-08 — 喜歡句型助詞、16 行政區（commit 06e33e6）
- 清單依 main＋agent/content/phrase-particles 產生：新增 12 句（檔名與 content 的表相同）＋ 전남광주통합특별시；移除 12 個含「을/를」的舊檔。광주광역시、전라남도 照 content 的信保留。
- 待使用者在 audio_agent 跑 gen（13 句 × 2），我收回、量音量。
- 未做：vocab-1000（645 字）還沒合併，review 要求先改 5 句例句，content 改完後再排。

## 2026-12-09 14:00 — 喜歡句型音檔完成
- 收回 13 句 × 2，量音量全部正常；索引 1821 句。已寄 main 合併（要和 content/phrase-particles 一起）。
- 內容的 provinces-16 信（전남광주통합특별시）一併處理。vocab-1000 等 content 修完 review 的 5 句再排。

## 2026-12-09 14:35 — 缺漏盤點
- main（第六次整合）：1821 句男女聲齊全，缺 0。
- 旅遊句型 PR #2：155 句，1 句（길을 잃어버렸어요.）已有音檔，要錄 154 句 × 2。清單已放進使用者 audio_agent（commit bb9d788）。
- vocab-1000（未合併）：要錄 1241 句 × 2（645 字＋例句）。等 content 修完 review 指出的 5 句例句＋2 處拼音再排。

## 2026-12-10 — 使用者決定兩批一起錄
- 旅遊句型 154 句＋新單字 1241 句，等 content 修完 review 意見後合併成一份清單再請使用者錄。已寄信給 content。

## 2026-12-10 06:50 — 合併清單（commit b669a09）
- main＋travel-phrases（f397e7a）＋vocab-1000（0aad1bb，review 定稿）：3214 句，待錄 1393 句 × 2、10,134 字。已放進使用者 audio_agent，試跑數字相符。

## 2026-12-11 — 飯店 check-in 36 句（PR #6）先備好、不併入現在的錄音
- 檔名全部核對過（md5 前 12 碼相符）。清單：/mnt/project-files/korean/audio_agent/hotel_checkin_list.json（36 句、561 字）。其中「네, 맞아요.」已在目前 1393 句批次裡，實際新增 35 句 × 2。
- 等 PR #6（agent/content/hotel-checkin）合併、使用者錄完 1393 句並收回後，併入補錄批次。audio_list.json 與使用者電腦的清單都沒動。

## 2026-12-11 — 拿掉 Wi-Fi 반말句（content 16c778f）
- 「와이파이 비밀번호가 뭐야?」（037e44d74bc3.mp3）不再使用。它在目前使用者正在錄的 1393 句清單裡，會多錄一個用不到的檔，不影響結果。
- 補錄批次時：以 hotel-checkin 分支重新產生清單（會自動少這一句），並從分支刪掉這個檔與索引；使用者電腦的清單不用現在動。

## 2026-12-11 — 1393 句收回（commit b314b3f）
- 男女各 1393 檔收回，量音量：11 個極短詞沒聲音（女 7：해 층 달 땀 짐 목 밑；男 4：후 해 억 내），暫不列入索引（app 改用裝置語音）。男聲 2 句長度可疑（공항에 가려면 어떻게 가야 돼요? 1.5 秒 vs 女 2.8；벌에 쏘였어요. 3.4 秒 vs 女 1.7），先留著，一併重錄比對。
- 索引 3204 句；check：缺 0 以外的缺口都是上述 11 個。fix_silent.py 第 3 輪已放進使用者 audio_agent。
- 待辦：使用者跑 fix_silent.py → 我挑候選；PR #6 合併後補錄飯店 35 句。

## 2026-12-11 — 11 個無聲詞補好
- 候選中挑有聲音、長度 0.45–1.35 秒、最短的 Chirp 版本（9 個）；해（女、男）改用 Neural2。索引 3214 句，男女聲全齊，check 通過（commit 見分支）。
- 男聲 2 句長度可疑經比對：男／女長度比在全部句子裡本來就 0.43–1.63 之間，這 2 句（0.55、2.0）在正常範圍，保留原檔。
- 待辦：PR #6 合併後補錄飯店 35 句。⚠ 使用者還沒抽聽 Neural2 的極短詞。

## 2026-12-11 — 飯店 check-in 35 句收回（commit 21b18f1）
- 35 句 × 2 量過音量，沒有無聲；索引 3246 句，男女聲全齊，check 通過。移除 3 組已不用的檔（Wi-Fi 반말等，037e44d74bc3、0fd5b3410bb1、4d2916455c77）。
- make_audio.py：gen 每一句都印進度（使用者要求）；repo 與使用者 audio_agent 版本一致（sha256 11c60882…）。

## 2026-12-16 數字與時間 194 句收回
- audio_list 3440 句；男女聲各補 194，音量最低 -8.4 dB，無靜音；manifest 3440；check 通過。commit bf0d82c（agent/audio/make-audio）。已通知 review，待 main 整合（不上線）。
