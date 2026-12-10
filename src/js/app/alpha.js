/* ===== 字母頁（韓文版）：子音／母音／收尾音／發音規則／測驗 ＋ 觸控描寫練習 =====
   描寫板：泰文版用字型畫底圖再細線化求筆順；韓文字母筆畫幾乎都是直線，這裡改成直接用 STROKES（每個字母幾筆、每筆的折線）
   畫出「課本式」的底圖、筆順箭頭與起筆編號，計分也用同一份資料，不依賴字型。
   字母測驗（附錄 C）：聽音選字、看字選音、聽音默寫（自己判定，見附錄 A）、發音規則推導。 */
const ALPHA = (function(){
  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  const TYPE = {p:{zh:"平音", c:"#4f8fbf", bg:"#eef5fb"}, t:{zh:"硬音", c:"#c0504d", bg:"#fbefee"}, a:{zh:"送氣音", c:"#d08a2c", bg:"#fcf4e8"}, o:{zh:"其他", c:"#5a9a6e", bg:"#eef7f0"}};
  let tab = "cons", filter = "all";
  try{ const s = JSON.parse(localStorage.getItem("alpha.prefs") || "{}"); if(["cons","vow","final","rule","quiz"].includes(s.tab)) tab = s.tab; }catch(e){}
  const save = () => { try{ localStorage.setItem("alpha.prefs", JSON.stringify({tab})); }catch(e){} };
  const sayV = v => v[1];   // 母音單獨唸時加 ㅇ（아、야…），語音引擎才唸得出來
  const isDark = () => document.documentElement.dataset.theme === "dark";

  /* ---------- 筆順資料 ----------
     座標是格子的比例（0–1，左上為原點）；每個字母是「幾筆」，每筆是一條折線，第一個點是起筆處。
     筆順依國立國語院的一般寫法：由上到下、由左到右；ㅇ 從上方起筆逆時針一圈。
     ⚠️ 待審核（附錄 C.3）：筆畫數與筆順請「審核」確認；寫法流派不同時可能有差。 */
  const ring = (cx, cy, r, ry) => { const p = []; for(let i = 0; i <= 28; i++){ const a = -Math.PI / 2 - i / 28 * Math.PI * 2; p.push([+(cx + r * Math.cos(a)).toFixed(3), +(cy + (ry || r) * Math.sin(a)).toFixed(3)]); } return p; };
  const mv = (strokes, dx, dy, s) => strokes.map(st => st.map(p => [+(p[0] * (s || 1) + dx).toFixed(3), +(p[1] * (s || 1) + dy).toFixed(3)]));
  const K = {
    "ㄱ":[[[.26,.26],[.72,.26],[.7,.78]]],
    "ㄴ":[[[.3,.22],[.3,.74],[.76,.74]]],
    "ㄷ":[[[.28,.26],[.74,.26]],[[.28,.26],[.28,.74],[.76,.74]]],
    "ㄹ":[[[.28,.2],[.72,.2],[.72,.47]],[[.28,.47],[.72,.47]],[[.28,.47],[.28,.79],[.76,.79]]],
    "ㅁ":[[[.28,.25],[.28,.76]],[[.28,.25],[.72,.25],[.72,.76]],[[.28,.76],[.72,.76]]],
    "ㅂ":[[[.29,.2],[.29,.8]],[[.71,.2],[.71,.8]],[[.29,.5],[.71,.5]],[[.29,.8],[.71,.8]]],
    "ㅅ":[[[.5,.2],[.44,.5],[.22,.8]],[[.47,.45],[.78,.8]]],
    "ㅇ":[ring(.5, .5, .27)],
    "ㅈ":[[[.25,.24],[.73,.24],[.48,.52],[.22,.8]],[[.5,.5],[.78,.8]]],
    "ㅊ":[[[.45,.11],[.55,.2]],[[.25,.31],[.73,.31],[.49,.56],[.22,.82]],[[.51,.54],[.78,.82]]],
    "ㅋ":[[[.26,.24],[.72,.24],[.7,.8]],[[.26,.5],[.71,.5]]],
    "ㅌ":[[[.28,.22],[.74,.22]],[[.28,.48],[.72,.48]],[[.28,.22],[.28,.78],[.76,.78]]],
    "ㅍ":[[[.22,.24],[.78,.24]],[[.38,.24],[.4,.76]],[[.62,.24],[.6,.76]],[[.18,.76],[.82,.76]]],
    "ㅎ":[[[.45,.1],[.55,.2]],[[.24,.3],[.76,.3]],ring(.5, .6, .19)]
  };
  // 雙子音：兩個平音並排（縮小）
  const twin = k => mv(K[k], -.02, .08, .5).concat(mv(K[k], .45, .08, .5));
  K["ㄲ"] = twin("ㄱ"); K["ㄸ"] = twin("ㄷ"); K["ㅃ"] = twin("ㅂ"); K["ㅆ"] = twin("ㅅ"); K["ㅉ"] = twin("ㅈ");
  const V = {
    "ㅏ":[[[.42,.14],[.42,.86]],[[.42,.5],[.66,.5]]],
    "ㅑ":[[[.42,.14],[.42,.86]],[[.42,.4],[.66,.4]],[[.42,.6],[.66,.6]]],
    "ㅓ":[[[.34,.5],[.58,.5]],[[.58,.14],[.58,.86]]],
    "ㅕ":[[[.34,.4],[.58,.4]],[[.34,.6],[.58,.6]],[[.58,.14],[.58,.86]]],
    "ㅗ":[[[.5,.34],[.5,.6]],[[.16,.6],[.84,.6]]],
    "ㅛ":[[[.4,.34],[.4,.6]],[[.6,.34],[.6,.6]],[[.16,.6],[.84,.6]]],
    "ㅜ":[[[.16,.4],[.84,.4]],[[.5,.4],[.5,.68]]],
    "ㅠ":[[[.16,.4],[.84,.4]],[[.4,.4],[.4,.68]],[[.6,.4],[.6,.68]]],
    "ㅡ":[[[.16,.5],[.84,.5]]],
    "ㅣ":[[[.5,.14],[.5,.86]]],
    "ㅐ":[[[.34,.14],[.34,.86]],[[.34,.5],[.52,.5]],[[.64,.14],[.64,.86]]],
    "ㅒ":[[[.34,.14],[.34,.86]],[[.34,.4],[.52,.4]],[[.34,.6],[.52,.6]],[[.64,.14],[.64,.86]]],
    "ㅔ":[[[.26,.5],[.46,.5]],[[.46,.14],[.46,.86]],[[.68,.14],[.68,.86]]],
    "ㅖ":[[[.26,.4],[.46,.4]],[[.26,.6],[.46,.6]],[[.46,.14],[.46,.86]],[[.68,.14],[.68,.86]]],
    "ㅘ":[[[.32,.42],[.32,.62]],[[.1,.62],[.56,.62]],[[.68,.12],[.68,.88]],[[.68,.48],[.86,.48]]],
    "ㅙ":[[[.26,.42],[.26,.62]],[[.06,.62],[.48,.62]],[[.58,.12],[.58,.88]],[[.58,.48],[.72,.48]],[[.82,.12],[.82,.88]]],
    "ㅚ":[[[.36,.42],[.36,.62]],[[.12,.62],[.6,.62]],[[.74,.12],[.74,.88]]],
    "ㅝ":[[[.08,.4],[.54,.4]],[[.3,.4],[.3,.7]],[[.5,.56],[.7,.56]],[[.7,.12],[.7,.88]]],
    "ㅞ":[[[.04,.4],[.44,.4]],[[.24,.4],[.24,.7]],[[.42,.56],[.58,.56]],[[.58,.12],[.58,.88]],[[.82,.12],[.82,.88]]],
    "ㅟ":[[[.1,.4],[.58,.4]],[[.34,.4],[.34,.7]],[[.72,.12],[.72,.88]]],
    "ㅢ":[[[.1,.56],[.6,.56]],[[.74,.12],[.74,.88]]]
  };
  const STROKES = Object.assign({}, K, V);
  const strokesOf = g => STROKES[g] || null;
  const nStrokes = g => (STROKES[g] || []).length;
  const PEN = .075;   // 底圖筆畫粗細（佔格子寬）

  function drawGlyph(x, g, sz, color, w){
    const st = strokesOf(g); if(!st) return;
    x.save(); x.strokeStyle = color; x.lineCap = "round"; x.lineJoin = "round"; x.lineWidth = sz * (w || PEN);
    st.forEach(s => { x.beginPath(); s.forEach((p, i) => i ? x.lineTo(p[0] * sz, p[1] * sz) : x.moveTo(p[0] * sz, p[1] * sz)); x.stroke(); });
    x.restore();
  }
  // 筆順：虛線中線＋沿路徑等距的箭頭＋起筆圓點（兩筆以上加編號）
  function drawArrows(x, g, sz, alpha){
    const st = strokesOf(g); if(!st) return;
    const col = "#8a8a8a", lw = Math.max(1.5, sz * 0.009), ah = sz * 0.02, STEP = sz * 0.16;
    x.save(); x.globalAlpha = alpha;
    st.forEach(s => {
      const pts = s.map(p => [p[0] * sz, p[1] * sz]);
      x.strokeStyle = col; x.lineWidth = lw; x.lineCap = "round"; x.setLineDash([lw * 3, lw * 3]);
      x.beginPath(); pts.forEach((p, i) => i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1])); x.stroke(); x.setLineDash([]);
      const seg = [0]; for(let i = 1; i < pts.length; i++) seg.push(seg[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
      const total = seg[seg.length - 1], n = Math.max(1, Math.round(total / STEP)), gap = total / n;
      const at = d => { let k = 1; while(k < seg.length - 1 && seg[k] < d) k++; const a = pts[k - 1], b = pts[k], L = seg[k] - seg[k - 1] || 1, f = Math.min(1, Math.max(0, (d - seg[k - 1]) / L));
        return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, Math.atan2(b[1] - a[1], b[0] - a[0])]; };
      x.fillStyle = col;
      for(let k = 1; k <= n; k++){ let [px, py, ang] = at(gap * k);
        if(k === n){ px -= Math.cos(ang) * ah * 0.7; py -= Math.sin(ang) * ah * 0.7; }
        x.beginPath(); x.moveTo(px + Math.cos(ang) * ah, py + Math.sin(ang) * ah);
        x.lineTo(px + Math.cos(ang + 2.4) * ah, py + Math.sin(ang + 2.4) * ah); x.lineTo(px + Math.cos(ang - 2.4) * ah, py + Math.sin(ang - 2.4) * ah); x.closePath(); x.fill(); }
    });
    x.globalAlpha = Math.min(1, alpha + 0.45);
    const RED = "#9b1c1c", r = Math.max(sz * 0.03, 7);
    const along = (s, d) => { let acc = 0; for(let i = 1; i < s.length; i++){ const L = Math.hypot(s[i][0] - s[i - 1][0], s[i][1] - s[i - 1][1]); if(acc + L >= d){ const f = (d - acc) / L; return [s[i - 1][0] + (s[i][0] - s[i - 1][0]) * f, s[i - 1][1] + (s[i][1] - s[i - 1][1]) * f]; } acc += L; } return s[s.length - 1]; };
    const placed = [];
    st.forEach((s, i) => { let p = s[0];
      if(placed.some(q => Math.hypot(q[0] - p[0], q[1] - p[1]) < .06)) p = along(s, .09);   // 和前一筆同一個起點（ㄷ ㄹ ㅁ ㅌ）：編號往筆畫裡挪一點，才不會疊在一起
      placed.push(p); const sx = p[0] * sz, sy = p[1] * sz;
      x.fillStyle = RED; x.beginPath(); x.arc(sx, sy, st.length > 1 ? r : r * 0.6, 0, Math.PI * 2); x.fill();
      if(st.length > 1){ x.fillStyle = "#fff"; x.font = `700 ${r * 1.3}px sans-serif`; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(String(i + 1), sx, sy + r * 0.06); } });
    x.restore();
  }
  // 底圖（描寫用、測驗寫錯後重寫用）：淡色字形＋筆順
  function renderGuide(g, sz, ratio, dark){
    const c = document.createElement("canvas"); c.width = c.height = Math.round(sz * ratio);
    const x = c.getContext("2d"); x.setTransform(ratio, 0, 0, ratio, 0, 0);
    drawGlyph(x, g, sz, dark ? "#4e4641" : "#e4dccf"); drawArrows(x, g, sz, dark ? .7 : .45);
    return c;
  }
  // 筆畫比對：每一筆的起點要靠近標準那一筆的起點、終點靠近終點（方向寫反或順序不對都會抓到）
  function strokeCheck(g, user){   // user：[[x,y] 0–1]…
    const st = strokesOf(g) || [], need = st.length, got = user.length;
    if(got !== need) return {ok:false, msg:`寫了 ${got} 筆，標準是 ${need} 筆`};
    const T = .2;
    for(let i = 0; i < need; i++){
      const s = st[i], u = user[i], a = s[0], b = s[s.length - 1], ua = u[0], ub = u[u.length - 1];
      const closed = Math.hypot(a[0] - b[0], a[1] - b[1]) < .05;   // ㅇ 這種一圈的筆畫只看起點
      if(Math.hypot(ua[0] - a[0], ua[1] - a[1]) > T || (!closed && Math.hypot(ub[0] - b[0], ub[1] - b[1]) > T))
        return {ok:false, msg:`第 ${i + 1} 筆的位置、方向或順序不對`};
    }
    return {ok:true, msg:`筆順正確（${need} 筆）`};
  }

  /* ---------- 描寫練習板（字母詳細頁） ---------- */
  const PAD = (function(){
    let ch = "", strokes = [], cur = null, mode = "trace", peek = false, showStart = true, size = 0, dpr = 1, mask = null, locked = false;
    const G = 96;
    const el = id => document.getElementById(id);
    function buildMask(){
      const c = document.createElement("canvas"); c.width = c.height = G;
      const x = c.getContext("2d"); drawGlyph(x, ch, G, "#000");
      const d = x.getImageData(0, 0, G, G).data; mask = new Uint8Array(G * G);
      for(let i = 0; i < G * G; i++) mask[i] = d[i * 4 + 3] > 90 ? 1 : 0;
    }
    function drawGuide(){
      const c = el("padGuide"); if(!c) return; const x = c.getContext("2d");
      x.setTransform(dpr, 0, 0, dpr, 0, 0); x.clearRect(0, 0, size, size);
      x.strokeStyle = isDark() ? "#4a423b" : "#eadfce"; x.lineWidth = 1; x.setLineDash([4, 5]);
      [[size / 2, 0, size / 2, size], [0, size / 2, size, size / 2]].forEach(([a, b, cc, d]) => { x.beginPath(); x.moveTo(a, b); x.lineTo(cc, d); x.stroke(); });
      x.setLineDash([]);
      const show = mode === "trace" || peek;
      if(show) drawGlyph(x, ch, size, peek && mode === "free" ? "rgba(192,57,43,.28)" : (isDark() ? "#3f3833" : "#e4dccf"));
      if(show && showStart) drawArrows(x, ch, size, isDark() ? .55 : .32);
      const mini = el("padMini"); if(mini) mini.style.display = showStart && show ? "flex" : "none";
    }
    function drawInk(){
      const c = el("padInk"); if(!c) return; const x = c.getContext("2d");
      x.setTransform(dpr, 0, 0, dpr, 0, 0); x.clearRect(0, 0, size, size);
      x.strokeStyle = isDark() ? "#ece5db" : "#2b2420"; x.lineCap = "round"; x.lineJoin = "round"; x.lineWidth = Math.max(6, size * 0.035);
      strokes.concat(cur ? [cur] : []).forEach(s => { if(!s.length) return; x.beginPath(); x.moveTo(s[0][0], s[0][1]); if(s.length === 1) x.lineTo(s[0][0] + 0.1, s[0][1]); s.forEach(p => x.lineTo(p[0], p[1])); x.stroke(); });
    }
    function score(noLock){
      const box = el("padScore"); if(!box) return;
      if(!strokes.length){ box.textContent = ""; locked = false; el("pad").classList.remove("done"); return; }
      const need = nStrokes(ch) || 1;
      if(strokes.length < need){ box.textContent = ""; el("pad").classList.remove("done"); return; }   // 還沒寫完最後一筆先不評分
      const sc = G / size, ink = new Uint8Array(G * G), r = Math.max(1, Math.round(size * 0.035 * sc / 2));
      strokes.forEach(s => { for(let i = 0; i < s.length; i++){ const a = s[i], b = s[Math.min(i + 1, s.length - 1)]; const n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) * sc));
        for(let k = 0; k <= n; k++){ const px = Math.round((a[0] + (b[0] - a[0]) * k / n) * sc), py = Math.round((a[1] + (b[1] - a[1]) * k / n) * sc);
          for(let dy = -r; dy <= r; dy++) for(let dx = -r; dx <= r; dx++){ const X = px + dx, Y = py + dy; if(X >= 0 && Y >= 0 && X < G && Y < G) ink[Y * G + X] = 1; } } } });
      const near = (arr, i, rad) => { const X = i % G, Y = (i / G) | 0; for(let dy = -rad; dy <= rad; dy++) for(let dx = -rad; dx <= rad; dx++){ const x2 = X + dx, y2 = Y + dy; if(x2 >= 0 && y2 >= 0 && x2 < G && y2 < G && arr[y2 * G + x2]) return true; } return false; };
      let gT = 0, gC = 0, iT = 0, iO = 0;
      for(let i = 0; i < G * G; i++){ if(mask[i]){ gT++; if(near(ink, i, 2)) gC++; } if(ink[i]){ iT++; if(!near(mask, i, 3)) iO++; } }
      const cov = gT ? Math.round(gC / gT * 100) : 0, out = iT ? Math.round(iO / iT * 100) : 0;
      const stars = cov >= 85 && out <= 15 ? "★★★" : cov >= 65 && out <= 30 ? "★★☆" : cov >= 40 ? "★☆☆" : "☆☆☆";
      const chk = strokeCheck(ch, strokes.map(s => s.map(p => [p[0] / size, p[1] / size])));
      if(!noLock && cov >= 85 && out <= 30 && chk.ok) locked = true;
      el("pad").classList.toggle("done", locked);
      box.innerHTML = `<b>${stars}</b> 覆蓋 ${cov}%・超出 ${out}%<br><span style="color:${chk.ok ? "#2e8b4a" : "#b5472f"}">${esc(chk.msg)}</span>${locked ? `<br><span style="color:#2e8b4a">✓ 完成！要重寫請按復原或清除</span>` : ""}`;
    }
    function drawMini(){
      const c = el("padMiniC"), t = el("padMiniT"); if(!c) return;
      const m = 58; c.width = c.height = m * dpr; c.style.width = c.style.height = m + "px";
      const x = c.getContext("2d"); x.setTransform(dpr, 0, 0, dpr, 0, 0); x.clearRect(0, 0, m, m);
      drawGlyph(x, ch, m, "#8a7f74", .09); drawArrows(x, ch, m, .5);
      const n = nStrokes(ch);
      t.innerHTML = n > 1 ? `共 <b>${n}</b> 筆<br>依<b style="color:#9b1c1c">紅圈</b>的數字順序寫` : `一筆寫完<br>從<b style="color:#9b1c1c">紅點</b>起筆`;
    }
    function resize(){
      const wrap = el("pad"); if(!wrap) return;
      size = Math.round(wrap.getBoundingClientRect().width); dpr = window.devicePixelRatio || 1;
      if(!size) return;
      ["padGuide", "padInk"].forEach(id => { const c = el(id); c.width = size * dpr; c.height = size * dpr; c.style.width = c.style.height = size + "px"; });
      buildMask(); drawGuide(); drawInk(); drawMini(); score(true);
    }
    function start(g){
      ch = g; strokes = []; cur = null; peek = false; locked = false; mode = "trace";
      showStart = el("padStart") ? el("padStart").checked : true;
      const ink = el("padInk"), pt = e => { const r = ink.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
      ink.onpointerdown = e => { e.preventDefault(); if(locked || cur) return; try{ ink.setPointerCapture(e.pointerId); }catch(_){} cur = [pt(e)]; drawInk(); };
      ink.onpointermove = e => { if(!cur || locked) return; e.preventDefault(); const p = pt(e), l = cur[cur.length - 1]; if(Math.hypot(p[0] - l[0], p[1] - l[1]) > 1.2){ cur.push(p); drawInk(); } };
      ink.onpointerup = ink.onpointercancel = () => {
        if(!cur) return; const st = cur; cur = null;
        const span = k => Math.max(...st.map(p => p[k])) - Math.min(...st.map(p => p[k]));
        if(Math.max(span(0), span(1)) < size * 0.025 && nStrokes(ch) > 0){ drawInk(); return; }   // 不小心點到的一小點不算一筆
        strokes.push(st); drawInk(); score(); };
      el("padUndo").onclick = () => { locked = false; strokes.pop(); drawInk(); score(true); };
      el("padClear").onclick = () => { locked = false; strokes = []; drawInk(); score(); };
      el("padPeek").onclick = () => { peek = !peek; el("padPeek").classList.toggle("on", peek); drawGuide(); };
      el("padStart").onchange = e => { showStart = e.target.checked; drawGuide(); };
      el("padMode").onclick = e => { const b = e.target.closest("button"); if(!b || b.dataset.m === mode) return; mode = b.dataset.m; peek = false; el("padPeek").classList.remove("on"); strokes = []; cur = null; locked = false; drawInk(); score();
        el("padMode").querySelectorAll("button").forEach(x => x.classList.toggle("active", x === b)); drawGuide(); };
      requestAnimationFrame(resize);
      window.addEventListener("resize", resize);
    }
    function stop(){ window.removeEventListener("resize", resize); }
    return {start, stop, _state: () => ({ch, strokes: strokes.length, size, locked})};
  })();
  const padHTML = g => `<div class="al-pad-wrap">
      <div class="al-pad-bar">
        <div class="mode-toggle" id="padMode"><button data-m="trace" class="active">描寫</button><button data-m="free">默寫</button></div>
        <label class="ph-check"><input type="checkbox" id="padStart" checked> 筆順提示</label>
      </div>
      <div class="al-pad" id="pad"><canvas id="padGuide"></canvas><canvas id="padInk" aria-label="描寫區：用手指照著淡色的字寫"></canvas><div class="al-mini" id="padMini"><canvas id="padMiniC"></canvas><span id="padMiniT"></span></div><div class="al-pad-score" id="padScore" role="status"></div>
        <div class="al-pad-act">
          <button class="icon-btn" id="padUndo">↶ 復原</button>
          <button class="icon-btn" id="padClear">清除</button>
          <button class="icon-btn" id="padPeek">對照</button>
        </div></div>
      <div class="al-sub">用手指（或滑鼠）照著淡色的字描寫，寫完最後一筆會評分並檢查筆順；切到「默寫」會把字藏起來，寫完按「對照」比較。<br>原則：<b>由上到下、由左到右</b>；ㅇ 從上方起筆，逆時針畫一圈。${nStrokes(g) ? `「${esc(g)}」共 ${nStrokes(g)} 筆。` : ""}</div>
    </div>`;

  /* ---------- 詳細頁（可左右切換） ---------- */
  let nav = {list: [], i: 0, kind: "c"};
  const navHead = () => `<div class="al-navrow"><button class="al-nav-b" data-nav="-1" aria-label="上一個">‹</button>`;
  const navTail = () => `<button class="al-nav-b" data-nav="1" aria-label="下一個">›</button></div><div class="al-navcount">${nav.i + 1} / ${nav.list.length}</div>`;
  function go(d){
    const n = nav.list.length; if(!n) return; const k = nav.list[(nav.i + d + n) % n];
    PAD.stop();
    if(nav.kind === "c"){ consDetail(k); speak(CONSONANTS.find(x => x[0] === k)[1]); }
    else { vowDetail(k); speak(sayV(VOWELS[+k])); }
  }
  function openSheet(html){ $("alSheetBody").innerHTML = html; $("alSheetBody").scrollTop = 0; $("alSheet").classList.add("open"); document.body.classList.add("al-lock"); }
  function closeSheet(){ $("alSheet").classList.remove("open"); document.body.classList.remove("al-lock"); PAD.stop(); }
  const exBox = (ko, ro, zh, pr) => `<div class="al-ex"><div><div class="al-ex-th">${esc(ko)}${pr ? ` <small>${esc(pr)}</small>` : ""}</div><div class="al-ex-ro">${esc(ro)}</div><div class="al-sub">${esc(zh)}</div></div><button class="al-say sm" data-say="${esc(ko)}" aria-label="唸例字">🔊</button></div>`;

  function consDetail(ch){
    const c = CONSONANTS.find(x => x[0] === ch); if(!c) return; const k = TYPE[c[3]];
    const list = CONSONANTS.filter(x => filter === "all" || x[3] === filter).map(x => x[0]);
    nav = {kind: "c", list: list.includes(ch) ? list : CONSONANTS.map(x => x[0])}; nav.i = nav.list.indexOf(ch);
    openSheet(`${navHead()}<div class="al-d-head" style="--cc:${k.c};--cb:${k.bg}"><div class="al-d-ch">${c[0]}</div>
      <div class="al-d-info"><div class="al-d-name">${esc(c[1])}</div><div class="al-d-ro">${esc(c[2])}</div>
      <button class="icon-btn" data-say="${esc(c[1])}">🔊 唸名稱</button></div></div>${navTail()}
      <div class="al-d-rows"><div><span>類型</span><b style="color:${k.c}">${k.zh}</b></div><div><span>開頭音</span><b>${esc(c[4])}</b></div><div><span>收尾音</span><b>${esc(c[5])}</b></div></div>
      ${exBox(c[6], c[7], c[8])}${c[9] ? `<div class="ph-note">💡 ${esc(c[9])}</div>` : ""}${padHTML(c[0])}`);
    PAD.start(c[0]);
  }
  function vowDetail(i){
    const v = VOWELS[+i]; if(!v) return; const basic = v[3] === "b";
    nav = {kind: "v", list: VOWELS.map((_, j) => j), i: +i};
    openSheet(`${navHead()}<div class="al-d-head" style="--cc:${basic ? "#c99a3d" : "#7a5aa8"};--cb:#f7f1e6"><div class="al-d-ch">${esc(v[0])}</div>
      <div class="al-d-info"><div class="al-d-name">${esc(v[1])}</div><div class="al-d-ro">${esc(v[2])}</div><div class="al-d-mean">${basic ? "基本母音" : "複合母音"}</div>
      <button class="icon-btn" data-say="${esc(sayV(v))}">🔊 唸母音</button></div></div>${navTail()}
      ${exBox(v[4], v[5], v[6])}<div class="ph-note">💡 母音不能單獨寫，前面要加子音；沒有子音時用不發音的 ㅇ（例：${esc(v[1])}）。${v[7] ? esc(v[7]) : ""}</div>${padHTML(v[0])}`);
    PAD.start(v[0]);
  }

  /* ---------- 列表 ---------- */
  function render(){
    document.querySelectorAll("#alTabs button").forEach(b => b.classList.toggle("active", b.dataset.t === tab));
    if(tab !== "quiz"){ AQ.G = null; document.body.classList.remove("qz-full"); }
    const fl = $("alFilters"); fl.style.display = tab === "cons" ? "" : "none";
    fl.innerHTML = [["all","全部"], ...Object.keys(TYPE).map(k => [k, TYPE[k].zh])].map(([k, t]) => `<button class="cat-btn${k === filter ? " active" : ""}" data-c="${k}">${t}</button>`).join("");
    const body = $("alBody");
    if(tab === "cons"){
      const list = CONSONANTS.filter(c => filter === "all" || c[3] === filter);
      body.innerHTML = `<div class="al-legend">${Object.keys(TYPE).map(k => `<span><i style="background:${TYPE[k].c}"></i>${TYPE[k].zh}</span>`).join("")}<span class="al-hint">點字母看發音、例字與描寫練習</span></div>
        <div class="al-grid">${list.map(c => `<button class="al-tile" data-k="${esc(c[0])}" style="--cc:${TYPE[c[3]].c};--cb:${TYPE[c[3]].bg}"><span class="al-ch">${c[0]}</span><span class="al-nm">${esc(c[1])}</span><span class="al-ro">${esc(c[4])}</span></button>`).join("")}</div>`;
    } else if(tab === "vow"){
      body.innerHTML = `<div class="al-legend"><span><i style="background:#c99a3d"></i>基本母音</span><span><i style="background:#7a5aa8"></i>複合母音</span><span class="al-hint">點字母看發音、例字與描寫練習</span></div>
        <div class="al-grid vow">${VOWELS.map((v, i) => `<button class="al-tile vt ${v[3] === "b" ? "s" : "l"}" data-v="${i}"><span class="al-ch">${esc(v[0])}</span><span class="al-ro">${esc(v[2])}</span></button>`).join("")}</div>`;
    } else if(tab === "final"){
      body.innerHTML = `<div class="ph-note">收尾音（받침）寫在字的下方。寫法有很多種，但實際只唸成 7 個代表音。</div>` +
        BATCHIM.map(b => `<details class="al-rule" open><summary>代表音 [${b[0]}]　${esc(b[2])}</summary><div class="al-sub">寫成：${esc(b[1])}</div>${exBox(b[3], b[4], b[5], b[6])}</details>`).join("") +
        // 雙收尾音（겹받침）：資料 BATCHIM2 = [寫法, 唸成, 例字, 唸法, 拼音, 中文, 說明]（由「內容」提供）
        (typeof BATCHIM2 !== "undefined" && BATCHIM2.length ? `<h3 class="ph-h">雙收尾音（겹받침） <span>兩個子音只唸其中一個</span></h3>` +
          BATCHIM2.map(b => `<details class="al-rule"><summary><span lang="ko">${esc(b[0])}</span> → [${esc(b[1])}]　<span lang="ko">${esc(b[2])}</span></summary>${exBox(b[2], b[4], b[5], b[3])}${b[6] ? `<div class="ph-note">💡 ${esc(b[6])}</div>` : ""}</details>`).join("") : "");
    } else if(tab === "rule"){
      body.innerHTML = `<div class="ph-note">韓語沒有聲調，難的是「寫法和唸法不一樣」。下面是最常見的規則，方括號是實際唸法。想考考自己，到「測驗」選「發音規則」。</div>` +
        SOUND_RULES.map((r, i) => `<details class="al-rule"${i < 2 ? " open" : ""}><summary>${esc(r[0])}（${esc(r[1])}）</summary><div class="al-sub">${esc(r[2])}</div>${r[3].map(x => exBox(x[0], x[2], x[3], x[1])).join("")}</details>`).join("");
    } else if(tab === "quiz"){
      aqRender();
    }
  }

  /* ================= 字母測驗（附錄 C） ================= */
  const AQ_CATS = [
    ["c","子音（全部）", c => true],
    ["cb","基本子音", c => !["ㄲ","ㄸ","ㅃ","ㅆ","ㅉ"].includes(c[0])],
    ["ct","雙子音（硬音）", c => c[3] === "t"],
    ["ca","送氣音", c => c[3] === "a"],
    ["v","母音（全部）", v => true],
    ["vb","基本母音", v => v[3] === "b"],
    ["vc","複合母音", v => v[3] === "c"]
  ];
  const AQ_MODES = [["listen","聽音選字"],["see","看字選音"],["write","聽音默寫"],["rule","發音規則"]];
  const AQ = {cat:"c", mode:"listen", rcat:"all", G:null};
  try{ const p = JSON.parse(localStorage.getItem("alpha.quiz") || "{}");
    if(AQ_CATS.some(c => c[0] === p.cat)) AQ.cat = p.cat; if(AQ_MODES.some(m => m[0] === p.mode)) AQ.mode = p.mode; if(p.rcat) AQ.rcat = p.rcat; }catch(e){}
  const aqSave = () => { try{ localStorage.setItem("alpha.quiz", JSON.stringify({cat:AQ.cat, mode:AQ.mode, rcat:AQ.rcat})); }catch(e){} };
  const aqShuf = a => { a = a.slice(); for(let i = a.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const isVowCat = c => c.charAt(0) === "v";
  const consItem = c => ({g:c[0], say:c[1], name:c[1], ro:c[2], snd:c[4], key:c[0], tag:TYPE[c[3]].zh, kind:"c"});
  const vowItem = v => ({g:v[0], say:sayV(v), name:v[1], ro:v[2], snd:v[2], key:v[0], tag:v[3] === "b" ? "基本母音" : "複合母音", kind:"v"});
  function aqItems(cat){
    cat = cat || AQ.cat; const def = AQ_CATS.find(c => c[0] === cat) || AQ_CATS[0];
    return isVowCat(cat) ? VOWELS.filter(def[2]).map(vowItem) : CONSONANTS.filter(def[2]).map(consItem);
  }
  // 容易混淆的組（干擾選項優先從這裡挑）；聽起來一樣的組（聽音題不能同時出現）
  const CONF = ["ㄱㄲㅋ","ㄷㄸㅌ","ㅂㅃㅍ","ㅅㅆ","ㅈㅉㅊ","ㄴㄹ","ㅇㅎ","ㅐㅔ","ㅒㅖ","ㅓㅗ","ㅡㅜ","ㅕㅛ","ㅑㅕ","ㅚㅙㅞ","ㅘㅝ","ㅟㅢ"];
  const SAME = ["ㅐㅔ","ㅒㅖ","ㅙㅞㅚ"];
  const sameSound = (a, b) => SAME.some(s => s.includes(a) && s.includes(b));
  function aqMake(it){
    const pool = isVowCat(AQ.cat) ? VOWELS.map(vowItem) : CONSONANTS.map(consItem);
    const inRange = new Set(aqItems().map(x => x.key));
    const seen = new Set([it.key]), ds = [];
    const ok = x => !seen.has(x.key) && !(AQ.mode === "listen" && sameSound(x.g, it.g)) && !(AQ.mode === "see" && x.snd === it.snd);
    const add = list => { for(const x of aqShuf(list)){ if(ds.length >= 3) break; if(ok(x)){ seen.add(x.key); ds.push(x); } } };
    add(pool.filter(x => CONF.some(s => s.includes(x.g) && s.includes(it.g))).slice(0, 2));   // 最多兩個「長得像／聽起來像」的
    add(pool.filter(x => inRange.has(x.key)));
    add(pool);
    return {it, opts:aqShuf([it, ...ds]), done:false};
  }

  /* ---------- 發音規則推導（附錄 C.2） ----------
     題庫：之後由「內容」提供 RULE_QUIZ（格式同下），「審核」確認；還沒有時用這份內建的起步題庫。
     [寫法, 唸法, 唸法拼音, 中文, 規則代號]。⚠️ 待審核。 */
  const RULE_NAMES = {fin:["收尾音代表音","받침"], yeon:["連音","연음"], nasal:["鼻音化","비음화"], liq:["流音化","유음화"], tense:["硬音化","경음화"], asp:["送氣音化","격음화"], pal:["顎化","구개음화"], hdrop:["ㅎ 脫落","ㅎ 탈락"]};
  const RULE_WHY = {
    fin:"收尾音只唸成 7 個代表音：ㄱㄲㅋ→[ㄱ]、ㄷㅅㅆㅈㅊㅌㅎ→[ㄷ]、ㅂㅍ→[ㅂ]，ㄴㄹㅁㅇ 不變。",
    yeon:"收尾音後面接 ㅇ 開頭的字，收尾音移到下一個字的開頭去唸。",
    nasal:"[ㄱ ㄷ ㅂ] 收尾音碰到 ㄴ、ㅁ，變成 [ㅇ ㄴ ㅁ]。",
    liq:"ㄴ 和 ㄹ 相鄰時，ㄴ 變成 [ㄹ]。",
    tense:"[ㄱ ㄷ ㅂ] 收尾音後面的 ㄱ ㄷ ㅂ ㅅ ㅈ 變成硬音 [ㄲ ㄸ ㅃ ㅆ ㅉ]。",
    asp:"ㅎ 和 ㄱ ㄷ ㅂ ㅈ 相鄰，合成送氣音 [ㅋ ㅌ ㅍ ㅊ]。",
    pal:"收尾音 ㄷ、ㅌ 後面接 이，唸成 [지]、[치]。",
    hdrop:"收尾音 ㅎ（含 ㄶ ㅀ）後面接母音時，ㅎ 不發音。"
  };
  const RULE_BUILTIN = [
    ["부엌","부억","bu-eok","廚房","fin"],["옷","옫","ot","衣服","fin"],["앞","압","ap","前面","fin"],["밖","박","bak","外面","fin"],["꽃","꼳","kkot","花","fin"],["낮","낟","nat","白天","fin"],["빛","빋","bit","光","fin"],["잎","입","ip","葉子","fin"],
    ["한국어","한구거","han-gu-geo","韓語","yeon"],["음악","으막","eu-mak","音樂","yeon"],["직업","지겁","ji-geop","職業","yeon"],["발음","바름","ba-reum","發音","yeon"],["단어","다너","da-neo","單字","yeon"],["웃음","우슴","u-seum","笑","yeon"],
    ["국물","궁물","gung-mul","湯","nasal"],["합니다","함니다","ham-ni-da","做（正式）","nasal"],["작년","장년","jang-nyeon","去年","nasal"],["거짓말","거진말","geo-jin-mal","謊話","nasal"],["십만","심만","sim-man","十萬","nasal"],["한국말","한궁말","han-gung-mal","韓語","nasal"],["박물관","방물관","bang-mul-gwan","博物館","nasal"],
    ["신라","실라","sil-la","新羅","liq"],["설날","설랄","seol-lal","春節","liq"],["연락","열락","yeol-lak","聯絡","liq"],["편리","펼리","pyeol-li","便利","liq"],["난로","날로","nal-lo","暖爐","liq"],["물난리","물랄리","mul-lal-li","水災","liq"],
    ["학교","학꾜","hak-kkyo","學校","tense"],["식당","식땅","sik-ttang","餐廳","tense"],["학생","학쌩","hak-ssaeng","學生","tense"],["국밥","국빱","guk-ppap","湯飯","tense"],["잡지","잡찌","jap-jji","雜誌","tense"],["책상","책쌍","chaek-ssang","書桌","tense"],["약국","약꾹","yak-kkuk","藥局","tense"],
    ["좋다","조타","jo-ta","好","asp"],["축하","추카","chu-ka","祝賀","asp"],["입학","이팍","i-pak","入學","asp"],["많다","만타","man-ta","多","asp"],["백화점","배콰점","bae-kwa-jeom","百貨公司","asp"],["급행","그팽","geu-paeng","急行","asp"],
    ["같이","가치","ga-chi","一起","pal"],["굳이","구지","gu-ji","硬要","pal"],["해돋이","해도지","hae-do-ji","日出","pal"],["맏이","마지","ma-ji","老大","pal"],["붙이다","부치다","bu-chi-da","貼","pal"],
    ["좋아요","조아요","jo-a-yo","好","hdrop"],["괜찮아요","괜차나요","gwaen-cha-na-yo","沒關係","hdrop"],["많이","마니","ma-ni","很多","hdrop"],["싫어요","시러요","si-reo-yo","討厭","hdrop"],["놓아요","노아요","no-a-yo","放","hdrop"]
  ];
  const ruleBank = () => (typeof RULE_QUIZ !== "undefined" && RULE_QUIZ.length) ? RULE_QUIZ : RULE_BUILTIN;
  /* 干擾選項：把正確唸法裡「和寫法不同的那幾個位置」換成同一族的其他音，再加上照字面唸的寫法本身 */
  const H0 = 0xAC00, CH = "ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ", JU = "ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ", JO = ["","ㄱ","ㄲ","ㄳ","ㄴ","ㄵ","ㄶ","ㄷ","ㄹ","ㄺ","ㄻ","ㄼ","ㄽ","ㄾ","ㄿ","ㅀ","ㅁ","ㅂ","ㅄ","ㅅ","ㅆ","ㅇ","ㅈ","ㅊ","ㅋ","ㅌ","ㅍ","ㅎ"];
  const dec = s => { const c = s.charCodeAt(0) - H0; return c < 0 || c > 11171 ? null : [Math.floor(c / 588), Math.floor(c % 588 / 28), c % 28]; };
  const enc = (a, b, c) => String.fromCharCode(H0 + a * 588 + b * 28 + c);
  const FAM_CHO = ["ㄱㄲㅋ","ㄷㄸㅌ","ㅂㅃㅍ","ㅅㅆ","ㅈㅉㅊ","ㄴㄹ","ㅁㄴ"];
  const FAM_JONG = ["","ㄱ","ㄴ","ㄷ","ㄹ","ㅁ","ㅂ","ㅇ"];
  function ruleDistractors(w, pr){
    const P = [...pr], W = [...w], out = new Set();
    if(w !== pr) out.add(w);
    if(P.length === W.length){
      P.forEach((s, i) => { const a = dec(s), b = dec(W[i]); if(!a || !b) return;
        if(a[0] !== b[0]){ const f = FAM_CHO.filter(x => x.includes(CH[a[0]]) || x.includes(CH[b[0]])).join("");
          [...f].forEach(c => { const k = CH.indexOf(c); if(k >= 0 && k !== a[0]) { const q = P.slice(); q[i] = enc(k, a[1], a[2]); out.add(q.join("")); } }); }
        if(a[2] !== b[2]) FAM_JONG.forEach(c => { const k = JO.indexOf(c); if(k !== a[2]){ const q = P.slice(); q[i] = enc(a[0], a[1], k); out.add(q.join("")); } });
      });
    }
    out.delete(pr);
    const arr = [...out];
    const lit = arr.indexOf(w); const rest = aqShuf(arr.filter(x => x !== w));
    return (lit >= 0 ? [w] : []).concat(rest).slice(0, 3);
  }
  function aqRuleQs(){
    const bank = ruleBank().filter(r => AQ.rcat === "all" || r[4] === AQ.rcat);
    const pick = aqShuf(bank).slice(0, 10); while(pick.length < 10 && bank.length) pick.push(bank[Math.floor(Math.random() * bank.length)]);
    return pick.map(r => {
      const [w, pr, ro, zh, rk] = r, ds = ruleDistractors(w, pr);
      const it = {g:w, say:w, snd:"[" + pr + "]", key:"[" + pr + "]", ro, mean:zh, tag:"發音規則", rname:(RULE_NAMES[rk] || [rk])[0], why:(RULE_NAMES[rk] ? RULE_NAMES[rk][0] + "（" + RULE_NAMES[rk][1] + "）：" : "") + (RULE_WHY[rk] || "")};
      return {it, opts:aqShuf([it, ...ds.map(d => ({g:d, snd:"[" + d + "]", key:"[" + d + "]"}))]), done:false};
    });
  }

  function aqRender(){
    const body = $("alBody"), G = AQ.G;
    document.body.classList.toggle("qz-full", !!G);
    if(!G){
      const rule = AQ.mode === "rule";
      const cats = rule ? [["all","全部"], ...Object.keys(RULE_NAMES).filter(k => ruleBank().some(r => r[4] === k)).map(k => [k, RULE_NAMES[k][0]])] : AQ_CATS;
      const curCat = rule ? AQ.rcat : AQ.cat;
      const n = rule ? ruleBank().filter(r => AQ.rcat === "all" || r[4] === AQ.rcat).length : aqItems().length;
      const note = rule ? `給你一個詞的寫法，選出實際的唸法；答完會說明套用了哪條規則。都是真的詞，答完會顯示意思。這個範圍有 ${n} 個詞，每回 10 題。`
        : AQ.mode === "write" ? `聽發音，不看提示把字母寫出來；寫滿筆畫數會自動對答案，也可以隨時按「看答案」。對照之後自己判定寫對或寫錯，寫錯要照著描一次。這個範圍有 ${n} 個字母，每回 10 題。`
        : AQ.mode === "see" ? `看字母，選出它的音（子音是開頭音，母音是拼音）。這個範圍有 ${n} 個字母，每回 10 題${n < 10 ? "（不足 10 個會重複出）" : ""}。`
        : `聽字母的唸法（子音唸名稱，例如 기역），選出是哪個字母；ㅐ／ㅔ 這種聽起來一樣的不會同時出現。這個範圍有 ${n} 個字母，每回 10 題${n < 10 ? "（不足 10 個會重複出）" : ""}。`;
      body.innerHTML = `<div class="qz-card"><p class="qz-h">題型</p><div class="qz-chips aq-modes">${AQ_MODES.map(m => `<button class="qz-chip${AQ.mode === m[0] ? " on" : ""}" data-aq="mode" data-id="${m[0]}">${m[1]}</button>`).join("")}</div></div>
        <div class="qz-card"><p class="qz-h">範圍</p><div class="qz-chips">${cats.map(c => `<button class="qz-chip${curCat === c[0] ? " on" : ""}" data-aq="cat" data-id="${c[0]}">${c[1]}</button>`).join("")}</div>
          <div class="qz-note">${note}</div></div>
        <button class="qz-go" id="aqStart">開始</button>`;
      return;
    }
    if(G.i >= G.qs.length){
      const miss = G.qs.filter(q => q.bad);
      body.innerHTML = `<div class="qz-card qz-res"><div class="big">${G.score} / ${G.qs.length}</div><p>${G.score === G.qs.length ? "全對！" : G.score >= 8 ? "很不錯！" : "再練一次會更穩。"}</p>
        ${miss.length ? `<div class="qz-note" style="margin-top:8px">答錯的（點一下聽發音）：</div><div class="qz-chips" style="justify-content:center;margin:8px 0">${miss.map(q => `<button class="qz-chip" data-say="${esc(q.it.say)}"><span class="thai" lang="ko" style="font-size:22px">${esc(q.it.g)}</span> ${esc(q.it.snd)}</button>`).join("")}</div>` : ""}
        <div class="qz-row"><button class="pri" data-aq="again">再考一回</button><button data-aq="back">換範圍</button></div></div>`;
      return;
    }
    const q = G.qs[G.i], it = q.it, mode = G.mode;
    const head = `<div class="qz-top"><span class="qz-score">${G.i + 1} / ${G.qs.length}</span><div class="qz-prog"><i style="width:${G.i / G.qs.length * 100}%"></i></div><span class="qz-tag">${esc(it.tag)}</span><button class="qz-x" data-aq="back" title="結束" aria-label="結束測驗">✕</button></div>`;
    if(mode === "write"){ aqWriteRender(head, q); return; }
    const listen = mode === "listen", rule = mode === "rule";
    const stem = rule
      ? `<div class="qz-th thai" lang="ko" style="font-size:64px">${esc(it.g)}</div><div class="qz-hint">實際怎麼唸？</div>`
      : listen
      ? `<div><button class="qz-big-say" data-say="${esc(it.say)}" aria-label="播放">${ART.ui("speaker") || "🔊"}</button></div><div class="qz-hint">點喇叭可以再聽一次</div>`
      : `<div class="qz-th thai" lang="ko" style="font-size:72px">${esc(it.g)}</div>`;
    const opts = q.opts.map((o, k) => `<button class="qz-opt${listen || rule ? " th" : ""}" data-aq="opt" data-k="${k}">${listen ? `<span class="thai" lang="ko">${esc(o.g)}</span>` : rule ? `<span class="thai" lang="ko">${esc(o.snd)}</span>` : esc(o.snd)}</button>`).join("");
    body.innerHTML = head + `<div class="qz-card qz-q">${stem}</div><div class="qz-opts" id="aqOpts">${opts}</div><div id="aqFb"></div>`;
    if(listen && !q.played){ q.played = true; speak(it.say); }
  }
  function aqAnswer(k){
    const G = AQ.G, q = G.qs[G.i]; if(!q || q.done) return;
    q.done = true;
    const okK = q.opts.indexOf(q.it), right = +k === okK;
    if(right) G.score++; else q.bad = true;
    document.querySelectorAll("#aqOpts .qz-opt").forEach((b, j) => { b.disabled = true; if(j === okK) b.classList.add("ok"); else if(j === +k) b.classList.add("bad"); });
    const it = q.it, rule = G.mode === "rule";
    const line = rule ? `<span class="thai" lang="ko">${esc(it.g)}</span> → <span class="thai" lang="ko">${esc(it.snd)}</span>　${esc(it.ro)}`
      : `<span class="thai" lang="ko">${esc(it.g)}</span>　${esc(it.name)}　${esc(it.kind === "c" ? it.ro + "・開頭音 " + it.snd : it.snd)}`;
    $("aqFb").innerHTML = `<div class="qz-fb ${right ? "ok" : "bad"}">${aqMarkHTML(right)}<b>${line}</b>${rule ? `<small>意思：${esc(it.mean)}</small><small>${esc(it.why)}</small>` : ""}</div>
      <div class="qz-row"><button data-say="${esc(it.say)}">🔊 再聽一次</button><button class="pri" data-aq="next">${G.i + 1 >= G.qs.length ? "看結果" : "下一題"}</button></div>`;
    speak(it.say);
  }

  /* ---------- 聽音默寫：空白畫板手寫 → 寫滿筆畫數自動對答案 → 自己判定（附錄 A：還沒有辨識模型） ---------- */
  const aqNextLabel = () => AQ.G.i + 1 >= AQ.G.qs.length ? "看結果" : "下一題";
  const aqIco = ok => `<svg class="aq-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="${ok ? "M5.5 12.6l4.2 4.2 8.8-9.4" : "M7 7l10 10M17 7L7 17"}"/></svg>`;
  const AQ_SELF = `<button data-aq="grade" data-ok="0">${aqIco(false)}寫錯了</button><button class="pri" data-aq="grade" data-ok="1">${aqIco(true)}寫對了</button>`;
  function aqWriteRender(head, q){
    const it = q.it;
    $("alBody").innerHTML = head + `<div class="aq-prompt">
        <button class="qz-big-say" data-say="${esc(it.say)}" aria-label="播放">${ART.ui("speaker") || "🔊"}</button><div><p class="aq-ro" lang="ko">${esc(it.name)}</p><p class="aq-ask">${it.kind === "v" ? "寫出這個母音（不用寫 ㅇ）" : "寫出這個子音"}</p><p class="aq-sub">${esc(it.ro)}</p></div></div>
      <div class="aq-pad"><canvas id="aqCanvas" aria-label="手寫區"></canvas></div>
      <div id="aqFb"></div>
      <div class="qz-row" id="aqTools"><button data-aq="undo">↶ 復原</button><button data-aq="clear">清除</button><button class="pri" data-aq="reveal">看答案</button></div>`;
    aqCanvasInit(q);
    if(q.done) aqShowAnswer(q);
    if(!q.played){ q.played = true; speak(it.say); }
  }
  function aqPadState(k){ const c = $("aqCanvas"); if(!c) return; const p = c.parentElement; p.classList.remove("ok", "bad"); if(k) p.classList.add(k); }
  function aqCanvasInit(q){
    const c = $("aqCanvas"); if(!c) return;
    q.strokes = q.strokes || [];
    const size = Math.round(c.parentElement.clientWidth) || 300, dpr = window.devicePixelRatio || 1;
    c.width = size * dpr; c.height = size * dpr;
    let cur = null;
    const draw = () => {
      const x = c.getContext("2d"); x.setTransform(dpr, 0, 0, dpr, 0, 0); x.clearRect(0, 0, size, size);
      x.strokeStyle = isDark() ? "#4a423b" : "#eadfce"; x.lineWidth = 1; x.setLineDash([4, 5]);
      x.beginPath(); x.moveTo(size / 2, 0); x.lineTo(size / 2, size); x.moveTo(0, size / 2); x.lineTo(size, size / 2); x.stroke(); x.setLineDash([]);
      if(q.redo || q.redone){ if(!q.guide) q.guide = renderGuide(q.it.g, size, dpr, isDark()); x.drawImage(q.guide, 0, 0, size, size); }
      x.strokeStyle = isDark() ? "#ece5db" : "#2b2420"; x.lineCap = "round"; x.lineJoin = "round"; x.lineWidth = Math.max(5, size * 0.028);
      q.strokes.concat(cur ? [cur] : []).forEach(s => { x.beginPath(); x.moveTo(s[0][0] * size, s[0][1] * size); if(s.length === 1) x.lineTo(s[0][0] * size + 0.1, s[0][1] * size); s.forEach(p => x.lineTo(p[0] * size, p[1] * size)); x.stroke(); });
    };
    const pt = e => { const r = c.getBoundingClientRect(); return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height]; };
    c.onpointerdown = e => { if((q.done && !q.redo) || cur) return; clearTimeout(q.auto); e.preventDefault(); if(q.redo && q.fresh){ q.fresh = false; q.strokes = []; aqPadState(); } try{ c.setPointerCapture(e.pointerId); }catch(_){} cur = [pt(e)]; draw(); };
    c.onpointermove = e => { if(!cur) return; e.preventDefault(); cur.push(pt(e)); draw(); };
    c.onpointerup = c.onpointercancel = e => {
      if(!cur) return; const st = cur; cur = null;
      const span = k => Math.max(...st.map(p => p[k])) - Math.min(...st.map(p => p[k]));
      if(Math.max(span(0), span(1)) < 0.03){ draw(); return; }   // 不小心點到的一小點不算一筆
      q.strokes.push(st); draw();
      if(q.redo){ aqRedoCheck(q); return; }
      if((e && e.type === "pointercancel") || q.strokes.length < nStrokes(q.it.g)) return;
      q.auto = setTimeout(() => { if(c.isConnected && AQ.G && AQ.G.qs[AQ.G.i] === q) aqReveal(); }, 350);   // 稍等一下，避免剛好在寫下一筆
    };
    q.redraw = draw;
    draw();
  }
  // 寫錯後照著描：筆畫數和筆順都對了才能下一題（也可以跳過）；重寫不影響分數
  function aqRedo(q){
    const btns = $("aqBtns"); if(!btns) return;
    q.redo = true; q.fresh = true;
    $("aqSelfHint")?.remove();
    const n = nStrokes(q.it.g);
    if(!$("aqRedoHint")) btns.insertAdjacentHTML("beforebegin", `<div class="qz-hint" id="aqRedoHint">照著描一次：${n > 1 ? `依紅圈裡的數字順序，寫 ${n} 筆` : "從紅點起筆，順著箭頭寫"}</div>`);
    btns.innerHTML = `<button data-aq="clear">清除</button><button data-aq="skip">跳過</button><button class="pri" data-aq="next" disabled>${aqNextLabel()}</button>`;
    q.strokes = []; q.redraw();
  }
  function aqRedoCheck(q){
    if(q.strokes.length < nStrokes(q.it.g)) return;
    const chk = strokeCheck(q.it.g, q.strokes), hint = $("aqRedoHint"), nx = $("aqBtns") && $("aqBtns").querySelector('[data-aq="next"]');
    aqPadState(chk.ok ? "ok" : "bad");
    if(hint) hint.textContent = chk.ok ? "描寫正確！" : chk.msg + "，按「清除」再寫一次";
    if(chk.ok){ q.redo = false; q.redone = true; if(nx) nx.disabled = false; }
    else q.fresh = true;
  }
  function aqShowAnswer(q){
    const it = q.it, user = q.strokes || [], chk = user.length ? strokeCheck(it.g, user) : null;
    $("aqTools").style.display = "none";
    $("aqFb").innerHTML = `<div class="aq-result solo"><div class="aq-key"><div class="aq-glyph"><span class="thai" lang="ko">${esc(it.g)}</span></div><div><b>${esc(it.name)}</b><small>${esc(it.ro)}・${nStrokes(it.g)} 筆</small>${chk ? `<small>${esc(chk.msg)}</small>` : ""}</div></div></div>
      ${q.right == null ? '<div class="qz-hint" id="aqSelfHint">和答案比比看，自己判定</div>' : ""}<div class="qz-row" id="aqBtns">${q.right == null ? AQ_SELF : `<button class="pri" data-aq="next">${aqNextLabel()}</button>`}</div>`;
  }
  function aqReveal(){
    const q = AQ.G && AQ.G.qs[AQ.G.i]; if(!q || q.done) return;
    q.done = true; aqShowAnswer(q); speak(q.it.say);
  }
  function aqGrade(ok){
    const G = AQ.G, q = G && G.qs[G.i]; if(!q || !q.done || q.right != null) return;
    q.right = ok;
    if(ok){ G.score++; G.i++; aqRender(); return; }
    q.bad = true; aqPadState("bad"); aqRedo(q);
  }

  function aqStart(){
    if(AQ.mode === "rule"){ AQ.G = {mode:"rule", qs:aqRuleQs(), i:0, score:0}; aqRender(); return; }
    const items = aqShuf(aqItems()), qs = items.slice(0, 10);
    while(qs.length < 10) qs.push(items[Math.floor(Math.random() * items.length)]);
    AQ.G = {mode:AQ.mode, qs:qs.map(AQ.mode === "write" ? it => ({it, done:false}) : aqMake), i:0, score:0};
    aqRender();
  }
  function aqClick(e){
    if(e.target.closest("#aqStart")){ aqStart(); return true; }
    const b = e.target.closest("[data-aq]"); if(!b) return false;
    const a = b.dataset.aq, q = AQ.G && AQ.G.qs[AQ.G.i];
    if(a === "cat"){ if(AQ.mode === "rule") AQ.rcat = b.dataset.id; else AQ.cat = b.dataset.id; aqSave(); aqRender(); }
    else if(a === "mode"){ AQ.mode = b.dataset.id; aqSave(); aqRender(); }
    else if(a === "opt") aqAnswer(b.dataset.k);
    else if(a === "undo" || a === "clear"){ if(q && (!q.done || q.redo) && q.strokes){ clearTimeout(q.auto); if(a === "undo") q.strokes.pop(); else q.strokes = []; if(q.redo){ q.fresh = false; aqPadState(); } q.redraw(); } }
    else if(a === "skip" || a === "next"){ AQ.G.i++; aqRender(); }
    else if(a === "reveal") aqReveal();
    else if(a === "grade") aqGrade(b.dataset.ok === "1");
    else if(a === "again") aqStart();
    else if(a === "back"){ AQ.G = null; aqRender(); }
    return true;
  }

  function init(){
    // 「測驗」分頁：範本裡還沒有這個按鈕，先由程式加上（已請 main 之後寫進範本）
    if(!document.querySelector('#alTabs [data-t="quiz"]')) $("alTabs").insertAdjacentHTML("beforeend", '<button data-t="quiz">測驗</button>');
    $("alTabs").addEventListener("click", e => { const b = e.target.closest("button"); if(!b) return; tab = b.dataset.t; save(); render(); });
    $("alFilters").addEventListener("click", e => { const b = e.target.closest(".cat-btn"); if(!b) return; filter = b.dataset.c; render(); });
    $("alBody").addEventListener("click", e => {
      if(tab === "quiz"){ if(aqClick(e)) return; const s = e.target.closest("[data-say]"); if(s) speak(s.dataset.say); return; }
      const s = e.target.closest("[data-say]"); if(s){ speak(s.dataset.say); return; }
      const t = e.target.closest(".al-tile"); if(!t) return;
      if(t.dataset.k){ const c = CONSONANTS.find(x => x[0] === t.dataset.k); speak(c[1]); consDetail(t.dataset.k); }
      else if(t.dataset.v != null){ speak(sayV(VOWELS[+t.dataset.v])); vowDetail(t.dataset.v); }
    });
    $("alSheet").addEventListener("click", e => {
      if(e.target === $("alSheet") || e.target.closest(".al-close")){ closeSheet(); return; }
      const nb = e.target.closest("[data-nav]"); if(nb){ go(+nb.dataset.nav); return; }
      const s = e.target.closest("[data-say]"); if(s) speak(s.dataset.say);
    });
    document.addEventListener("keydown", e => {
      if(!$("alSheet").classList.contains("open")) return;
      if(e.key === "Escape") closeSheet(); else if(e.key === "ArrowLeft") go(-1); else if(e.key === "ArrowRight") go(1);
    });
    render();
  }
  function allTexts(){
    const out = [];
    CONSONANTS.forEach(c => out.push(c[1], c[6]));
    VOWELS.forEach(v => out.push(v[1], v[4]));
    BATCHIM.forEach(b => out.push(b[3]));
    if(typeof BATCHIM2 !== "undefined") BATCHIM2.forEach(b => out.push(b[2]));
    SOUND_RULES.forEach(r => r[3].forEach(x => out.push(x[0])));
    ruleBank().forEach(r => out.push(r[0]));
    return [...new Set(out)];
  }
  return {init, render, allTexts, closeSheet, cons: consDetail, vow: vowDetail, _pad: PAD, _strokes: STROKES, _check: strokeCheck, _rd: ruleDistractors};
})();

function hideAlpha(){
  document.getElementById("alphaView").style.display = "none";
  document.getElementById("alphaBtn").classList.remove("active");
  document.body.classList.remove("qz-full");
  ALPHA.closeSheet();
}
["refBtn","flashBtn","mapBtn","travelBtn","phraseBtn"].forEach(id => document.getElementById(id).addEventListener("click", hideAlpha));
let alphaReady = false;
document.getElementById("alphaBtn").onclick = () => {
  currentMode = "alpha";
  hideTravel(); hidePhrases();
  ["refBtn","flashBtn","mapBtn"].forEach(id => document.getElementById(id).classList.remove("active"));
  document.getElementById("alphaBtn").classList.add("active");
  ["referenceView","flashcardView","mapView","travelView","phraseView"].forEach(id => document.getElementById(id).style.display = "none");
  document.getElementById("alphaView").style.display = "block";
  setChrome(false);
  if(!alphaReady){ ALPHA.init(); alphaReady = true; }
};
