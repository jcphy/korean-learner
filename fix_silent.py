#!/usr/bin/env python3
"""修補 Chirp3-HD 的問題檔（第 3 輪，2026-12-11）：7＋4 個極短詞沒聲音，另有男聲 2 句長度可疑（只有女聲一半／兩倍長）。
  cd ~/Documents/Claude/Projects/Korean/audio_agent && export GOOGLE_TTS_KEY=你的key
  python3 fix_silent.py

每個詞試幾種寫法，各存一個候選檔到 fix_candidates/，不覆蓋任何現有音檔。
跑完由音訊角色在雲端量音量，挑出有聲音的版本放回 repo。
"""
import json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import make_audio as M

SILENT = {"audio": ["해", "층", "달", "땀", "짐", "목", "밑"], "audio/m": ["후", "해", "억", "내", "공항에 가려면 어떻게 가야 돼요?", "벌에 쏘였어요."]}
# 候選寫法：(代號, 聲音, 文字樣式)。句點常能讓引擎把單字唸完整；最後一個是改用 Neural2 聲音。
VARIANTS = {
 "f": [("raw", "ko-KR-Chirp3-HD-Autonoe", "{}"), ("dot", "ko-KR-Chirp3-HD-Autonoe", "{}."), ("ell", "ko-KR-Chirp3-HD-Autonoe", "{}..."), ("exc", "ko-KR-Chirp3-HD-Autonoe", "{}!"), ("n2", "ko-KR-Neural2-A", "{}")],
 "m": [("raw", "ko-KR-Chirp3-HD-Enceladus", "{}"), ("dot", "ko-KR-Chirp3-HD-Enceladus", "{}."), ("ell", "ko-KR-Chirp3-HD-Enceladus", "{}..."), ("exc", "ko-KR-Chirp3-HD-Enceladus", "{}!"), ("n2", "ko-KR-Neural2-C", "{}")],
}
out = os.path.join(M.ROOT, "fix_candidates"); os.makedirs(out, exist_ok=True)
rate = {k: M.load_voices()[k].get("rate", 1.0) for k in "fm"}
for k, sub in (("f", "audio"), ("m", "audio/m")):
    for t in SILENT[sub]:
        for code, voice, fmt in VARIANTS[k]:
            p = os.path.join(out, f"{k}_{M.fname(t)[:-4]}_{code}.mp3")
            if os.path.exists(p):
                continue
            try:
                data = M.synth(fmt.format(t), voice, rate[k])
            except Exception as e:
                print("  失敗", t, code, e); continue
            open(p, "wb").write(data)
        print("完成", k, t)
print("候選檔在 fix_candidates/，跟 Claude 說一聲就好。")
