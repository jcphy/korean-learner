#!/usr/bin/env python3
"""把行政動邊界 GeoJSON 轉成韓國地圖用的 src/js/data/korea-geo.js（格式同泰文版 PROV_GEO：{名稱:{d,c,b}}）。

資料來源（下載後放在 tools/geo-src/，不進 git，約 35 MB）：
  vuski/admdongkor 的 ver20261001/HangJeongDong_ver20261001.geojson
  https://github.com/vuski/admdongkor
  原始資料：統計廳 SGIS 行政洞邊界（공공누리 第 1 類，標示出處）；admdongkor 加工部分 CC BY 4.0。

需要：Python 3、Node.js（用 npx 執行 mapshaper，MPL-2.0）。
用法：python3 tools/make_geo.py [GeoJSON 路徑]

步驟：依市道代碼合併（dissolve）→ 去掉 2 km² 以下小島 → 拓樸簡化保留 2% → 等距圓柱投影
      （W/H 乘 cos(中緯度) 修正）→ 座標取小數 1 位，輸出絕對 M/L path。
行政區依資料版本的最新安排：2026-07-01 光州廣域市與全羅南道合併為「전남광주통합특별시」（代碼 12），共 16 個一級行政區。
"""
import json, math, pathlib, subprocess, sys, tempfile

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT / "tools/geo-src/HangJeongDong_ver20261001.geojson"
OUT = ROOT / "src/js/data/korea-geo.js"
VERSION = "admdongkor ver20261001"

BBOX = [124.55, 33.1, 131.95, 38.65]            # 西經、南緯、東經、北緯（含白翎島、濟州、鬱陵島、獨島）
PHI_M = (BBOX[1] + BBOX[3]) / 2
W = 700
H = round(W * (BBOX[3] - BBOX[1]) / ((BBOX[2] - BBOX[0]) * math.cos(math.radians(PHI_M))))
DOKDO = (37.2414, 131.8648)
# 標籤點手動調整（緯度, 經度）：京畿道把首爾包在中間，自動找的點會壓到首爾的名稱，移到利川一帶
LABEL_FIX = {"경기도": (37.25, 127.42)}                      # 獨島面積約 0.19 km²，簡化時會被去掉，另外畫一個點

NAMES = {"11": "서울특별시", "26": "부산광역시", "27": "대구광역시", "28": "인천광역시",
         "30": "대전광역시", "31": "울산광역시", "36": "세종특별자치시", "41": "경기도", "51": "강원특별자치도",
         "43": "충청북도", "44": "충청남도", "52": "전북특별자치도", "12": "전남광주통합특별시", "47": "경상북도",
         "48": "경상남도", "50": "제주특별자치도"}


def proj(lon, lat):
    return ((lon - BBOX[0]) * W / (BBOX[2] - BBOX[0]), (BBOX[3] - lat) * H / (BBOX[3] - BBOX[1]))


def label_point(rings):
    """最大那塊多邊形內、離邊界最遠的點（凹形或中間有洞的京畿道也不會落到外面）。"""
    def area(r): return abs(sum(r[i][0] * r[i - 1][1] - r[i - 1][0] * r[i][1] for i in range(len(r)))) / 2
    def inside(x, y):
        c = False
        for r in rings:
            for i in range(len(r)):
                (x1, y1), (x2, y2) = r[i - 1], r[i]
                if (y1 > y) != (y2 > y) and x < (x2 - x1) * (y - y1) / (y2 - y1) + x1: c = not c
        return c
    def dist(x, y):
        m = 1e9
        for r in rings:
            for i in range(len(r)):
                (x1, y1), (x2, y2) = r[i - 1], r[i]
                dx, dy = x2 - x1, y2 - y1; L = dx * dx + dy * dy
                t = 0 if L == 0 else max(0, min(1, ((x - x1) * dx + (y - y1) * dy) / L))
                m = min(m, math.hypot(x - x1 - t * dx, y - y1 - t * dy))
        return m
    big = max(rings, key=area)
    xs, ys = [p[0] for p in big], [p[1] for p in big]
    best, bd, N = None, -1, 40
    for i in range(N + 1):
        for j in range(N + 1):
            x = min(xs) + (max(xs) - min(xs)) * i / N; y = min(ys) + (max(ys) - min(ys)) * j / N
            if inside(x, y):
                d = dist(x, y)
                if d > bd: best, bd = (x, y), d
    return best


