#!/usr/bin/env python3
"""韓文字型子集化：只留網站實際用到的韓文字，輸出可以直接內嵌進 index.html 的 @font-face CSS。

用法（repo 根目錄）：
  pip install fonttools brotli
  python3 build.py                       # 先產生 index.html，字表從這裡算
  python3 perf/font_subset.py            # 輸出 perf/out/noto-kr-subset.css，並印出大小

做法：
- 掃 index.html 裡的韓文音節（U+AC00–D7A3）與字母（U+1100–11FF、U+3130–318F），再加上「常用 2350 字」可選（--ks2350）。
- 從 Google Fonts 下載 Noto Sans KR 指定字重的完整 TTF（約 6 MB，存在 perf/.fontcache/，不進 git），用 fonttools 切成 woff2。
- unicode-range 只宣告韓文範圍，所以中文介面文字不會套到這個字型，會照 font-family 後面的 PingFang TC／微軟正黑體顯示。
- 子集裡沒有的字（例如螢幕鍵盤組字的中間狀態、使用者自己輸入的字）會自動改用系統韓文字型，不會變方框。
"""
import argparse, base64, pathlib, re, subprocess, sys, urllib.request

ROOT = pathlib.Path(__file__).resolve().parent.parent
CACHE = ROOT / "perf" / ".fontcache"
RANGE = "U+1100-11FF,U+3130-318F,U+AC00-D7A3"


def hangul(text):
    return {c for c in text if "가" <= c <= "힣" or "ᄀ" <= c <= "ᇿ" or "㄰" <= c <= "㆏"}


def ks2350():
    out = set()
    for b1 in range(0xB0, 0xC9):
        for b2 in range(0xA1, 0xFF):
            try:
                c = bytes([b1, b2]).decode("euc-kr")
            except UnicodeDecodeError:
                continue
            if "가" <= c <= "힣":
                out.add(c)
    return out


def source_ttf(family, weight):
    CACHE.mkdir(parents=True, exist_ok=True)
    dest = CACHE / f"{family.replace(' ', '')}-{weight}.ttf"
    if dest.exists():
        return dest
    css_url = f"https://fonts.googleapis.com/css2?family={family.replace(' ', '+')}:wght@{weight}"
    req = urllib.request.Request(css_url, headers={"User-Agent": "Wget/1.0"})   # 舊 UA 會拿到單一完整 TTF
    css = urllib.request.urlopen(req).read().decode()
    url = re.search(r"url\((https://[^)]+\.ttf)\)", css).group(1)
    dest.write_bytes(urllib.request.urlopen(url).read())
    return dest


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--html", default=str(ROOT / "index.html"))
    ap.add_argument("--family", default="Noto Sans KR")
    ap.add_argument("--weights", default="400,700")
    ap.add_argument("--ks2350", action="store_true", help="另外加上 KS X 1001 常用 2350 字（每個字重約 +120 KB）")
    ap.add_argument("--out", default=str(ROOT / "perf" / "out" / "noto-kr-subset.css"))
    a = ap.parse_args()

    chars = hangul(pathlib.Path(a.html).read_text(encoding="utf8"))
    if a.ks2350:
        chars |= ks2350()
    chars |= {chr(c) for c in range(0x3131, 0x3164)}   # 字母頁、鍵盤用的相容字母一律收
    CACHE.mkdir(parents=True, exist_ok=True)
    txt = CACHE / "chars.txt"
    txt.write_text("".join(sorted(chars)), encoding="utf8")

    rules, total = [], 0
    for w in a.weights.split(","):
        w = w.strip()
        woff2 = CACHE / f"subset-{w}.woff2"
        subprocess.run([sys.executable, "-m", "fontTools.subset", str(source_ttf(a.family, w)),
                        f"--text-file={txt}", "--flavor=woff2", "--layout-features=*",
                        f"--output-file={woff2}"], check=True)
        data = woff2.read_bytes()
        total += len(data)
        b64 = base64.b64encode(data).decode()
        rules.append(f"@font-face{{font-family:'{a.family}';font-style:normal;font-weight:{w};font-display:swap;"
                     f"src:url(data:font/woff2;base64,{b64}) format('woff2');unicode-range:{RANGE}}}")
    out = pathlib.Path(a.out)
    out.parent.mkdir(parents=True, exist_ok=True)
    css = "/* 由 perf/font_subset.py 產生，不要手改 */\n" + "\n".join(rules) + "\n"
    out.write_text(css, encoding="utf8")
    print(f"{len(chars)} 個韓文字，{a.weights} 字重，woff2 共 {total:,} bytes；CSS（base64）{len(css.encode()):,} bytes → {out}")


if __name__ == "__main__":
    main()
