/* ================= 收藏單字（獨立分頁） ================= */
const FAVPG = (function(){
  const $ = id => document.getElementById(id);
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  let sure = false;
  function render(){
    const fl = FAV.list(), fs = new Set(fl.map(v => v.thai));
    const wl = QUIZ.wrongWords().filter(v => !fs.has(v.thai)), ws = new Set(QUIZ.wrongWords().map(v => v.thai));
    const list = fl.concat(wl);
    const rows = list.map(v => `<div class="fv-row" data-th="${esc(v.thai)}"><div class="fv-tx"><span class="fv-w"><b class="thai">${esc(v.thai)}</b><button class="fv-say word-say" title="唸單字"><span class="fv-ic">${ART.ui("speaker", "ico")}</span></button></span><small>${esc(v.roman)}</small><span>${esc(v.eng)}${ws.has(v.thai) ? ' <em style="font-style:normal;color:#c0392b;font-size:.8em;border:1px solid #e0b4ad;border-radius:8px;padding:0 5px">錯題</em>' : ""}</span></div><button class="fv-go" title="到單字表看這個字">查看</button><button class="fv-rm" title="${fs.has(v.thai) ? "取消收藏" : "移出"}">${fs.has(v.thai) ? '<span class="fv-ic">' + ART.ui("fav", "ico") + "</span>" : "✕"}</button></div>`).join("");
    $("favBody").innerHTML = `<div class="fv-head"><span class="ico-w">${ART.ui("fav")}</span><b>收藏</b><small>${list.length} 個</small></div>` + (list.length
      ? `<div class="fv-acts">${QUIZ.dueCount() ? `<button id="fvDue" class="pri">今日複習 ${QUIZ.dueCount()} 個</button>` : ""}<button id="fvQuiz">✎ 考收藏的單字（含答錯的）</button><button id="fvClear" class="warn">${sure ? "再按一次確認清空" : "清空收藏"}</button></div><div class="fv-list">${rows}</div>`
      : `<div class="empty">還沒有收藏的單字。<br>在單字表或字卡按愛心「收藏」就會加進來，<br>測驗答錯的字也會自動收在這裡。</div>`);
  }
  function show(){
    currentMode = "fav"; sure = false;
    AUTO.leave(); hideTravel(); hidePhrases(); hideAlpha(); hideRegion(); hideRead(); hideCul(); hideQuiz();
    ["refBtn","flashBtn","mapBtn"].forEach(id => $(id).classList.remove("active"));
    $("favBtn").classList.add("active");
    ["referenceView","flashcardView","mapView"].forEach(id => $(id).style.display = "none");
    $("favView").style.display = "block";
    setChrome(false); render(); window.scrollTo(0, 0);
  }
  function hide(){ $("favView").style.display = "none"; $("favBtn").classList.remove("active"); sure = false; }
  $("favBody").addEventListener("click", e => {
    const row = e.target.closest(".fv-row"), th = row && row.dataset.th;
    if(e.target.closest(".fv-say")){ speak(th); return; }
    if(e.target.closest(".fv-rm")){ if(FAV.has(th)) FAV.toggle(th); QUIZ.dropWrong(th); render(); return; }
    if(e.target.closest(".fv-go")){
      /* 不再用搜尋：直接跳到這個字所在的最小分類頁，捲到中間，用紅框標出來，約一秒後淡掉 */
      const w = VOCAB.find(x => x.thai === th); if(!w) return;
      $("refBtn").click();
      currentSearch = ""; $("searchInput").value = ""; currentCat = w.cat; currentFreq = 0; catCollapsed = true;
      renderCategoryBar(); renderReference(); if(window._refShow) _refShow(th);
      const card = [...document.querySelectorAll("#referenceView .word-card")].find(c => c.dataset.th === th);
      if(card){
        card.scrollIntoView({block:"center"});
        card.classList.add("jump-hl");
        setTimeout(() => card.classList.add("jump-fade"), 900);
        setTimeout(() => card.classList.remove("jump-hl", "jump-fade"), 1600);
      }else window.scrollTo(0, 0);
      return;
    }
    if(e.target.closest("#fvDue")){ QUIZ.useDue(); $("quizBtn").click(); return; }
    if(e.target.closest("#fvQuiz")){ QUIZ.useFav(); $("quizBtn").click(); return; }
    if(e.target.closest("#fvClear")){ if(!sure){ sure = true; render(); } else { FAV.clear(); QUIZ.clearWrong(); sure = false; render(); } }
  });
  $("favBtn").onclick = show;
  ["refBtn","flashBtn","mapBtn","travelBtn","phraseBtn","alphaBtn","regionBtn","readBtn","culBtn","quizBtn"].forEach(id => $(id).addEventListener("click", hide));
  { const ci = $("favBtnIc"); ci.className = "ico-w"; ci.innerHTML = ART.ui("fav"); }
  updDueBadge();
  return {show, hide, render};
})();

