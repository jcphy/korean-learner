
(function(){
  var bar = document.getElementById("ldBar"), ld = document.getElementById("loader"), tx = document.getElementById("ldTx"), pc = document.getElementById("ldPc");
  /* 載入畫面（design）：在깍두기（方格）練習格裡照筆順「寫」出「한」，ㅎ 的圈是太極；寫完格線退去、蓋上「조」字印章。
     筆畫跟著實際載入進度畫（不另外拖時間）；減少動態時直接顯示完成的字。 */
  var old = document.getElementById("ldTuk"); if(old && old.parentNode) old.parentNode.removeChild(old);
  var S = [   // [開始, 結束, 筆畫, 粗細]（進度 0–100）
    [2, 14, "M36 23.5 H48", 6.6], [12, 28, "M24 35 H60", 6.6], null,
    [44, 64, "M82 18 V73", 8.2], [62, 74, "M82 46 H97", 6.6], [72, 96, "M28 82 V98.5 Q28 101.5 31 101.5 H97", 8.2]
  ], TG = [26, 46];
  var lw = document.createElement("div"); lw.className = "ld-logo"; lw.setAttribute("aria-hidden", "true");
  lw.innerHTML = '<svg viewBox="-6 -6 136 136" xmlns="http://www.w3.org/2000/svg">'
    + '<rect class="lg-paper" width="120" height="120" rx="26"/>'
    + '<g class="lg-guide"><rect x="12" y="12" width="96" height="96" rx="6"/><path d="M60 12 V108 M12 60 H108" stroke-dasharray="2.2 2.6"/></g>'
    + S.map(function(x){ return x ? '<path class="lg-s" pathLength="1" stroke-width="' + x[3] + '" d="' + x[2] + '"/>' : '<g transform="translate(42 54) rotate(-28)"><g class="lg-tg"><circle r="11.6" fill="#1f5aa6"/><path d="M-11.6 0 A11.6 11.6 0 0 1 11.6 0 A5.8 5.8 0 0 1 0 0 A5.8 5.8 0 0 0 -11.6 0 Z" fill="#c0313c"/></g></g>'; }).join("")
    + '<g transform="translate(97 96) rotate(-7)"><g class="lg-seal"><rect width="21" height="21" rx="4" fill="#c0313c"/><path d="M5.5 4.8 H15.5 M10.5 4.8 L5.6 11 M10.3 7.8 L15.4 11 M10.5 12.6 V15.3 M4.6 16.4 H16.4" fill="none" stroke="#fff6ef" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></g></g>'
    + "</svg>";
  ld.insertBefore(lw, ld.firstChild);
  var strokes = lw.querySelectorAll(".lg-s"), tg = lw.querySelector(".lg-tg");
  var still = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  if(still) lw.classList.add("still");
  function frac(v, a, b){ return v <= a ? 0 : v >= b ? 1 : (v - a) / (b - a); }
  function draw(v){
    if(still) return;
    for(var i = 0, k = 0; i < S.length; i++){ if(!S[i]) continue; strokes[k++].style.strokeDashoffset = (1 - frac(v, S[i][0], S[i][1])).toFixed(3); }
    var t = frac(v, TG[0], TG[1]), e = 1 - Math.pow(1 - t, 3);
    tg.style.transform = "rotate(" + ((1 - e) * -200).toFixed(1) + "deg) scale(" + e.toFixed(3) + ")";
  }
  var shown = 0, dv = 0, target = 3, done = false, docOK = false, pageLoaded = false;
  var FILES = [{u:"audio/manifest.js", got:0, tot:0, ok:false}];   // 只用一份音檔清單：男女聲檔名相同，男聲放 audio/m/（見 sw.js 與 perf/README.md）
  function set(v){ shown = v; var s = v.toFixed(1) + "%"; bar.style.width = v >= 99.95 ? "calc(100% + 2px)" : s; bar.style.borderColor = v >= 99.95 ? "var(--accent-fill, #c0313c)" : ""; pc.textContent = Math.round(v) + "%"; }
  function calc(){   // 0–30：網頁本體；30–95：音檔清單（依實際下載位元組）；95–100：頁面完成
    var base = docOK ? 30 : Math.min(28, target), fr = 0;
    FILES.forEach(function(f){ fr += f.ok ? 1 : (f.tot ? Math.min(.98, f.got / f.tot) : (f.got ? Math.min(.9, f.got / 520000) : 0)); });
    var v = base + (docOK ? (fr / FILES.length) * 65 : 0);
    if(FILES.every(function(f){ return f.ok; }) && pageLoaded) v = 100;
    target = Math.max(target, v);
  }
  var iv = setInterval(function(){ if(!docOK && target < 28) target += 0.6; calc(); shown += (target - shown) * (target >= 100 ? 0.7 : 0.4); if(target - shown < .15) shown = target; set(shown); dv = Math.min(100, Math.max(dv + (shown >= 99.9 ? 26 : 5.5), shown)); draw(still ? 100 : dv); if(shown >= 99.9 && dv >= 100 && !done) finish(); }, 60);   // 字的筆畫至少每秒寫約 90%，載完後剩下的在 0.25 秒內寫完   // 全部完成後加快收尾（原本固定 0.4，光是動畫就要約 0.8 秒）
  function finish(){ if(done) return; done = true; clearInterval(iv); set(100); draw(100); lw.classList.add("done"); setTimeout(function(){ ld.classList.add("out"); setTimeout(function(){ if(ld.parentNode) ld.parentNode.removeChild(ld); }, 300); }, 260); }   // 完成後 0.26 秒停留（讓印章蓋完） + 0.3 秒淡出＝0.5 秒（原本 0.35＋0.35＋…約 0.8 秒）
  function alias(){ if(window.AUDIO_MAP && !window.AUDIO_MAP_M) window.AUDIO_MAP_M = window.AUDIO_MAP; }   // 男聲沿用同一份清單（舊程式仍讀 AUDIO_MAP_M）
  function inject(src, f){ var s = document.createElement("script"); s.src = src; s.onload = s.onerror = function(){ alias(); f.ok = true; }; document.head.appendChild(s); }
  function getFile(f){
    function viaTag(){ inject(f.u, f); }
    if(!window.fetch || !window.ReadableStream){ viaTag(); return; }
    fetch(f.u).then(function(r){
      if(!r.ok || !r.body) throw 0;
      f.tot = +r.headers.get("content-length") || 0;
      var rd = r.body.getReader(), chunks = [], dec = new TextDecoder("utf-8"), txt = "";
      (function pump(){ return rd.read().then(function(x){
        if(x.done){ txt += dec.decode(); var s = document.createElement("script"); s.text = txt; document.head.appendChild(s); alias(); f.ok = true; return; }
        f.got += x.value.length; txt += dec.decode(x.value, {stream:true}); return pump(); }); })().catch(function(){ viaTag(); });
    }).catch(viaTag);
  }
  function go(){ docOK = true; setTimeout(function(){ FILES.forEach(getFile); }, 0); }
  if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", go); else go();
  if(document.readyState === "complete") pageLoaded = true; else window.addEventListener("load", function(){ pageLoaded = true; });
  setTimeout(function(){ FILES.forEach(function(f){ f.ok = true; }); pageLoaded = true; docOK = true; target = 100; }, 15000);   // 保險
})();
