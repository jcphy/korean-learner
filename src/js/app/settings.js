/* ===== 設定（獨立分頁）：語速、男女聲、離線存取 ===== */
const SETPG = (function(){
  const $ = id => document.getElementById(id);
  const IDS = ["refBtn","flashBtn","mapBtn","travelBtn","phraseBtn","alphaBtn","regionBtn","readBtn","culBtn","quizBtn","favBtn"];
  { const ci = $("setBtnIc"); ci.className = "ico-w"; ci.innerHTML = ART.ui("gear"); const hi = $("setHIc"); hi.innerHTML = ART.ui("gear"); }
  function show(){
    currentMode = "set";
    AUTO.leave(); hideTravel(); hidePhrases(); hideAlpha(); hideRegion(); hideRead(); hideCul(); hideQuiz();
    try{ FAVPG.hide(); }catch(e){}
    ["refBtn","flashBtn","mapBtn"].forEach(id => $(id).classList.remove("active"));
    $("setBtn").classList.add("active");
    ["referenceView","flashcardView","mapView"].forEach(id => $(id).style.display = "none");
    $("setView").style.display = "block";
    const ow = $("offWrap"), na = $("offNA"); if(ow && na) na.style.display = ow.hidden ? "block" : "none";
    setChrome(false); window.scrollTo(0, 0);
  }
  function hide(){ $("setView").style.display = "none"; $("setBtn").classList.remove("active"); }
  $("setBtn").onclick = show;
  IDS.forEach(id => $(id).addEventListener("click", hide));
  $("setSpeed").addEventListener("click", e => { const b = e.target.closest("button"); if(b) setSpeed(parseFloat(b.dataset.s)); });
  $("setVoice").addEventListener("click", e => { const b = e.target.closest("button"); if(b) setVoice(b.dataset.v); });
  const applyTheme = () => {
    let t = "auto"; try{ t = localStorage.getItem("theme") || "auto"; }catch(e){}
    const d = t === "dark" || (t === "auto" && window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches);
    document.documentElement.dataset.theme = d ? "dark" : "light";
    const m = document.querySelector('meta[name="theme-color"]'); if(m) m.content = d ? "#191716" : "#f7f2eb";
    document.querySelectorAll("#setTheme button").forEach(b => b.classList.toggle("active", b.dataset.th === t));
  };
  $("setTheme").addEventListener("click", e => { const b = e.target.closest("button"); if(!b) return; try{ localStorage.setItem("theme", b.dataset.th); }catch(x){} applyTheme(); });
  try{ matchMedia("(prefers-color-scheme: dark)").addEventListener("change", applyTheme); }catch(e){}
  applyTheme();
  const sv = (k, v) => { try{ localStorage.setItem(k, v); }catch(x){} };
  const syncEx = () => {
    document.querySelectorAll("#setAutoEx button").forEach(b => b.classList.toggle("active", b.dataset.x === (AUTOEXONLY ? "2" : AUTOEX ? "1" : "0")));
    document.querySelectorAll("#setAutoLoop button").forEach(b => b.classList.toggle("active", (b.dataset.l === "1") === AUTOLOOP));
    document.querySelectorAll("#setAutoGap button").forEach(b => b.classList.toggle("active", +b.dataset.g === AUTOGAP));
  };
  $("setAutoEx").addEventListener("click", e => { const b = e.target.closest("button"); if(!b) return; const x = b.dataset.x; AUTOEX = x !== "0"; AUTOEXONLY = x === "2"; sv("autoex", x); syncEx(); });
  $("setAutoLoop").addEventListener("click", e => { const b = e.target.closest("button"); if(!b) return; AUTOLOOP = b.dataset.l === "1"; sv("autoloop", AUTOLOOP ? "1" : "0"); syncEx(); });
  $("setAutoGap").addEventListener("click", e => { const b = e.target.closest("button"); if(!b) return; AUTOGAP = +b.dataset.g; sv("autogap", String(AUTOGAP)); syncEx(); });
  syncEx();
  setSpeed(SPEED); setVoice(VOICE);
  return {show, hide};
})();

