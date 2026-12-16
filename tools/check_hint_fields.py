#!/usr/bin/env python3
"""檢查 src/js/data/vocab.js 的提示欄位（hanja、parts）格式與一致性。格式說明見 src/js/app/words.js 的「提示」註解。
用法：python3 tools/check_hint_fields.py
檢查：
 - hanja：必須是「漢字＋韓文音節」成對（工공夫부）；音節要照順序出現在單字裡；單字是 ...하다 時音節可以到 하 之前為止。
 - parts：至少兩項、每項 [韓文, 中文]；把各項韓文接起來要是單字（去掉 하다／되다／ -다 尾巴）的開頭或全部。
結尾印出有提示的單字數與「note 還留著 漢字：」的筆數（hanja 補完後可以從 note 拿掉）。"""
import json, pathlib, re, sys
ROOT = pathlib.Path(__file__).resolve().parent.parent
s = (ROOT / "src/js/data/vocab.js").read_text(encoding="utf8")
items = json.loads(s[s.index("const VOCAB = ") + len("const VOCAB = "):s.rindex("]") + 1])
CJK, HG = r"[㐀-䶿一-鿿豈-﫿]", r"[가-힣]"
bad = n_h = n_p = n_note = 0
for v in items:
    th = v["thai"]; core = re.sub(r"(하다|되다|시키다)$", "", th)
    if "hanja" in v:
        n_h += 1
        h = v["hanja"]
        if not re.fullmatch(f"(?:{CJK}{HG})+", h): print(f"✗ {th}: hanja 格式要是「漢字＋音節」成對：{h!r}"); bad += 1; continue
        syl = re.findall(HG, h); i = 0
        for c in th:
            if i < len(syl) and c == syl[i]: i += 1
        if i < len(syl): print(f"✗ {th}: hanja 的音節 {''.join(syl)} 沒有照順序出現在單字裡"); bad += 1
    if "parts" in v:
        n_p += 1; p = v["parts"]
        if not (isinstance(p, list) and len(p) >= 2 and all(isinstance(x, list) and len(x) == 2 and all(isinstance(y, str) and y for y in x) for x in p)):
            print(f"✗ {th}: parts 要是 [[韓文,中文],[韓文,中文],…]（至少兩項）：{p!r}"); bad += 1; continue
        joined = "".join(x[0] for x in p)
        if not (th.startswith(joined) or core.startswith(joined) or joined.startswith(core)): print(f"✗ {th}: parts 接起來是 {joined}，跟單字對不上"); bad += 1
    if ("hanja" in v or "parts" in v) and "漢字：" in v.get("note", ""): n_note += 1
# 舊格式：note 裡的「漢字：…」。程式（words.js legacyHanja）只在「漢字數量 = 單字音節數」時自動轉成提示，其餘要補 hanja／parts。
todo = []
for v in items:
    m = re.search(r"漢字[：:]([^；;]*)", v.get("note", ""))
    if not m or "hanja" in v or "parts" in v: continue
    syl = re.findall(HG, re.sub(r"(하다|되다)$", "", v["thai"]))
    if not (re.fullmatch(CJK + "+", m.group(1)) and len(syl) == len(m.group(1))): todo.append((v["thai"], v["note"]))
if todo:
    print(f"\n以下 {len(todo)} 筆的 note 是舊格式，程式無法自動轉成提示，請補 hanja／parts（補完後從 note 刪掉「漢字：…」）：")
    for th, note in todo: print(f"  {th}　←　{note}")
    print()
print(f"hanja {n_h} 筆、parts {n_p} 筆；note 還留著「漢字：」的有 {n_note} 筆；錯誤 {bad} 個")
sys.exit(1 if bad else 0)
