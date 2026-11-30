
(function(){
  var bar = document.getElementById("ldBar"), ld = document.getElementById("loader"), tx = document.getElementById("ldTx"), pc = document.getElementById("ldPc");
  /* 載入畫面（design）：字母方塊 ㅎ、ㅏ、ㄴ 依進度掉進格子，拼成「한」。 */
  var old = document.getElementById("ldTuk"); if(old && old.parentNode) old.parentNode.removeChild(old);
  var J = [   // [出現的進度, 筆畫, class]
    [4,  "M25 9 H37 M13 20 H49 M31 27 A11 11 0 1 0 31.01 27", "j1"],
    [38, "M71 6 V62 M71 33 H88", "j2"],
    [72, "M17 70 V91 H87", "j3"]
  ];
  var jw = document.createElement("div"); jw.className = "ld-jamo"; jw.setAttribute("aria-hidden", "true");
  jw.innerHTML = '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">' + J.map(function(j){ return '<path class="ld-ghost" d="' + j[1] + '"/>'; }).join("") + J.map(function(j){ return '<path class="ld-j ' + j[2] + '" d="' + j[1] + '"/>'; }).join("") + "</svg>";
  ld.insertBefore(jw, ld.firstChild);
  var parts = jw.querySelectorAll(".ld-j");
  var shown = 0, target = 3, done = false, docOK = false, pageLoaded = false;
  var FILES = [{u:"audio/manifest.js", got:0, tot:0, ok:false}];   // 只用一份音檔清單：男女聲檔名相同，男聲放 audio/m/（見 sw.js 與 perf/README.md）
  function set(v){ shown = v; var s = v.toFixed(1) + "%"; bar.style.width = v >= 99.95 ? "calc(100% + 2px)" : s; bar.style.borderColor = v >= 99.95 ? "var(--accent-fill, #c0313c)" : ""; for(var i = 0; i < J.length; i++) if(v >= J[i][0]) parts[i].classList.add("in"); if(v >= 99.9) jw.classList.add("done"); pc.textContent = Math.round(v) + "%"; }
  function calc(){   // 0–30：網頁本體；30–95：音檔清單（依實際下載位元組）；95–100：頁面完成
    var base = docOK ? 30 : Math.min(28, target), fr = 0;
    FILES.forEach(function(f){ fr += f.ok ? 1 : (f.tot ? Math.min(.98, f.got / f.tot) : (f.got ? Math.min(.9, f.got / 520000) : 0)); });
    var v = base + (docOK ? (fr / FILES.length) * 65 : 0);
    if(FILES.every(function(f){ return f.ok; }) && pageLoaded) v = 100;
    target = Math.max(target, v);
  }
  var iv = setInterval(function(){ if(!docOK && target < 28) target += 0.6; calc(); shown += (target - shown) * (target >= 100 ? 0.7 : 0.4); if(target - shown < .15) shown = target; set(shown); if(shown >= 99.9 && !done) finish(); }, 60);   // 全部完成後加快收尾（原本固定 0.4，光是動畫就要約 0.8 秒）
  function finish(){ if(done) return; done = true; clearInterval(iv); set(100); setTimeout(function(){ ld.classList.add("out"); setTimeout(function(){ if(ld.parentNode) ld.parentNode.removeChild(ld); }, 300); }, 200); }   // 完成後 0.2 秒停留 + 0.3 秒淡出＝0.5 秒（原本 0.35＋0.35＋…約 0.8 秒）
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
