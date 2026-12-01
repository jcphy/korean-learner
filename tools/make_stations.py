#!/usr/bin/env python3
"""把首爾市開放資料的車站座標 CSV 轉成 src/js/data/seoul-stations.js（地鐵、景點地圖用）。

資料來源：서울 열린데이터광장（data.seoul.go.kr）搜尋「서울시 역사마스터 정보」，下載 CSV，
         放到 tools/geo-src/stations.csv。授權：공공누리 第 1 類（標示出處）⚠ 下載時請在資料頁再確認。
需要的欄位（名稱有點不同也找得到）：역사명（或 역명）、위도、경도；可有 호선。編碼 UTF-8 或 CP949 都可以。
用法：python3 tools/make_stations.py [CSV 路徑] [資料日期，例如 2026-11]

只取 explore.js 的 SEOUL_SEED.stations 裡有的站。同名站（多條線各一筆）取地圖上有畫的路線那幾筆的平均；
例如신촌只取 2號線，不取京義中央線的另一個신촌站。
找不到的站會列出來，那些站繼續用起步資料的近似值。
"""
import csv, json, pathlib, re, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT / "tools/geo-src/stations.csv"
DATE = sys.argv[2] if len(sys.argv) > 2 else ""
OUT = ROOT / "src/js/data/seoul-stations.js"

# 起步資料裡的站名（SEOUL_SEED.stations 的鍵）
js = (ROOT / "src/js/app/explore.js").read_text(encoding="utf8")
block = js[js.index("stations:"):js.index("geo:")]
WANT = re.findall(r'"([^"]+)":\s*\[', block)
# 起步資料畫的路線名稱（1호선、공항철도…）：同名站有好幾條線時，只取這些路線的那幾筆
LINES = re.findall(r'\{id:"[^"]+", ko:"([^"]+)"', js)

norm = lambda n: re.sub(r"\(.*?\)|（.*?）|\s", "", n).removesuffix("역") or n


def read_rows(p):
    raw = p.read_bytes()
    for enc in ("utf-8-sig", "cp949"):
        try: return list(csv.DictReader(raw.decode(enc).splitlines()))
        except UnicodeDecodeError: pass
    sys.exit("CSV 編碼不是 UTF-8 也不是 CP949")


def col(row, *keys):
    for k in row:
        if any(x in k for x in keys): return k
    return None


def main():
    if not SRC.exists(): sys.exit(f"找不到 {SRC}（下載方式見本檔開頭）")
    rows = read_rows(SRC)
    kn, ka, ko = col(rows[0], "역사명", "역명", "전철역명"), col(rows[0], "위도", "lat", "LAT"), col(rows[0], "경도", "lon", "LOT", "LNG")
    if not (kn and ka and ko): sys.exit(f"找不到站名／緯度／經度欄位，現有欄位：{list(rows[0])}")
    acc = {}
    for r in rows:
        try: lat, lon = float(r[ka]), float(r[ko])
        except ValueError: continue
        if not (37.0 < lat < 38.2 and 126.3 < lon < 127.8): continue
        line = r.get(col(r, "호선") or "", "") or ""
        acc.setdefault(norm(r[kn]), []).append((lat, lon, any(line.startswith(l) for l in LINES)))
    geo, miss = {}, []
    for st in WANT:
        pts = acc.get(norm(st))
        if pts and any(p[2] for p in pts): pts = [p for p in pts if p[2]]
        if pts: geo[st] = [round(sum(p[0] for p in pts) / len(pts), 5), round(sum(p[1] for p in pts) / len(pts), 5)]
        else: miss.append(st)
    src = "首爾市開放資料「서울시 역사마스터 정보」（공공누리 第 1 類）" + (f"，{DATE} 下載" if DATE else "")
    OUT.write_text("// 由 tools/make_stations.py 產生，不要手改。\n"
                   f"const SEOUL_STATIONS = {json.dumps({'src': src, 'geo': geo}, ensure_ascii=False)};\n", encoding="utf8")
    print(f"{OUT.relative_to(ROOT)}：{len(geo)}/{len(WANT)} 站有座標")
    if miss: print("沒對到（繼續用近似值）：", "、".join(miss))


main()
