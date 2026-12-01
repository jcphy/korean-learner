#!/usr/bin/env python3
"""韓文版音檔工具（音訊角色維護）。只用 Python 標準庫；`list` 需要 node。

  python3 make_audio.py list [--data 資料夾] [--explore explore.js]  從 src/js/data（或指定資料夾） 收集網站會唸的所有韓文，寫成 audio_list.json（不需要 key）
  python3 make_audio.py voices        列出 Google Cloud TTS 的 ko-KR 聲音（需要 key）
  python3 make_audio.py try [聲音…]   每個聲音唸幾句試聽句，做成一頁試聽網頁（需要 key）
  python3 make_audio.py gen [--only f|m] [--limit N] [--dry]
                                      依 audio_list.json 補產生缺的音檔，更新 manifest.js（需要 key）
  python3 make_audio.py check         檢查缺檔、多餘檔、太小的檔（不需要 key）

API key 只從環境變數 GOOGLE_TTS_KEY 讀取，不會寫進任何檔案：
  export GOOGLE_TTS_KEY=你的key

音檔檔名 = md5(NFC 後的文字) 前 12 碼 + .mp3。女聲放 audio/，男聲放 audio/m/。
用哪個聲音、語速寫在 audio/voices.json。
"""
import base64, hashlib, html, json, os, subprocess, sys, time, unicodedata, urllib.error, urllib.request

ROOT = os.path.dirname(os.path.abspath(__file__))
LIST = os.path.join(ROOT, "audio_list.json")
VOICES = os.path.join(ROOT, "audio", "voices.json")
SETS = {"f": ("audio", "AUDIO_MAP", "女聲"), "m": (os.path.join("audio", "m"), "AUDIO_MAP_M", "男聲")}
API = "https://texttospeech.googleapis.com/v1"
SAMPLES = ["안녕하세요", "기역", "의", "국물", "화장실이 어디예요?", "안녕하세요, 저는 민수예요.", "아이스 아메리카노 한 잔 주세요."]

