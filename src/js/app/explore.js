/* ===== 探索區（首爾）：地鐵路線、景點、地區・行政區 =====
   泰文版的 BTS／MRT 地圖、景點地圖、77 府地圖拿掉後重做。韓文版先做「清單式」：
   - MAP：選路線 → 依序列出車站（轉乘站標出其他路線），點車站看站名、唸法和兩句問路用語。
   - TRAVEL：首爾景點，依區域篩選，可以跳到最近的車站。
   - REG：17 個一級行政區（附錄 G.6），可用最上方搜尋欄篩選。
   資料：之後由「內容」放在 src/js/data/ 的 SEOUL（格式見下方 SEED 的註解）；還沒有時用這裡的起步資料。
   ⚠️ 起步資料是「功能」先放的示範，站名中文、拼音、景點說明都要「內容」校對、「審核」確認。
   文化・歷史（culView）：還沒有資料，先不放進導覽。 */
const SEOUL_SEED = {
  /* 路線：id、韓文名、中文名、顏色、站（依行駛順序，用站名當 key）；loop：環狀線；part：只列部分路段 */
  lines: [
    {id:"1", ko:"1호선", zh:"1號線", c:"#0052A4", part:true, st:["서울역","시청","종각","종로3가","종로5가","동대문","동묘앞","신설동","제기동","청량리"]},
    {id:"2", ko:"2호선", zh:"2號線（環狀）", c:"#00A84D", loop:true, st:["시청","을지로입구","을지로3가","을지로4가","동대문역사문화공원","신당","상왕십리","왕십리","한양대","뚝섬","성수","건대입구","구의","강변","잠실나루","잠실","잠실새내","종합운동장","삼성","선릉","역삼","강남","교대","서초","방배","사당","낙성대","서울대입구","봉천","신림","신대방","구로디지털단지","대림","신도림","문래","영등포구청","당산","합정","홍대입구","신촌","이대","아현","충정로"]},
    {id:"3", ko:"3호선", zh:"3號線", c:"#EF7C1C", part:true, st:["독립문","경복궁","안국","종로3가","을지로3가","충무로","동대입구","약수","금호","옥수","압구정","신사","잠원","고속터미널","교대"]},
    {id:"4", ko:"4호선", zh:"4號線", c:"#00A5DE", part:true, st:["혜화","동대문","동대문역사문화공원","충무로","명동","회현","서울역","숙대입구","삼각지","신용산","이촌"]},
    {id:"5", ko:"5호선", zh:"5號線", c:"#996CAC", part:true, st:["여의도","여의나루","마포","공덕","애오개","충정로","서대문","광화문","종로3가","을지로4가","동대문역사문화공원"]},
    {id:"A", ko:"공항철도", zh:"機場鐵路（AREX）", c:"#0090D2", st:["서울역","공덕","홍대입구","디지털미디어시티","마곡나루","김포공항","계양","검암","청라국제도시","영종","운서","공항화물청사","인천공항1터미널","인천공항2터미널"]}
  ],
  /* 車站：站名 → [拼音, 中文]（中文以首爾交通公社標示為準，⚠️ 待確認） */
  stations: {
    "서울역":["seo-ul-yeok","首爾站"],"시청":["si-cheong","市廳"],"종각":["jong-gak","鐘閣"],"종로3가":["jong-no-sam-ga","鐘路3街"],"종로5가":["jong-no-o-ga","鐘路5街"],
    "동대문":["dong-dae-mun","東大門"],"동묘앞":["dong-myo-ap","東廟前"],"신설동":["sin-seol-dong","新設洞"],"제기동":["je-gi-dong","祭基洞"],"청량리":["cheong-nyang-ni","清涼里"],
    "을지로입구":["eul-ji-ro-ip-gu","乙支路入口"],"을지로3가":["eul-ji-ro-sam-ga","乙支路3街"],"을지로4가":["eul-ji-ro-sa-ga","乙支路4街"],"동대문역사문화공원":["dong-dae-mun-yeok-sa-mun-hwa-gong-won","東大門歷史文化公園"],
    "신당":["sin-dang","新堂"],"상왕십리":["sang-wang-sim-ni","上往十里"],"왕십리":["wang-sim-ni","往十里"],"한양대":["ha-nyang-dae","漢陽大"],"뚝섬":["ttuk-seom","纛島"],"성수":["seong-su","聖水"],
    "건대입구":["geon-dae-ip-gu","建大入口"],"구의":["gu-ui","九宜"],"강변":["gang-byeon","江邊"],"잠실나루":["jam-sil-na-ru","蠶室渡口"],"잠실":["jam-sil","蠶室"],"잠실새내":["jam-sil-sae-nae","蠶室新川"],
    "종합운동장":["jong-ha-bun-dong-jang","綜合運動場"],"삼성":["sam-seong","三成"],"선릉":["seol-leung","宣陵"],"역삼":["yeok-sam","驛三"],"강남":["gang-nam","江南"],"교대":["gyo-dae","教大"],
    "서초":["seo-cho","瑞草"],"방배":["bang-bae","方背"],"사당":["sa-dang","舍堂"],"낙성대":["nak-seong-dae","落星垈"],"서울대입구":["seo-ul-dae-ip-gu","首爾大入口"],"봉천":["bong-cheon","奉天"],
    "신림":["sil-lim","新林"],"신대방":["sin-dae-bang","新大方"],"구로디지털단지":["gu-ro-di-ji-teol-dan-ji","九老數位園區"],"대림":["dae-rim","大林"],"신도림":["sin-do-rim","新道林"],"문래":["mul-lae","文來"],
    "영등포구청":["yeong-deung-po-gu-cheong","永登浦區廳"],"당산":["dang-san","堂山"],"합정":["hap-jeong","合井"],"홍대입구":["hong-dae-ip-gu","弘大入口"],"신촌":["sin-chon","新村"],"이대":["i-dae","梨大"],
    "아현":["a-hyeon","阿峴"],"충정로":["chung-jeong-no","忠正路"],"독립문":["dong-nim-mun","獨立門"],"경복궁":["gyeong-bok-gung","景福宮"],"안국":["an-guk","安國"],"충무로":["chung-mu-ro","忠武路"],
    "동대입구":["dong-dae-ip-gu","東大入口"],"약수":["yak-su","藥水"],"금호":["geum-ho","金湖"],"옥수":["ok-su","玉水"],"압구정":["ap-gu-jeong","狎鷗亭"],"신사":["sin-sa","新沙"],"잠원":["ja-mwon","蠶院"],
    "고속터미널":["go-sok-teo-mi-neol","高速巴士客運站"],"혜화":["hye-hwa","惠化"],"명동":["myeong-dong","明洞"],"회현":["hoe-hyeon","會賢"],"숙대입구":["suk-dae-ip-gu","淑大入口"],"삼각지":["sam-gak-ji","三角地"],
    "신용산":["si-nyong-san","新龍山"],"이촌":["i-chon","二村"],"여의도":["yeo-ui-do","汝矣島"],"여의나루":["yeo-ui-na-ru","汝矣渡口"],"마포":["ma-po","麻浦"],"공덕":["gong-deok","孔德"],
    "애오개":["ae-o-gae",""],"서대문":["seo-dae-mun","西大門"],"광화문":["gwang-hwa-mun","光化門"],"디지털미디어시티":["di-ji-teol-mi-di-eo-si-ti","數位媒體城"],"마곡나루":["ma-gong-na-ru","麻谷渡口"],
    "김포공항":["gim-po-gong-hang","金浦機場"],"계양":["gye-yang","桂陽"],"검암":["geo-mam","黔岩"],"청라국제도시":["cheong-na-guk-je-do-si","青羅國際城"],"영종":["yeong-jong","永宗"],"운서":["un-seo","雲西"],
    "공항화물청사":["gong-hang-hwa-mul-cheong-sa","機場貨運站"],"인천공항1터미널":["in-cheon-gong-hang-il-teo-mi-neol","仁川機場第1航廈"],"인천공항2터미널":["in-cheon-gong-hang-i-teo-mi-neol","仁川機場第2航廈"]
  },
  /* 景點區域與景點：id、韓文、拼音、中文、類型、區域、最近車站、說明 */
  areas: [["jongno","鐘路・光化門"],["myeong","明洞・南山"],["hongdae","弘大・新村"],["gangnam","江南・蠶室"],["river","漢江"]],
  places: [
    {id:"gbg", ko:"경복궁", ro:"gyeong-bok-gung", zh:"景福宮", kind:"宮殿", area:"jongno", st:"경복궁", note:"朝鮮王朝的正宮。穿韓服入場免費。"},
    {id:"cdg", ko:"창덕궁", ro:"chang-deok-gung", zh:"昌德宮", kind:"宮殿", area:"jongno", st:"안국", note:"後苑（후원）要另外預約導覽。"},
    {id:"bukchon", ko:"북촌한옥마을", ro:"buk-chon-ha-nok-ma-eul", zh:"北村韓屋村", kind:"街區", area:"jongno", st:"안국", note:"有居民住的傳統韓屋巷弄，參觀要保持安靜。"},
    {id:"insa", ko:"인사동", ro:"in-sa-dong", zh:"仁寺洞", kind:"街區", area:"jongno", st:"안국", note:"傳統工藝品、茶館；招牌都用韓文寫。"},
    {id:"gwangjang", ko:"광장시장", ro:"gwang-jang-si-jang", zh:"廣藏市場", kind:"市場", area:"jongno", st:"종로5가", note:"綠豆煎餅（빈대떡）、生拌牛肉、麻藥紫菜飯捲。"},
    {id:"myeongdong", ko:"명동", ro:"myeong-dong", zh:"明洞", kind:"購物", area:"myeong", st:"명동", note:"美妝店和路邊小吃集中的購物街。"},
    {id:"ntower", ko:"N서울타워", ro:"en seo-ul ta-wo", zh:"N首爾塔（南山塔）", kind:"景觀", area:"myeong", st:"명동", note:"可以搭南山纜車上山。"},
    {id:"ddp", ko:"동대문디자인플라자", ro:"dong-dae-mun-di-ja-in-peul-la-ja", zh:"東大門設計廣場（DDP）", kind:"建築", area:"myeong", st:"동대문역사문화공원", note:"曲線外觀的展覽館，附近有通宵營業的服飾商場。"},
    {id:"hongdae", ko:"홍대", ro:"hong-dae", zh:"弘大", kind:"街區", area:"hongdae", st:"홍대입구", note:"弘益大學一帶，街頭表演、咖啡廳、夜生活。"},
    {id:"lotteworld", ko:"롯데월드", ro:"rot-de-wol-deu", zh:"樂天世界", kind:"樂園", area:"gangnam", st:"잠실", note:"室內遊樂園，旁邊是樂天世界塔。"},
    {id:"coex", ko:"코엑스", ro:"ko-ek-seu", zh:"COEX 會展中心", kind:"購物", area:"gangnam", st:"삼성", note:"地下商場裡有星空圖書館（별마당 도서관）。"},
    {id:"yeouido", ko:"여의도한강공원", ro:"yeo-ui-do-han-gang-gong-won", zh:"汝矣島漢江公園", kind:"公園", area:"river", st:"여의나루", note:"春天賞櫻；可以叫炸雞外送到河邊野餐。"}
  ],
  /* 一級行政區（附錄 G.6）：韓文、拼音、中文、類型、地區群 ⚠️ 2023–2024 年江原、全北改制為特別自治道，上線前再查一次 */
  provinces: [
    {ko:"서울특별시", ro:"seo-ul-teuk-byeol-si", zh:"首爾特別市", type:"特別市", g:"capital"},
    {ko:"인천광역시", ro:"in-cheon-gwang-yeok-si", zh:"仁川廣域市", type:"廣域市", g:"capital"},
    {ko:"경기도", ro:"gyeong-gi-do", zh:"京畿道", type:"道", g:"capital"},
    {ko:"강원특별자치도", ro:"gang-won-teuk-byeol-ja-chi-do", zh:"江原特別自治道", type:"特別自治道", g:"gangwon"},
    {ko:"대전광역시", ro:"dae-jeon-gwang-yeok-si", zh:"大田廣域市", type:"廣域市", g:"chung"},
    {ko:"세종특별자치시", ro:"se-jong-teuk-byeol-ja-chi-si", zh:"世宗特別自治市", type:"特別自治市", g:"chung"},
    {ko:"충청북도", ro:"chung-cheong-buk-do", zh:"忠清北道", type:"道", g:"chung"},
    {ko:"충청남도", ro:"chung-cheong-nam-do", zh:"忠清南道", type:"道", g:"chung"},
    {ko:"광주광역시", ro:"gwang-ju-gwang-yeok-si", zh:"光州廣域市", type:"廣域市", g:"jeolla"},
    {ko:"전북특별자치도", ro:"jeon-buk-teuk-byeol-ja-chi-do", zh:"全北特別自治道", type:"特別自治道", g:"jeolla"},
    {ko:"전라남도", ro:"jeol-la-nam-do", zh:"全羅南道", type:"道", g:"jeolla"},
    {ko:"부산광역시", ro:"bu-san-gwang-yeok-si", zh:"釜山廣域市", type:"廣域市", g:"gyeong"},
    {ko:"대구광역시", ro:"dae-gu-gwang-yeok-si", zh:"大邱廣域市", type:"廣域市", g:"gyeong"},
    {ko:"울산광역시", ro:"ul-san-gwang-yeok-si", zh:"蔚山廣域市", type:"廣域市", g:"gyeong"},
    {ko:"경상북도", ro:"gyeong-sang-buk-do", zh:"慶尚北道", type:"道", g:"gyeong"},
    {ko:"경상남도", ro:"gyeong-sang-nam-do", zh:"慶尚南道", type:"道", g:"gyeong"},
    {ko:"제주특별자치도", ro:"je-ju-teuk-byeol-ja-chi-do", zh:"濟州特別自治道", type:"特別自治道", g:"jeju"}
  ],
  pgroups: [["capital","首都圈"],["gangwon","江原"],["chung","忠清"],["jeolla","全羅"],["gyeong","慶尚"],["jeju","濟州"]]
};
const SEOUL_DATA = (typeof SEOUL !== "undefined" && SEOUL) ? Object.assign({}, SEOUL_SEED, SEOUL) : SEOUL_SEED;
const PROVINCES = SEOUL_DATA.provinces.map(p => Object.assign({th:p.ko, en:""}, p));   // th、en：全站搜尋沿用泰文版的欄位名稱

