
/* ===== 學一點韓語：分區導覽、今日、範圍選擇、網址記錄位置、韓文鍵盤、備份 ===== */
(function(){
  const $ = id => document.getElementById(id);
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  const LS = {
    get(k, d){ try{ const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); }catch(e){ return d; } },
    set(k, v){ try{ localStorage.setItem(k, JSON.stringify(v)); }catch(e){} }
  };
  const O = 'stroke="#3b2f2a" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';
  const svgI = p => '<span class="ico-w" aria-hidden="true"><svg class="ico" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">' + p + '</svg></span>';
  const uiI = k => '<span class="ico-w" aria-hidden="true">' + ART.ui(k, "ico") + '</span>';
  const ICON = {
    today: svgI(`<rect x="9" y="13" width="46" height="42" rx="8" fill="#fffaf0" ${O}/><path d="M9 25 H55" fill="none" ${O}/><path d="M11 21 Q11 15 17 15 H47 Q53 15 53 21 V24 H11 Z" fill="#e2302d"/><path d="M22 9 V18 M42 9 V18" fill="none" ${O}/><circle cx="32" cy="40" r="7.5" fill="#ffc533" ${O}/>`),
    words: uiI("book"), prac: uiI("pencil"), explore: uiI("compass"),
    me: svgI(`<circle cx="32" cy="22" r="10" fill="#ffd9b8" ${O}/><path d="M12 55 Q13 36 32 36 Q51 36 52 55 Z" fill="#9fd0b4" ${O}/>`)
  };
  const CHEV = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>';
  const DOWN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';
  const XI = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6 18 18M18 6 6 18"/></svg>';

  const SECS = [
    {id:"today",   t:"首頁", pages:[["today","首頁"],["phrase","句型"],["alpha","字母"],["read","短文"]]},
    {id:"words",   t:"單字", pages:[["ref","單字表"],["flash","字卡"]]},
    {id:"prac",    t:"練習", pages:[["quiz","測驗"]]},
    {id:"explore", t:"探索", pages:[["map","地鐵"],["travel","景點"],["region","地區"]]},   // 文化・歷史：等內容有資料再加
    {id:"me",      t:"我的", pages:[["fav","收藏"],["set","設定"]]}
  ];
  const SEC_OF = {}, PAGE_T = {};
  SECS.forEach(s => s.pages.forEach(p => { SEC_OF[p[0]] = s.id; PAGE_T[p[0]] = p[1]; }));

  /* ---------- 範圍名稱 ---------- */
  const FL = {1:"★★★", 2:"★★", 3:"★"};
  function scopeName(cat){
    if(cat === "All") return "全部單字";
    if(cat === "__fav") return "收藏";
    if(cat === "__due") return "待複習";
    if(cat.charAt(0) === "@") return GROUP_LABEL[cat.slice(1)] || cat;
    const g = GROUP_OF[cat];
    return (g ? GROUP_LABEL[g] + " › " : "") + (CAT_LABEL[cat] || cat);
  }
  const validCat = c => c === "All" || c === "__fav" || c === "__due" || (c.charAt(0) === "@" && !!GROUP_LABEL[c.slice(1)]) || !!CAT_COUNT[c];

  /* ---------- 導覽 ---------- */
  const nav = document.createElement("nav");
  nav.id = "appNav"; nav.setAttribute("aria-label", "主要分區");
  nav.innerHTML = SECS.map(s => `<div class="an-sec"><button type="button" class="an-main${s.pages.length === 1 ? " solo" : ""}" data-sec="${s.id}">${ICON[s.id]}<span>${s.t}</span></button>` +
    (s.pages.length > 1 ? `<div class="an-subs">` + s.pages.map(p => `<button type="button" class="an-sub" data-pg="${p[0]}">${p[1]}</button>`).join("") + `</div>` : "") + `</div>`).join("");
  nav.style.gridTemplateColumns = "repeat(" + SECS.length + ",minmax(0,1fr))";   // 手機底部導覽的欄數跟著分區數（寬螢幕是側欄，不受影響）
  document.body.appendChild(nav);
  const sub = document.createElement("div");
  sub.id = "subNav"; sub.setAttribute("aria-label", "分區裡的頁面"); sub.hidden = true;
  $("viewTabs").after(sub);

  const today = document.createElement("div");
  today.id = "todayView"; today.style.display = "none"; today.innerHTML = '<div id="todayBody"></div>';
  $("referenceView").before(today);

  function curPage(){
    if(today.style.display === "block") return "today";
    const b = [...document.querySelectorAll("#viewTabs button")].find(x => x.classList.contains("active"));
    return b ? b.id.replace(/Btn$/, "") : "ref";
  }
  const isVocab = p => p === "ref" || p === "flash";
  function hashNow(){
    const p = curPage();
    return "#" + p + (isVocab(p) ? "/" + encodeURIComponent(currentCat) + (currentFreq ? "/" + currentFreq : "") : "");
  }
  function parse(h){
    const m = /^#([a-z]+)(?:\/([^/]*))?(?:\/(\d))?$/.exec(h || "");
    if(!m || !(m[1] === "today" || $(m[1] + "Btn"))) return null;
    const r = {p: m[1]};
    if(m[2] != null && isVocab(m[1])){
      let c = ""; try{ c = decodeURIComponent(m[2]); }catch(e){}
      if(validCat(c)) r.scope = {cat: c, freq: +(m[3] || 0)};
    }
    return r;
  }

  let quiet = false, yAtClick = 0;
  document.addEventListener("click", () => { yAtClick = window.scrollY; }, true);
  function go(pg, o){
    o = o || {};
    const from = curPage();
    if(o.scope){ currentCat = o.scope.cat; currentFreq = o.scope.freq || 0; }
    if(pg === "today") showToday();
    else { const b = $(pg + "Btn"); if(!b) return; b.click(); }
    if(!(isVocab(from) && isVocab(pg)) && !o.keepScroll) window.scrollTo(0, 0);
  }
  function sync(){
    const p = curPage(), sec = SEC_OF[p] || "words", h = hashNow();
    nav.querySelectorAll(".an-main").forEach(b => { const on = b.dataset.sec === sec; b.classList.toggle("on", on); if(on) b.setAttribute("aria-current", "page"); else b.removeAttribute("aria-current"); });
    nav.querySelectorAll(".an-sub").forEach(b => { const on = b.dataset.pg === p; b.classList.toggle("on", on); if(on) b.setAttribute("aria-current", "page"); else b.removeAttribute("aria-current"); });
    document.body.dataset.pg = p;
    const s = SECS.find(x => x.id === sec);
    sub.hidden = s.pages.length < 2 || sec === "today";
    sub.innerHTML = (s.pages.length < 2 || sec === "today") ? "" : s.pages.map(x => `<button type="button" data-pg="${x[0]}" class="${x[0] === p ? "on" : ""}"${x[0] === p ? ' aria-current="page"' : ""}>${x[1]}</button>`).join("");
    const L = LS.get("nav.last", {}); L[sec] = p; LS.set("nav.last", L);
    if(p !== "today") LS.set("resume", {p, cat: currentCat, freq: currentFreq});
    if(h !== location.hash){
      try{
        if(quiet) history.replaceState({y: 0}, "", h);
        else { history.replaceState(Object.assign({}, history.state, {y: yAtClick}), ""); history.pushState({y: 0}, "", h); }
      }catch(e){}
    }
  }
  const later = () => setTimeout(sync, 0);
  $("viewTabs").addEventListener("click", later);
  document.querySelectorAll("#viewTabs button").forEach(b => b.addEventListener("click", () => { today.style.display = "none"; }));
  nav.addEventListener("click", e => {
    const sb = e.target.closest(".an-sub"); if(sb){ go(sb.dataset.pg); return; }
    const m = e.target.closest(".an-main"); if(!m) return;
    const s = SECS.find(x => x.id === m.dataset.sec), last = LS.get("nav.last", {})[s.id];
    go(s.id !== "today" && s.pages.some(p => p[0] === last) ? last : s.pages[0][0]);
    if(s.id === "today") later();
  });
  sub.addEventListener("click", e => { const b = e.target.closest("button"); if(b) go(b.dataset.pg); });
  window.addEventListener("popstate", e => {
    const r = parse(location.hash); if(!r) return;
    try{ flashFocus(false); }catch(x){}
    closeSheet(true);
    quiet = true;
    go(r.p, {scope: r.scope, keepScroll: true});
    const y = (e.state && e.state.y) || 0;
    setTimeout(() => { sync(); quiet = false; window.scrollTo(0, y); setTimeout(() => window.scrollTo(0, y), 150); }, 0);
  });

  function showToday(){
    currentMode = "today";
    try{ AUTO.leave(); }catch(e){}
    [typeof hideTravel !== "undefined" && hideTravel, typeof hidePhrases !== "undefined" && hidePhrases, typeof hideAlpha !== "undefined" && hideAlpha,
     typeof hideRegion !== "undefined" && hideRegion, typeof hideRead !== "undefined" && hideRead, typeof hideCul !== "undefined" && hideCul, typeof hideQuiz !== "undefined" && hideQuiz]
      .forEach(f => { if(f) try{ f(); }catch(e){} });
    try{ FAVPG.hide(); }catch(e){} try{ SETPG.hide(); }catch(e){}
    ["referenceView","flashcardView","mapView"].forEach(id => { $(id).style.display = "none"; });
    document.querySelectorAll("#viewTabs button").forEach(b => b.classList.remove("active"));
    setChrome(false);
    today.style.display = "block";
    renderToday();
  }

  /* ---------- 今日 ---------- */
  function resumeLabel(r){
    if(!r || !PAGE_T[r.p] || r.p === "today") return "";
    let t = PAGE_T[r.p];
    if(isVocab(r.p) && validCat(r.cat)){
      t += "・" + scopeName(r.cat) + (r.freq ? " " + FL[r.freq] : "");
      const th = r.p === "flash" ? (LS.get("deckpos", {})[r.cat + "|" + (r.freq || 0)]) : "";
      if(th) t += "・" + th;
    }
    return t;
  }
  function renderToday(){
    const due = QUIZ.dueWords(), dn = due.length;
    const tracked = new Set(FAV.list().map(v => v.thai).concat(QUIZ.wrongWords().map(v => v.thai))).size;
    let main;
    if(dn) main = `<p class="td-lead">今天有<b>${dn}</b>個字該複習了。答對的字會隔更久再出現，答錯的明天再練一次。</p>
      <button type="button" class="td-go" id="tdDue">開始複習</button>`;
    else if(tracked) main = `<p class="td-lead">今天的字都複習完了。其餘 ${tracked} 個字會在之後幾天陸續到期。</p>
      <button type="button" class="td-go alt" id="tdNew">再學幾個 ★★★ 常用字</button>`;
    else main = `<p class="td-lead">收藏的字和測驗答錯的字，會依 1、2、4、8… 天的間隔排進這裡。先從最常用的字開始吧。</p>
      <button type="button" class="td-go alt" id="tdNew">看 ★★★ 常用字字卡</button>
      <p class="td-note">在字卡或單字表按愛心收藏，明天就會出現在這裡。</p>`;
    const r = LS.get("resume", null), rl = resumeLabel(r);
    const favs = FAV.list().slice(0, 8);
    $("todayBody").innerHTML = `<section class="td-card"><h2>今日複習</h2>${main}</section>` +
      `<section class="td-sec"><h3>學習內容</h3><div class="td-rows">` +
        [["phrase","句型","常用句型與情境"],["alpha","字母","韓文字母與發音"],["read","短文","短文閱讀"]].map(r => `<button type="button" class="td-row" data-go="${r[0]}"><span class="td-k">${r[1]}</span><b>${r[2]}</b>${CHEV}</button>`).join("") + `</div></section>` +
      (favs.length ? `<section class="td-sec"><h3>最近收藏</h3><div class="td-words">` + favs.map(v => `<button type="button" class="td-w" data-th="${esc(v.thai)}" aria-label="${esc(v.thai)}，${esc(v.eng)}，點一下聽發音"><span lang="ko">${esc(v.thai)}</span><small>${esc(v.eng)}</small></button>`).join("") + `</div></section>` : "");
  }
  $("todayBody").addEventListener("click", e => {
    if(e.target.closest("#tdDue")){ go("quiz"); QUIZ.startDue(); return; }
    if(e.target.closest("#tdNew")){ go("flash", {scope: {cat: "All", freq: 1}}); return; }
    { const g = e.target.closest("[data-go]"); if(g){ go(g.dataset.go); return; } }
    if(e.target.closest("#tdResume")){ const r = LS.get("resume", null); if(r) go(r.p, isVocab(r.p) && validCat(r.cat) ? {scope: {cat: r.cat, freq: r.freq || 0}} : {}); return; }
    const w = e.target.closest(".td-w"); if(w) speak(w.dataset.th);
  });

  /* ---------- 範圍選擇 ---------- */
  const sheet = document.createElement("div");
  sheet.id = "scopeSheet"; sheet.className = "sheet"; sheet.hidden = true;
  sheet.innerHTML = '<div class="sheet-card" role="dialog" aria-modal="true" aria-labelledby="scopeT"></div>';
  document.body.appendChild(sheet);
  const card = sheet.firstElementChild;
  let openG = null;
  function bar(){
    const b = $("categoryBar"); if(!b) return;
    LS.set("scope", {cat: currentCat, freq: currentFreq});
    const n = getFiltered().length, q = currentSearch.trim();
    b.innerHTML = q
      ? `<div class="scope-row"><span class="scope-q">搜尋「${esc(q)}」的結果・${n} 個</span><button type="button" id="scopeX">清除搜尋</button></div>`
      : `<button type="button" class="scope-btn" id="scopeBtn" aria-haspopup="dialog"><span class="scope-k">範圍</span><b>${esc(scopeName(currentCat))}</b>${currentFreq ? `<span class="scope-f" aria-label="常見度 ${FL[currentFreq]}">${FL[currentFreq]}</span>` : ""}<span class="scope-n">${n} 個</span>${DOWN}</button>`;
  }
  $("categoryBar").addEventListener("click", e => {
    if(e.target.closest("#scopeBtn")){ openSheet(); return; }
    if(e.target.closest("#scopeX")){ const i = $("searchInput"); i.value = ""; i.dispatchEvent(new Event("input", {bubbles:true})); bar(); }
  });
  const cnt = pred => { let n = 0; for(const v of VOCAB) if((!currentFreq || FREQ[v.thai] === currentFreq) && pred(v)) n++; return n; };
  function renderSheet(){
    const dueS = new Set(QUIZ.dueWords().map(v => v.thai));
    const opt = (cat, label, n, extra) => (!n && currentCat !== cat) ? "" : `<button type="button" class="sc-opt${currentCat === cat ? " on" : ""}${n ? "" : " empty"}" data-cat="${esc(cat)}"${currentCat === cat ? ' aria-current="true"' : ""}><span>${label}</span><small>${n}</small></button>`;
    card.innerHTML = `<div class="sc-head"><h2 id="scopeT">選擇範圍</h2><button type="button" class="sc-close" aria-label="關閉">${XI}</button></div>
      <div class="sc-sec"><p class="sc-h">常見度</p><div class="sc-seg" role="group" aria-label="常見度">` +
        [[0,"全部"],[1,"★★★ 最常用"],[2,"★★ 常用"],[3,"★ 進階"]].map(([f, t]) => `<button type="button" data-freq="${f}" class="${currentFreq === f ? "on" : ""}" aria-pressed="${currentFreq === f}">${t}</button>`).join("") + `</div></div>
      <div class="sc-sec"><div class="sc-list">${opt("All", "全部單字", cnt(() => true))}${opt("__fav", "收藏", cnt(v => FAV.has(v.thai)))}${opt("__due", "待複習", cnt(v => dueS.has(v.thai)))}</div></div>
      <div class="sc-sec"><p class="sc-h">分類</p>` + CAT_GROUPS.filter(g => groupCount(g.id)).map(g => {
        const gn = cnt(v => GROUP_OF[v.cat] === g.id), open = openG === g.id, inG = currentCat === "@" + g.id || GROUP_OF[currentCat] === g.id;
        if(!gn && !inG) return "";   // 這個大類目前（含常見度篩選）沒有單字就不顯示
        return `<div class="sc-grp${open ? " open" : ""}"><button type="button" class="sc-g${inG ? " in" : ""}" data-g="${g.id}" aria-expanded="${open}"><span>${g.t}</span><small>${gn}</small>${CHEV}</button>` +
          (open ? `<div class="sc-subs">${opt("@" + g.id, "整個" + g.t, gn)}` + groupCats(g.id).map(c => opt(c, CAT_LABEL[c] || c, cnt(v => v.cat === c))).join("") + `</div>` : "") + `</div>`;
      }).join("") + `</div>`;
  }
  function apply(){
    clearSearchBox();
    renderCategoryBar();
    if(currentMode === "reference") renderReference(); else startFlashcards();
    later();
  }
  let lastFocus = null;
  function openSheet(){
    openG = currentCat.charAt(0) === "@" ? currentCat.slice(1) : (GROUP_OF[currentCat] || null);
    renderSheet(); lastFocus = document.activeElement;
    sheet.hidden = false; document.body.classList.add("sheet-open");
    const on = card.querySelector(".sc-opt.on") || card.querySelector(".sc-close");
    try{ on.focus({preventScroll:true}); on.scrollIntoView({block:"center"}); }catch(e){}
  }
  function closeSheet(silent){
    if(sheet.hidden) return;
    sheet.hidden = true; document.body.classList.remove("sheet-open");
    if(!silent && lastFocus && document.contains(lastFocus)) try{ lastFocus.focus({preventScroll:true}); }catch(e){}
    else if(!silent){ const b = $("scopeBtn"); if(b) b.focus({preventScroll:true}); }
  }
  sheet.addEventListener("click", e => {
    if(e.target === sheet || e.target.closest(".sc-close")){ closeSheet(); return; }
    const f = e.target.closest("[data-freq]");
    if(f){ currentFreq = +f.dataset.freq; renderSheet(); apply(); const nb = card.querySelector(`[data-freq="${currentFreq}"]`); if(nb) nb.focus(); return; }
    const g = e.target.closest(".sc-g");
    if(g){ openG = openG === g.dataset.g ? null : g.dataset.g; renderSheet(); const nb = card.querySelector(`.sc-g[data-g="${g.dataset.g}"]`); if(nb) nb.focus(); return; }
    const o = e.target.closest(".sc-opt");
    if(o){ currentCat = o.dataset.cat; closeSheet(); apply(); const b = $("scopeBtn"); if(b) b.focus({preventScroll:true}); }
  });
  document.addEventListener("keydown", e => {
    if(sheet.hidden) return;
    if(e.key === "Escape"){ e.preventDefault(); closeSheet(); return; }
    if(e.key === "Tab"){
      const f = [...card.querySelectorAll("button")]; if(!f.length) return;
      const i = f.indexOf(document.activeElement);
      if(e.shiftKey && i <= 0){ e.preventDefault(); f[f.length - 1].focus(); }
      else if(!e.shiftKey && i === f.length - 1){ e.preventDefault(); f[0].focus(); }
    }
  }, true);

  /* ---------- 單字表、字卡的接線 ---------- */
  window.SCOPE = {bar};
  const _rr = renderReference;
  renderReference = function(){ _rr.apply(this, arguments); if(currentMode === "reference") bar(); };
  const DECK = LS.get("deckpos", {});
  const deckKey = () => currentCat + "|" + (currentFreq || 0);
  const _rf = renderFlashcard;
  renderFlashcard = function(){
    _rf.apply(this, arguments);
    const v = flashDeck[flashIndex], pe = $("flashProgress");
    if(!v) return;
    if(!currentSearch.trim()){ DECK[deckKey()] = v.thai; LS.set("deckpos", DECK); }
    if(pe) pe.innerHTML = "<b>" + (flashIndex + 1) + " / " + flashDeck.length + "</b><span class=\"fp-l\">・" + (currentSearch.trim() ? "搜尋結果" : scopeName(currentCat) + (currentFreq ? " " + FL[currentFreq] : "")) + "</span>";
  };
  const _sf = startFlashcards;
  startFlashcards = function(){
    const th = currentSearch.trim() ? null : DECK[deckKey()];
    _sf.apply(this, arguments);
    if(currentMode === "flashcards") bar();
    const k = th ? flashDeck.findIndex(v => v.thai === th) : -1;
    if(k > 0){ flashIndex = k; renderFlashcard(); }
  };
    /* 字卡：點一下進全螢幕，全螢幕裡再點才翻面；關閉時回到正面 */
  { const _ff = flashFocus, fc0 = $("flashcard"), hint = () => { const h = $("flashHint"); if(h) h.textContent = $("flashWrap").classList.contains("focus") ? "點卡片翻面看意思・左右滑動或按 ← → 換卡" : "點卡片進入全螢幕學習・左右滑動換卡"; };
    flashFocus = function(on){ _ff(on); if(!on && fc0) fc0.classList.remove("flipped"); hint(); };
    hint(); }
  { const lab = (q, t) => { const e = document.querySelector(q); if(e) e.setAttribute("aria-label", t); };
    lab("#favFlashBtn", "收藏"); lab("#shuffleBtn", "洗牌"); lab(".flash-controls .auto-btn", "自動播放"); }
  /* 翻到背面後：「還不熟」排進今日複習，「記得了」照常換下一張（已在複習裡的字會隔更久再出現） */
  (function(){
    const fc = $("flashcard"), rate = $("flashRate"), wrap = $("flashWrap"); if(!fc || !rate) return;
    { const nav = wrap.querySelector(".flash-nav"); if(nav && !wrap.querySelector(".flash-dock")){ const d = document.createElement("div"); d.className = "flash-dock"; fc.after(d); d.appendChild(rate); d.appendChild(nav); } }
    const upd = () => { const on = true; /* 正反面按鈕固定相同 */ rate.hidden = !on; wrap.classList.toggle("rated", on); const dk = wrap.querySelector(".flash-dock"); if(dk) dk.classList.toggle("rated", on); };
    new MutationObserver(upd).observe(fc, {attributes:true, attributeFilter:["class"]});
    $("rateNo").onclick = () => { const v = flashDeck[flashIndex]; if(!v) return; QUIZ.markWeak(v.thai); toast("「" + v.thai + "」排進今日複習了"); flashNext(); };
    $("rateYes").onclick = () => { const v = flashDeck[flashIndex]; if(!v) return; if(QUIZ.isTracked(v.thai)) SRS.mark(v.thai, true); flashNext(); };
  })();
  document.addEventListener("keydown", e => {   // 字卡有焦點時，Enter／空白鍵翻面
    if(e.target && e.target.id === "flashcard" && (e.key === "Enter" || e.key === " ")){ e.preventDefault(); e.stopPropagation(); if($("flashWrap").classList.contains("focus")) flipCard(null); else flashFocus(true); }
  }, true);

  /* ---------- 手機：拼寫題輸入時，題目和按鈕不要被鍵盤蓋住 ---------- */
  const coarse = () => window.matchMedia && matchMedia("(pointer:coarse)").matches;
  document.addEventListener("focusin", e => {
    if(e.target.matches && e.target.matches(".qz-in") && coarse())
      setTimeout(() => { try{ e.target.scrollIntoView({block:"center", behavior:"smooth"}); }catch(x){} }, 350);
  });
  if(window.visualViewport){
    const kb = () => { const a = document.activeElement; document.body.classList.toggle("kb-open", !!(a && /INPUT|TEXTAREA/.test(a.tagName) && visualViewport.height < window.innerHeight * 0.75)); };
    visualViewport.addEventListener("resize", kb);
    document.addEventListener("focusout", () => setTimeout(kb, 120));
  }

  /* ---------- 螢幕上的韓文鍵盤（拼寫、聽寫用；裝置沒有韓文輸入法時）：兩벌式（두벌식），按字母即時組字 ---------- */
  (function(){
    const R0 = ["ㅂㅈㄷㄱㅅㅛㅕㅑㅐㅔ", "ㅁㄴㅇㄹㅎㅗㅓㅏㅣ", "ㅋㅌㅊㅍㅠㅜㅡ"];
    const R1 = ["ㅃㅉㄸㄲㅆㅛㅕㅑㅒㅖ", "ㅁㄴㅇㄹㅎㅗㅓㅏㅣ", "ㅋㅌㅊㅍㅠㅜㅡ"];
    const CHO = "ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ", JUNG = "ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ";
    const JONG = ["", "ㄱ","ㄲ","ㄳ","ㄴ","ㄵ","ㄶ","ㄷ","ㄹ","ㄺ","ㄻ","ㄼ","ㄽ","ㄾ","ㄿ","ㅀ","ㅁ","ㅂ","ㅄ","ㅅ","ㅆ","ㅇ","ㅈ","ㅊ","ㅋ","ㅌ","ㅍ","ㅎ"];
    const VV = {"ㅗㅏ":"ㅘ","ㅗㅐ":"ㅙ","ㅗㅣ":"ㅚ","ㅜㅓ":"ㅝ","ㅜㅔ":"ㅞ","ㅜㅣ":"ㅟ","ㅡㅣ":"ㅢ"};
    const CC = {"ㄱㅅ":"ㄳ","ㄴㅈ":"ㄵ","ㄴㅎ":"ㄶ","ㄹㄱ":"ㄺ","ㄹㅁ":"ㄻ","ㄹㅂ":"ㄼ","ㄹㅅ":"ㄽ","ㄹㅌ":"ㄾ","ㄹㅍ":"ㄿ","ㄹㅎ":"ㅀ","ㅂㅅ":"ㅄ"};
    const split2 = (m, x) => { for(const k in m) if(m[k] === x) return [k[0], k[1]]; return null; };
    const syl = (c, v, t) => String.fromCharCode(0xAC00 + (CHO.indexOf(c) * 21 + JUNG.indexOf(v)) * 28 + (t ? JONG.indexOf(t) : 0));
    const parts = ch => { const n = ch ? ch.charCodeAt(0) - 0xAC00 : -1; if(n < 0 || n > 11171) return null; return [CHO[Math.floor(n / 588)], JUNG[Math.floor(n % 588 / 28)], JONG[n % 28]]; };
    // 前一個字 prev 加上字母 j，回傳取代 prev 的字串
    function addJamo(prev, j){
      const p = parts(prev), isV = JUNG.includes(j);
      if(!isV){
        if(p && !p[2] && JONG.includes(j)) return syl(p[0], p[1], j);
        if(p && p[2] && CC[p[2] + j]) return syl(p[0], p[1], CC[p[2] + j]);
        return prev + j;
      }
      if(CHO.includes(prev)) return syl(prev, j, "");
      if(JUNG.includes(prev) && VV[prev + j]) return VV[prev + j];
      if(p && !p[2]) return VV[p[1] + j] ? syl(p[0], VV[p[1] + j], "") : prev + j;
      if(p && p[2]){
        const sp = split2(CC, p[2]);
        if(sp) return syl(p[0], p[1], sp[0]) + syl(sp[1], j, "");
        if(CHO.includes(p[2])) return syl(p[0], p[1], "") + syl(p[2], j, "");
      }
      return prev + j;
    }
    // 刪除：拆掉最後一個字母
    function delJamo(ch){
      const p = parts(ch);
      if(!p) return split2(VV, ch) ? split2(VV, ch)[0] : "";
      if(p[2]){ const sp = split2(CC, p[2]); return syl(p[0], p[1], sp ? sp[0] : ""); }
      const vs = split2(VV, p[1]); return vs ? syl(p[0], vs[0], "") : p[0];
    }
    const qb = $("quizBody"); if(!qb) return;
    let on = LS.get("kokb", !coarse()), shift = false, target = null;
    document.addEventListener("focusin", e => { if(e.target.matches && e.target.matches(".qz-in")) target = e.target; });
    const live = i => i && document.contains(i) && !i.disabled && !i.readOnly;
    const input = () => live(target) ? target : qb.querySelector(".qz-in:not([disabled]):not([readonly])");
    function put(fn){
      const i = input(); if(!i) return;
      const s = i.selectionStart == null ? i.value.length : i.selectionStart, t = i.selectionEnd == null ? s : i.selectionEnd;
      const r = fn(i.value.slice(0, s), i.value.slice(t));
      i.value = r[0] + r[1]; const p = r[0].length;
      try{ i.setSelectionRange(p, p); }catch(e){}
      i.dispatchEvent(new Event("input", {bubbles:true}));
      if(!coarse()) i.focus();
    }
    const keys = rows => rows.map(r => `<div class="thkb-r">` + Array.from(r).map(c => `<button type="button" data-k="${esc(c)}">${esc(c)}</button>`).join("") + `</div>`).join("");
    function paint(){
      const p = qb.querySelector(".thkb"), t = qb.querySelector(".thkb-t");
      if(t){ t.classList.toggle("on", on); t.setAttribute("aria-pressed", on); t.textContent = on ? "收起韓文鍵盤" : "打開韓文鍵盤"; }
      if(!p) return;
      p.hidden = !on;
      p.innerHTML = keys(shift ? R1 : R0) + `<div class="thkb-r"><button type="button" class="wide${shift ? " on" : ""}" data-f="shift" aria-pressed="${shift}">Shift</button><button type="button" class="wide" data-f="space">空格</button><button type="button" class="wide" data-f="bs" aria-label="刪除">刪除</button></div>`;
    }
    function ensure(){
      const i = qb.querySelector("#qzIn"); if(!i || qb.querySelector(".thkb-t")) return;
      const t = document.createElement("button"); t.type = "button"; t.className = "thkb-t";
      const p = document.createElement("div"); p.className = "thkb"; p.setAttribute("role", "group"); p.setAttribute("aria-label", "韓文鍵盤");
      i.after(t, p); paint();
    }
    new MutationObserver(ensure).observe(qb, {childList:true, subtree:true});
    qb.addEventListener("mousedown", e => { if(e.target.closest(".thkb")) e.preventDefault(); });
    qb.addEventListener("click", e => {
      if(e.target.closest(".thkb-t")){ on = !on; LS.set("kokb", on); paint(); return; }
      const b = e.target.closest(".thkb button"); if(!b) return;
      if(b.dataset.f === "shift"){ shift = !shift; paint(); return; }
      if(b.dataset.f === "bs"){ put((a, z) => [a.slice(0, -1) + delJamo(a.slice(-1)), z]); return; }
      if(b.dataset.f === "space"){ put((a, z) => [a + " ", z]); return; }
      const c = b.dataset.k;
      put((a, z) => [a.slice(0, -1) + addJamo(a.slice(-1), c), z]);
      if(shift){ shift = false; paint(); }
    });
    window._KOKB = {addJamo, delJamo};   // 測試用
  })();

  /* ---------- 備份學習紀錄（設定頁） ---------- */
  (function(){
    const body = $("setBody"); if(!body) return;
    const s = document.createElement("div"); s.className = "set-sec";
    s.innerHTML = `<b>備份學習紀錄</b>
      <div class="bk-row"><button type="button" id="bkOut">匯出備份檔</button><button type="button" id="bkIn">從備份檔還原</button></div>
      <input type="file" id="bkFile" accept="application/json,.json" hidden>
      <div class="set-note">收藏、錯題、複習進度和設定只存在這個瀏覽器裡。iPhone 的 Safari 有時會清掉很久沒開的網站資料；建議加到主畫面使用，並偶爾匯出備份。</div>`;
    body.appendChild(s);
    $("bkOut").onclick = () => {
      const data = {}; try{ for(let i = 0; i < localStorage.length; i++){ const k = localStorage.key(i); data[k] = localStorage.getItem(k); } }catch(e){}
      const d = new Date(), ymd = d.getFullYear() + String(d.getMonth() + 1).padStart(2, "0") + String(d.getDate()).padStart(2, "0");
      const blob = new Blob([JSON.stringify({app: "學一點韓語", v: 1, at: d.toISOString(), data}, null, 1)], {type: "application/json"});
      const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "學一點韓語-備份-" + ymd + ".json";
      document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
      toast("已匯出備份檔");
    };
    $("bkIn").onclick = () => $("bkFile").click();
    $("bkFile").onchange = e => {
      const f = e.target.files && e.target.files[0]; if(!f) return;
      const rd = new FileReader();
      rd.onload = () => {
        let j = null; try{ j = JSON.parse(rd.result); }catch(x){}
        if(!j || typeof j.data !== "object" || !j.data){ toast("這不是學一點韓語的備份檔"); return; }
        if(!confirm("用這個備份取代目前的收藏、錯題、複習進度和設定？")) return;
        try{ localStorage.clear(); Object.keys(j.data).forEach(k => localStorage.setItem(k, String(j.data[k]))); }catch(x){ toast("還原失敗：瀏覽器不允許寫入"); return; }
        location.reload();
      };
      rd.readAsText(f);
      e.target.value = "";
    };
  })();

  /* ---------- 啟動：有網址就回到那裡，沒有就從「今日」開始 ---------- */
  { const sc = LS.get("scope", null); if(sc && sc.cat && validCat(sc.cat)){ currentCat = sc.cat; currentFreq = +sc.freq || 0; } }
  quiet = true;
  const r0 = parse(location.hash);
  if(r0) go(r0.p, {scope: r0.scope}); else go("today");
  setTimeout(() => { sync(); quiet = false; }, 0);
})();