# ---- 收集網站會唸的文字：照 src/js/app 的 speak() 呼叫整理（程式改了這裡也要跟著改） ----
COLLECT_JS = r"""
const fs = require("fs"), vm = require("vm"), path = require("path");
const dir = process.argv[1];  // argv[2]：explore.js（可省略）
const ctx = {}; vm.createContext(ctx);
const files = fs.readdirSync(dir).filter(f => f.endsWith(".js")).sort();
vm.runInContext(files.map(f => fs.readFileSync(path.join(dir, f), "utf8")).join("\n;\n") +
  "\n;this.D={VOCAB:typeof VOCAB!=='undefined'?VOCAB:[],PHRASES:typeof PHRASES!=='undefined'?PHRASES:[],CONSONANTS:typeof CONSONANTS!=='undefined'?CONSONANTS:[],VOWELS:typeof VOWELS!=='undefined'?VOWELS:[],BATCHIM:typeof BATCHIM!=='undefined'?BATCHIM:[],BATCHIM2:typeof BATCHIM2!=='undefined'?BATCHIM2:[],SOUND_RULES:typeof SOUND_RULES!=='undefined'?SOUND_RULES:[],READINGS:typeof READINGS!=='undefined'?READINGS:[],READ_EX:typeof READ_EX!=='undefined'?READ_EX:{}};", ctx);
const D = ctx.D, out = [];
const add = (t, src) => { if(t != null && String(t).trim()) out.push([String(t).trim(), src]); };
// phrases.js 的 fill()：{p}{q}{I} 換成語尾，{X} 換成替換詞，去掉標點前的空白
const fill = (s, x) => s.replace(/\{(p|q|I)\}/g, (_, k) => k === "I" ? "저" : "").replace("{X}", x == null ? "{X}" : x).replace(/\s+([.?!])/g, "$1").trim();
const toks = t => t.split(" ").map(x => x.split("|"));
D.VOCAB.forEach(v => { add(v.thai, "word"); if(v.ex) add(v.ex.th, "example"); });
// 句型三種語體：th＝해요體、hap＝합니다體、ban＝반말（null 表示不適用）
const styles = o => [o.th, o.hap && o.hap.th, o.ban && o.ban.th].filter(Boolean);
D.PHRASES.forEach(sc => { (sc.pats || []).forEach(p => styles(p).forEach(t => p.s.forEach(x => add(fill(t, x[0]), "phrase:" + sc.id)))); (sc.lines || []).forEach(l => styles(l).forEach(t => add(fill(t), "phrase:" + sc.id))); });
D.CONSONANTS.forEach(c => { add(c[1], "alpha:name"); add(c[6], "alpha:example"); });
D.VOWELS.forEach(v => { add(v[1], "alpha:vowel"); add(v[4], "alpha:example"); });
D.BATCHIM.forEach(b => add(b[3], "alpha:batchim"));
D.BATCHIM2.forEach(b => add(b[2], "alpha:batchim"));
D.SOUND_RULES.forEach(r => r[3].forEach(x => add(x[0], "alpha:rule")));
D.READINGS.forEach(r => { add(r.th, "reading:" + r.id); r.s.forEach(s => { const k = toks(s.t); add(k.map(p => p[0]).join(" "), "reading:" + r.id); k.forEach(p => add(p[0], "reading-word:" + r.id)); }); });
Object.values(D.READ_EX).forEach(e => add(e[0], "reading-ex"));
// 探索區（src/js/app/explore.js 的 SEOUL_SEED，若資料檔有 SEOUL 就合併）：站名加 역、每站兩句問路、景點、行政區
const ex = process.argv[2];
if(ex && fs.existsSync(ex)){
  const src = fs.readFileSync(ex, "utf8"), a = src.indexOf("const SEOUL_SEED"), b = src.indexOf("\nconst SEOUL_DATA");
  if(a >= 0 && b > a){
    vm.runInContext(src.slice(a, b) + "\n;this.S = Object.assign({}, SEOUL_SEED, typeof SEOUL !== 'undefined' && SEOUL ? SEOUL : {});", ctx);
    const S = ctx.S, yeok = st => /역$/.test(st) ? st : st + "역";
    Object.keys(S.stations || {}).forEach(st => { add(yeok(st), "explore"); add(yeok(st) + "에 어떻게 가요?", "explore"); add(yeok(st) + "에서 내려요.", "explore"); });
    (S.places || []).forEach(p => add(p.ko, "explore"));
    (S.provinces || []).forEach(p => add(p.ko, "explore"));
  }
}
process.stdout.write(JSON.stringify(out));
"""


def nfc(s):
    return unicodedata.normalize("NFC", s).strip()


def fname(text):
    return hashlib.md5(nfc(text).encode("utf-8")).hexdigest()[:12] + ".mp3"


def key():
    k = os.environ.get("GOOGLE_TTS_KEY", "").strip()
    if not k:
        sys.exit("找不到 GOOGLE_TTS_KEY。請先在終端機執行：export GOOGLE_TTS_KEY=你的key（key 不會被寫進任何檔案）")
    return k


def call(path, body=None):
    url = API + path + ("&" if "?" in path else "?") + "key=" + key()
    data = json.dumps(body).encode() if body is not None else None
    req = urllib.request.Request(url, data=data, headers={"Content-Type": "application/json; charset=utf-8"})
    for attempt in range(4):
        try:
            with urllib.request.urlopen(req, timeout=60) as r:
                return json.load(r)
        except urllib.error.HTTPError as e:
            msg = e.read().decode("utf-8", "replace")
            if e.code in (429, 500, 503) and attempt < 3:
                time.sleep(2 ** attempt * 2); continue
            raise RuntimeError(f"HTTP {e.code}: {msg[:400]}")
        except urllib.error.URLError:
            if attempt < 3:
                time.sleep(2 ** attempt * 2); continue
            raise


def synth(text, voice, rate=1.0):
    cfg = {"audioEncoding": "MP3", "sampleRateHertz": 24000}
    if rate and rate != 1.0:
        cfg["speakingRate"] = rate
    body = {"input": {"text": nfc(text)}, "voice": {"languageCode": "ko-KR", "name": voice}, "audioConfig": cfg}
    try:
        res = call("/text:synthesize", body)
    except RuntimeError as e:
        if "speakingRate" in cfg and "400" in str(e):   # 有些聲音（例如部分 Chirp）不接受語速設定：改用預設語速再試
            print(f"  注意：{voice} 不接受語速 {rate}，這句改用正常語速"); del cfg["speakingRate"]; res = call("/text:synthesize", body)
        else:
            raise
    return base64.b64decode(res["audioContent"])