/* 把介面上的 emoji 自動換成同風格的小插圖（含之後動態產生的內容） */
const ICONIZE = (function(){
  const MAP = {"💬":"chat","🔊":"speaker","💡":"bulb","📝":"note","🧠":"brain","🔀":"shuffle","📍":"pin","🧭":"compass","🗺":"map","🎵":"music","🏛":"temple","✎":"pencil","♪":"music"};
  const re = /(💬|🔊|💡|📝|🧠|🔀|📍|🧭|🗺|🎵|🏛|✎|♪)️?/;
  const SKIP = {SCRIPT:1, STYLE:1, TEXTAREA:1, INPUT:1, svg:1, SVG:1, text:1, tspan:1};
  function run(root){
    if(!root) return;
    if(root.nodeType === 3){ fix(root); return; }
    if(root.nodeType !== 1 || SKIP[root.nodeName] || root.closest && root.closest("svg")) return;
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {acceptNode: n => (re.test(n.nodeValue) && !(n.parentNode && (SKIP[n.parentNode.nodeName] || n.parentNode.closest("svg")))) ? 1 : 2});
    const todo = []; while(w.nextNode()) todo.push(w.currentNode);
    todo.forEach(fix);
  }
  function fix(t){
    if(!t.parentNode || !re.test(t.nodeValue)) return;
    if(SKIP[t.parentNode.nodeName] || t.parentNode.closest("svg")) return;
    const parts = t.nodeValue.split(new RegExp(re.source, "g"));
    const frag = document.createDocumentFragment();
    parts.forEach((x, i) => {
      if(!x || x === "️") return;
      if(MAP[x]){ const sp = document.createElement("span"); sp.className = "ico-w"; sp.innerHTML = ART.ui(MAP[x]); frag.appendChild(sp); }
      else frag.appendChild(document.createTextNode(i > 0 && MAP[parts[i-1]] ? x.replace(/^ /, "") : x));
    });
    t.parentNode.replaceChild(frag, t);
  }
  run(document.body);
  new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(run))).observe(document.body, {childList:true, subtree:true});
  return {run};
})();