/* ===== 離線使用：service worker + 音檔下載到手機 ===== */
(function(){
  const wrap=document.getElementById("offWrap"), btn=document.getElementById("offBtn"), panel=document.getElementById("offPanel");
  if(!("serviceWorker" in navigator) || !window.caches || !/^https?:$/.test(location.protocol)) return;   // 本機 file:// 開啟時不啟用
  wrap.hidden = false;
  navigator.serviceWorker.register("sw.js").catch(()=>{});
  const msg=document.getElementById("offMsg"), bar=document.getElementById("offBar"), fill=bar.firstElementChild;
  const bCur=document.getElementById("offDlCur"), bAll=document.getElementById("offDlAll"), bClr=document.getElementById("offClear");
  const NAME={f:"女聲",m:"男聲"};
  let busy=false, stop=false;
  function files(v){ const m=v==="m"?window.AUDIO_MAP_M:window.AUDIO_MAP, dir=v==="m"?"audio/m/":"audio/"; return [...new Set(Object.values(m||{}))].map(f=>new URL(dir+f,location.href).href); }
  async function cachedSet(){ const c=await caches.open("audio-v1"); return new Set((await c.keys()).map(r=>r.url)); }
  async function refresh(){
    const have=await cachedSet(), st={};
    for(const v of ["f","m"]){ const fl=files(v); st[v]={n:fl.filter(u=>have.has(u)).length, t:fl.length}; }
    const cur=st[VOICE];
    btn.textContent = cur.t && cur.n>=cur.t ? "✓ 已可離線使用" : "離線使用";
    btn.classList.toggle("ok", cur.t>0 && cur.n>=cur.t);
    if(!busy){
      msg.textContent = "已存到手機：女聲 "+st.f.n+"/"+st.f.t+"，男聲 "+st.m.n+"/"+st.m.t+"。網頁本身第一次連線後就會自動存起來。";
      bCur.textContent = "下載"+NAME[VOICE]+"全部音檔（約 "+Math.round(cur.t*0.0105)+"MB）";
      bCur.disabled=bAll.disabled=bClr.disabled=false;
    }
    return st;
  }
  async function download(vs){
    if(busy){ stop=true; return; }
    busy=true; stop=false;
    try{ navigator.storage && navigator.storage.persist && navigator.storage.persist(); }catch(e){}
    const have=await cachedSet(), c=await caches.open("audio-v1");
    const todo=vs.flatMap(files).filter(u=>!have.has(u));
    let done=0, fail=0, i=0; bar.style.display="block";
    bCur.disabled=bAll.disabled=bClr.disabled=true;
    const upd=()=>{ fill.style.width=(todo.length?done*100/todo.length:100)+"%"; msg.textContent="下載中 "+done+"/"+todo.length+(fail?"（失敗 "+fail+"）":"")+"…請先別關閉頁面"; };
    upd();
    async function worker(){
      while(i<todo.length && !stop){
        const u=todo[i++];
        try{ let r=await fetch(u); if(!r.ok) r=await fetch(u); if(!r.ok) throw 0; await c.put(u,r); }catch(e){ fail++; }
        done++; if(done%10===0) upd();
      }
    }
    await Promise.all(Array.from({length:6},worker));
    busy=false; bar.style.display="none"; fill.style.width="0";
    await refresh();
    msg.textContent = (fail? "完成，但有 "+fail+" 個失敗，可以再按一次補下載。\n":"下載完成。\n") + msg.textContent;
    msg.style.whiteSpace="pre-line";
  }
  btn.addEventListener("click",()=>{ panel.classList.toggle("open"); refresh(); });
  bCur.addEventListener("click",()=>download([VOICE]));
  bAll.addEventListener("click",()=>download(["f","m"]));
  bClr.addEventListener("click",async()=>{ if(!confirm("清除手機上已存的離線音檔？（之後有網路時仍可正常播放）")) return; await caches.delete("audio-v1"); refresh(); });
  window.addEventListener("load",()=>setTimeout(refresh,1500));
})();



