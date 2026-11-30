/* ===== 實用句型頁 ===== */
const PHR = (function(){
  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  const TH = {m:{p:"ครับ", q:"ครับ", I:"ผม"}, f:{p:"ค่ะ", q:"คะ", I:"ฉัน"}};
  const RO = {m:{p:"khráp", q:"khráp", I:"phǒm"}, f:{p:"khâ", q:"khá", I:"chǎn"}};
  let g = "f", cur = PHRASES[0].id, query = "", scope = null, collapsed = false, showRo = true;   // scope：搜尋時只看某一個情境（再點一次取消）
  const pick = {};
  try { const s = JSON.parse(localStorage.getItem("phr.prefs") || "{}"); if(s.g) g = s.g; if(s.cur && PHRASES.some(x => x.id === s.cur)) cur = s.cur; if(s.ro === false) showRo = false; } catch(e) {}
  g = VOICE === "m" ? "m" : "f";   // 句尾男女以上方「發音聲音」為準
  let inited = false;
  const save = () => { try { localStorage.setItem("phr.prefs", JSON.stringify({g, cur, ro:showRo})); } catch(e) {} };

  const fill = (str, map, x) => str.replace(/\{(p|q|I)\}/g, (_, k) => map[k]).replace("{X}", x == null ? "{X}" : x).replace(/\s+([.?!])/g, "$1").trim();
  const thOf = (str, x, who) => who === "them" ? (g === "m" ? toMaleTh(str) : str) : fill(str, TH[g], x);
  const roOf = (str, x, who) => who === "them" ? (g === "m" ? toMaleRo(str) : str) : fill(str, RO[g], x);

  // 句型：把空格換成可視的方框
  const blankify = (s, filled) => esc(s).replace("{X}", `<span class="ph-blank">${filled ? esc(filled) : "＿＿"}</span>`);

  function patCard(sc, pi){
    const pat = sc.pats[pi], key = sc.id + ":" + pi, si = pick[key] || 0, slot = pat.s[si];
    const th = thOf(pat.th, slot[0]), ro = roOf(pat.ro, slot[1]), zh = pat.zh.replace("{X}", slot[2]);
    return `<div class="ph-pat" data-key="${key}">
      <div class="ph-tpl"><span class="ph-tag">句型</span>${blankify(fill(pat.th, TH[g]))}<span class="ph-tpl-zh">${blankify(pat.zh.replace(/[。？！]$/, ""))}</span></div>
      <div class="ph-slots">${pat.s.map((x, i) => `<button class="ph-slot${i === si ? " on" : ""}" data-i="${i}">${esc(x[0])}<small>${esc(x[2])}</small></button>`).join("")}</div>
      <div class="ph-out">
        <button class="ph-say" data-say="${esc(th)}" aria-label="唸出來">🔊</button>
        <div class="ph-txt">
          <div class="ph-th">${blankify(fill(pat.th, TH[g]), slot[0])}</div>
          ${showRo ? `<div class="ph-ro">${esc(ro)}</div>` : ""}
          <div class="ph-zh">${esc(zh)}</div>
        </div>
      </div>
      ${pat.note ? `<div class="ph-note">💡 ${esc(pat.note)}</div>` : ""}
    </div>`;
  }

  function lineHTML(l){
    const th = thOf(l.th, null, l.who), ro = roOf(l.ro, null, l.who), them = l.who === "them";
    return `<div class="ph-line ${them ? "them" : "me"}">
      <div class="ph-who">${them ? "對方" : "你"}</div>
      <div class="ph-bub">
        <button class="ph-say" data-say="${esc(th)}" aria-label="唸出來">🔊</button>
        <div class="ph-txt">
          <div class="ph-th">${esc(th)}</div>
          ${showRo ? `<div class="ph-ro">${esc(ro)}</div>` : ""}
          <div class="ph-zh">${esc(l.zh)}</div>
          ${l.note ? `<div class="ph-note">💡 ${esc(l.note)}</div>` : ""}
        </div>
      </div>
    </div>`;
  }

  function sceneHTML(sc, onlyLines){
    return `${sc.pats.length && !onlyLines ? `<h3 class="ph-h">句型練習 <span>點下方的詞替換空格</span></h3><div class="ph-pats">${sc.pats.map((_, i) => patCard(sc, i)).join("")}</div>` : ""}
      <h3 class="ph-h">常用對話 <span>「對方」是店員、司機或櫃台人員可能會說的話</span></h3>
      <div class="ph-lines">${(onlyLines || sc.lines).map(lineHTML).join("")}</div>`;
  }

  function render(){
    $("phChips").innerHTML = collapsed && !query
      ? `<button class="cat-btn active" data-expand="1">${esc(PHRASES.find(x => x.id === cur).t)}　▾</button>`
      : PHRASES.map(sc => `<button class="cat-btn${query ? (sc.id === scope ? " active" : "") : (sc.id === cur ? " active" : "")}" data-id="${sc.id}">${esc(sc.t)}</button>`).join("");
    document.querySelectorAll("#phGender button").forEach(b => b.classList.toggle("active", b.dataset.g === g));
    $("phRo").checked = showRo;
    const body = $("phBody");
    if(query){
      const q = query.toLowerCase(), hit = s => s && s.toLowerCase().includes(q);
      const groups = PHRASES.filter(sc => !scope || sc.id === scope).map(sc => ({sc, lines: sc.lines.filter(l => hit(l.th) || hit(l.zh) || hit(l.ro) || hit(thOf(l.th, null, l.who)))})).filter(x => x.lines.length);
      body.innerHTML = groups.length ? groups.map(x => `<div class="ph-group"><div class="ph-gt">${esc(x.sc.t)}</div>${sceneHTML(x.sc, x.lines)}</div>`).join("")
        : `<div class="empty">找不到包含「${esc(query)}」的句子${scope ? "（目前只搜尋「" + esc(PHRASES.find(x => x.id === scope).t) + "」，再點一次該情境可改為搜尋全部）" : ""}。</div>`;
      if(groups.length) body.insertAdjacentHTML("afterbegin", AUTO_BAR);
      return;
    }
    const sc = PHRASES.find(x => x.id === cur);
    body.innerHTML = `<div class="ph-head"><div class="ph-title">${esc(sc.t)}</div><div class="ph-desc">${esc(sc.d)}</div></div>${sceneHTML(sc)}`;
    body.insertAdjacentHTML("afterbegin", AUTO_BAR);
  }

  // 自動播放的步驟：每個句型把所有替換詞各唸一次（卡片跟著切換），再依序唸這個情境的對話
  function autoSteps(){
    const body = $("phBody"), steps = [];
    if(!query){
      const sc = PHRASES.find(x => x.id === cur);
      sc.pats.forEach((pat, pi) => pat.s.forEach((slot, si) => {
        const key = sc.id + ":" + pi;
        steps.push({key, si, text: thOf(pat.th, slot[0]), go: () => {
          pick[key] = si;
          const old = body.querySelector(`.ph-pat[data-key="${key}"]`); if(!old) return null;
          old.outerHTML = patCard(sc, pi);
          const nc = body.querySelector(`.ph-pat[data-key="${key}"]`); return nc && nc.querySelector(".ph-out");
        }});
      }));
    }
    body.querySelectorAll(".ph-line").forEach(el => steps.push({el, text: el.querySelector(".ph-say").dataset.say, go: () => el}));
    return steps;
  }
  const AUTO_BAR = '<div class="auto-bar"><button class="auto-btn" type="button">▶ 自動播放</button><span class="auto-n">把這個情境所有句型的替換組合與對話依序唸出來</span></div>';
  function init(){
    inited = true;
    $("phChips").addEventListener("click", e => { const b = e.target.closest("button"); if(!b) return; AUTO.stop();
      if(b.dataset.expand){ collapsed = false; render(); return; }   // 點已收起的目前情境 → 展開全部
      cur = b.dataset.id; if(query) scope = scope === cur ? null : cur; else collapsed = true; save(); render(); });   // 搜尋文字會保留，不會因為按了別的按鈕就被清掉
    $("phGender").addEventListener("click", e => { const b = e.target.closest("button"); if(!b) return; AUTO.stop(); g = b.dataset.g; save(); if(typeof setVoice === "function") setVoice(g); render(); });
    $("phRo").addEventListener("change", e => { showRo = e.target.checked; save(); render(); });
    $("phBody").addEventListener("click", e => {
      const s = e.target.closest(".ph-slot");
      if(s){ const card = s.closest(".ph-pat"); pick[card.dataset.key] = +s.dataset.i; card.outerHTML = patCard(PHRASES.find(x => x.id === card.dataset.key.split(":")[0]), +card.dataset.key.split(":")[1]);
        const nc = document.querySelector(`.ph-pat[data-key="${card.dataset.key}"]`); if(nc){ const b = nc.querySelector(".ph-say"); speak(b.dataset.say); } return; }
      const b = e.target.closest(".ph-say"); if(b) speak(b.dataset.say);
    });
    render();
  }

  // 所有可能唸出的句子（兩種語尾都算），給產生音檔用
  function allTexts(){
    const out = [], g0 = g;
    for(const gg of ["m", "f"]){
      g = gg;
      PHRASES.forEach(sc => { sc.pats.forEach(p => p.s.forEach(x => out.push(thOf(p.th, x[0])))); sc.lines.forEach(l => out.push(thOf(l.th, null, l.who))); });
    }
    g = g0; return [...new Set(out)];
  }
  function setGender(v){ if(v !== "m" && v !== "f") return; if(v === g) return; AUTO.stop(); g = v; save(); if(inited) render(); }
  function setQuery(v){ AUTO.stop(); query = (v || "").trim(); if(!query) scope = null; if(inited) render(); }
  return {init, render, allTexts, setGender, setQuery, autoSteps, pickOf: key => pick[key], getQuery: () => query};
})();

function hidePhrases(){
  document.getElementById("phraseView").style.display = "none";
  document.getElementById("phraseBtn").classList.remove("active");
}
["refBtn","flashBtn","mapBtn","travelBtn"].forEach(id => document.getElementById(id).addEventListener("click", hidePhrases));
let phraseReady = false;
document.getElementById("phraseBtn").onclick = () => {
  currentMode = "phrases";
  hideTravel();
  ["refBtn","flashBtn","mapBtn"].forEach(id => document.getElementById(id).classList.remove("active"));
  document.getElementById("phraseBtn").classList.add("active");
  ["referenceView","flashcardView","mapView","travelView"].forEach(id => document.getElementById(id).style.display = "none");
  document.getElementById("phraseView").style.display = "block";
  setChrome(false);
  if(!phraseReady){ PHR.init(); phraseReady = true; }
};

document.getElementById("voiceToggle").addEventListener("click", e => { const b = e.target.closest("button"); if(b && b.dataset.mute){ setMuted(!MUTED); return; } if(b){ setVoice(b.dataset.v); speak("สวัสดี" + (VOICE === "m" ? "ครับ" : "ค่ะ")); } });
setVoice(VOICE);
setMuted(MUTED);

