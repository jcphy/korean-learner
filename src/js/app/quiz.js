/* ===== 測驗 ===== */
/* 對錯標記：打勾／叉叉＋泰文（ถูกต้อง 正確、ผิด 錯） */
const aqMarkHTML = ok => `<span class="aq-v ${ok ? "ok" : "bad"}" role="img" aria-label="${ok ? "答對" : "答錯"}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ok ? "M5.5 12.6l4.2 4.2 8.8-9.4" : "M7 7l10 10M17 7L7 17"}"/></svg><span class="thai" lang="th">${ok ? "ถูกต้อง" : "ผิด"}</span></span>`;

const QUIZ = (function(){
  const $ = id => document.getElementById(id);
  const body = () => $("quizBody");
  const ALL = (() => { const seen = new Set(); return VOCAB.filter(v => v.eng && !seen.has(v.thai) && seen.add(v.thai)); })();
  const BYENG = {}; ALL.forEach(v => { (BYENG[v.eng] = BYENG[v.eng] || []).push(v); });
  const BYTHAI = {}; ALL.forEach(v => { BYTHAI[v.thai] = v; });
  const MODES = [
    {id:"th2zh",  t:"泰→中",       d:"看泰文選意思", pts:10},
    {id:"zh2th",  t:"中→泰",       d:"看中文選泰文", pts:10},
    {id:"listen", t:"聽音選義", d:"聽發音選意思", pts:12},
    {id:"spell",  t:"拼寫",        d:"看中文，用泰文鍵盤打出來（高難度）", pts:20, hard:true},
    {id:"dict",   t:"聽寫",        d:"聽發音，用泰文鍵盤打出來（最高難度）", pts:25, hard:true}
  ];
  const MODE = {}; MODES.forEach(m => { MODE[m.id] = m; });
  const GAMES = [
    {id:"t60",  t:"60 秒",  ic:"timer", sec:60},
    {id:"t120", t:"120 秒", ic:"timer", sec:120},
    {id:"n10",  t:"10 題",    n:10},
    {id:"n20",  t:"20 題",    n:20},
    {id:"n0",   t:"自由練習", n:0}
  ];
  let S = {groups:[], wrong:false, modes:["th2zh","zh2th","listen"], game:"t60", ro:false};
  try{ const p = JSON.parse(localStorage.getItem("quiz.prefs") || "{}");
    if(Array.isArray(p.groups)) S.groups = p.groups.filter(g => GROUP_LABEL[g]);
    if(Array.isArray(p.modes) && p.modes.some(m => MODE[m])) S.modes = p.modes.filter(m => MODE[m]);
    if(GAMES.some(g => g.id === p.game)) S.game = p.game;
    S.ro = !!p.ro; }catch(e){}
  let WR = {}; try{ WR = JSON.parse(localStorage.getItem("quiz.wrong") || "{}") || {}; }catch(e){}
  let BEST = {}; try{ BEST = JSON.parse(localStorage.getItem("quiz.best") || "{}") || {}; }catch(e){}
  const savePrefs = () => { try{ localStorage.setItem("quiz.prefs", JSON.stringify({groups:S.groups, modes:S.modes, game:S.game, ro:S.ro})); }catch(e){} };
  const saveWrong = () => { try{ localStorage.setItem("quiz.wrong", JSON.stringify(WR)); }catch(e){} };
  const saveBest = () => { try{ localStorage.setItem("quiz.best", JSON.stringify(BEST)); }catch(e){} };
  const wrongCount = () => Object.keys(WR).filter(t => BYTHAI[t]).length;

  let G = null;          // 目前這一局
  let tickT = 0, nextT = 0;

  const norm = s => String(s).normalize("NFC").replace(/ํา/g, "ำ").replace(/[\s​‌‍]/g, "");
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const hasArt = v => ART.hasFood(v.thai, v.cat);
  const hasMp3 = v => !!audioFor(v.thai);

  const dueCount = () => favMerged().filter(v => SRS.isDue(v.thai)).length;
  const favMerged = () => ALL.filter(v => FAV.has(v.thai) || WR[v.thai]);
  function rollRand(){
    if(!S.rand) return null;
    const gs = CAT_GROUPS.map(g => g.id).filter(id => ALL.some(v => GROUP_OF[v.cat] === id));
    return gs.length ? pick(gs) : null;
  }
  function poolOf(rg){
    let list = ALL;
    if(S.due) list = list.filter(v => (FAV.has(v.thai) || WR[v.thai]) && SRS.isDue(v.thai));
    else if(S.fav) list = list.filter(v => FAV.has(v.thai) || WR[v.thai]);
    else if(S.rand && rg) list = list.filter(v => GROUP_OF[v.cat] === rg);
    else if(S.groups.length) list = list.filter(v => S.groups.includes(GROUP_OF[v.cat]));
    return list;
  }

  /* ---------- 設定畫面 ---------- */
  function showSetup(){
    stopTimers(); G = null; document.body.classList.remove("qz-full");
    const n = S.rand ? ALL.length : poolOf().length;
    const allOn = !S.rand && !S.fav && !S.due && !S.groups.length, fc = favMerged().length, dc = dueCount();
    const gChips = `<button class="qz-chip${allOn ? " on" : ""}" data-qa="all">全部<small>${ALL.length}</small></button>` +
      CAT_GROUPS.map(g => `<button class="qz-chip${!S.rand && !S.fav && !S.due && S.groups.includes(g.id) ? " on" : ""}" data-qa="grp" data-id="${g.id}">${g.t}<small>${groupCount(g.id)}</small></button>`).join("") +
      `<button class="qz-chip${S.rand ? " on" : ""}" data-qa="rand"><span class="ico-w">${ART.ui("shuffle")}</span>隨機單元</button>` +
      `<button class="qz-chip${S.due ? " on" : ""}" data-qa="due">今日複習<small>${dc}</small></button>` +
      `<button class="qz-chip${S.fav ? " on" : ""}" data-qa="fav"><span class="ico-w">${ART.ui("fav")}</span>收藏<small>${fc}</small></button>`;
    const mChips = MODES.map(m => `<button class="qz-chip${S.modes.includes(m.id) ? " on" : ""}" data-qa="mode" data-id="${m.id}" title="${m.d}">${m.t}</button>`).join("");
    const gmChips = GAMES.map(g => `<button class="qz-chip${S.game === g.id ? " on" : ""}" data-qa="game" data-id="${g.id}">${g.ic ? '<span class="ico-w">' + ART.ui(g.ic) + "</span>" : ""}${g.t}</button>`).join("");
    const bestKey = S.game, b = BEST[bestKey];
    body().innerHTML = `
      <div class="qz-card"><p class="qz-h">範圍</p><div class="qz-chips">${gChips}</div>
        <div class="qz-note">${S.due ? (dc ? "今天有 " + dc + " 個字該複習（收藏與答錯的字）：答對會隔更久再出現，答錯就繼續留在今天。" : "今天沒有要複習的字，明天再來！") : S.fav && !fc ? "還沒有收藏的單字，到單字表或字卡按愛心「收藏」加入；答錯的字也會自動收進來。" : S.rand ? "每一局會隨機抽一個單元來考。" : S.fav ? "收藏範圍含手動收藏與答錯的字，共 " + n + " 個單字。" : "目前範圍共 " + n + " 個單字。"}</div></div>
      <div class="qz-card"><p class="qz-h">題型（可複選，會隨機混出）</p><div class="qz-chips">${mChips}</div>
        <div class="qz-note">拼寫、聽寫要用泰文鍵盤輸入，答對分數較高；用了「提示」分數減半。</div></div>
      <div class="qz-card"><p class="qz-h">玩法</p><div class="qz-chips">${gmChips}</div>
        <div class="qz-note">限時：時間內看你能答幾題。答對 +10～25 分，連對有加成。<br><label style="cursor:pointer"><input type="checkbox" id="qzRo" ${S.ro ? "checked" : ""}> 顯示羅馬拼音（泰→中、中→泰）</label></div></div>
      <button class="qz-go" id="qzStart" ${n ? "" : "disabled"}>開始</button>
      <div class="qz-best">${b ? "這個玩法的最高分：" + b + " 分" : ""}</div>`;
  }

  function onSetupClick(e){
    const b = e.target.closest("[data-qa]"); if(!b) return;
    const a = b.dataset.qa, id = b.dataset.id;
    if(a === "all"){ S.groups = []; S.rand = false; S.fav = false; S.due = false; }
    else if(a === "due"){ S.due = !S.due; if(S.due){ S.fav = false; S.rand = false; S.groups = []; } }
    else if(a === "fav"){ S.fav = !S.fav; if(S.fav){ S.rand = false; S.due = false; S.groups = []; } }
    else if(a === "rand"){ S.rand = !S.rand; if(S.rand){ S.fav = false; S.due = false; S.groups = []; } }
    else if(a === "grp"){ S.rand = false; S.fav = false; S.due = false; const i = S.groups.indexOf(id); if(i >= 0) S.groups.splice(i, 1); else S.groups.push(id); }
    else if(a === "mode"){ const i = S.modes.indexOf(id); if(i >= 0){ if(S.modes.length > 1) S.modes.splice(i, 1); } else S.modes.push(id); }
    else if(a === "game"){ S.game = id; }
    savePrefs(); showSetup();
  }

  /* ---------- 出題 ---------- */
  function distract(v, n, filter){
    const bad = w => w.thai === v.thai || w.eng === v.eng || (filter && !filter(w));
    const out = [], seen = new Set([v.eng]);
    const add = w => { if(out.length < n && !seen.has(w.eng)){ seen.add(w.eng); out.push(w); } };
    shuffle(ALL.filter(w => w.cat === v.cat && !bad(w))).forEach(add);
    if(out.length < n) shuffle(ALL.filter(w => GROUP_OF[w.cat] === GROUP_OF[v.cat] && !bad(w))).forEach(add);
    if(out.length < n) shuffle(ALL.filter(w => !bad(w))).forEach(add);
    return out;
  }
  function modeFor(v){
    if(G.review){
      const b = SRS.box(v.thai);
      const want = b >= 4 ? ["spell","dict"] : b >= 2 ? ["zh2th","listen"] : ["th2zh","listen"];
      for(const m of shuffle(want)){
        if(m === "pic" && !hasArt(v)) continue;
        if((m === "listen" || m === "dict") && !hasMp3(v)) continue;
        if((m === "spell" || m === "dict") && (v.thai.length > 14 || v.thai.indexOf(" ") >= 0)) continue;
        return m;
      }
      return b >= 2 ? "zh2th" : "th2zh";
    }
    const ms = shuffle(G.modes);
    for(const m of ms){
      if(m === "pic" && !hasArt(v)) continue;
      if((m === "spell" || m === "dict") && (v.thai.length > 14 || v.thai.indexOf(" ") >= 0)) continue;
      return m;
    }
    return G.modes.includes("zh2th") ? "zh2th" : "th2zh";
  }
  function nextWord(){
    if(!G.queue.length){
      let q = G.pool.slice();
      if(!S.fav) G.pool.forEach(v => { if(WR[v.thai]) q.push(v); });   // 錯題本裡的字多出現一次
      q = shuffle(q);
      if(G.last && q.length > 1 && q[0].thai === G.last) q.push(q.shift());
      G.queue = q;
    }
    return G.queue.shift();
  }
  function makeQ(){
    const v = nextWord(); G.last = v.thai;
    let m = modeFor(v);
    if(m === "pic" && !G.modes.includes("pic")) m = "th2zh";
    const q = {v, m, locked:false, hint:false};
    if(m === "th2zh" || m === "listen"){
      q.opts = shuffle([v, ...distract(v, 3)]);
    }else if(m === "zh2th"){
      q.opts = shuffle([v, ...distract(v, 3)]);
    }else if(m === "pic"){
      q.opts = shuffle([v, ...distract(v, 3, hasArt)]);
      if(q.opts.length < 4) q.opts = shuffle([v, ...distract(v, 3)]);
    }
    return q;
  }

  /* ---------- 進行畫面 ---------- */
  function start(list, randLabel, gmo){
    stopTimers();
    const gm = gmo || GAMES.find(g => g.id === S.game) || GAMES[0];
    document.body.classList.add("qz-full"); window.scrollTo(0, 0);
    G = {randLabel, pool:list, queue:[], review: !!(gmo && gmo.id === "review"), modes: gmo && gmo.id === "review" ? MODES.map(m => m.id) : S.modes.slice(), gm, score:0, streak:0, bestStreak:0, correct:0, total:0, wrongs:[], wrongSet:new Set(), q:null, last:"", done:false};
    if(gm.sec){ G.endAt = Date.now() + gm.sec * 1000; tickT = setInterval(tick, 200); }
    body().innerHTML = `
      <div class="qz-top"><span class="qz-score" id="qzScore">0</span><span class="qz-combo" id="qzCombo"></span>
        <div class="qz-prog" id="qzProg"><i id="qzBar"></i></div><span class="qz-clock" id="qzClock"></span><button class="qz-x" id="qzQuit" title="結束">✕</button></div>
      ${randLabel ? `<div class="qz-note" style="text-align:center;margin:-4px 0 8px">本局單元：${randLabel}</div>` : ""}<div id="qzStage"></div>`;
    updTop(); nextQ();
  }
  function stopTimers(){ clearInterval(tickT); tickT = 0; clearTimeout(nextT); nextT = 0; }
  function tick(){
    if(!G || G.done) return;
    const left = Math.max(0, G.endAt - Date.now());
    if(left <= 0){ finish(); return; }
    updTop();
  }
  function updTop(){
    if(!G || !$("qzScore")) return;
    $("qzScore").textContent = G.score;
    $("qzCombo").textContent = G.streak >= 2 ? "連對 " + G.streak : "";
    const gm = G.gm;
    if(gm.sec){
      const left = Math.max(0, G.endAt - Date.now());
      $("qzBar").style.width = (left / (gm.sec * 1000) * 100) + "%";
      $("qzProg").classList.toggle("low", left < 10000);
      $("qzClock").textContent = Math.ceil(left / 1000) + "s";
    }else if(gm.n){
      $("qzBar").style.width = (G.total / gm.n * 100) + "%";
      $("qzClock").textContent = G.total + "/" + gm.n;
    }else{
      $("qzBar").style.width = "0%"; $("qzClock").textContent = "第 " + (G.total + 1) + " 題";
    }
  }
  function playQ(text){ const m = MUTED; MUTED = false; try{ speak(text); }finally{ MUTED = m; } }

  function nextQ(){
    clearTimeout(nextT); nextT = 0;
    if(!G || G.done) return;
    if(G.gm.n && G.total >= G.gm.n){ finish(); return; }
    const q = makeQ(); G.q = q;
    const v = q.v, st = $("qzStage"); if(!st) return;
    const tag = `<span class="qz-tag">${MODE[q.m].t}</span>`;
    let h = "";
    const optsHTML = (cls) => {
      const long = q.opts.some(o => (cls === "th" ? o.thai.length > 9 : o.eng.length > 11));
      return `<div class="qz-opts${long ? " one" : ""}" id="qzOpts">` + q.opts.map((o, i) => cls === "th"
        ? `<button class="qz-opt th" data-i="${i}">${escH(o.thai)}${S.ro && q.m === "zh2th" ? `<div class="qz-ro">${escH(o.roman)}</div>` : ""}</button>`
        : `<button class="qz-opt" data-i="${i}">${escH(o.eng)}</button>`).join("") + `</div>`;
    };
    if(q.m === "th2zh"){
      h = `<div class="qz-card qz-q">${tag}<div class="qz-th">${escH(v.thai)}</div>${S.ro ? `<div class="qz-ro">${escH(v.roman)}</div>` : ""}<button class="qz-say" data-say="${escH(v.thai)}">🔊</button></div>` + optsHTML("zh");
    }else if(q.m === "zh2th"){
      h = `<div class="qz-card qz-q">${tag}<div class="qz-zh">${escH(v.eng)}</div></div>` + optsHTML("th");
    }else if(q.m === "listen"){
      h = `<div class="qz-card qz-q">${tag}<div><button class="qz-big-say" data-say="${escH(v.thai)}" aria-label="播放">${ART.ui("speaker") || "🔊"}</button></div><div class="qz-hint">點喇叭可以再聽一次</div></div>` + optsHTML("zh");
    }else if(q.m === "pic"){
      h = `<div class="qz-card qz-q">${tag}<div class="qz-art">${ART.food(v.thai, v.cat)}</div></div>` + optsHTML("th");
    }else{
      const dict = q.m === "dict";
      h = `<div class="qz-card qz-q">${tag}` + (dict
        ? `<div><button class="qz-big-say" data-say="${escH(v.thai)}" aria-label="播放">${ART.ui("speaker") || "🔊"}</button></div><div class="qz-hint">聽音，用泰文鍵盤打出這個字</div>`
        : `<div class="qz-zh">${escH(v.eng)}</div><div class="qz-hint">用泰文鍵盤打出這個字</div>`) +
        `<div id="qzHintLine" class="qz-hint"></div></div>
        <input id="qzIn" class="qz-in" lang="th" type="text" inputmode="text" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false">
        <div class="qz-row"><button id="qzHint">提示</button><button id="qzSkip">不會</button><button class="pri" id="qzSubmit">送出</button></div>`;
    }
    h += `<div id="qzFb"></div>`;
    st.innerHTML = h;
    updTop();
    if(q.m === "listen" || q.m === "dict") setTimeout(() => { if(G && G.q === q && !q.locked) playQ(v.thai); }, 150);
    if(q.m === "spell" || q.m === "dict") setTimeout(() => { const i = $("qzIn"); if(i) try{ i.focus(); }catch(e){} }, 60);
    if(q.m !== "spell" && q.m !== "dict"){ q.opts.forEach(o => prefetchAudio(o.thai)); }
  }

  function basePts(q){ return MODE[q.m].pts; }
  function judge(ok, q, typed){
    if(q.locked || !G || G.done) return;
    q.locked = true; G.total++;
    const v = q.v;
    const tracked = FAV.has(v.thai) || WR[v.thai];
    let pts = 0;
    if(ok){
      G.correct++; G.streak++; if(G.streak > G.bestStreak) G.bestStreak = G.streak;
      pts = Math.round((basePts(q) + Math.min(G.streak - 1, 5) * 2) * (q.hint ? .5 : 1));
      G.score += pts;
      if(WR[v.thai]){ WR[v.thai]--; if(WR[v.thai] <= 0) delete WR[v.thai]; saveWrong(); }
    }else{
      G.streak = 0;
      if(!G.wrongSet.has(v.thai)){ G.wrongSet.add(v.thai); G.wrongs.push(v); }
      WR[v.thai] = 2; saveWrong();
    }
    if(tracked || !ok){ SRS.mark(v.thai, ok); updDueBadge(); }
    updTop();
    const fb = $("qzFb");
    const typing = q.m === "spell" || q.m === "dict";
    const verdict = `<div class="qz-verdict">${aqMarkHTML(ok)}${ok ? `<span class="pts">+${pts}</span>` : ""}</div>`;
    const last = G.gm.n && G.total >= G.gm.n ? "看結果" : "下一題";
    if(fb && G.gm.sec){
      fb.innerHTML = `<div class="qz-fb timed ${ok ? "ok" : "bad"}">${verdict}</div>`;
    }else if(fb){
      fb.innerHTML = `<div class="qz-fb ${ok ? "ok" : "bad"}">${verdict}<div class="qz-key"><div class="qz-key-tx"><b class="thai">${escH(v.thai)}</b><div class="qz-ro">${escH(v.roman)}　<span class="qz-mean">${escH(v.eng)}</span></div>${!ok && typed ? `<div class="qz-ro">你打的：<span class="thai">${escH(typed)}</span></div>` : ""}</div><button class="qz-say" data-say="${escH(v.thai)}" aria-label="播放">🔊</button></div></div>` +
        (!ok && typing
          ? `<div class="qz-prac"><div class="qz-hint">照著上面的答案打一次，才能繼續</div>
              <input id="qzPr" class="qz-in" lang="th" type="text" inputmode="text" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false"></div>
             <div class="qz-row"><button id="qzPrSkip">跳過</button><button class="pri" id="qzNext" disabled>${last}</button></div>`
          : `<div class="qz-row qz-next"><button class="pri" id="qzNext">${last}</button></div>`);
    }
    if(typing){
      // 作答完：收掉「提示／不會／送出」；要照打一次時把螢幕鍵盤移到練習框下面
      const st = $("qzStage"), tools = $("qzSubmit") && $("qzSubmit").parentElement, pr = $("qzPr");
      const kt = st.querySelector(".thkb-t"), kp = st.querySelector(".thkb");
      if(tools) tools.hidden = true;
      if(pr && kt && kp){ pr.after(kt, kp); } else { if(kt) kt.hidden = true; if(kp) kp.hidden = true; }
      if(!ok && !G.gm.sec && $("qzIn")) $("qzIn").hidden = true;
      if(pr) st.querySelector(".qz-q").hidden = true;   // 答案卡已列出意思與發音，收起題目讓練習框和按鈕留在畫面內
    }
    if(!ok && !G.gm.sec && (q.m === "spell" || q.m === "dict")) setTimeout(() => { const i = $("qzPr"); if(i) try{ i.focus(); }catch(e){} }, 80);
    try{ if(fb && fb.firstElementChild) fb.firstElementChild.scrollIntoView({block:"nearest", behavior:"smooth"}); }catch(e){}
    if(!MUTED && !G.gm.sec) speak(v.thai);
    if(G.gm.sec) nextT = setTimeout(nextQ, ok ? 700 : 1100);   // 限時：顯示對錯後自動下一題；題數玩法不論對錯都停下來，等按「下一題」
  }

  function onStageClick(e){
    const say = e.target.closest("[data-say]");
    if(say){ playQ(say.dataset.say); return; }
    const q = G && G.q; if(!q) return;
    const op = e.target.closest(".qz-opt");
    if(op && !q.locked){
      const o = q.opts[+op.dataset.i];
      const ok = o.thai === q.v.thai;
      // 對答案：四個選項都顯示泰文＋拼音＋意思，點下去可以聽發音
      [...document.querySelectorAll("#qzOpts .qz-opt")].forEach((b, i) => {
        const w = q.opts[i];
        if(w.thai === q.v.thai) b.classList.add("ok"); else if(b === op) b.classList.add("bad");
        if(G.gm.sec){ b.disabled = true; return; }   // 限時：只標示對錯就好
        b.classList.add("rev");
        b.innerHTML = `<span class="thai qz-rv-th">${escH(w.thai)}</span><span class="qz-rv-ro">${escH(w.roman)}</span><span class="qz-rv-zh">${escH(w.eng)}</span>`;
      });
      judge(ok, q);
      return;
    }
    if(op && q.locked){ const w = q.opts[+op.dataset.i]; if(w) playQ(w.thai); return; }
    if(e.target.closest("#qzPrSkip")){ nextQ(); return; }
    if(e.target.closest("#qzNext")){ nextQ(); return; }
    if(e.target.closest("#qzSubmit")){ submitSpell(); return; }
    if(e.target.closest("#qzSkip")){ if(!q.locked){ const i = $("qzIn"); if(i) i.disabled = true; judge(false, q, ""); } return; }
    if(e.target.closest("#qzHint")){
      if(q.locked) return; q.hint = true;
      const l = $("qzHintLine"); if(l) l.textContent = q.m === "dict" ? "意思：" + q.v.eng : "拼音：" + q.v.roman;
      const i = $("qzIn"); if(i) i.focus();
      return;
    }
  }
  function submitSpell(){
    const q = G && G.q; if(!q || q.locked || (q.m !== "spell" && q.m !== "dict")) return;
    const inp = $("qzIn"); const typed = inp.value;
    if(!norm(typed)){ inp.focus(); return; }
    const acc = (BYENG[q.v.eng] || [q.v]).map(w => norm(w.thai));
    if(q.m === "dict" && !acc.includes(norm(q.v.thai))) acc.push(norm(q.v.thai));
    const ok = acc.includes(norm(typed));
    inp.disabled = true; inp.classList.add(ok ? "ok" : "bad");
    judge(ok, q, typed);
  }
  function onKey(e){
    if(!G || G.done || $("quizView").style.display !== "block") return;
    const q = G.q; if(!q) return;
    if(e.target && e.target.id === "qzPr"){ if(e.key === "Enter"){ e.preventDefault(); const nb = $("qzNext"); if(nb && !nb.disabled) nextQ(); } return; }
    if(e.target && e.target.id === "qzIn"){ if(e.key === "Enter"){ e.preventDefault(); if(q.locked){ if($("qzNext")) nextQ(); } else submitSpell(); } return; }
    if(e.target && /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
    if(!q.locked && q.opts && /^[1-4]$/.test(e.key)){ const b = document.querySelectorAll("#qzOpts .qz-opt")[+e.key - 1]; if(b) b.click(); }
    else if(q.locked && (e.key === "Enter" || e.key === " ") && $("qzNext")){ e.preventDefault(); nextQ(); }
  }

  /* ---------- 結算 ---------- */
  function finish(){
    if(!G || G.done) return;
    G.done = true; stopTimers();
    const gid = G.gm.id, prevBest = BEST[gid] || 0;
    const isNew = G.score > prevBest && G.total > 0;
    if(isNew){ BEST[gid] = G.score; saveBest(); }
    const acc = G.total ? Math.round(G.correct / G.total * 100) : 0;
    const wl = G.wrongs.map(v => `<div class="qz-wi"><div class="m"><div class="t">${escH(v.thai)}</div><div class="e">${escH(v.roman)}　${escH(v.eng)}</div></div><button data-say="${escH(v.thai)}" aria-label="播放">🔊</button></div>`).join("");
    body().innerHTML = `
      <div class="qz-card qz-res"><div class="qz-h">${G.gm.t} 結算${isNew ? '<span class="qz-new">新紀錄</span>' : ""}</div>
        <div class="big">${G.score}<span style="font-size:18px"> 分</span></div>
        <div class="qz-stats"><div><b>${G.correct}</b>答對</div><div><b>${G.total}</b>作答題數</div><div><b>${acc}%</b>正確率</div></div>
        <div class="qz-stats" style="grid-template-columns:repeat(2,1fr)"><div><b>${G.bestStreak}</b>最長連對</div><div><b>${Math.max(BEST[gid] || 0, G.score)}</b>此玩法最高分</div></div></div>
      ${G.wrongs.length ? `<div class="qz-card qz-wl"><p class="qz-h">這次答錯的字（${G.wrongs.length}）</p>${wl}</div>` : (G.total ? `<div class="qz-card qz-res">全部答對，太強了！</div>` : "")}
      <div class="qz-row"><button class="pri" id="qzAgain">再玩一次</button>${G.wrongs.length ? `<button id="qzRetry">練習錯字</button>` : ""}<button id="qzBack">回設定</button></div>`;
    G.finished = {wrongs:G.wrongs.slice()};
  }
  function onBodyClick(e){
    if(e.target.closest("#qzStart")){ const r = rollRand(), l = poolOf(r); if(l.length) start(l, r && GROUP_LABEL[r]); return; }
    if(e.target.closest("#qzQuit")){ showSetup(); return; }
    if(e.target.closest("#qzAgain")){ const r = rollRand(), l = poolOf(r); if(l.length) start(l, r && GROUP_LABEL[r]); return; }
    if(e.target.closest("#qzRetry")){ const l = (G && G.finished) ? G.finished.wrongs.slice() : []; if(l.length) start(l); return; }
    if(e.target.closest("#qzBack")){ showSetup(); return; }
    if(e.target.closest("#qzRo")){ S.ro = $("qzRo").checked; savePrefs(); return; }
    if(G && !G.done){ onStageClick(e); return; }
    if(G && G.done){ const say = e.target.closest("[data-say]"); if(say){ playQ(say.dataset.say); return; } }
    onSetupClick(e);
  }

  let inited = false;
  function init(){
    if(!inited){
      inited = true;
      body().addEventListener("click", onBodyClick);
      body().addEventListener("input", e => {
        if(!e.target || e.target.id !== "qzPr" || !G || !G.q) return;
        if(norm(e.target.value) === norm(G.q.v.thai)){
          e.target.classList.add("ok"); e.target.readOnly = true;
          const nb = $("qzNext"); if(nb){ nb.disabled = false; try{ nb.focus(); }catch(x){} }
        }
      });
      document.addEventListener("keydown", onKey);
    }
    showSetup();
  }
  function stop(){ stopTimers(); G = null; document.body.classList.remove("qz-full"); }
  return {init, stop, allTexts: () => [], useFav(){ S.fav = true; S.due = false; S.rand = false; S.groups = []; },
    useDue(){ S.due = true; S.fav = false; S.rand = false; S.groups = []; },
    dueCount: () => dueCount(),
    dueWords: () => favMerged().filter(v => SRS.isDue(v.thai)),
    isTracked: th => FAV.has(th) || !!WR[th],
    markWeak(th){ WR[th] = 2; saveWrong(); SRS.mark(th, false); updDueBadge(); },
    startDue(){ S.due = true; S.fav = false; S.rand = false; S.groups = []; const l = poolOf(); if(l.length) start(shuffle(l), "今日複習：越熟的字，題目越難", {id:"review", t:"今日複習", n:Math.min(l.length, 20)}); return l.length; },
    wrongWords: () => Object.keys(WR).filter(t => BYTHAI[t]).map(t => BYTHAI[t]),
    dropWrong(th){ if(WR[th]){ delete WR[th]; saveWrong(); } },
    clearWrong(){ WR = {}; saveWrong(); }};
})();

function hideQuiz(){
  document.getElementById("quizView").style.display = "none";
  document.getElementById("quizBtn").classList.remove("active");
  QUIZ.stop();
}
["refBtn","flashBtn","mapBtn","travelBtn","phraseBtn","alphaBtn","regionBtn","readBtn","culBtn"].forEach(id => document.getElementById(id).addEventListener("click", hideQuiz));
document.getElementById("quizBtn").onclick = () => {
  currentMode = "quiz";
  AUTO.stop(); hideTravel(); hidePhrases(); hideAlpha(); hideRegion(); hideRead(); hideCul();
  ["refBtn","flashBtn","mapBtn"].forEach(id => document.getElementById(id).classList.remove("active"));
  document.getElementById("quizBtn").classList.add("active");
  ["referenceView","flashcardView","mapView"].forEach(id => document.getElementById(id).style.display = "none");
  document.getElementById("quizView").style.display = "block";
  setChrome(false);
  QUIZ.init();
};


