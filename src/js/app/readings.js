/* ===== 短文閱讀：點字看意思、整句／全文朗讀、搭配字卡 ===== */
const READ = (function(){
  let cur = null, tab = "read", showRo = true, showZh = false, inited = false;
  let deck = [], di = 0, flipped = false, selTok = null;
  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  const toks = t => t.split(" ").map(x => { const p = x.split("|"); const f = p[2].charAt(0) === "·"; const m = VOICE === "m"; return {th:m ? toMaleTh(p[0]) : p[0], ro:m ? toMaleRo(p[1]) : p[1], zh: f ? p[2].slice(1) : p[2], fn:f}; });   // 男聲：ฉัน→ผม、ค่ะ／คะ→ครับ
  const rdTitle = s => VOICE === "m" ? toMaleTh(s) : s;
  const rdRo = s => VOICE === "m" ? toMaleRo(s) : s;
  const DICE = ART.ui("shuffle");
  const rdIcon = r => ART.ui("rd_" + r.id, "ico rd-svg") || r.ic;
  const sentTh = s => toks(s.t).map(k => k.th).join(" ");   // 韓文詞間有空格（泰文版是 join(""))
  const sentRo = s => toks(s.t).map(k => k.ro).join(" ");
  function buildDeck(r){
    const seen = {}, out = [];
    r.s.forEach(s => toks(s.t).forEach(k => {
      if(k.fn || seen[k.th]) return; seen[k.th] = 1;
      const e = READ_EX[k.th]; out.push({th:k.th, ro:k.ro, zh:k.zh, ex: e ? {th:rdTitle(e[0]), ro:VOICE === "m" ? toMaleRo(e[1]) : e[1], zh:e[2]} : {th:sentTh(s), ro:sentRo(s), zh:s.zh}});
    }));
    return out;
  }
  let lvTab = 1; try { const v = +localStorage.getItem("rd.lv"); if(v >= 1 && v <= 3) lvTab = v; } catch(e) {}
  function renderList(){
    const LV = {1:"初級", 2:"中級", 3:"高級"}, SUB = {1:"約 6 句", 2:"約 20 句以上", 3:"約 50 句"};
    const tabs = [1, 2, 3].map(lv => '<button data-lv="' + lv + '" class="' + (lv === lvTab ? "active" : "") + '">' + LV[lv] + '（' + READINGS.filter(r => r.lv === lv).length + '）</button>').join("");
    const items = READINGS.map((r, i) => r.lv === lvTab ? '<button class="rd-item" data-i="' + i + '"><span class="rd-ic">' + rdIcon(r) + '</span><span class="rd-tt"><b>' + esc(rdTitle(r.th)) + '</b><small>' + esc(rdRo(r.ro)) + '</small><span>' + esc(r.zh) + '　·　' + r.s.length + ' 句</span></span></button>' : "").join("");
    $("rdBody").innerHTML = '<div class="rd-intro">用簡單的韓文，認識韓國的生活、飲食、交通與文化。依難度分成初級、中級、高級三個子頁面，由短到長慢慢讀。點文章裡的字可以看拼音與意思，也可以用字卡複習。</div>' +
      '<div class="mode-toggle rd-lvtabs" id="rdLvTabs">' + tabs + '</div><button class="rd-rand" id="rdRand">' + DICE + '隨機一篇</button>' +
      '<div class="rd-lv lv' + lvTab + '">' + LV[lvTab] + '　·　' + SUB[lvTab] + '</div><div class="rd-list">' + items + '</div>';
  }
  function renderPassage(){
    const r = cur;
    const head = '<div class="rd-head"><div class="rd-topbar"><button class="rd-back" id="rdBack">← 全部短文</button><button class="rd-rand sm" id="rdRand">' + DICE + '隨機一篇</button></div><div class="rd-title" data-th="' + esc(rdTitle(r.th)) + '"><span class="rd-ic">' + rdIcon(r) + '</span><div><b>' + esc(rdTitle(r.th)) + '</b><small>' + esc(rdRo(r.ro)) + '　' + esc(r.zh) + '</small></div><button class="rd-say" id="rdTitleSay" aria-label="唸標題">🔊</button></div>' +
      '<div class="mode-toggle rd-tabs"><button data-tab="read" class="' + (tab === "read" ? "active" : "") + '">閱讀</button><button data-tab="words" class="' + (tab === "words" ? "active" : "") + '">單字表（' + deck.length + '）</button><button data-tab="cards" class="' + (tab === "cards" ? "active" : "") + '">字卡（' + deck.length + '）</button></div></div>';
    if(tab === "words"){
      $("rdBody").innerHTML = head + '<div class="auto-bar"><button class="auto-btn" type="button">▶ 自動播放</button><span class="auto-n">依序唸出這篇的單字</span></div><div class="rd-wl">' + deck.map(c => '<div class="rd-wr"><div class="rd-wm"><div class="rd-wt"><b>' + esc(c.th) + '</b><span class="rd-wro">' + esc(c.ro) + '</span><span class="rd-wzh">' + esc(c.zh) + '</span></div><button class="rd-say sm" data-say="' + esc(c.th) + '" aria-label="唸單字">🔊</button></div><div class="rd-we"><div class="rd-we-t"><div class="rd-ex-th">' + esc(c.ex.th) + '</div><div class="rd-ex-ro">' + esc(c.ex.ro) + '</div><div class="rd-ex-zh">' + esc(c.ex.zh) + '</div></div><button class="rd-say sm" data-say="' + esc(c.ex.th) + '" aria-label="唸例句">🔊</button></div></div>').join("") + '</div>';
      ICONIZE && ICONIZE.run && ICONIZE.run($("rdBody")); return; }
    if(tab === "cards"){ $("rdBody").innerHTML = head + '<div id="rdCards"></div>'; renderCard(); return; }
    let h = head + '<div class="auto-bar"><button class="auto-btn" type="button">▶ 自動播放</button><span class="auto-n">依序唸出標題和全文，點任一句可以跳過去（左右滑動換上一篇／下一篇）</span></div><div class="rd-tools"><label class="ph-check"><input type="checkbox" id="rdRo"' + (showRo ? " checked" : "") + '> 拼音</label><label class="ph-check"><input type="checkbox" id="rdZh"' + (showZh ? " checked" : "") + '> 全部翻譯</label></div><div class="rd-text' + (showRo ? " ro" : "") + '">';
    r.s.forEach((s, i) => {
      h += '<div class="rd-sent" data-i="' + i + '" data-th="' + esc(sentTh(s)) + '"><button class="rd-say sm" data-sent="' + i + '" aria-label="播放這句">🔊</button><div class="rd-toks">' +
        toks(s.t).map((k, j) => '<span class="rd-tok' + (k.fn ? " fn" : "") + '" data-i="' + i + '" data-j="' + j + '"><span class="th">' + esc(k.th) + '</span><span class="ro">' + esc(k.ro) + '</span></span>').join(" ") +
        '</div><div class="rd-zh' + (showZh ? " show" : "") + '">' + esc(s.zh) + '</div></div>';
    });
    h += '</div><div class="rd-pop" id="rdPop"></div>';
    $("rdBody").innerHTML = h;
    ICONIZE && ICONIZE.run && ICONIZE.run($("rdBody"));
  }
  function showPop(i, j){
    const k = toks(cur.s[i].t)[j];
    document.querySelectorAll(".rd-tok.sel").forEach(e => e.classList.remove("sel"));
    const el = document.querySelector('.rd-tok[data-i="' + i + '"][data-j="' + j + '"]'); if(el) el.classList.add("sel");
    selTok = k;
    const pop = $("rdPop");
    pop.innerHTML = '<div class="rd-pop-main"><div><div class="rd-pth">' + esc(k.th) + '</div><div class="rd-pro">' + esc(k.ro) + '</div><div class="rd-pzh">' + esc(k.zh) + (k.fn ? ' <span class="rd-fn">功能詞</span>' : "") + '</div></div><button class="rd-say" id="rdPopSay" aria-label="播放">🔊</button></div>';
    pop.classList.add("show");
    ICONIZE && ICONIZE.run && ICONIZE.run(pop);
    speak(k.th);
  }
  function renderCard(){
    const c = deck[di], box = $("rdCards"); if(!box) return;
    box.innerHTML = '<div class="rd-card' + (flipped ? " flipped" : "") + '" id="rdCard"><div class="rd-face">' +
      (flipped ? '<div class="rd-cth sm">' + esc(c.th) + '</div><div class="rd-czh">' + esc(c.zh) + '</div><div class="rd-ex"><div class="rd-ex-th">' + esc(c.ex.th) + '</div><div class="rd-ex-ro">' + esc(c.ex.ro) + '</div><div class="rd-ex-zh">' + esc(c.ex.zh) + '</div></div>'
               : '<div class="rd-cth">' + esc(c.th) + '</div><div class="rd-cro">' + esc(c.ro) + '</div><div class="rd-hint">點一下翻面看意思</div>') +
      '</div></div><div class="rd-nav"><button class="icon-btn" id="rdPrev">← 上一張</button><span class="rd-prog">' + (di + 1) + ' / ' + deck.length + '</span><button class="icon-btn" id="rdNext">下一張 →</button></div><div class="rd-nav"><button class="icon-btn" id="rdCSay">🔊 唸單字</button>' + (flipped ? '<button class="icon-btn" id="rdExSay">🔊 唸例句</button>' : '') + '<button class="icon-btn" id="rdShuf">🔀 洗牌</button></div>';
    ICONIZE && ICONIZE.run && ICONIZE.run(box);
  }
  function randomOpen(){ const pool = READINGS.map((r, i) => r.lv === lvTab ? i : -1).filter(i => i >= 0); const n = pool.length; if(!n) return; const c = cur ? READINGS.indexOf(cur) : -1; let k = Math.floor(Math.random() * n); if(n > 1 && pool[k] === c) k = (k + 1 + Math.floor(Math.random() * (n - 1))) % n; const i = pool[k]; open(i); }
  function open(i){ cur = READINGS[i]; lvTab = cur.lv; deck = buildDeck(cur); di = 0; flipped = false; tab = "read"; renderPassage(); window.scrollTo(0, 0); }
  let _pt = 0;
  function playAll(){   // 先唸標題，再一句一句唸全文（只有在「閱讀」頁才唸全文）
    const tok = ++_pt, r = cur; let n = -1; const sents = r.s.map(sentTh);
    const go = () => {
      if(tok !== _pt || cur !== r || MUTED) return;
      document.querySelectorAll(".rd-sent.playing").forEach(e => e.classList.remove("playing"));
      if(n >= sents.length || (n >= 0 && !document.querySelector(".rd-text"))) return;
      if(n >= 0){ const el = document.querySelector('.rd-sent[data-i="' + n + '"]'); if(el){ el.classList.add("playing"); el.scrollIntoView({block:"center", behavior:"smooth"}); } }
      speak(n < 0 ? rdTitle(r.th) : sents[n]); n++;
      if(!document.querySelector(".rd-text") && n > 0) return;
      const a = _audioEl;
      if(a){ a.onended = () => setTimeout(go, 350); a.onerror = () => setTimeout(go, 350); }
      else setTimeout(go, 1500);
    };
    go();
  }
  let _rdSw = false, _tx = 0, _ty = 0;
  function neighbor(d){   // 同一個難度裡的前一篇／後一篇（頭尾相接）
    const pool = READINGS.map((r, i) => r.lv === cur.lv ? i : -1).filter(i => i >= 0);
    const k = pool.indexOf(READINGS.indexOf(cur)); if(k < 0 || pool.length < 2) return -1;
    return pool[(k + d + pool.length) % pool.length];
  }
  let _px = 0, _py = 0, _pok = false;
  function go(d){ if(!deck.length) return; di = (di + d + deck.length) % deck.length; flipped = false; renderCard(); pageAnim($("rdCard"), d); speak(deck[di].th); }   // 換到另一張就自動唸
  function init(){
    if(inited) return; inited = true;
    $("readView").addEventListener("touchstart", e => {   // 閱讀中的短文：左滑下一篇、右滑上一篇
      _pok = false; if(!cur || e.touches.length !== 1) return;
      const el = e.target; if(!el.closest || el.closest("#rdCard, .rd-pop, input, textarea, select, .rd-tools")) return;
      for(let n = el; n && n !== $("readView"); n = n.parentElement){ if(n.scrollWidth > n.clientWidth + 4){ const ox = getComputedStyle(n).overflowX; if(ox === "auto" || ox === "scroll") return; } }
      const t = e.touches[0]; _px = t.clientX; _py = t.clientY; _pok = true; }, {passive:true});
    $("readView").addEventListener("touchend", e => {
      if(!_pok || !cur) return; _pok = false;
      const t = e.changedTouches[0], dx = t.clientX - _px, dy = t.clientY - _py;
      if(Math.abs(dx) < 70 || Math.abs(dx) < Math.abs(dy) * 1.6) return;
      const d = dx < 0 ? 1 : -1, i = neighbor(d); if(i < 0) return;
      AUTO.changed(); _pt++; open(i); pageAnim($("rdBody"), d); }, {passive:true});
    $("readView").addEventListener("touchstart", e => { if(!e.target.closest("#rdCard")) return; const t = e.touches[0]; _tx = t.clientX; _ty = t.clientY; _rdSw = false; }, {passive:true});
    $("readView").addEventListener("touchend", e => { if(!e.target.closest("#rdCard")) return; const t = e.changedTouches[0], dx = t.clientX - _tx, dy = t.clientY - _ty;
      if(Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5){ _rdSw = true; go(dx < 0 ? 1 : -1); } }, {passive:true});
    document.addEventListener("keydown", e => { if(currentMode !== "read" || tab !== "cards" || !cur || e.metaKey || e.ctrlKey || e.altKey) return;
      const tg = e.target, tag = tg && tg.tagName; if(tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if(e.key === "ArrowRight"){ e.preventDefault(); go(1); } else if(e.key === "ArrowLeft"){ e.preventDefault(); go(-1); } });
    $("readView").addEventListener("click", e => {
      const t = e.target;
      const it = t.closest(".rd-item"); if(it){ open(+it.dataset.i); return; }
      const lvb = t.closest("#rdLvTabs button"); if(lvb){ lvTab = +lvb.dataset.lv; try { localStorage.setItem("rd.lv", lvTab); } catch(e) {} renderList(); return; }
      if(t.closest("#rdRand")){ randomOpen(); return; }
      if(t.closest("#rdBack")){ cur = null; renderList(); return; }
      const tabb = t.closest(".rd-tabs button"); if(tabb){ tab = tabb.dataset.tab; flipped = false; renderPassage(); return; }
      const sb = t.closest("[data-sent]"); if(sb){ speak(sentTh(cur.s[+sb.dataset.sent])); return; }
      const hs = t.closest(".rd-say[data-say]"); if(hs){ speak(hs.dataset.say); return; }
      if(t.closest("#rdPopSay")){ if(selTok) speak(selTok.th); return; }
      const tk = t.closest(".rd-tok"); if(tk){ showPop(+tk.dataset.i, +tk.dataset.j); return; }
      if(t.closest("#rdTitleSay")){ AUTO.stop(); speak(cur ? rdTitle(cur.th) : ""); return; }
      if(t.closest("#rdCard")){ if(_rdSw){ _rdSw = false; return; } flipped = !flipped; renderCard(); return; }
      if(t.closest("#rdNext")){ go(1); return; }
      if(t.closest("#rdPrev")){ go(-1); return; }
      if(t.closest("#rdCSay")){ speak(deck[di].th); return; }
      if(t.closest("#rdExSay")){ speak(deck[di].ex.th); return; }
      if(t.closest("#rdShuf")){ deck = shuffle(deck); di = 0; flipped = false; renderCard(); return; }
    });
    $("readView").addEventListener("change", e => {
      if(e.target.id === "rdRo"){ showRo = e.target.checked; document.querySelector(".rd-text").classList.toggle("ro", showRo); }
      if(e.target.id === "rdZh"){ showZh = e.target.checked; document.querySelectorAll(".rd-zh").forEach(z => z.classList.toggle("show", showZh)); }
    });
    renderList();
  }
  function allTexts(){
    const out = [];
    READINGS.forEach(r => { out.push(r.th); out.push(toMaleTh(r.th)); r.s.forEach(s => { out.push(sentTh(s)); toks(s.t).forEach(k => out.push(k.th)); }); });
    Object.values(READ_EX).forEach(e => out.push(e[0]));
    return out;
  }
  function openAt(i, si, j){ init(); open(i); if(si >= 0){ const el = document.querySelector('.rd-tok[data-i="' + si + '"][data-j="' + j + '"]'); if(el){ showPop(si, j); el.scrollIntoView({block:"center"}); } } }
  function home(){ if(!inited) return; cur = null; renderList(); window.scrollTo(0, 0); }
  function refresh(){ if(!inited) return; if(cur) renderPassage(); else renderList(); }
  return {init, allTexts, openAt, home, refresh};
})();

function hideRead(){
  document.getElementById("readView").style.display = "none";
  document.getElementById("readBtn").classList.remove("active");
}
["refBtn","flashBtn","mapBtn","travelBtn","phraseBtn","alphaBtn","regionBtn"].forEach(id => document.getElementById(id).addEventListener("click", hideRead));
let readReady = false;
document.getElementById("readBtn").onclick = () => {
  currentMode = "read";
  hideTravel(); hidePhrases(); hideAlpha(); hideRegion();
  ["refBtn","flashBtn","mapBtn"].forEach(id => document.getElementById(id).classList.remove("active"));
  document.getElementById("readBtn").classList.add("active");
  ["referenceView","flashcardView","mapView"].forEach(id => document.getElementById(id).style.display = "none");
  document.getElementById("readView").style.display = "block";
  setChrome(false);
  if(!readReady){ READ.init(); readReady = true; } else READ.home();   // 按「短文」一律回到全部短文的清單
};

