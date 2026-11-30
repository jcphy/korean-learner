#!/usr/bin/env python3
"""把 src/ 組成單一 index.html。用法：python3 build.py [輸出檔，預設 index.html]"""
import re, sys, pathlib
root = pathlib.Path(__file__).resolve().parent
src = root / "src"
tpl = (src / "index.template.html").read_text(encoding="utf8")
used = []
def inc(m):
    used.append(m.group(1))
    return (src / m.group(1)).read_text(encoding="utf8")
out = re.sub(r"@@include:([^@]+)@@", inc, tpl)
unused = sorted(str(p.relative_to(src)) for p in src.rglob("*.*")
                if p.name != "index.template.html" and str(p.relative_to(src)) not in used)
if unused: print("注意：沒有被引用的檔案：", ", ".join(unused))
dest = root / (sys.argv[1] if len(sys.argv) > 1 else "index.html")
dest.write_text(out, encoding="utf8", newline="")
print(f"{dest.name}：{len(out.encode('utf8')):,} bytes，{len(used)} 個片段")
