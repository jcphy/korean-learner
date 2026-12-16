/* ===== 實用句型頁 ===== */
const PHR = (function(){
  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  /* 語體（附錄 G.5）：y＝해요體（預設，資料的 th/ro）、h＝합니다體（欄位 hap）、b＝반말（欄位 ban）。
     hap、ban 的格式是 {th, ro}（資料格式由「內容」定，見 data/phrases.js 開頭），句型裡一樣可以放 {X}；
     寫成 null 表示這句不用這種語體（例如店員不會對客人用반말），沒有欄位表示資料還沒補。
     切到的語體沒有寫法時，顯示 해요體並加註。 */
  const LV = {y:{t:"해요體", d:"禮貌・日常：對店員、陌生人、同事都可以用"}, h:{t:"합니다體", d:"正式：廣播、簡報、客服、對長輩或上司"}, b:{t:"반말", d:"半語：對很熟的朋友、比自己小的人；對陌生人用會失禮"}};
  const LV_KEY = {h:"hap", b:"ban"};
  let lv = "y", cur = PHRASES[0].id, query = "", scope = null, collapsed = false, showRo = true;   // scope：搜尋時只看某一個情境（再點一次取消）
  const pick = {};
  try { const s = JSON.parse(localStorage.getItem("phr.prefs") || "{}"); if(LV[s.lv]) lv = s.lv; if(s.cur && PHRASES.some(x => x.id === s.cur)) cur = s.cur; if(s.ro === false) showRo = false; } catch(e) {}
  let inited = false;
  const save = () => { try { localStorage.setItem("phr.prefs", JSON.stringify({lv, cur, ro:showRo})); } catch(e) {} };

  const fill = (str, x) => String(str).replace("{X}", x == null ? "{X}" : x).replace(/\s+([.?!])/g, "$1").trim();
  // 某一句（line 或 pat）在語體 L 下的 [韓文, 拼音, 狀態]；狀態：""＝有這個寫法、"na"＝不適用、"todo"＝資料還沒補
  function form(o, L){
    L = L || lv;
    if(L === "y") return [o.th, o.ro, ""];
    const v = o[LV_KEY[L]];
    if(v && v.th) return [v.th, v.ro || "", ""];
    return [o.th, o.ro, v === null || v === "" ? "na" : "todo"];
  }
  const thOf = (o, x, L) => fill(form(o, L)[0], x);
  const roOf = (o, x, L) => fill(form(o, L)[1], x);
  const lvTag = o => { const st = form(o)[2]; if(!st) return "";
    return `<span class="ph-tag ph-lvtag" title="${st === "na" ? "這句通常不用" + LV[lv].t : "這句的" + LV[lv].t + "寫法還沒補上"}">${st === "na" ? "不用" + LV[lv].t : "暫無" + LV[lv].t}</span>`; };

  // 句型：把空格換成可視的方框
  const blankify = (s, filled) => esc(s).replace("{X}", `<span class="ph-blank">${filled ? esc(filled) : "＿＿"}</span>`);

  function patCard(sc, pi){
    const pat = sc.pats[pi], key = sc.id + ":" + pi, si = pick[key] || 0, slot = pat.s[si];
    const th = thOf(pat, slot[0]), ro = roOf(pat, slot[1]), zh = pat.zh.replace("{X}", slot[2]), tpl = form(pat)[0];
    return `<div class="ph-pat" data-key="${key}">
      <div class="ph-tpl"><span class="ph-tag">句型</span>${blankify(fill(tpl))}${lvTag(pat)}<span class="ph-tpl-zh">${blankify(pat.zh.replace(/[。？！]$/, ""))}</span></div>
      <div class="ph-slots">${pat.s.map((x, i) => `<button class="ph-slot${i === si ? " on" : ""}" data-i="${i}">${esc(x[0])}<small>${esc(x[2])}</small></button>`).join("")}</div>
      <div class="ph-out">
        <button class="ph-say" data-say="${esc(th)}" aria-label="唸出來">🔊</button>
        <div class="ph-txt">
          <div class="ph-th">${blankify(fill(tpl), slot[0])}</div>
          ${showRo ? `<div class="ph-ro">${esc(ro)}</div>` : ""}
          <div class="ph-zh">${esc(zh)}</div>
        </div>
      </div>
      ${pat.note ? `<div class="ph-note">💡 ${esc(pat.note)}</div>` : ""}
    </div>`;
  }

  function lineHTML(l){
    const th = thOf(l), ro = roOf(l), them = l.who === "them";
    return `<div class="ph-line ${them ? "them" : "me"}">
      <div class="ph-who">${them ? "對方" : "你"}</div>
      <div class="ph-bub">
        <button class="ph-say" data-say="${esc(th)}" aria-label="唸出來">🔊</button>
        <div class="ph-txt">
          <div class="ph-th">${esc(th)}${lvTag(l)}</div>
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
    document.querySelectorAll("#phGender button").forEach(b => { const on = b.dataset.lv === lv; b.classList.toggle("active", on); b.setAttribute("aria-pressed", on); });
    $("phRo").checked = showRo;
    const body = $("phBody");
    if(query){
      const hit = s => s && KO.has(s, query);   // 含初聲搜尋（ㄱㅅㅎㄴㄷ → 감사합니다）
      const groups = PHRASES.filter(sc => !scope || sc.id === scope).map(sc => ({sc, lines: sc.lines.filter(l => hit(l.th) || hit(l.zh) || hit(l.ro) || hit(thOf(l)) || hit(roOf(l)))})).filter(x => x.lines.length);
      body.innerHTML = groups.length ? groups.map(x => `<div class="ph-group"><div class="ph-gt">${esc(x.sc.t)}</div>${sceneHTML(x.sc, x.lines)}</div>`).join("")
        : `<div class="empty">找不到包含「${esc(query)}」的句子${scope ? "（目前只搜尋「" + esc(PHRASES.find(x => x.id === scope).t) + "」，再點一次該情境可改為搜尋全部）" : ""}。</div>`;
      if(groups.length) body.insertAdjacentHTML("afterbegin", AUTO_BAR);
      return;
    }
    const sc = PHRASES.find(x => x.id === cur);
    body.innerHTML = `<div class="ph-head"><div class="ph-title">${esc(sc.t)}</div><div class="ph-desc">${esc(sc.d)}</div><div class="ph-desc ph-lvnote">${esc(LV[lv].t)}：${esc(LV[lv].d)}</div></div>${sceneHTML(sc)}`;
    body.insertAdjacentHTML("afterbegin", AUTO_BAR);
  }

  // 自動播放的步驟：每個句型把所有替換詞各唸一次（卡片跟著切換），再依序唸這個情境的對話
  function autoSteps(){
    const body = $("phBody"), steps = [];
    if(!query){
      const sc = PHRASES.find(x => x.id === cur);
      sc.pats.forEach((pat, pi) => pat.s.forEach((slot, si) => {
        const key = sc.id + ":" + pi;
        steps.push({key, si, text: thOf(pat, slot[0]), go: () => {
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
    $("phChips").addEventListener("click", e => { const b = e.target.closest("button"); if(!b) return; AUTO.changed();
      if(b.dataset.expand){ collapsed = false; render(); return; }   // 點已收起的目前情境 → 展開全部
      cur = b.dataset.id; if(query) scope = scope === cur ? null : cur; else collapsed = true; save(); render(); });   // 搜尋文字會保留，不會因為按了別的按鈕就被清掉
    // 語體切換：沿用範本裡原本藏起來的 #phGender（泰文版的男女語尾）位置，改成三個語體按鈕
    const lvBox = $("phGender");
    lvBox.hidden = false; lvBox.style.display = ""; lvBox.title = "語體（說話的禮貌程度）"; lvBox.setAttribute("role", "group"); lvBox.setAttribute("aria-label", "語體");
    lvBox.innerHTML = Object.keys(LV).map(k => `<button type="button" data-lv="${k}" title="${esc(LV[k].d)}" lang="ko">${k === "y" ? "해요" : k === "h" ? "합니다" : "반말"}</button>`).join("");
    lvBox.addEventListener("click", e => { const b = e.target.closest("button"); if(!b || !LV[b.dataset.lv]) return; AUTO.changed(); lv = b.dataset.lv; save(); render(); });
    $("phRo").addEventListener("change", e => { showRo = e.target.checked; save(); render(); });
    $("phBody").addEventListener("click", e => {
      const s = e.target.closest(".ph-slot");
      if(s){ const card = s.closest(".ph-pat"); pick[card.dataset.key] = +s.dataset.i; card.outerHTML = patCard(PHRASES.find(x => x.id === card.dataset.key.split(":")[0]), +card.dataset.key.split(":")[1]);
        const nc = document.querySelector(`.ph-pat[data-key="${card.dataset.key}"]`); if(nc){ const b = nc.querySelector(".ph-say"); speak(b.dataset.say); } return; }
      const b = e.target.closest(".ph-say"); if(b) speak(b.dataset.say);
    });
    render();
  }

  // 所有可能唸出的句子（三種語體都算），給產生音檔用
  function allTexts(){
    const out = [];
    ["y", "h", "b"].forEach(L => PHRASES.forEach(sc => {
      sc.pats.forEach(p => { if(form(p, L)[2]) return; p.s.forEach(x => out.push(thOf(p, x[0], L))); });
      sc.lines.forEach(l => { if(!form(l, L)[2]) out.push(thOf(l, null, L)); });
    }));
    return [...new Set(out)];
  }
  function setLevel(v){ if(!LV[v] || v === lv) return; AUTO.changed(); lv = v; save(); if(inited) render(); }
  function setGender(){}   // 泰文版的男女語尾；韓文版沒有，留著給舊的呼叫
  function setQuery(v){ AUTO.changed(); query = (v || "").trim(); if(!query) scope = null; if(inited) render(); }
  return {init, render, allTexts, setGender, setLevel, level: () => lv, setQuery, autoSteps, pickOf: key => pick[key], getQuery: () => query};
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

document.getElementById("voiceToggle").addEventListener("click", e => { const b = e.target.closest("button"); if(b && b.dataset.mute){ setMuted(!MUTED); return; } if(b){ setVoice(b.dataset.v); speak("안녕하세요"); } });
setVoice(VOICE);
setMuted(MUTED);