def main():
    if not SRC.exists():
        sys.exit(f"找不到 {SRC}\n請下載 https://raw.githubusercontent.com/vuski/admdongkor/master/ver20261001/HangJeongDong_ver20261001.geojson 放到 tools/geo-src/")
    with tempfile.TemporaryDirectory() as td:
        tmp = pathlib.Path(td) / "sido.json"
        subprocess.run(["npx", "--yes", "mapshaper@0.6.121", "-i", str(SRC),
                        "-dissolve", "sido", "copy-fields=sidonm",
                        "-filter-islands", "min-area=2km2", "remove-empty",
                        "-simplify", "2%", "keep-shapes",
                        "-o", str(tmp), "format=geojson", "precision=0.00001"], check=True)
        feats = json.loads(tmp.read_text(encoding="utf8"))["features"]
    prov, nv = {}, 0
    for f in feats:
        g = f["properties"]["sido"]; geom = f["geometry"]
        polys = geom["coordinates"] if geom["type"] == "MultiPolygon" else [geom["coordinates"]]
        rings = [[tuple(round(v, 1) for v in proj(*pt)) for pt in ring[:-1]] for poly in polys for ring in poly]
        rings = [r for r in rings if len(r) >= 3]
        nv += sum(len(r) for r in rings)
        d = "".join("M" + "L".join(f"{x:g} {y:g}" for x, y in r) + "Z" for r in rings)
        xs = [p[0] for r in rings for p in r]; ys = [p[1] for r in rings for p in r]
        c = proj(LABEL_FIX[NAMES[g]][1], LABEL_FIX[NAMES[g]][0]) if NAMES[g] in LABEL_FIX else label_point(rings)
        prov[NAMES[g]] = {"d": d, "c": [round(c[0], 1), round(c[1], 1)],
                          "b": [min(xs), min(ys), max(xs), max(ys)]}
    if len(prov) != len(NAMES): sys.exit(f"應該有 {len(NAMES)} 塊，實際 {len(prov)}：{sorted(prov)}（資料的市道代碼變了？請更新 NAMES）")
    for f in feats:   # 名稱要跟資料一致，改制時才會發現
        if f["properties"].get("sidonm") and f["properties"]["sidonm"] != NAMES[f["properties"]["sido"]]:
            sys.exit(f"名稱不一致：{f['properties']['sido']} 資料是 {f['properties']['sidonm']}，NAMES 是 {NAMES[f['properties']['sido']]}")
    dk = [round(v, 1) for v in proj(DOKDO[1], DOKDO[0])]
    meta = {"W": W, "H": H, "bbox": BBOX, "src": VERSION, "dokdo": dk}
    js = ("// 由 tools/make_geo.py 產生，不要手改。\n"
          "// 邊界：統計廳 SGIS 行政洞邊界（공공누리 第 1 類）經 vuski/admdongkor 加工（CC BY 4.0），"
          f"{VERSION}；mapshaper 簡化。\n"
          f"const KOREA_GEO = {json.dumps(meta, ensure_ascii=False)};\n"
          f"KOREA_GEO.prov = {json.dumps(prov, ensure_ascii=False, separators=(',', ':'))};\n")
    OUT.write_text(js, encoding="utf8")
    print(f"{OUT.relative_to(ROOT)}：{len(js.encode()):,} bytes，{len(prov)} 塊，{nv:,} 個頂點，W={W} H={H}")


main()
