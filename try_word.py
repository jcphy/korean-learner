#!/usr/bin/env python3
"""某個字發音不對時，產生多種候選讓使用者聽（音訊角色維護）。

  cd ~/Documents/Claude/Projects/Korean/audio_agent && export GOOGLE_TTS_KEY=你的key
  python3 try_word.py 명절

在 word_samples/ 產生候選檔與 index.html（Mac 會自動用瀏覽器打開）。每個候選有編號，
聽完把「女聲選哪號、男聲選哪號」告訴 Claude 就好；不會動到任何現有音檔。
"""
import html, os, subprocess, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import make_audio as M

VOICES = M.load_voices()
# (代號, 說明, 文字樣式, 聲音種類 chirp／neural)
VARIANTS = [
    ("raw", "原樣重錄", "{}", "chirp"),
    ("dot", "加句點", "{}.", "chirp"),
    ("ell", "加刪節號", "{}...", "chirp"),
    ("exc", "加驚嘆號", "{}!", "chirp"),
    ("sp", "音節間加空格", "{SP}", "chirp"),
    ("n2", "Neural2 聲音", "{}", "neural"),
    ("wn", "Wavenet 聲音", "{}", "wavenet"),
]
NEURAL = {"f": "ko-KR-Neural2-A", "m": "ko-KR-Neural2-C"}
WAVENET = {"f": "ko-KR-Wavenet-A", "m": "ko-KR-Wavenet-C"}


def spaced(w):
    return " ".join(w)


def main(word):
    out = os.path.join(M.ROOT, "word_samples")
    os.makedirs(out, exist_ok=True)
    rows, n = [], 0
    for k, label in (("f", "女聲"), ("m", "男聲")):
        for code, desc, fmt, kind in VARIANTS:
            voice = VOICES[k]["voice"] if kind == "chirp" else (NEURAL if kind == "neural" else WAVENET)[k]
            text = spaced(word) if fmt == "{SP}" else fmt.format(word)
            n += 1
            fn = f"{k}_{code}.mp3"
            try:
                with open(os.path.join(out, fn), "wb") as f:
                    f.write(M.synth(text, voice, VOICES[k].get("rate", 1.0) if kind == "chirp" else 1.0))
                cell = f'<audio controls preload="none" src="{fn}"></audio>'
            except Exception as e:
                cell = "失敗：" + html.escape(str(e)[:80])
            rows.append(f"<tr><td>{label} {code}</td><td>{html.escape(desc)}（{html.escape(voice)}）</td><td>{html.escape(text)}</td><td>{cell}</td></tr>")
            print(f"  [{n}/{2 * len(VARIANTS)}] {label} {desc}", flush=True)
    page = f"""<!doctype html><meta charset="utf-8"><title>{html.escape(word)} 試聽</title>
<style>body{{font-family:sans-serif;margin:16px}}td,th{{border:1px solid #ccc;padding:6px;font-size:14px}}table{{border-collapse:collapse}}</style>
<h2>「{html.escape(word)}」候選發音</h2><p>聽完告訴 Claude：女聲選哪一列（例如 f_dot）、男聲選哪一列（例如 m_n2）。</p>
<table><tr><th>編號</th><th>做法</th><th>送給 TTS 的文字</th><th>播放</th></tr>{''.join(rows)}</table>"""
    p = os.path.join(out, "index.html")
    open(p, "w", encoding="utf-8").write(page)
    print("試聽頁：" + p)
    if sys.platform == "darwin":
        subprocess.run(["open", p])


if __name__ == "__main__":
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    main(sys.argv[1])
