const REG = (function(){
  let inited = false, region = "all", query = "", sub = "list", selTh = "", mapBuilt = false;
  const V = {x:0, y:0, w:MAP_W, h:MAP_H};
  const $ = id => document.getElementById(id);
  const rName = id => (REGIONS.find(r => r.id === id) || {}).zh || "";
  const esc = t => String(t).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  function match(p){
    if(region !== "all" && p.r !== region) return false;
    if(!query) return true;
    const q = query.toLowerCase();
    return [p.th, p.ro, p.zh, p.en, p.note, rName(p.r)].some(x => String(x).toLowerCase().includes(q));
  }
  function render(){
    const chips = $("rgChips");
    chips.innerHTML = '<button class="cat-btn' + (region === "all" ? " active" : "") + '" data-r="all">全部 77</button>' +
      REGIONS.map(r => '<button class="cat-btn' + (region === r.id ? " active" : "") + '" data-r="' + r.id + '">' + esc(r.zh.replace(/（.*/, "")) + ' ' + PROVINCES.filter(p => p.r === r.id).length + '</button>').join("");
    const R = REGIONS.find(r => r.id === region);
    $("rgIntro").innerHTML = R && !query ? '<div class="rg-intro"><div class="rg-th">' + esc(R.th) + '<button class="rg-say" data-say="' + esc(R.th) + '" aria-label="播放">🔊</button></div><div class="rg-ro">' + esc(R.ro) + '</div><div class="rg-zh" style="font-weight:600;margin-top:4px">' + esc(R.zh) + '</div><div class="rg-d">' + esc(R.d) + '</div></div>' : "";
    const list = PROVINCES.filter(match);
    $("rgBody").innerHTML = (list.length ? "" : '<div class="rg-count">找不到符合的省份</div>') + list.map(p =>
      '<div class="rg-card"><button class="rg-say" data-say="' + esc(p.th) + '" aria-label="播放">🔊</button>' +
      '<div class="rg-th">' + esc(p.th) + '</div><div class="rg-ro">' + esc(p.ro) + '</div>' +
      '<div class="rg-zh">' + esc(p.zh) + '<span class="rg-en">' + esc(p.en) + '</span></div>' +
      '<div class="rg-note">' + esc(p.note) + '</div><span class="rg-tag">' + esc(rName(p.r).replace(/（.*/, "")) + '</span></div>').join("");
    if(sub === "map") renderMap();
  }
  // 預設就顯示標籤的省：每個區域最有名的那一個（有首府的區域用首府）
  const ANCHORS = new Set(["เชียงใหม่", "ขอนแก่น", "กรุงเทพมหานคร", "ชลบุรี", "กาญจนบุรี", "ภูเก็ต"]);
  const NS = "http://www.w3.org/2000/svg";
  function two(t, zh, th){
    const a = document.createElementNS(NS, "tspan"); a.textContent = zh; a.setAttribute("x", t.getAttribute("x"));
    const b = document.createElementNS(NS, "tspan"); b.textContent = th; b.setAttribute("x", t.getAttribute("x")); b.setAttribute("dy", "1.15em"); b.setAttribute("class", "rg-tt");
    t.appendChild(a); t.appendChild(b);
  }
  const card = p => '<div class="rg-card"><button class="rg-say" data-say="' + esc(p.th) + '" aria-label="播放">🔊</button><div class="rg-th">' + esc(p.th) + '</div><div class="rg-ro">' + esc(p.ro) + '</div><div class="rg-zh">' + esc(p.zh) + '<span class="rg-en">' + esc(p.en) + '</span></div><div class="rg-note">' + esc(p.note) + '</div><span class="rg-tag">' + esc(rName(p.r).replace(/（.*/, "")) + '</span></div>';
  // 縮放／拖曳時每一格都會呼叫：①同一格畫面內多次呼叫只做一次 ②畫面外的省名先隱藏（不用排版）③已經是該狀態的不重複改樣式
  let _els = null, _pend = 0;
  function collectEls(){
    const g = $("rgG");
    _els = {
      labs: [...g.querySelectorAll(".rg-lab")].map(l => ({l, t:l.querySelector("text"), d:null})),
      txt: [...g.querySelectorAll("text:not(.rg-rt)")].map(t => ({t, x:+t.getAttribute("x"), y:+t.getAttribute("y"), d:null})),
      tt: [...g.querySelectorAll(".rg-tt")].map(t => ({t, lab:!!t.closest(".rg-lab"), d:null}))
    };
  }
  function applyView(){ if(!_pend) _pend = requestAnimationFrame(doApplyView); }
  function doApplyView(){
    _pend = 0;
    $("rgSvg").setAttribute("viewBox", V.x + " " + V.y + " " + V.w + " " + V.h);
    const k = MAP_W / V.w;
    const mz = window.matchMedia("(max-width:700px)").matches ? 2 : 1;   // 手機版地圖縮得比較小，字放大一倍
    if(!_els){ if(!mapBuilt) return; collectEls(); }
    const f15 = (15 * mz / k) + "px", f11 = (11 * mz / k) + "px";
    const px = V.w * .12, py = V.h * .12, x0 = V.x - px, x1 = V.x + V.w + px, y0 = V.y - py, y1 = V.y + V.h + py;
    _els.labs.forEach(o => { o.t.style.fontSize = f15; const d = k >= 2.4 ? "none" : ""; if(o.d !== d){ o.l.style.display = d; o.d = d; } });
    _els.txt.forEach(o => {
      const on = ((k >= 1.8 && o.t.dataset.hid !== "1") || o.t.dataset.show === "1") && o.x >= x0 && o.x <= x1 && o.y >= y0 && o.y <= y1, d = on ? "" : "none";
      if(o.d !== d){ o.t.style.display = d; o.d = d; }
      if(on) o.t.style.fontSize = f11;
    });
    // 手機版字放大後，縮小檢視時先隱藏泰文那一行以免互相壓到；放大地圖後再顯示
    _els.tt.forEach(o => { const d = (mz === 2 && (k < 1.8 || o.lab)) ? "none" : ""; if(o.d !== d){ o.t.style.display = d; o.d = d; } });
  }
  function renderMap(){
    const g = $("rgG");
    if(!mapBuilt){
      mapBuilt = true;
      PROVINCES.forEach(p => {
        const geo = PROV_GEO[p.en]; if(!geo) return;
        const pa = document.createElementNS(NS, "path"); pa.setAttribute("d", geo.d); pa.setAttribute("class", "pv"); pa.setAttribute("fill", RG_COL[p.r]); pa.dataset.th = p.th; pa.dataset.r = p.r; g.appendChild(pa);
      });
      PROVINCES.forEach(p => {
        const geo = PROV_GEO[p.en]; if(!geo) return;
        const t = document.createElementNS(NS, "text"); t.setAttribute("x", geo.c[0]); t.setAttribute("y", geo.c[1]); two(t, p.zh.replace(/（.*/, ""), p.th); t.dataset.th = p.th; g.appendChild(t);
      });
      const RL = {N:[345,60,235,110], NE:[515,95,470,230], C:[235,595,215,420], E:[450,570,335,495], W:[28,290,92,280], S:[385,745,125,850]};
      REGIONS.forEach(r => {
        const a = RL[r.id]; if(!a) return;
        const grp = document.createElementNS(NS, "g"); grp.setAttribute("class", "rg-lab"); grp.dataset.r = r.id; grp.style.setProperty("--rc", RG_COL[r.id]);
        const ln = document.createElementNS(NS, "line"); ln.setAttribute("x1", a[0]); ln.setAttribute("y1", a[1]); ln.setAttribute("x2", a[2]); ln.setAttribute("y2", a[3]); ln.setAttribute("stroke", RG_COL[r.id]); ln.setAttribute("stroke-width", "1.5"); ln.setAttribute("vector-effect", "non-scaling-stroke");
        const dot = document.createElementNS(NS, "circle"); dot.setAttribute("cx", a[2]); dot.setAttribute("cy", a[3]); dot.setAttribute("r", "3"); dot.setAttribute("fill", "#fff"); dot.setAttribute("stroke", RG_COL[r.id]); dot.setAttribute("stroke-width", "1.5"); dot.setAttribute("vector-effect", "non-scaling-stroke");
        const t = document.createElementNS(NS, "text"); t.setAttribute("x", a[0]); t.setAttribute("y", a[1]); t.setAttribute("class", "rg-rt"); t.setAttribute("fill", RG_COL[r.id]); two(t, r.zh.replace(/（.*/, ""), r.id === "NE" ? "ภาคอีสาน" : r.th);
        grp.appendChild(t); g.appendChild(grp);
      });
    }
    const hit = new Set(PROVINCES.filter(match).map(p => p.th));
    const filtered = region !== "all" || !!query;
    g.querySelectorAll(".rg-lab").forEach(l => { l.style.opacity = (region === "all" || l.dataset.r === region) ? 1 : .3; });
    g.querySelectorAll("path.pv").forEach(pa => { pa.classList.toggle("dim", !hit.has(pa.dataset.th)); pa.classList.toggle("sel", pa.dataset.th === selTh); pa.classList.toggle("bg", !!selTh && pa.dataset.th !== selTh); });
    g.querySelectorAll("text").forEach(t => { t.dataset.show = ((filtered ? hit.has(t.dataset.th) : ANCHORS.has(t.dataset.th)) || t.dataset.th === selTh) ? "1" : "0"; t.dataset.hid = (filtered && !hit.has(t.dataset.th) && t.dataset.th !== selTh) ? "1" : ""; });
    applyView();
    const p = PROVINCES.find(x => x.th === selTh);
    $("rgInfo").innerHTML = p ? card(p) : '<div class="rg-count">點地圖上的省份看介紹；可用上方的區域標籤只看某個區域。</div>';
  }
  function fit(){
    let b = null;
    if(region !== "all" || query){
      const ps = PROVINCES.filter(match).map(p => PROV_GEO[p.en]).filter(Boolean);
      if(ps.length){ const xs = ps.map(q => q.c[0]), ys = ps.map(q => q.c[1]); const pad = 70; b = {x:Math.min(...xs)-pad, y:Math.min(...ys)-pad, w:Math.max(...xs)-Math.min(...xs)+2*pad, h:Math.max(...ys)-Math.min(...ys)+2*pad}; }
    }
    if(!b) b = {x:0, y:0, w:MAP_W, h:MAP_H};
    const r = $("rgMap").getBoundingClientRect(), asp = r.width && r.height ? r.width / r.height : 0.7;
    let w = b.w, h = b.h;
    if(w / h > asp) h = w / asp; else w = h * asp;
    V.x = b.x + b.w / 2 - w / 2; V.y = b.y + b.h / 2 - h / 2; V.w = w; V.h = h;
    applyView();
  }
  let _anim = 0;
  function animateTo(T){
    cancelAnimationFrame(_anim); $("rgMap").classList.remove("moving");
    const A = {x:V.x, y:V.y, w:V.w, h:V.h}, t0 = performance.now(), D = 320, mp = $("rgMap"); mp.classList.add("moving");
    (function step(now){
      const u = Math.min(1, (now - t0) / D), e = 1 - Math.pow(1 - u, 3);
      V.x = A.x + (T.x - A.x) * e; V.y = A.y + (T.y - A.y) * e; V.w = A.w + (T.w - A.w) * e; V.h = A.h + (T.h - A.h) * e;
      applyView();
      if(u < 1) _anim = requestAnimationFrame(step); else mp.classList.remove("moving");
    })(t0);
  }
  function focusProv(th){
    const p = PROVINCES.find(x => x.th === th), g = p && PROV_GEO[p.en]; if(!g) return;
    const b = g.b, r = $("rgMap").getBoundingClientRect(), asp = r.width && r.height ? r.width / r.height : 0.7;
    let w = Math.max(b[2] - b[0], 60) * 2.25, h = Math.max(b[3] - b[1], 60) * 2.25;
    if(w / h > asp) h = w / asp; else w = h * asp;
    animateTo({x:(b[0] + b[2]) / 2 - w / 2, y:(b[1] + b[3]) / 2 - h / 2, w, h});
  }
  function zoomAt(f, cx, cy){
    cancelAnimationFrame(_anim);
    const nw = Math.max(MAP_W / 12, Math.min(MAP_W * 1.5, V.w * f)), r = nw / V.w;
    V.x = cx - (cx - V.x) * r; V.y = cy - (cy - V.y) * r; V.w = nw; V.h *= r; applyView();
  }
  function toSvg(e){ const r = $("rgSvg").getBoundingClientRect(); const s = Math.min(r.width / V.w, r.height / V.h); const ox = (r.width - V.w * s) / 2, oy = (r.height - V.h * s) / 2; return [V.x + (e.clientX - r.left - ox) / s, V.y + (e.clientY - r.top - oy) / s, s]; }
  function bindMap(){
    const m = $("rgMap"), pts = new Map(); let drag = null, pinch = 0, moved = false;
    m.addEventListener("pointerdown", e => { const pv0 = e.target.closest && e.target.closest("path.pv"); if(pv0) prefetchAudio(pv0.dataset.th); if(e.target.closest(".rg-zoom")) return; pts.set(e.pointerId, e); moved = false; if(pts.size === 1){ drag = {x:e.clientX, y:e.clientY, vx:V.x, vy:V.y}; } else if(pts.size === 2){ const [a, b] = [...pts.values()]; pinch = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY); drag = null; } });
    m.addEventListener("pointermove", e => {
      if(!pts.has(e.pointerId)) return; pts.set(e.pointerId, e);
      if(pts.size === 2){ const [a, b] = [...pts.values()]; const d = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY); if(pinch){ const c = toSvg({clientX:(a.clientX + b.clientX) / 2, clientY:(a.clientY + b.clientY) / 2}); zoomAt(pinch / d, c[0], c[1]); } pinch = d; moved = true; return; }
      if(drag){ const dx = e.clientX - drag.x, dy = e.clientY - drag.y; if(Math.abs(dx) + Math.abs(dy) > 4) moved = true; if(moved){ const s = toSvg({clientX:0, clientY:0})[2]; V.x = drag.vx - dx / s; V.y = drag.vy - dy / s; applyView(); } }
    });
    const up = e => { pts.delete(e.pointerId); pinch = 0; if(pts.size === 0) drag = null; };
    m.addEventListener("pointerup", up); m.addEventListener("pointercancel", up);
    m.addEventListener("click", e => { if(moved){ moved = false; return; } const lab = e.target.closest(".rg-lab"); if(lab){ region = lab.dataset.r; selTh = ""; render(); fit(); return; }
      const pa = e.target.closest("path.pv"); if(pa){ selTh = pa.dataset.th; $("rgTip").style.display = "none"; renderMap(); const p = PROVINCES.find(x => x.th === selTh); if(p) speak(p.th); } });
    const tip = $("rgTip");
    m.addEventListener("pointermove", e => {
      if(e.pointerType !== "mouse" || drag) { tip.style.display = "none"; return; }
      const pa = e.target.closest && e.target.closest("path.pv");
      if(!pa || pa.dataset.th === selTh){ tip.style.display = "none"; return; }
      const p = PROVINCES.find(x => x.th === pa.dataset.th); if(!p) return;
      tip.innerHTML = "<b>" + esc(p.zh.replace(/（.*/, "")) + "</b>" + esc(p.th);
      const r = m.getBoundingClientRect(); let x = e.clientX - r.left + 14, y = e.clientY - r.top + 14;
      tip.style.display = "block";
      if(x + tip.offsetWidth > r.width - 4) x = e.clientX - r.left - tip.offsetWidth - 10;
      if(y + tip.offsetHeight > r.height - 4) y = e.clientY - r.top - tip.offsetHeight - 10;
      tip.style.left = x + "px"; tip.style.top = y + "px";
    });
    m.addEventListener("pointerleave", () => { tip.style.display = "none"; });
    m.addEventListener("wheel", e => { e.preventDefault(); const c = toSvg(e); zoomAt(e.deltaY > 0 ? 1.15 : 1 / 1.15, c[0], c[1]); }, {passive:false});
    const mid = () => [V.x + V.w / 2, V.y + V.h / 2];
    $("rgZin").onclick = () => { const c = mid(); zoomAt(1 / 1.4, c[0], c[1]); };
    $("rgZout").onclick = () => { const c = mid(); zoomAt(1.4, c[0], c[1]); };
    $("rgZfit").onclick = fit;
  }
  function setSub(v){
    sub = v;
    document.querySelectorAll("#rgSub button").forEach(b => b.classList.toggle("active", b.dataset.sub === v));
    $("rgBody").style.display = v === "list" ? "" : "none";
    $("rgIntro").style.display = v === "list" ? "" : "none";
    $("rgMapWrap").style.display = v === "map" ? "block" : "none";
    if(v === "map"){ renderMap(); fit(); }
  }
  function init(){
    if(inited) return; inited = true;
    $("rgChips").addEventListener("click", e => { const b = e.target.closest("button[data-r]"); if(b){ region = b.dataset.r; selTh = ""; render(); if(sub === "map") fit(); } });
    $("rgSub").addEventListener("click", e => { const b = e.target.closest("button[data-sub]"); if(b) setSub(b.dataset.sub); });
    bindMap();
    $("regionView").addEventListener("click", e => { const b = e.target.closest("button[data-say]"); if(b) speak(b.dataset.say); });
    render();
  }
  function allTexts(){ return REGIONS.map(r => r.th).concat(PROVINCES.map(p => p.th)); }
  function setQuery(v){ query = (v || "").trim(); if(inited){ render(); if(sub === "map") fit(); } }
  return {init, render, allTexts, setQuery, getQuery: () => query, setSub};
})();

function hideRegion(){
  document.getElementById("regionView").style.display = "none";
  document.getElementById("regionBtn").classList.remove("active");
}
["refBtn","flashBtn","mapBtn","travelBtn","phraseBtn","alphaBtn"].forEach(id => document.getElementById(id).addEventListener("click", hideRegion));
let regionReady = false;
document.getElementById("regionBtn").onclick = () => {
  currentMode = "region";
  hideTravel(); hidePhrases(); hideAlpha();
  ["refBtn","flashBtn","mapBtn"].forEach(id => document.getElementById(id).classList.remove("active"));
  document.getElementById("regionBtn").classList.add("active");
  ["referenceView","flashcardView","mapView"].forEach(id => document.getElementById(id).style.display = "none");
  document.getElementById("regionView").style.display = "block";
  setChrome(false);
  if(!regionReady){ REG.init(); regionReady = true; }
};