def load_voices():
    with open(VOICES, encoding="utf-8") as f:
        return json.load(f)


def read_manifest(sub, var):
    p = os.path.join(ROOT, sub, "manifest.js")
    if not os.path.exists(p):
        return {}
    s = open(p, encoding="utf-8").read()
    i = s.find("{", s.find(var))
    return json.loads(s[i:s.rfind("}") + 1]) if i >= 0 else {}


def write_manifest(sub, var, label, m):
    p = os.path.join(ROOT, sub, "manifest.js")
    body = json.dumps(dict(sorted(m.items())), ensure_ascii=False, indent=0)
    with open(p, "w", encoding="utf-8") as f:
        f.write(f"/* {label}音檔索引：由 make_audio.py 產生，請不要手改。{len(m)} 句。 */\nwindow.{var} = {body};\n")


# ---- 指令 ----
def cmd_list(args=()):
    data = args[args.index("--data") + 1] if "--data" in args else os.path.join(ROOT, "src", "js", "data")
    try:
        explore = args[args.index("--explore") + 1] if "--explore" in args else os.path.join(ROOT, "src", "js", "app", "explore.js")
        raw = subprocess.run(["node", "-e", COLLECT_JS, data, explore], capture_output=True, text=True, check=True).stdout
    except FileNotFoundError:
        sys.exit("需要 node 才能讀 src/js/data（或請音訊角色在 repo 裡更新 audio_list.json）")
    items = {}
    for t, src in json.loads(raw):
        t = nfc(t)
        if "{X}" in t:
            continue
        items.setdefault(t, set()).add(src.split(":")[0])
    out = [{"ko": t, "file": fname(t), "from": sorted(s)} for t, s in sorted(items.items())]
    with open(LIST, "w", encoding="utf-8") as f:
        f.write("[\n" + ",\n".join(json.dumps(x, ensure_ascii=False) for x in out) + "\n]\n")   # 一句一行，diff 好讀
    chars = sum(len(x["ko"]) for x in out)
    by = {}
    for x in out:
        for s in x["from"]:
            by[s] = by.get(s, 0) + 1
    print(f"audio_list.json：{len(out)} 句，共 {chars} 字（男女聲各產生一次，約 {chars * 2} 字元）")
    print("來源：" + "、".join(f"{k} {v}" for k, v in sorted(by.items())))


def cmd_voices():
    vs = call("/voices?languageCode=ko-KR").get("voices", [])
    for v in sorted(vs, key=lambda v: v["name"]):
        print(f'{v["name"]:32} {v.get("ssmlGender", ""):8} {v.get("naturalSampleRateHertz", "")}')
    print(f"共 {len(vs)} 個")


def cmd_try(names):
    if not names:
        vs = call("/voices?languageCode=ko-KR").get("voices", [])
        names = [v["name"] for v in vs if "Standard" not in v["name"]]   # Standard 音質較差，不列入
        gender = {v["name"]: v.get("ssmlGender", "") for v in vs}
    else:
        gender = {}
    out = os.path.expanduser("~/Downloads/korean-voice-samples")
    os.makedirs(out, exist_ok=True)
    rows = []
    for n in sorted(names):
        cells = []
        for i, t in enumerate(SAMPLES):
            fn = f"{n}_{i}.mp3"
            try:
                with open(os.path.join(out, fn), "wb") as f:
                    f.write(synth(t, n))
                cells.append(f'<td><audio controls preload="none" src="{fn}"></audio></td>')
            except Exception as e:
                cells.append(f"<td>失敗：{html.escape(str(e)[:80])}</td>")
        g = {"FEMALE": "女", "MALE": "男"}.get(gender.get(n, ""), "")
        rows.append(f"<tr><th>{n}<br><small>{g}</small></th>{''.join(cells)}</tr>")
        print("完成", n)
    head = "".join(f"<th>{html.escape(t)}</th>" for t in SAMPLES)
    page = f"""<!doctype html><meta charset="utf-8"><title>韓語聲音試聽</title>
<style>body{{font-family:sans-serif;margin:16px}}table{{border-collapse:collapse}}td,th{{border:1px solid #ccc;padding:4px;font-size:13px}}audio{{width:150px}}</style>
<h2>Google Cloud TTS ko-KR 聲音試聽</h2><p>選一個女聲、一個男聲，把名稱告訴 Claude。</p>
<table><tr><th>聲音</th>{head}</tr>{''.join(rows)}</table>"""
    p = os.path.join(out, "index.html")
    with open(p, "w", encoding="utf-8") as f:
        f.write(page)
    print("試聽頁：" + p)
    if sys.platform == "darwin":
        subprocess.run(["open", p])