/* ================= 全站搜尋：單字、句型、旅遊地點、站名、省份、短文（含短文裡的單字）、字母 ================= */
const GS = (function(){
  const inp = document.getElementById("searchInput"), box = document.querySelector(".search");
  if(!inp || !box) return {};
  box.style.position = "relative";
  const panel = document.createElement("div"); panel.id = "gsPanel"; panel.hidden = true; box.appendChild(panel);
  const esc = t => String(t == null ? "" : t).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  const norm = t => String(t == null ? "" : t).normalize("NFD").replace(/[̀-ͯ]/g, "").normalize("NFC").toLowerCase();   // 拼音可以不打附加符號；韓文合回音節
  const GROUPS = {vocab:["book","單字"], phrase:["chat","句型"], place:["@temple","旅遊地點"], station:["map","地鐵站名"], prov:["pin","行政區"], read:["note","短文（標題與句子）"], word:["cards","短文裡的單字"], alpha:["alpha","字母"]};
  const gIcon = k => k.charAt(0) === "@" ? ART.place(k.slice(1)) : ART.ui(k, "ico");
  const ORDER = ["vocab","phrase","place","station","prov","word","read","alpha"];
  const CITY = {seoul:"首爾"};
  const click = id => document.getElementById(id).click();
  const later = (f, ms) => setTimeout(f, ms || 100);
  const strip = t => String(t).replace(/\{(X|p|q|I)\}/g, "…");
  let IDX = null, SHOWN = [], OPEN = {};

  function build(){
    const I = [], add = (g, title, sub, hay, go) => { const h = norm(hay.filter(Boolean).join(" ")); I.push({g, title, sub, h, t: norm(title), s: norm(sub), go}); };
    VOCAB.forEach(v => add("vocab", v.thai + "　" + v.roman, v.eng + "　·　" + catLabel(v.cat), [v.thai, v.roman, v.eng, v.tip, (v.hanja || "").replace(/[\uac00-\ud7a3]/g, ""), (v.parts || []).map(p => p.join(" ")).join(" "), v.ex && v.ex.th, v.ex && v.ex.en], q => { click("refBtn"); currentSearch = v.thai; inp.value = v.thai; renderReference(); window.scrollTo(0, 0); }));
    PHRASES.forEach(sc => sc.pats.forEach(p => {
      const words = (p.s || []).map(w => w.join(" "));
      add("phrase", strip(p.th) + "　" + strip(p.ro), strip(p.zh) + "　·　" + sc.t, [p.th, p.ro, p.zh, p.note, sc.t].concat(words), q => { PHR.setQuery(q); click("phraseBtn"); });
    }));
    Object.keys(TRAVEL.MAPS).forEach(mk => TRAVEL.MAPS[mk].places.forEach(p =>
      add("place", p.zh + "　" + p.th, (CITY[mk] || "") + "　·　" + p.ro, [p.zh, p.th, p.ro, p.note], q => { click("travelBtn"); later(() => TRAVEL.goto(mk, p.id), 150); })));
    MAP.nodes().forEach(n => add("station", n.key + "　" + n.ro, (n.th ? n.th + "站　·　" : "") + "地鐵站名", [n.key, n.ro, n.th], q => { click("mapBtn"); later(() => MAP.goto(n.key, true), 50); }));
    PROVINCES.forEach(p => add("prov", p.zh + "　" + p.th + "　" + p.en, p.ro, [p.th, p.ro, p.zh, p.en, p.note], q => { REG.setQuery(q); click("regionBtn"); }));
    READINGS.forEach((r, ri) => {
      const toks = t => t.split(" ").map(x => { const p = x.split("|"); const f = p[2].charAt(0) === "·"; return {th:p[0], ro:p[1], zh: f ? p[2].slice(1) : p[2], fn:f}; });
      add("read", r.th + "　" + r.zh, "短文　·　" + r.ro, [r.th, r.ro, r.zh], q => { click("readBtn"); later(() => READ.openAt(ri, -1, 0)); });
      r.s.forEach((s, si) => {
        const tk = toks(s.t), th = tk.map(k => k.th).join(" "), ro = tk.map(k => k.ro).join(" ");
        add("read", th, s.zh + "　·　〈" + r.zh + "〉第 " + (si + 1) + " 句", [th, ro, s.zh], q => { click("readBtn"); later(() => READ.openAt(ri, si, 0)); });
        const seen = {};
        tk.forEach((k, j) => { if(k.fn || seen[k.th]) return; seen[k.th] = 1;
          add("word", k.th + "　" + k.ro, k.zh + "　·　〈" + r.zh + "〉第 " + (si + 1) + " 句", [k.th, k.ro, k.zh], q => { click("readBtn"); later(() => READ.openAt(ri, si, j)); }); });
      });
    });
    CONSONANTS.forEach(c => add("alpha", c[0] + "　" + c[1], c[2] + "　·　" + c[4] + "　·　子音", [c[0], c[1], c[2], c[6], c[8]], q => { click("alphaBtn"); later(() => ALPHA.cons(c[0]), 150); }));
    VOWELS.forEach((v, i) => add("alpha", v[0] + "　" + v[1], v[2] + "　·　" + v[4] + " " + v[6] + "　·　母音", [v[0], v[1], v[2], v[4], v[5], v[6]], q => { click("alphaBtn"); later(() => ALPHA.vow(i), 150); }));
    return I;
  }
  const shown = id => document.getElementById(id) && document.getElementById(id).style.display === "block";
  function hiddenGroups(){   // 目前這一頁本來就會依搜尋欄篩選的，就不重複列出
    const h = {};
    if(shown("phraseView")) h.phrase = 1;
    if(shown("regionView")) h.prov = 1;
    return h;
  }
  function update(){
    const raw = inp.value.trim();
    if(!raw){ close(); return; }
    if(!IDX) IDX = build();
    const toks = norm(raw).split(/\s+/).filter(Boolean), hide = hiddenGroups(), by = {};
    // 初聲搜尋：「ㅈㅎㅊ」「지ㅎ철」這種含單獨子音的詞，用 KO.has 逐字比對（一個子音對應一個音節）
    const hit = (s, t) => KO.isConsQ(t) ? KO.has(s, t) : s.includes(t);
    const pre = (s, t) => KO.isConsQ(t) ? KO.has([...s].slice(0, [...t].length).join(""), t) : s.startsWith(t);
    IDX.forEach(it => { if(hide[it.g]) return; if(!toks.every(t => hit(it.h, t))) return;
      const sc = it.t === toks.join(" ") ? 0 : pre(it.t, toks[0]) ? 1 : hit(it.t, toks[0]) ? 2 : hit(it.s, toks[0]) ? 2.5 : 3;
      (by[it.g] = by[it.g] || []).push({it, sc}); });
    SHOWN = []; let html = "", total = 0;
    ORDER.forEach(g => { const a = by[g]; if(!a) return;
      a.sort((x, y) => x.sc - y.sc); total += a.length;
      const lim = OPEN[g] ? 40 : 5;
      html += '<div class="gs-h"><span class="gs-t"><span class="gs-ic">' + gIcon(GROUPS[g][0]) + '</span>' + GROUPS[g][1] + '</span><span>' + a.length + '</span></div>';
      a.slice(0, lim).forEach(x => { SHOWN.push(x.it); html += '<button class="gs-row" data-i="' + (SHOWN.length - 1) + '"><b>' + esc(x.it.title) + '</b><small>' + esc(x.it.sub) + '</small></button>'; });
      if(a.length > lim) html += '<button class="gs-more" data-g="' + g + '">還有 ' + (a.length - lim) + ' 筆，全部展開</button>'; });
    panel.innerHTML = total ? html : '<div class="gs-none">全站找不到「' + esc(raw) + '」</div>';
    panel.hidden = false;
  }
  function close(){ panel.hidden = true; }
  panel.addEventListener("mousedown", e => e.preventDefault());   // 點結果時不要先讓輸入欄失焦
  panel.addEventListener("click", e => {
    const m = e.target.closest(".gs-more"); if(m){ OPEN[m.dataset.g] = 1; update(); return; }
    const r = e.target.closest(".gs-row"); if(!r) return;
    const it = SHOWN[+r.dataset.i]; if(!it) return;
    const q = inp.value.trim(); close(); inp.blur(); it.go(q);
  });
  inp.addEventListener("input", () => { OPEN = {}; update(); });
  inp.addEventListener("focus", update);
  inp.addEventListener("keydown", e => { if(e.key === "Escape"){ close(); inp.blur(); } });
  document.addEventListener("click", e => { if(!e.target.closest(".search")) close(); });
  document.getElementById("viewTabs").addEventListener("click", () => setTimeout(() => { if(document.activeElement !== inp) close(); }, 0));
  return {update, close};
})();

const NAV = {snap(){}};   // 返回上一頁改由 uxJs 的網址記錄處理