const EXP = (function(){
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  const D = SEOUL_DATA;
  const lineOf = id => D.lines.find(l => l.id === id);
  const linesAt = st => D.lines.filter(l => l.st.includes(st));
  const stInfo = st => D.stations[st] || ["", ""];
  const dot = (c, big) => `<i class="ex-dot" style="background:${c};width:${big ? 12 : 9}px;height:${big ? 12 : 9}px;border-radius:50%;display:inline-block;flex:none"></i>`;
  // 站名加「역」：서울역 本身已經有역
  const withYeok = st => /역$/.test(st) ? st : st + "역";
  const zhSt = st => { const z = stInfo(st)[1] || st; return /站$/.test(z) ? z : z + "站"; };
  const roYeok = st => { const r = stInfo(st)[0]; return /역$/.test(st) ? r : r + "-yeok"; };
  // 「…역」後面接母音開頭的助詞要連音：yeok + e → yeo-ge
  const askLines = st => [
    [`${withYeok(st)}에 어떻게 가요?`, `${roYeok(st).replace(/yeok$/, "yeo-ge")} eo-tteo-ke ga-yo?`, `怎麼去${zhSt(st)}？`],
    [`${withYeok(st)}에서 내려요.`, `${roYeok(st).replace(/yeok$/, "yeo-ge-seo")} nae-ryeo-yo.`, `在${zhSt(st)}下車。`]
  ];

  /* ---------- 地鐵 ---------- */
  const MAP = (function(){
    let line = D.lines[1] ? D.lines[1].id : D.lines[0].id, sel = null, q = "";
    try{ const s = JSON.parse(localStorage.getItem("exp.map") || "{}"); if(s.line && lineOf(s.line)) line = s.line; }catch(e){}
    const save = () => { try{ localStorage.setItem("exp.map", JSON.stringify({line})); }catch(e){} };
    const V = () => document.getElementById("mapView");
    function stCard(st){
      const [ro, zh] = stInfo(st), ls = linesAt(st);
      return `<div class="rg-card ex-st" id="exStCard"><button class="rg-say" data-say="${esc(withYeok(st))}" aria-label="唸站名">🔊</button>
        <div class="rg-th" lang="ko">${esc(withYeok(st))}</div><div class="rg-ro">${esc(roYeok(st))}</div>
        <div class="rg-zh">${esc(zh ? zhSt(st) : "")}</div>
        <div class="ex-lines" style="display:flex;flex-wrap:wrap;gap:6px;margin-top:8px">${ls.map(l => `<button class="tv-chip" data-line="${esc(l.id)}">${dot(l.c)}<span lang="ko">${esc(l.ko)}</span></button>`).join("")}</div>
        ${askLines(st).map(a => `<div class="ex-thai map-line" style="margin-top:10px"><span lang="ko">${esc(a[0])}</span><button class="map-say" data-say="${esc(a[0])}" aria-label="唸這句">🔊</button></div><div class="rg-ro">${esc(a[1])}</div><div class="rg-note" style="margin-top:2px">${esc(a[2])}</div>`).join("")}
      </div>`;
    }
    function render(){
      const L = lineOf(line), v = V();
      const list = q ? Object.keys(D.stations).filter(st => KO.has(st, q) || KO.has(stInfo(st)[0], q) || KO.has(stInfo(st)[1], q)) : L.st;
      v.innerHTML = `<div class="tv-top" style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px">${D.lines.map(l => `<button class="tv-chip${l.id === line && !q ? "" : " off"}" data-line="${esc(l.id)}" aria-pressed="${l.id === line && !q}">${dot(l.c, true)}<span lang="ko">${esc(l.ko)}</span></button>`).join("")}</div>
        <div class="map-find"><input class="ph-search" id="exStQ" type="search" placeholder="找車站（韓文、初聲 ㄱㄴ、拼音或中文）" value="${esc(q)}"></div>
        <div class="rg-count">${q ? `符合「${esc(q)}」的車站 ${list.length} 個` : `${esc(L.zh)}　${L.st.length} 站${L.part ? "（只列出市中心的部分路段）" : ""}${L.loop ? "・環狀運行" : ""}`}</div>
        <div class="ex-split" style="display:grid;gap:12px">
          <div id="exStBox">${sel ? stCard(sel) : '<div class="rg-count">點車站看站名唸法、轉乘路線和問路用語。</div>'}</div>
          <div class="map-list" style="max-height:none" role="list">${list.map(st => { const others = linesAt(st).filter(l => l.id !== line || q);
            return `<button class="map-row${st === sel ? " on" : ""}" data-st="${esc(st)}" role="listitem">${dot(q ? (linesAt(st)[0] || L).c : L.c)}<span class="mr-en"><b lang="ko">${esc(st)}</b> <span class="mr-th">${esc(stInfo(st)[1])}</span></span>${others.map(l => `<span title="${esc(l.zh)}" style="display:inline-flex;align-items:center;gap:3px;font-size:11px;color:var(--muted)">${dot(l.c)}${esc(l.id)}</span>`).join("")}</button>`; }).join("") || '<div class="map-empty">找不到符合的車站</div>'}</div>
        </div>`;
    }
    function init(){
      const v = V();
      v.addEventListener("click", e => {
        const s = e.target.closest("[data-say]"); if(s){ speak(s.dataset.say); return; }
        const lb = e.target.closest("[data-line]"); if(lb){ line = lb.dataset.line; q = ""; save(); render(); return; }
        const r = e.target.closest(".map-row"); if(r){ goto(r.dataset.st, true); return; }
      });
      v.addEventListener("input", e => { if(e.target.id !== "exStQ") return; q = e.target.value.trim(); const pos = e.target.selectionStart; render(); const i = document.getElementById("exStQ"); i.focus(); try{ i.setSelectionRange(pos, pos); }catch(_){} });
      render();
    }
    function goto(st, say){
      if(!D.stations[st]) return;
      if(!lineOf(line).st.includes(st) && !q){ const l = linesAt(st)[0]; if(l) line = l.id; }
      sel = st; render();
      const box = document.getElementById("exStBox"); if(box) box.scrollIntoView({block:"nearest"});
      if(say) speak(withYeok(st));
    }
    const nodes = () => Object.keys(D.stations).map(st => ({key:st, en:st, th:stInfo(st)[1], ro:stInfo(st)[0]}));
    return {init, render, goto, nodes};
  })();

  /* ---------- 景點 ---------- */
  const TRAVEL = (function(){
    let area = "all";
    const V = () => document.getElementById("travelView");
    const areaName = id => (D.areas.find(a => a[0] === id) || [id, id])[1];
    const card = p => { const L = linesAt(p.st);
      return `<div class="rg-card" id="pl-${esc(p.id)}" data-id="${esc(p.id)}"><button class="rg-say" data-say="${esc(p.ko)}" aria-label="唸名稱">🔊</button>
        <div class="rg-th" lang="ko">${esc(p.ko)}</div><div class="rg-ro">${esc(p.ro)}</div>
        <div class="rg-zh">${esc(p.zh)}<span class="rg-en">${esc(p.kind)}</span></div>
        <div class="rg-note">${esc(p.note)}</div>
        ${p.st ? `<button class="tv-chip" data-st="${esc(p.st)}" style="margin-top:8px">${L.map(l => dot(l.c)).join("")}<span lang="ko">${esc(withYeok(p.st))}</span><span class="ct">${esc(zhSt(p.st))}</span></button>` : ""}
        <span class="rg-tag">${esc(areaName(p.area))}</span></div>`; };
    function render(){
      const list = D.places.filter(p => area === "all" || p.area === area);
      V().innerHTML = `<div class="categories" style="display:flex;margin-bottom:10px">${[["all","全部"]].concat(D.areas).map(a => `<button class="cat-btn${a[0] === area ? " active" : ""}" data-area="${esc(a[0])}">${esc(a[1])}</button>`).join("")}</div>
        <div class="rg-count">首爾景點 ${list.length} 個・點車站可以看怎麼搭地鐵</div><div class="rg-grid">${list.map(card).join("")}</div>`;
    }
    function init(){
      V().addEventListener("click", e => {
        const s = e.target.closest("[data-say]"); if(s){ speak(s.dataset.say); return; }
        const a = e.target.closest("[data-area]"); if(a){ area = a.dataset.area; render(); return; }
        const st = e.target.closest("[data-st]"); if(st){ document.getElementById("mapBtn").click(); setTimeout(() => MAP.goto(st.dataset.st, true), 0); }
      });
      render();
    }
    function goto(_, id){
      const p = D.places.find(x => x.id === id); if(!p) return;
      area = "all"; render();
      const el = document.getElementById("pl-" + id); if(!el) return;
      el.scrollIntoView({block:"center"}); el.classList.add("jump-hl");
      setTimeout(() => el.classList.add("jump-fade"), 900); setTimeout(() => el.classList.remove("jump-hl", "jump-fade"), 1600);
    }
    const MAPS = {seoul:{places:D.places.map(p => ({id:p.id, zh:p.zh, th:p.ko, ro:p.ro, note:p.note}))}};
    return {init, render, goto, MAPS};
  })();

  /* ---------- 地區・行政區 ---------- */
  const REG = (function(){
    let g = "all", query = "", inited = false;
    const V = () => document.getElementById("regionView");
    const gName = id => (D.pgroups.find(x => x[0] === id) || [id, id])[1];
    function render(){
      const list = PROVINCES.filter(p => (query ? true : g === "all" || p.g === g) && (!query || KO.has(p.ko, query) || KO.has(p.ro, query) || KO.has(p.zh, query) || KO.has(p.type, query)));
      V().innerHTML = `<div class="categories" style="display:flex;margin-bottom:10px">${[["all","全部 " + PROVINCES.length]].concat(D.pgroups.map(x => [x[0], x[1] + " " + PROVINCES.filter(p => p.g === x[0]).length])).map(x => `<button class="cat-btn${x[0] === g && !query ? " active" : ""}" data-g="${esc(x[0])}">${esc(x[1])}</button>`).join("")}</div>
        <div class="rg-count">${query ? `符合「${esc(query)}」的行政區 ${list.length} 個` : "韓國的一級行政區：1 個特別市、6 個廣域市、1 個特別自治市、6 個道、3 個特別自治道。"}</div>
        <div class="rg-grid">${list.map(p => `<div class="rg-card"><button class="rg-say" data-say="${esc(p.ko)}" aria-label="唸名稱">🔊</button><div class="rg-th" lang="ko">${esc(p.ko)}</div><div class="rg-ro">${esc(p.ro)}</div><div class="rg-zh">${esc(p.zh)}</div>${p.note ? `<div class="rg-note">${esc(p.note)}</div>` : ""}<span class="rg-tag">${esc(p.type)}</span> <span class="rg-tag">${esc(gName(p.g))}</span></div>`).join("") || '<div class="rg-count">找不到符合的行政區</div>'}</div>`;
    }
    function init(){
      inited = true;
      V().addEventListener("click", e => {
        const s = e.target.closest("[data-say]"); if(s){ speak(s.dataset.say); return; }
        const b = e.target.closest("[data-g]"); if(b){ g = b.dataset.g; if(query){ query = ""; const i = document.getElementById("searchInput"); if(i) i.value = ""; } render(); }
      });
      render();
    }
    function setQuery(v){ query = (v || "").trim(); if(inited) render(); }
    return {init, render, setQuery, getQuery: () => query};
  })();

  return {MAP, TRAVEL, REG};
})();
const MAP = EXP.MAP, TRAVEL = EXP.TRAVEL, REG = EXP.REG;
const CUL = {init(){ const b = document.getElementById("culBody"); if(b && !b.innerHTML) b.innerHTML = '<div class="empty">文化・歷史：韓文版準備中。</div>'; }};

