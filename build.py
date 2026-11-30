#!/usr/bin/env python3
"""把 src/ 組成單一 index.html。

用法：
  python3 build.py                 # 輸出 index.html（字型子集用 perf/out/ 裡現有的；沒有就先不內嵌字型）
  python3 build.py --font          # 發布用：先 build → 依字表重產韓文字型子集（perf/font_subset.py）→ 再 build
  python3 build.py 其他檔名.html   # 輸出到別的檔
"""
import re, subprocess, sys, pathlib
root = pathlib.Path(__file__).resolve().parent
src = root / "src"
FONT = "../perf/out/noto-kr-subset.css"   # perf 產生的字型子集（不進 git）


def build(dest):
    tpl = (src / "index.template.html").read_text(encoding="utf8")
    used = []
    def inc(m):
        rel = m.group(1); used.append(rel); p = src / rel
        if rel == FONT and not p.exists():
            print("注意：還沒有字型子集（perf/out/noto-kr-subset.css），這次不內嵌字型；發布前請用 --font。")
            return ""
        return p.read_text(encoding="utf8")
    out = re.sub(r"@@include:([^@]+)@@", inc, tpl)
    unused = sorted(str(p.relative_to(src)) for p in src.rglob("*.*")
                    if p.name != "index.template.html" and str(p.relative_to(src)) not in used)
    if unused: print("注意：沒有被引用的檔案：", ", ".join(unused))
    dest.write_text(out, encoding="utf8", newline="")
    print(f"{dest.name}：{len(out.encode('utf8')):,} bytes，{len(used)} 個片段")


args = [a for a in sys.argv[1:] if not a.startswith("--")]
dest = root / (args[0] if args else "index.html")
build(dest)
if "--font" in sys.argv:
    subprocess.run([sys.executable, str(root / "perf" / "font_subset.py"), "--html", str(dest)], check=True)
    build(dest)
