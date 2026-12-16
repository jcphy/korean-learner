const RGB = {
  "빨간색":[211,47,47], "파란색":[30,90,200], "노란색":[250,204,21], "검은색":[20,20,20], "흰색":[255,255,255], "초록색":[46,160,67], "회색":[128,128,128], "분홍색":[244,143,177]
};
VOCAB.forEach(v => { if(FACTS[v.thai]) v.fact = FACTS[v.thai]; if(RGB[v.thai]) v.rgb = RGB[v.thai]; });
const escH = s => String(s).replace(/[&<>"]/g, c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const hexOf = c => "#" + c.map(n => n.toString(16).padStart(2,"0")).join("").toUpperCase();
const swatchHTML = c => `<div class="swatch-row"><span class="swatch" style="background:rgb(${c.join(",")})"></span></div>`;
const factHTML = f => `<span class="fact-h">🧠 冷知識</span>${escH(f)}`;

const CATEGORIES = ["All", ...Array.from(new Set(VOCAB.map(v => v.cat)))];
const CAT_LABEL = {All:"全部", Greetings:"問候・基本句", Grammar:"代名詞・疑問詞", Verbs:"動詞", Adjectives:"形容詞", Numbers:"數字", Counters:"量詞", Time:"時間", Food:"食物", Drinks:"飲料", Family:"家人・稱呼", Places:"地點・場所", Transportation:"交通", Colors:"顏色", People:"人物・職業", Body:"身體", Nature:"天氣・自然", Things:"物品・生活", Adverbs:"副詞"};
const CAT_GROUPS = [
  {id:"lang",  t:"語言基礎",   cats:["Greetings","Grammar","Verbs","Adjectives","Adverbs","Colors"]},
  {id:"num",   t:"數字・量詞・時間", cats:["Numbers","Counters","Time"]},
  {id:"food",  t:"飲食",       cats:["Food","Drinks"]},
  {id:"people",t:"人物・身體", cats:["Family","People","Body"]},
  {id:"trip",  t:"生活・交通", cats:["Things","Places","Transportation"]},
  {id:"nature",t:"天氣・自然", cats:["Nature"]}
];
const GROUP_OF = {}; CAT_GROUPS.forEach(g => g.cats.forEach(c => { GROUP_OF[c] = g.id; }));
const GROUP_LABEL = {}; CAT_GROUPS.forEach(g => { GROUP_LABEL[g.id] = g.t; });
const FAV = (function(){
  let S = new Set(); try{ S = new Set(JSON.parse(localStorage.getItem("fav.words") || "[]")); }catch(e){}
  const save = () => { try{ localStorage.setItem("fav.words", JSON.stringify([...S])); }catch(e){} };
  return {has: t => S.has(t), toggle: t => { if(S.has(t)) S.delete(t); else S.add(t); save(); setTimeout(() => { if(window.updDueBadge) updDueBadge(); }, 0); return S.has(t); }, count: () => VOCAB.filter(v => S.has(v.thai)).length, list: () => [...S].reverse().map(x => VOCAB.find(v => v.thai === x)).filter(Boolean), clear: () => { S.clear(); save(); }};
})();
/* 間隔複習：收藏＋答錯的字，答對隔越來越久再出現、答錯就留在今天 */
const SRS = (function(){
  const KEY = "srs.v1", DAY = 864e5, STEPS = [1, 2, 4, 8, 16, 32];
  let m = {}; try{ m = JSON.parse(localStorage.getItem(KEY) || "{}") || {}; }catch(e){}
  const save = () => { try{ localStorage.setItem(KEY, JSON.stringify(m)); }catch(e){} };
  return {
    isDue: t => { const r = m[t]; return !r || r.due <= Date.now(); },
    box: t => (m[t] && m[t].b) || 0,
    mark(t, ok){
      const r = m[t] || {b:0};
      if(ok){ r.b = Math.min((r.b || 0) + 1, STEPS.length); r.due = Date.now() + STEPS[r.b - 1] * DAY - 3 * 36e5; }
      else { r.b = 0; r.due = 0; }
      m[t] = r; save();
    }
  };
})();
function updDueBadge(){
  try{
    const b = document.getElementById("favBtn"); if(!b) return;
    let s = b.querySelector(".due-n"); const n = QUIZ.dueCount();
    if(!n){ if(s) s.remove(); return; }
    if(!s){ s = document.createElement("span"); s.className = "due-n"; b.appendChild(s); }
    s.textContent = n;
  }catch(e){}
}
const favLbl = on => '<span class="fv-ic">' + ART.ui(on ? "fav" : "favoff", "ico") + "</span>" + (on ? " 已收藏" : " 收藏");
const catLabel = c => c === "__fav" ? "♥ 收藏" : c.charAt(0) === "@" ? (GROUP_LABEL[c.slice(1)] || c) + "（全部）" : (CAT_LABEL[c] || c);
const CAT_COUNT = {}; VOCAB.forEach(v => { CAT_COUNT[v.cat] = (CAT_COUNT[v.cat] || 0) + 1; });
const groupCats = id => { const g = CAT_GROUPS.find(x => x.id === id); return g ? g.cats.filter(c => CAT_COUNT[c]) : []; };
const groupCount = id => groupCats(id).reduce((n, c) => n + CAT_COUNT[c], 0);
// 所有單字依 TNC 詞頻排名分 1–3 級（排名≤1500＝1、≤6000＝2、其餘＝3；星越多越常用：★★★＝最常用）。新增單字後執行 apply_freq.py 重算

/* ===== 韓文文字工具：NFC 正規化、初聲（초성）比對 =====
   KO.clean：合成音節（NFD 的 ᄒ+ᅡ+ᆫ → 한）、去掉零寬字元。
   KO.cho：每個音節換成初聲（지하철 → ㅈㅎㅊ）。
   KO.has(hay, q)：q 裡有單獨子音（ㄱ–ㅎ）時，子音可以對應任何以它開頭的音節（ㅈㅎㅊ、지ㅎ철 都找得到 지하철），比對時忽略空格；
   沒有單獨子音就是一般的「包含」（不分大小寫）。 */
const KO = (function(){
  const CHO = "ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ";
  const clean = s => String(s == null ? "" : s).normalize("NFC").replace(/[​-‍﻿]/g, "");
  const choOf = ch => { const c = ch.charCodeAt(0);
    if(c >= 0xAC00 && c <= 0xD7A3) return CHO[Math.floor((c - 0xAC00) / 588)];
    if(c >= 0x1100 && c <= 0x1112) return CHO[c - 0x1100];   // 拆開的初聲字母
    return ch; };
  const cho = s => [...clean(s)].map(choOf).join("");
  const isConsQ = q => /[ㄱ-ㅎ]/.test(q);                       // 查詢裡有單獨子音
  const chMatch = (h, q) => h === q || (CHO.includes(q) && choOf(h) === q);
  function has(hay, q){
    hay = clean(hay); q = clean(q).trim();
    if(!q) return true;
    if(!isConsQ(q)) return hay.toLowerCase().includes(q.toLowerCase());
    const H = [...hay.replace(/\s+/g, "")], Q = [...q.replace(/\s+/g, "")];
    outer: for(let i = 0; i + Q.length <= H.length; i++){
      for(let j = 0; j < Q.length; j++) if(!chMatch(H[i + j], Q[j])) continue outer;
      return true;
    }
    return false;
  }
  return {clean, cho, has, isConsQ, CHO};
})();