def cmd_gen(args):
    only = args[args.index("--only") + 1] if "--only" in args else None
    limit = int(args[args.index("--limit") + 1]) if "--limit" in args else None
    dry = "--dry" in args
    cfg = load_voices()
    items = json.load(open(LIST, encoding="utf-8"))
    for k, (sub, var, label) in SETS.items():
        if only and k != only:
            continue
        v = cfg.get(k, {})
        name = v.get("voice", "")
        if not name or name.startswith("⚠"):
            print(f"{label}：audio/voices.json 還沒選聲音，略過"); continue
        os.makedirs(os.path.join(ROOT, sub), exist_ok=True)
        m = read_manifest(sub, var)
        todo = [x for x in items if not os.path.exists(os.path.join(ROOT, sub, x["file"]))]
        if limit:
            todo = todo[:limit]
        print(f"{label}（{name}）：要產生 {len(todo)} 句，{sum(len(x['ko']) for x in todo)} 字")
        if dry:
            continue
        for i, x in enumerate(todo, 1):
            try:
                data = synth(x["ko"], name, v.get("rate", 1.0))
            except Exception as e:
                print(f"  失敗 {x['ko']}：{e}"); continue
            with open(os.path.join(ROOT, sub, x["file"]), "wb") as f:
                f.write(data)
            m[x["ko"]] = x["file"]
            if i % 20 == 0:
                write_manifest(sub, var, label, m); print(f"  {i}/{len(todo)}")
        for x in items:   # 檔案已在但索引沒有的也補上
            if os.path.exists(os.path.join(ROOT, sub, x["file"])):
                m[x["ko"]] = x["file"]
        write_manifest(sub, var, label, m)
        print(f"  {label}索引共 {len(m)} 句")


def cmd_check():
    items = json.load(open(LIST, encoding="utf-8"))
    want = {x["file"] for x in items}
    bad = 0
    for k, (sub, var, label) in SETS.items():
        d = os.path.join(ROOT, sub)
        have = {f for f in os.listdir(d) if f.endswith(".mp3")} if os.path.isdir(d) else set()
        m = read_manifest(sub, var)
        miss = [x["ko"] for x in items if x["file"] not in have]
        extra = sorted(have - want)
        small = [f for f in have if os.path.getsize(os.path.join(d, f)) < 2000]
        broken = [t for t, f in m.items() if f not in have]
        size = sum(os.path.getsize(os.path.join(d, f)) for f in have)
        print(f"{label}：{len(have)} 檔 {size / 1e6:.1f} MB；缺 {len(miss)}；清單外 {len(extra)}；小於 2 KB {len(small)}；索引指向不存在的檔 {len(broken)}")
        for t in miss[:10]:
            print("   缺：", t)
        for f in extra[:10]:
            print("   清單外（沒有自動刪除）：", f)
        for f in small[:10]:
            print("   太小：", f)
        bad += len(broken) + len(small)
    sys.exit(1 if bad else 0)


if __name__ == "__main__":
    a = sys.argv[1:]
    c = a[0] if a else ""
    if c == "list": cmd_list(a[1:])
    elif c == "voices": cmd_voices()
    elif c == "try": cmd_try(a[1:])
    elif c == "gen": cmd_gen(a[1:])
    elif c == "check": cmd_check()
    else: print(__doc__)