function setChrome(show){
  document.getElementById("categoryBar").style.display = show ? "flex" : "none";
}
function hideTravel(){ document.getElementById("travelView").style.display = "none"; document.getElementById("travelBtn").classList.remove("active"); }
function hideRegion(){ document.getElementById("regionView").style.display = "none"; document.getElementById("regionBtn").classList.remove("active"); }
function hideCul(){ document.getElementById("culView").style.display = "none"; document.getElementById("culBtn").classList.remove("active"); }
function hideMap(){ document.getElementById("mapView").style.display = "none"; document.getElementById("mapBtn").classList.remove("active"); }
(function(){
  const EXV = {mapBtn:["mapView", MAP, "map"], travelBtn:["travelView", TRAVEL, "travel"], regionBtn:["regionView", REG, "region"], culBtn:["culView", CUL, "cul"]};
  const ready = {};
  const hideOthers = () => ["hidePhrases","hideAlpha","hideRead","hideQuiz"].forEach(f => { if(typeof window[f] === "function") window[f](); });
  Object.keys(EXV).forEach(btn => {
    const [view, mod, mode] = EXV[btn];
    document.getElementById(btn).onclick = () => {
      currentMode = mode;
      try{ AUTO.stop(); }catch(e){}
      hideOthers();
      Object.keys(EXV).forEach(b => { if(b !== btn){ document.getElementById(EXV[b][0]).style.display = "none"; document.getElementById(b).classList.remove("active"); } });
      ["refBtn","flashBtn"].forEach(id => document.getElementById(id).classList.remove("active"));
      ["referenceView","flashcardView","favView","setView"].forEach(id => { const el = document.getElementById(id); if(el) el.style.display = "none"; });
      try{ FAVPG.hide(); }catch(e){}
      document.getElementById(btn).classList.add("active");
      document.getElementById(view).style.display = "block";
      setChrome(false);
      if(!ready[btn]){ mod.init(); ready[btn] = true; }
    };
    // 切到其他頁面時把自己藏起來
    ["refBtn","flashBtn","phraseBtn","alphaBtn","readBtn","quizBtn","favBtn","setBtn"].forEach(id => { const b = document.getElementById(id); if(b) b.addEventListener("click", () => { document.getElementById(view).style.display = "none"; document.getElementById(btn).classList.remove("active"); }); });
  });
})();

// init
renderCategoryBar();
renderReference();
if('speechSynthesis' in window){
  window.speechSynthesis.onvoiceschanged = () => {};
}
