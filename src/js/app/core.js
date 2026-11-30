const RGB = {
  "สีแดง":[211,47,47], "สีเหลือง":[250,204,21], "สีเขียว":[46,160,67], "สีฟ้า":[91,192,235],
  "สีน้ำเงิน":[30,58,138], "สีส้ม":[245,124,0], "สีชมพู":[240,98,146], "สีม่วง":[123,63,160],
  "สีน้ำตาล":[121,85,61], "สีดำ":[20,20,20], "สีขาว":[255,255,255], "สีเทา":[140,140,140], "สีทอง":[212,175,55], "สีเงิน":[192,192,192]
};
VOCAB.forEach(v => { if(FACTS[v.thai]) v.fact = FACTS[v.thai]; if(RGB[v.thai]) v.rgb = RGB[v.thai]; });
const escH = s => String(s).replace(/[&<>"]/g, c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const hexOf = c => "#" + c.map(n => n.toString(16).padStart(2,"0")).join("").toUpperCase();
const swatchHTML = c => `<div class="swatch-row"><span class="swatch" style="background:rgb(${c.join(",")})"></span></div>`;
const factHTML = f => `<span class="fact-h">🧠 冷知識</span>${escH(f)}`;

const CATEGORIES = ["All", ...Array.from(new Set(VOCAB.map(v => v.cat)))];
const CAT_LABEL = {All:"全部", Verbs:"動詞", Ingredients:"食材", Dishes:"料理", Fruits:"水果", Desserts:"甜點", Drinks:"飲料", NightMarket:"夜市", Colors:"顏色", Appliances:"家電", Stationery:"文具", Transportation:"交通", School:"學校", Countries:"國家", Institutions:"機構", Directions:"方向・位置", Nature:"自然", Animals:"動物",Activities:"活動",House:"房子",Office:"辦公室",Daily:"日用品・美妝",Illness:"疾病・症狀・藥品",Body:"身體部位",Clothes:"衣服・配件",Family:"家人・親戚",Jobs:"職業",Feelings:"情緒・個性",Classifiers:"量詞",Grammar:"代名詞・疑問詞・文法詞",Tech:"手機・網路",Travel:"機場・飯店",Money:"金錢・銀行",Emergency:"緊急・警察",Kitchen:"廚房・烹調",Places:"店家・城市場所",Plants:"植物・花",Birds:"鳥類",Insects:"昆蟲・爬蟲類",Marine:"魚・海洋生物",Veggies:"蔬菜・香料",Festivals:"節慶・宗教活動",Sports:"運動・音樂",Shapes:"形狀・材質",Cars:"汽車・道路",Numbers:"數字", Days:"星期・日期", Months:"月份", Time:"時間", Adjectives:"形容詞"};
const CAT_GROUPS = [
  {id:"food",  t:"飲食",       cats:["Dishes","Ingredients","Veggies","Fruits","Desserts","Drinks","NightMarket","Kitchen"]},
  {id:"lang",  t:"語言基礎",   cats:["Verbs","Adjectives","Grammar","Classifiers","Colors","Shapes"]},
  {id:"num",   t:"數字・時間", cats:["Numbers","Days","Months","Time"]},
  {id:"people",t:"人物・感情", cats:["Family","Feelings"]},
  {id:"work",  t:"學校・工作", cats:["School","Office","Jobs","Stationery"]},
  {id:"body",  t:"身體・健康", cats:["Body","Illness","Daily"]},
  {id:"home",  t:"家居・生活", cats:["House","Appliances","Clothes","Tech"]},
  {id:"trip",  t:"旅遊・交通", cats:["Transportation","Cars","Travel","Directions","Places","Countries"]},
  {id:"safe",  t:"社會・安全", cats:["Institutions","Money","Emergency"]},
  {id:"nature",t:"自然・動植物",cats:["Nature","Animals","Birds","Insects","Marine","Plants"]},
  {id:"fun",   t:"文化・活動", cats:["Activities","Festivals","Sports"]}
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
