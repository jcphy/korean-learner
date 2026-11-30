/* ===== 字母頁（韓文版）：子音／母音／收尾音／發音規則 =====
   泰文版的描寫練習板、字體對照、字母測驗還沒移植（見 agent.md 附錄 A、C，由「功能開發」接手）。 */
const ALPHA = (function(){
  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  const TYPE = {p:{zh:"平音", c:"#4f8fbf", bg:"#eef5fb"}, t:{zh:"硬音", c:"#c0504d", bg:"#fbefee"}, a:{zh:"送氣音", c:"#d08a2c", bg:"#fcf4e8"}, o:{zh:"其他", c:"#5a9a6e", bg:"#eef7f0"}};
  let tab = "cons", filter = "all";
  try{ const s = JSON.parse(localStorage.getItem("alpha.prefs") || "{}"); if(s.tab) tab = s.tab; }catch(e){}
  const save = () => { try{ localStorage.setItem("alpha.prefs", JSON.stringify({tab})); }catch(e){} };
  const sayV = v => v[1];   // 母音單獨唸時加 ㅇ（아、야…），語音引擎才唸得出來

  function openSheet(html){ $("alSheetBody").innerHTML = html; $("alSheetBody").scrollTop = 0; $("alSheet").classList.add("open"); document.body.classList.add("al-lock"); }
  function closeSheet(){ $("alSheet").classList.remove("open"); document.body.classList.remove("al-lock"); }
  const exBox = (ko, ro, zh, pr) => `<div class="al-ex"><div><div class="al-ex-th">${esc(ko)}${pr ? ` <small>${esc(pr)}</small>` : ""}</div><div class="al-ex-ro">${esc(ro)}</div><div class="al-sub">${esc(zh)}</div></div><button class="al-say sm" data-say="${esc(ko)}" aria-label="唸例字">🔊</button></div>`;

  function consDetail(ch){
    const c = CONSONANTS.find(x => x[0] === ch); if(!c) return; const k = TYPE[c[3]];
    openSheet(`<div class="al-d-head" style="--cc:${k.c};--cb:${k.bg}"><div class="al-d-ch">${c[0]}</div>
      <div class="al-d-info"><div class="al-d-name">${esc(c[1])}</div><div class="al-d-ro">${esc(c[2])}</div>
      <button class="icon-btn" data-say="${esc(c[1])}">🔊 唸名稱</button></div></div>
      <div class="al-d-rows"><div><span>類型</span><b style="color:${k.c}">${k.zh}</b></div><div><span>開頭音</span><b>${esc(c[4])}</b></div><div><span>收尾音</span><b>${esc(c[5])}</b></div></div>
      ${exBox(c[6], c[7], c[8])}${c[9] ? `<div class="ph-note">💡 ${esc(c[9])}</div>` : ""}`);
  }
  function vowDetail(i){
    const v = VOWELS[+i]; if(!v) return; const basic = v[3] === "b";
    openSheet(`<div class="al-d-head" style="--cc:${basic ? "#c99a3d" : "#7a5aa8"};--cb:#f7f1e6"><div class="al-d-ch">${esc(v[0])}</div>
      <div class="al-d-info"><div class="al-d-name">${esc(v[1])}</div><div class="al-d-ro">${esc(v[2])}</div><div class="al-d-mean">${basic ? "基本母音" : "複合母音"}</div>
      <button class="icon-btn" data-say="${esc(sayV(v))}">🔊 唸母音</button></div></div>
      ${exBox(v[4], v[5], v[6])}<div class="ph-note">💡 母音不能單獨寫，前面要加子音；沒有子音時用不發音的 ㅇ（例：${esc(v[1])}）。${v[7] ? esc(v[7]) : ""}</div>`);
  }

  function render(){
    document.querySelectorAll("#alTabs button").forEach(b => b.classList.toggle("active", b.dataset.t === tab));
    const fl = $("alFilters"); fl.style.display = tab === "cons" ? "" : "none";
    fl.innerHTML = [["all","全部"], ...Object.keys(TYPE).map(k => [k, TYPE[k].zh])].map(([k, t]) => `<button class="cat-btn${k === filter ? " active" : ""}" data-c="${k}">${t}</button>`).join("");
    const body = $("alBody");
    if(tab === "cons"){
      const list = CONSONANTS.filter(c => filter === "all" || c[3] === filter);
      body.innerHTML = `<div class="al-legend">${Object.keys(TYPE).map(k => `<span><i style="background:${TYPE[k].c}"></i>${TYPE[k].zh}</span>`).join("")}<span class="al-hint">點字母看發音與例字</span></div>
        <div class="al-grid">${list.map(c => `<button class="al-tile" data-k="${esc(c[0])}" style="--cc:${TYPE[c[3]].c};--cb:${TYPE[c[3]].bg}"><span class="al-ch">${c[0]}</span><span class="al-nm">${esc(c[1])}</span><span class="al-ro">${esc(c[4])}</span></button>`).join("")}</div>`;
    } else if(tab === "vow"){
      body.innerHTML = `<div class="al-legend"><span><i style="background:#c99a3d"></i>基本母音</span><span><i style="background:#7a5aa8"></i>複合母音</span></div>
        <div class="al-grid vow">${VOWELS.map((v, i) => `<button class="al-tile vt ${v[3] === "b" ? "s" : "l"}" data-v="${i}"><span class="al-ch">${esc(v[0])}</span><span class="al-ro">${esc(v[2])}</span></button>`).join("")}</div>`;
    } else if(tab === "final"){
      body.innerHTML = `<div class="ph-note">收尾音（받침）寫在字的下方。寫法有很多種，但實際只唸成 7 個代表音。</div>` +
        BATCHIM.map(b => `<details class="al-rule" open><summary>代表音 [${b[0]}]　${esc(b[2])}</summary><div class="al-sub">寫成：${esc(b[1])}</div>${exBox(b[3], b[4], b[5], b[6])}</details>`).join("");
    } else if(tab === "rule"){
      body.innerHTML = `<div class="ph-note">韓語沒有聲調，難的是「寫法和唸法不一樣」。下面是最常見的規則，方括號是實際唸法。</div>` +
        SOUND_RULES.map((r, i) => `<details class="al-rule"${i < 2 ? " open" : ""}><summary>${esc(r[0])}（${esc(r[1])}）</summary><div class="al-sub">${esc(r[2])}</div>${r[3].map(x => exBox(x[0], x[2], x[3], x[1])).join("")}</details>`).join("");
    }
  }
  function init(){
    $("alTabs").addEventListener("click", e => { const b = e.target.closest("button"); if(!b) return; tab = b.dataset.t; save(); render(); });
    $("alFilters").addEventListener("click", e => { const b = e.target.closest(".cat-btn"); if(!b) return; filter = b.dataset.c; render(); });
    $("alBody").addEventListener("click", e => {
      const s = e.target.closest("[data-say]"); if(s){ speak(s.dataset.say); return; }
      const t = e.target.closest(".al-tile"); if(!t) return;
      if(t.dataset.k){ const c = CONSONANTS.find(x => x[0] === t.dataset.k); speak(c[1]); consDetail(t.dataset.k); }
      else if(t.dataset.v != null){ speak(sayV(VOWELS[+t.dataset.v])); vowDetail(t.dataset.v); }
    });
    $("alSheet").addEventListener("click", e => {
      if(e.target === $("alSheet") || e.target.closest(".al-close")){ closeSheet(); return; }
      const s = e.target.closest("[data-say]"); if(s) speak(s.dataset.say);
    });
    document.addEventListener("keydown", e => { if($("alSheet").classList.contains("open") && e.key === "Escape") closeSheet(); });
    render();
  }
  function allTexts(){
    const out = [];
    CONSONANTS.forEach(c => out.push(c[1], c[6]));
    VOWELS.forEach(v => out.push(v[1], v[4]));
    BATCHIM.forEach(b => out.push(b[3]));
    SOUND_RULES.forEach(r => r[3].forEach(x => out.push(x[0])));
    return out;
  }
  return {init, render, allTexts, closeSheet, cons: consDetail, vow: vowDetail};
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
