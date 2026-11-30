/* ===== 探索區（首爾）：地鐵路線、景點、地區・行政區 =====
   沿用泰文版的做法：可拖曳、縮放的 SVG 地圖，站名自動排位置；每頁都有「地圖／清單」兩種看法。
   - MAP：首爾地鐵示意圖（依大約經緯度投影，西邊機場線壓縮），點車站看站名、唸法和兩句問路用語；清單模式可用初聲找站。
   - TRAVEL：景點畫在同一張底圖（漢江＋淡色路線）上，依區域篩選，可以跳到最近的車站。
   - REG：17 個一級行政區（附錄 G.6），格狀示意地圖（沒有真實邊界資料）＋清單，可用最上方搜尋欄篩選。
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
  /* 地圖用的大約位置 [緯度, 經度]（⚠️ 憑印象估的近似值，只用來畫示意圖，不是實際比例；請內容／審核用地圖核對） */
  geo: {
    "시청":[37.5657,126.9769],"을지로입구":[37.5660,126.9826],"을지로3가":[37.5662,126.9910],"을지로4가":[37.5667,126.9981],"동대문역사문화공원":[37.5652,127.0079],
    "신당":[37.5656,127.0195],"상왕십리":[37.5644,127.0293],"왕십리":[37.5613,127.0371],"한양대":[37.5553,127.0436],"뚝섬":[37.5474,127.0473],"성수":[37.5445,127.0559],
    "건대입구":[37.5404,127.0692],"구의":[37.5371,127.0857],"강변":[37.5351,127.0947],"잠실나루":[37.5207,127.1037],"잠실":[37.5133,127.1001],"잠실새내":[37.5116,127.0863],
    "종합운동장":[37.5109,127.0737],"삼성":[37.5088,127.0631],"선릉":[37.5045,127.0490],"역삼":[37.5006,127.0364],"강남":[37.4979,127.0276],"교대":[37.4934,127.0140],
    "서초":[37.4918,127.0076],"방배":[37.4815,126.9976],"사당":[37.4765,126.9816],"낙성대":[37.4768,126.9637],"서울대입구":[37.4812,126.9527],"봉천":[37.4825,126.9418],
    "신림":[37.4842,126.9297],"신대방":[37.4875,126.9131],"구로디지털단지":[37.4852,126.9015],"대림":[37.4925,126.8949],"신도림":[37.5088,126.8913],"문래":[37.5180,126.8950],
    "영등포구청":[37.5250,126.8960],"당산":[37.5343,126.9025],"합정":[37.5495,126.9139],"홍대입구":[37.5571,126.9245],"신촌":[37.5552,126.9369],"이대":[37.5567,126.9460],
    "아현":[37.5574,126.9562],"충정로":[37.5597,126.9637],
    "서울역":[37.5547,126.9707],"종각":[37.5702,126.9831],"종로3가":[37.5714,126.9918],"종로5가":[37.5709,127.0019],"동대문":[37.5712,127.0110],"동묘앞":[37.5732,127.0164],
    "신설동":[37.5752,127.0250],"제기동":[37.5781,127.0348],"청량리":[37.5801,127.0470],
    "독립문":[37.5744,126.9578],"경복궁":[37.5757,126.9735],"안국":[37.5765,126.9854],"충무로":[37.5612,126.9942],"동대입구":[37.5590,127.0054],"약수":[37.5543,127.0108],
    "금호":[37.5481,127.0158],"옥수":[37.5405,127.0177],"압구정":[37.5270,127.0284],"신사":[37.5163,127.0203],"잠원":[37.5128,127.0113],"고속터미널":[37.5049,127.0049],
    "혜화":[37.5822,127.0019],"명동":[37.5609,126.9863],"회현":[37.5585,126.9782],"숙대입구":[37.5448,126.9721],"삼각지":[37.5347,126.9730],"신용산":[37.5291,126.9679],"이촌":[37.5222,126.9743],
    "여의도":[37.5216,126.9243],"여의나루":[37.5271,126.9329],"마포":[37.5395,126.9459],"공덕":[37.5435,126.9516],"애오개":[37.5536,126.9567],"서대문":[37.5658,126.9666],"광화문":[37.5710,126.9768],
    "디지털미디어시티":[37.5770,126.8999],"마곡나루":[37.5670,126.8272],"김포공항":[37.5624,126.8013],"계양":[37.5714,126.7360],"검암":[37.5693,126.6737],"청라국제도시":[37.5560,126.6247],
    "영종":[37.5115,126.5235],"운서":[37.4928,126.4936],"공항화물청사":[37.4588,126.4770],"인천공항1터미널":[37.4475,126.4524],"인천공항2터미널":[37.4682,126.4334]
  },
  /* 漢江（示意）：[緯度, 經度] 折線 */
  river: [[37.585,126.80],[37.565,126.85],[37.545,126.89],[37.537,126.92],[37.528,126.95],[37.517,126.975],[37.516,127.00],[37.528,127.02],[37.535,127.045],[37.531,127.07],[37.527,127.09],[37.518,127.12],[37.53,127.15]],
  /* 景點區域與景點：id、韓文、拼音、中文、類型、區域、最近車站、說明 */
  areas: [["jongno","鐘路・光化門"],["myeong","明洞・南山"],["hongdae","弘大・新村"],["gangnam","江南・蠶室"],["river","漢江"]],
  places: [
    {id:"gbg", ll:[37.5796,126.9770], ko:"경복궁", ro:"gyeong-bok-gung", zh:"景福宮", kind:"宮殿", area:"jongno", st:"경복궁", note:"朝鮮王朝的正宮。穿韓服入場免費。"},
    {id:"cdg", ll:[37.5794,126.9910], ko:"창덕궁", ro:"chang-deok-gung", zh:"昌德宮", kind:"宮殿", area:"jongno", st:"안국", note:"後苑（후원）要另外預約導覽。"},
    {id:"bukchon", ll:[37.5826,126.9836], ko:"북촌한옥마을", ro:"buk-chon-ha-nok-ma-eul", zh:"北村韓屋村", kind:"街區", area:"jongno", st:"안국", note:"有居民住的傳統韓屋巷弄，參觀要保持安靜。"},
    {id:"insa", ll:[37.5740,126.9850], ko:"인사동", ro:"in-sa-dong", zh:"仁寺洞", kind:"街區", area:"jongno", st:"안국", note:"傳統工藝品、茶館；招牌都用韓文寫。"},
    {id:"gwangjang", ll:[37.5701,126.9996], ko:"광장시장", ro:"gwang-jang-si-jang", zh:"廣藏市場", kind:"市場", area:"jongno", st:"종로5가", note:"綠豆煎餅（빈대떡）、生拌牛肉、麻藥紫菜飯捲。"},
    {id:"myeongdong", ll:[37.5636,126.9850], ko:"명동", ro:"myeong-dong", zh:"明洞", kind:"購物", area:"myeong", st:"명동", note:"美妝店和路邊小吃集中的購物街。"},
    {id:"ntower", ll:[37.5512,126.9882], ko:"N서울타워", ro:"en seo-ul ta-wo", zh:"N首爾塔（南山塔）", kind:"景觀", area:"myeong", st:"명동", note:"可以搭南山纜車上山。"},
    {id:"ddp", ll:[37.5665,127.0092], ko:"동대문디자인플라자", ro:"dong-dae-mun-di-ja-in-peul-la-ja", zh:"東大門設計廣場（DDP）", kind:"建築", area:"myeong", st:"동대문역사문화공원", note:"曲線外觀的展覽館，附近有通宵營業的服飾商場。"},
    {id:"hongdae", ll:[37.5563,126.9220], ko:"홍대", ro:"hong-dae", zh:"弘大", kind:"街區", area:"hongdae", st:"홍대입구", note:"弘益大學一帶，街頭表演、咖啡廳、夜生活。"},
    {id:"lotteworld", ll:[37.5111,127.0981], ko:"롯데월드", ro:"rot-de-wol-deu", zh:"樂天世界", kind:"樂園", area:"gangnam", st:"잠실", note:"室內遊樂園，旁邊是樂天世界塔。"},
    {id:"coex", ll:[37.5115,127.0592], ko:"코엑스", ro:"ko-ek-seu", zh:"COEX 會展中心", kind:"購物", area:"gangnam", st:"삼성", note:"地下商場裡有星空圖書館（별마당 도서관）。"},
    {id:"yeouido", ll:[37.5284,126.9332], ko:"여의도한강공원", ro:"yeo-ui-do-han-gang-gong-won", zh:"汝矣島漢江公園", kind:"公園", area:"river", st:"여의나루", note:"春天賞櫻；可以叫炸雞外送到河邊野餐。"}
  ],
  /* 一級行政區（附錄 G.6）：韓文、t＝格狀示意地圖的位置 [欄, 列, 寬, 高]、拼音、中文、類型、地區群 ⚠️ 2023–2024 年江原、全北改制為特別自治道，上線前再查一次 */
  provinces: [
    {ko:"서울특별시", t:[1,1,1,1], ro:"seo-ul-teuk-byeol-si", zh:"首爾特別市", type:"特別市", g:"capital"},
    {ko:"인천광역시", t:[0,1,1,1], ro:"in-cheon-gwang-yeok-si", zh:"仁川廣域市", type:"廣域市", g:"capital"},
    {ko:"경기도", t:[1,0,1,1], ro:"gyeong-gi-do", zh:"京畿道", type:"道", g:"capital"},
    {ko:"강원특별자치도", t:[2,0,2,1], ro:"gang-won-teuk-byeol-ja-chi-do", zh:"江原特別自治道", type:"特別自治道", g:"gangwon"},
    {ko:"대전광역시", t:[2,2,1,1], ro:"dae-jeon-gwang-yeok-si", zh:"大田廣域市", type:"廣域市", g:"chung"},
    {ko:"세종특별자치시", t:[1,2,1,1], ro:"se-jong-teuk-byeol-ja-chi-si", zh:"世宗特別自治市", type:"特別自治市", g:"chung"},
    {ko:"충청북도", t:[2,1,1,1], ro:"chung-cheong-buk-do", zh:"忠清北道", type:"道", g:"chung"},
    {ko:"충청남도", t:[0,2,1,1], ro:"chung-cheong-nam-do", zh:"忠清南道", type:"道", g:"chung"},
    {ko:"광주광역시", t:[0,4,1,1], ro:"gwang-ju-gwang-yeok-si", zh:"光州廣域市", type:"廣域市", g:"jeolla"},
    {ko:"전북특별자치도", t:[0,3,2,1], ro:"jeon-buk-teuk-byeol-ja-chi-do", zh:"全北特別自治道", type:"特別自治道", g:"jeolla"},
    {ko:"전라남도", t:[0,5,2,1], ro:"jeol-la-nam-do", zh:"全羅南道", type:"道", g:"jeolla"},
    {ko:"부산광역시", t:[3,4,1,1], ro:"bu-san-gwang-yeok-si", zh:"釜山廣域市", type:"廣域市", g:"gyeong"},
    {ko:"대구광역시", t:[2,3,1,1], ro:"dae-gu-gwang-yeok-si", zh:"大邱廣域市", type:"廣域市", g:"gyeong"},
    {ko:"울산광역시", t:[3,3,1,1], ro:"ul-san-gwang-yeok-si", zh:"蔚山廣域市", type:"廣域市", g:"gyeong"},
    {ko:"경상북도", t:[3,1,1,2], ro:"gyeong-sang-buk-do", zh:"慶尚北道", type:"道", g:"gyeong"},
    {ko:"경상남도", t:[1,4,2,1], ro:"gyeong-sang-nam-do", zh:"慶尚南道", type:"道", g:"gyeong"},
    {ko:"제주특별자치도", t:[0,6.35,1,.75], ro:"je-ju-teuk-byeol-ja-chi-do", zh:"濟州特別自治道", type:"特別自治道", g:"jeju"}
  ],
  pgroups: [["capital","首都圈"],["gangwon","江原"],["chung","忠清"],["jeolla","全羅"],["gyeong","慶尚"],["jeju","濟州"]]
};
const SEOUL_DATA = (typeof SEOUL !== "undefined" && SEOUL) ? Object.assign({}, SEOUL_SEED, SEOUL) : SEOUL_SEED;
const PROVINCES = SEOUL_DATA.provinces.map(p => Object.assign({th:p.ko, en:""}, p));   // th、en：全站搜尋沿用泰文版的欄位名稱

/* ---------- 地圖工具：投影、縮放平移、自動排標籤（沿用泰文版的做法） ---------- */
const MAPKIT = (function(){
  const LAT0 = 37.54, LON0 = 126.98, K = 14000, CL = Math.cos(37.54 * Math.PI / 180), WEST = 126.88, SQ = 0.22;
  // 經緯度 → 世界座標；西邊（機場線）壓縮，整張圖才不會太寬
  function proj(ll){
    let d = ll[1] - LON0; if(ll[1] < WEST) d = (WEST - LON0) + (ll[1] - WEST) * SQ;
    return [d * K * CL, (LAT0 - ll[0]) * K];
  }
  const FONT = "'Noto Sans KR',-apple-system,'Segoe UI','PingFang TC','Microsoft JhengHei',sans-serif";
  const cv = document.createElement("canvas").getContext("2d");
  const textW = (t, fs, fw) => { cv.font = `${fw || 400} ${fs}px ${FONT}`; return cv.measureText(t).width; };
  /* 標籤位置：每個候選方向算出外框，挑不會壓到其他標籤、站點、路線的那一個 */
  function geom(x, y, pos, w, fs){
    let tx = x, ty = y, anchor = "start", rot = 0, dy = fs * 0.35;
    const g = fs * 0.6;
    switch(pos){
      case "left": tx = x - g; anchor = "end"; break;
      case "right": tx = x + g; break;
      case "up": tx = x + 3; ty = y - g; rot = -40; dy = 0; break;
      case "down": tx = x + 3; ty = y + g; rot = 40; dy = fs * 0.3; break;
      case "above": ty = y - g - 2; anchor = "middle"; dy = 0; break;
      case "below": ty = y + g + fs * 0.75; anchor = "middle"; dy = 0; break;
      case "above-left": tx = x - g; ty = y - g; anchor = "end"; dy = 0; break;
      case "above-right": tx = x + g; ty = y - g; dy = 0; break;
      case "below-left": tx = x - g; ty = y + g + fs * 0.6; anchor = "end"; dy = 0; break;
      case "below-right": tx = x + g; ty = y + g + fs * 0.6; dy = 0; break;
    }
    const x0 = anchor === "end" ? -w : anchor === "middle" ? -w / 2 : 0, x1 = x0 + w, y0 = -fs * 0.85, y1 = fs * 0.25;
    const a = rot * Math.PI / 180, c = Math.cos(a), sn = Math.sin(a);
    const poly = [[x0,y0],[x1,y0],[x1,y1],[x0,y1]].map(([lx, ly]) => { const py = dy + ly; return [tx + lx * c - py * sn, ty + lx * sn + py * c]; });
    return {tx, ty, anchor, rot, dy, poly};
  }
  function sat(A, B){
    for(const P of [A, B]) for(let i = 0; i < P.length; i++){
      const p = P[i], q = P[(i + 1) % P.length], nx = q[1] - p[1], ny = p[0] - q[0];
      let aMin = 1e9, aMax = -1e9, bMin = 1e9, bMax = -1e9;
      A.forEach(v => { const d = v[0] * nx + v[1] * ny; aMin = Math.min(aMin, d); aMax = Math.max(aMax, d); });
      B.forEach(v => { const d = v[0] * nx + v[1] * ny; bMin = Math.min(bMin, d); bMax = Math.max(bMax, d); });
      if(aMax <= bMin || bMax <= aMin) return false;
    }
    return true;
  }
  const seg = (x0, y0, x1, y1, hw) => { const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1, nx = -dy / L * hw, ny = dx / L * hw; return [[x0 + nx, y0 + ny],[x1 + nx, y1 + ny],[x1 - nx, y1 - ny],[x0 - nx, y0 - ny]]; };
  const ALT = ["right","left","above-right","above-left","below-right","below-left","above","below","up","down"];
  // items：[{key, x, y, text, fs, fw, pos, pri}]；lines：[[[x,y],…]]；回傳 key → geom
  function layout(items, lines){
    const obst = []; lines.forEach(pts => { for(let i = 0; i < pts.length - 1; i++) obst.push(seg(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], 5)); });
    const dots = items.map(it => ({k: it.key, poly: seg(it.x - 8, it.y, it.x + 8, it.y, 8)}));
    const out = {}, boxes = [];
    items.slice().sort((a, b) => (b.pri || 0) - (a.pri || 0)).forEach(it => {
      const w = textW(it.text, it.fs, it.fw) + 6, cands = [it.pos || "right"].concat(ALT.filter(p => p !== it.pos));
      let best = null, bc = 1e9;
      for(const pos of cands){
        const g = geom(it.x, it.y, pos, w, it.fs); let c = cands.indexOf(pos) * 0.01;
        obst.forEach(o => { if(sat(g.poly, o)) c += 2; });
        dots.forEach(d => { if(d.k !== it.key && sat(g.poly, d.poly)) c += 3; });
        boxes.forEach(b => { if(sat(g.poly, b)) c += 4; });
        if(c < bc){ bc = c; best = g; } if(c < 0.5) break;
      }
      out[it.key] = best; boxes.push(best.poly);
    });
    return out;
  }
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  const label = (g, text, fs, fw, cls) => `<text class="${cls || ""}" x="${g.tx.toFixed(1)}" y="${(g.ty + g.dy).toFixed(1)}" text-anchor="${g.anchor}" font-size="${fs}" font-weight="${fw || 400}"${g.rot ? ` transform="rotate(${g.rot} ${g.tx.toFixed(1)} ${g.ty.toFixed(1)})"` : ""} style="fill:var(--ink);stroke:var(--card);stroke-width:5px;paint-order:stroke;stroke-linejoin:round">${esc(text)}</text>`;

  /* 縮放平移：拖曳、滾輪、雙指、＋－⤢、雙擊（跟泰文版同一套操作） */
  function panzoom(box, svg, vg, getWH, ctrl){
    const V = {k:1, tx:0, ty:0}; let cw = 0, ch = 0, kFit = 1, moved = false, raf = 0, anim = 0, W = 1, H = 1;
    const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
    const kMin = () => kFit * 0.9, kMax = () => Math.max(kFit * 12, 2.2);
    function apply(){ if(raf) return; raf = requestAnimationFrame(() => { raf = 0; vg.setAttribute("transform", `translate(${V.tx.toFixed(2)} ${V.ty.toFixed(2)}) scale(${V.k.toFixed(4)})`); }); }
    function clampView(){ const w = W * V.k, h = H * V.k, m = 40;
      V.tx = clamp(V.tx, Math.min(m, cw - w - m), Math.max(m, cw - w - m) > m ? Math.max(m, cw - w - m) : m);
      V.ty = clamp(V.ty, Math.min(m, ch - h - m), Math.max(m, ch - h - m) > m ? Math.max(m, ch - h - m) : m);
      if(w < cw) V.tx = (cw - w) / 2; if(h < ch) V.ty = (ch - h) / 2; }
    function fit(){ [W, H] = getWH(); kFit = Math.min(cw / W, ch / H); V.k = kFit; V.tx = (cw - W * kFit) / 2; V.ty = (ch - H * kFit) / 2; apply(); }
    function zoomAt(sx, sy, f){ const k2 = clamp(V.k * f, kMin(), kMax()); V.tx = sx - (sx - V.tx) * k2 / V.k; V.ty = sy - (sy - V.ty) * k2 / V.k; V.k = k2; clampView(); apply(); }
    function animTo(k2, cx, cy, dur){   // 把世界座標 (cx, cy) 移到畫面中央、倍率 k2
      cancelAnimationFrame(anim); k2 = clamp(k2, kMin(), kMax());
      const k0 = V.k, x0 = (cw / 2 - V.tx) / k0, y0 = (ch / 2 - V.ty) / k0, t0 = performance.now(); dur = dur || 320;
      const step = now => { const t = Math.min(1, (now - t0) / dur), e = t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
        const k = k0 * Math.pow(k2 / k0, e), x = x0 + (cx - x0) * e, y = y0 + (cy - y0) * e;
        V.k = k; V.tx = cw / 2 - x * k; V.ty = ch / 2 - y * k; clampView(); apply(); if(t < 1) anim = requestAnimationFrame(step); };
      anim = requestAnimationFrame(step);
    }
    const zoomBy = f => { const cx = (cw / 2 - V.tx) / V.k, cy = (ch / 2 - V.ty) / V.k; animTo(V.k * f, cx, cy, 260); };
    function measure(){
      const r = box.getBoundingClientRect(); if(!r.width || !r.height) return;
      const first = !cw; cw = r.width; ch = r.height;
      if(first) fit(); else { [W, H] = getWH(); kFit = Math.min(cw / W, ch / H); clampView(); apply(); }
    }
    const rel = e => { const r = box.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    const ptrs = new Map(); let drag = null, pinch = null;
    svg.addEventListener("pointerdown", e => { ptrs.set(e.pointerId, rel(e)); moved = false; cancelAnimationFrame(anim);
      if(ptrs.size === 1){ const q = rel(e); drag = {x:q[0], y:q[1], tx:V.tx, ty:V.ty}; }
      if(ptrs.size === 2){ const [a, b] = [...ptrs.values()]; pinch = {d:Math.hypot(a[0] - b[0], a[1] - b[1]), k:V.k, mx:(a[0] + b[0]) / 2, my:(a[1] + b[1]) / 2, tx:V.tx, ty:V.ty}; moved = true; } });
    svg.addEventListener("pointermove", e => { if(!ptrs.has(e.pointerId)) return; ptrs.set(e.pointerId, rel(e));
      if(pinch && ptrs.size >= 2){ const [a, b] = [...ptrs.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]), mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
        const k2 = clamp(pinch.k * d / pinch.d, kMin(), kMax()), px = (pinch.mx - pinch.tx) / pinch.k, py = (pinch.my - pinch.ty) / pinch.k;
        V.k = k2; V.tx = mx - px * k2; V.ty = my - py * k2; clampView(); apply(); return; }
      if(drag && ptrs.size === 1){ const q = rel(e), dx = q[0] - drag.x, dy = q[1] - drag.y;
        if(!moved && Math.hypot(dx, dy) > 4){ moved = true; box.classList.add("dragging"); }
        if(moved){ V.tx = drag.tx + dx; V.ty = drag.ty + dy; clampView(); apply(); } } });
    const end = e => { ptrs.delete(e.pointerId); if(ptrs.size < 2) pinch = null;
      if(ptrs.size === 1){ const q = [...ptrs.values()][0]; drag = {x:q[0], y:q[1], tx:V.tx, ty:V.ty}; moved = true; }
      if(ptrs.size === 0){ drag = null; box.classList.remove("dragging"); setTimeout(() => { moved = false; }, 0); } };
    svg.addEventListener("pointerup", end); svg.addEventListener("pointercancel", end);
    svg.addEventListener("wheel", e => { e.preventDefault(); const q = rel(e), dy = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaY; zoomAt(q[0], q[1], Math.exp(-dy * (e.ctrlKey ? 0.01 : 0.0018))); }, {passive:false});
    svg.addEventListener("dblclick", e => { const q = rel(e); const cx = (q[0] - V.tx) / V.k, cy = (q[1] - V.ty) / V.k; animTo(V.k * 1.8, cx, cy, 300); });
    if(ctrl){ ctrl.querySelector("[data-z='in']").onclick = () => zoomBy(1.6); ctrl.querySelector("[data-z='out']").onclick = () => zoomBy(1 / 1.6); ctrl.querySelector("[data-z='fit']").onclick = () => { cancelAnimationFrame(anim); fit(); }; }
    if(window.ResizeObserver) new ResizeObserver(measure).observe(box);
    window.addEventListener("resize", measure);
    return {measure, fit, animTo, k: () => V.k, kFit: () => kFit, moved: () => moved, state: () => ({V, cw, ch, kFit})};
  }
  const shell = (id, hint) => `<div class="tv-map" id="${id}"><svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="地圖"><g class="mk-v"></g></svg>
    ${hint ? `<div class="tv-hint"><span>${hint}</span></div>` : ""}
    <div class="tv-ctrl"><button type="button" data-z="in" title="放大" aria-label="放大">＋</button><button type="button" data-z="out" title="縮小" aria-label="縮小">－</button><button type="button" data-z="fit" title="顯示整張圖" aria-label="顯示整張圖">⤢</button></div></div>`;
  return {proj, layout, label, panzoom, shell, textW, esc};
})();

const EXP = (function(){
  const esc = MAPKIT.esc;
  const D = SEOUL_DATA;
  const lineOf = id => D.lines.find(l => l.id === id);
  const linesAt = st => D.lines.filter(l => l.st.includes(st));
  const stInfo = st => D.stations[st] || ["", ""];
  const dot = (c, big) => `<i class="ex-dot" style="background:${c};width:${big ? 12 : 9}px;height:${big ? 12 : 9}px;border-radius:50%;display:inline-block;flex:none"></i>`;
  const LS = {get(k, d){ try{ const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; }catch(e){ return d; } }, set(k, v){ try{ localStorage.setItem(k, JSON.stringify(v)); }catch(e){} }};
  const subToggle = (cur) => `<div class="mode-toggle rg-sub ex-sub" style="margin-bottom:10px"><button type="button" data-sub="map" class="${cur === "map" ? "active" : ""}">地圖</button><button type="button" data-sub="list" class="${cur === "list" ? "active" : ""}">清單</button></div>`;
  // 站名加「역」：서울역 本身已經有역
  const withYeok = st => /역$/.test(st) ? st : st + "역";
  const zhSt = st => { const z = stInfo(st)[1] || st; return /站$/.test(z) ? z : z + "站"; };
  const roYeok = st => { const r = stInfo(st)[0]; return /역$/.test(st) ? r : r + "-yeok"; };
  // 「…역」後面接母音開頭的助詞要連音：yeok + e → yeo-ge
  const askLines = st => [
    [`${withYeok(st)}에 어떻게 가요?`, `${roYeok(st).replace(/yeok$/, "yeo-ge")} eo-tteo-ke ga-yo?`, `怎麼去${zhSt(st)}？`],
    [`${withYeok(st)}에서 내려요.`, `${roYeok(st).replace(/yeok$/, "yeo-ge-seo")} nae-ryeo-yo.`, `在${zhSt(st)}下車。`]
  ];
  // 世界座標：所有車站與景點投影後，整張圖往右下移，留邊
  const PAD = 90, P = {}, PL = {};
  Object.keys(D.geo || {}).forEach(k => { P[k] = MAPKIT.proj(D.geo[k]); });
  D.places.forEach(p => { if(p.ll) PL[p.id] = MAPKIT.proj(p.ll); });
  const allPts = Object.values(P).concat(Object.values(PL));
  const minX = Math.min(...allPts.map(p => p[0])) - PAD, minY = Math.min(...allPts.map(p => p[1])) - PAD;
  const W = Math.max(...allPts.map(p => p[0])) - minX + PAD, H = Math.max(...allPts.map(p => p[1])) - minY + PAD;
  const XY = p => [p[0] - minX, p[1] - minY];
  const stXY = st => P[st] ? XY(P[st]) : null;
  const riverPts = (D.river || []).map(ll => XY(MAPKIT.proj(ll)));
  const linePts = l => { const pts = l.st.map(stXY).filter(Boolean); if(l.loop && pts.length) pts.push(pts[0]); return pts; };
  const pathD = pts => pts.map((p, i) => (i ? "L" : "M") + p[0].toFixed(1) + "," + p[1].toFixed(1)).join("");
  // 底圖：漢江＋路線（景點地圖用淡色）
  function baseSVG(faint){
    let s = riverPts.length ? `<path d="${pathD(riverPts)}" fill="none" stroke="#9cc9e4" stroke-opacity="${faint ? .45 : .35}" stroke-width="38" stroke-linecap="round" stroke-linejoin="round"/>` : "";
    if(riverPts.length > 6){ const r = riverPts[6]; s += `<text x="${r[0]}" y="${r[1] + 6}" text-anchor="middle" font-size="18" style="fill:#5b93b8;font-style:italic" opacity=".8">한강 漢江</text>`; }
    return s;
  }

  /* ---------- 地鐵 ---------- */
  const MAP = (function(){
    let line = LS.get("exp.map", {}).line || "2", sub = LS.get("exp.map", {}).sub || "map", sel = null, q = "", lab = LS.get("exp.map", {}).lab || "ko", focus = null;
    if(!lineOf(line)) line = D.lines[0].id;
    const save = () => LS.set("exp.map", {line, sub, lab});
    const V = () => document.getElementById("mapView");
    let pz = null, layoutCache = {};
    function stCard(st){
      const [ro, zh] = stInfo(st), ls = linesAt(st);
      return `<div class="rg-card ex-st" id="exStCard"><button class="rg-say" data-say="${esc(withYeok(st))}" aria-label="唸站名">🔊</button>
        <div class="rg-th" lang="ko">${esc(withYeok(st))}</div><div class="rg-ro">${esc(roYeok(st))}</div>
        <div class="rg-zh">${esc(zh ? zhSt(st) : "")}</div>
        <div class="ex-lines" style="display:flex;flex-wrap:wrap;gap:6px;margin-top:8px">${ls.map(l => `<button class="tv-chip" data-line="${esc(l.id)}">${dot(l.c)}<span lang="ko">${esc(l.ko)}</span></button>`).join("")}</div>
        ${askLines(st).map(a => `<div class="ex-thai map-line" style="margin-top:10px"><span lang="ko">${esc(a[0])}</span><button class="map-say" data-say="${esc(a[0])}" aria-label="唸這句">🔊</button></div><div class="rg-ro">${esc(a[1])}</div><div class="rg-note" style="margin-top:2px">${esc(a[2])}</div>`).join("")}
      </div>`;
    }
    const labelOf = st => lab === "ko" ? st : lab === "zh" ? (stInfo(st)[1] || st) : st + " " + (stInfo(st)[1] || "");
    function svgInner(){
      let s = baseSVG(false);
      const on = id => !focus || focus === id;
      D.lines.forEach(l => { const pts = linePts(l); if(pts.length > 1) s += `<path d="${pathD(pts)}" fill="none" stroke="${l.c}" stroke-width="8" stroke-linejoin="round" stroke-linecap="round" opacity="${on(l.id) ? 1 : .18}"/>`; });
      const sts = Object.keys(P).filter(st => linesAt(st).length);
      if(!layoutCache[lab]){
        const items = sts.map(st => { const [x, y] = stXY(st), ic = linesAt(st).length > 1; return {key:st, x, y, text:labelOf(st), fs:ic ? 19 : 17, fw:ic ? 700 : 400, pri:ic ? 1 : 0}; });
        layoutCache[lab] = MAPKIT.layout(items, D.lines.map(linePts));
      }
      const L = layoutCache[lab];
      sts.forEach(st => { const [x, y] = stXY(st), ls = linesAt(st), ic = ls.length > 1, act = ls.some(l => on(l.id)), isSel = st === sel;
        s += `<g class="tp stn" data-st="${esc(st)}" tabindex="0" role="button" aria-label="車站 ${esc(st)} ${esc(stInfo(st)[1])}" opacity="${act ? 1 : .25}" style="cursor:pointer">`;
        s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(ic ? 8 : 5.5) + (isSel ? 4 : 0)}" fill="${isSel ? "#ffd54a" : "#fff"}" stroke="${ic ? "#2b2420" : ls[0].c}" stroke-width="${ic ? 3 : 3}"/>`;
        s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="16" fill="transparent"/>`;
        s += MAPKIT.label(L[st], labelOf(st), ic ? 19 : 17, ic ? 700 : 400) + `</g>`; });
      return s;
    }
    function drawMap(){ const g = V().querySelector(".mk-v"); if(g) g.innerHTML = svgInner(); }
    function render(){
      const L = lineOf(line), v = V();
      const chips = `<div class="tv-top" style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px">${D.lines.map(l => { const on = sub === "map" ? (!focus || focus === l.id) : (l.id === line && !q);
        return `<button class="tv-chip${on ? "" : " off"}" data-line="${esc(l.id)}" aria-pressed="${on}">${dot(l.c, true)}<span lang="ko">${esc(l.ko)}</span></button>`; }).join("")}</div>`;
      const box = `<div id="exStBox">${sel ? stCard(sel) : `<div class="rg-count">${sub === "map" ? "點地圖上的車站" : "點車站"}看站名唸法、轉乘路線和問路用語。</div>`}</div>`;
      if(sub === "map"){
        v.innerHTML = subToggle(sub) + chips + MAPKIT.shell("mapScroll") + `<div class="mode-toggle" id="exLab" style="margin:10px 0 8px">${[["ko","韓文"],["zh","中文"],["both","韓中並列"]].map(x => `<button type="button" data-lab="${x[0]}" class="${x[0] === lab ? "active" : ""}">${x[1]}</button>`).join("")}</div>
          <div class="rg-count">示意圖，位置是大約的，不是實際比例。拖曳平移、滾輪或雙指縮放；點路線只看那一條。${D.lines.some(l => l.part) ? "1、3、4、5 號線只畫市中心路段。" : ""} ⚠ 待決定：要畫哪些路線、畫到多遠。</div>` + box;
        const sc = document.getElementById("mapScroll");
        drawMap();
        pz = MAPKIT.panzoom(sc, sc.querySelector("svg"), sc.querySelector(".mk-v"), () => [W, H], sc.querySelector(".tv-ctrl"));
        // 一開始不要整張縮到最小（機場線很長）：先看市中心，站名讀得到
        requestAnimationFrame(() => { pz.measure(); if(sel) center(sel, false); else { const c = stXY("서울역") || [W / 2, H / 2], h = stXY("종로3가") || c; pz.animTo(0.6, (c[0] + h[0]) / 2, (c[1] + h[1]) / 2, 1); } });
        return;
      }
      pz = null;
      const list = q ? Object.keys(D.stations).filter(st => KO.has(st, q) || KO.has(stInfo(st)[0], q) || KO.has(stInfo(st)[1], q)) : L.st;
      v.innerHTML = subToggle(sub) + chips + `<div class="map-find"><input class="ph-search" id="exStQ" type="search" placeholder="找車站（韓文、初聲 ㄱㄴ、拼音或中文）" value="${esc(q)}"></div>
        <div class="rg-count">${q ? `符合「${esc(q)}」的車站 ${list.length} 個` : `${esc(L.zh)}　${L.st.length} 站${L.part ? "（只列出市中心的部分路段）" : ""}${L.loop ? "・環狀運行" : ""}`}</div>
        <div class="ex-split" style="display:grid;gap:12px">${box}
          <div class="map-list" style="max-height:none" role="list">${list.map(st => { const others = linesAt(st).filter(l => l.id !== line || q);
            return `<button class="map-row${st === sel ? " on" : ""}" data-st="${esc(st)}" role="listitem">${dot(q ? (linesAt(st)[0] || L).c : L.c)}<span class="mr-en"><b lang="ko">${esc(st)}</b> <span class="mr-th">${esc(stInfo(st)[1])}</span></span>${others.map(l => `<span title="${esc(l.zh)}" style="display:inline-flex;align-items:center;gap:3px;font-size:11px;color:var(--muted)">${dot(l.c)}${esc(l.id)}</span>`).join("")}</button>`; }).join("") || '<div class="map-empty">找不到符合的車站</div>'}</div>
        </div>`;
    }
    function center(st, anim){ const p = stXY(st); if(!pz || !p) return; pz.animTo(Math.max(pz.k(), 1), p[0], p[1], anim ? 320 : 1); }
    function select(st, say){
      sel = st;
      const box = document.getElementById("exStBox"); if(box) box.innerHTML = stCard(st);
      if(sub === "map") drawMap(); else render();
      if(say) speak(withYeok(st));
    }
    function init(){
      const v = V();
      v.addEventListener("click", e => {
        const s = e.target.closest("[data-say]"); if(s){ speak(s.dataset.say); return; }
        const sb = e.target.closest("[data-sub]"); if(sb){ sub = sb.dataset.sub; save(); render(); return; }
        const lb = e.target.closest("[data-lab]"); if(lb){ lab = lb.dataset.lab; save(); render(); return; }
        const ln = e.target.closest("[data-line]"); if(ln){
          if(sub === "map"){ focus = focus === ln.dataset.line ? null : ln.dataset.line; v.querySelectorAll(".tv-top .tv-chip").forEach(c => c.classList.toggle("off", !!focus && c.dataset.line !== focus)); drawMap(); if(e.target.closest("#exStCard")){ focus = ln.dataset.line; render(); } }
          else { line = ln.dataset.line; q = ""; save(); render(); }
          return; }
        const g = e.target.closest(".stn"); if(g){ if(pz && pz.moved()) return; select(g.dataset.st, true); return; }
        const r = e.target.closest(".map-row"); if(r){ select(r.dataset.st, true); return; }
      });
      v.addEventListener("keydown", e => { const g = e.target.closest && e.target.closest(".stn"); if(g && (e.key === "Enter" || e.key === " ")){ e.preventDefault(); select(g.dataset.st, true); } });
      v.addEventListener("input", e => { if(e.target.id !== "exStQ") return; q = e.target.value.trim(); const pos = e.target.selectionStart; render(); const i = document.getElementById("exStQ"); i.focus(); try{ i.setSelectionRange(pos, pos); }catch(_){} });
      render();
    }
    function goto(st, say){
      if(!D.stations[st]) return;
      if(sub === "list" && !lineOf(line).st.includes(st) && !q){ const l = linesAt(st)[0]; if(l) line = l.id; }
      focus = null; sel = st; render();
      if(sub === "map") setTimeout(() => center(st, true), 60);
      else { const box = document.getElementById("exStBox"); if(box) box.scrollIntoView({block:"nearest"}); }
      if(say) speak(withYeok(st));
    }
    const nodes = () => Object.keys(D.stations).map(st => ({key:st, en:st, th:stInfo(st)[1], ro:stInfo(st)[0]}));
    return {init, render, goto, nodes, _pz: () => pz};
  })();

  /* ---------- 景點 ---------- */
  const KIND_C = {"宮殿":"#c0504d", "街區":"#d08a2c", "市場":"#a0673a", "購物":"#7a5aa8", "景觀":"#2f7fb8", "建築":"#5a6f7e", "樂園":"#d0508a", "公園":"#3f9a5a"};
  const TRAVEL = (function(){
    let area = "all", sub = LS.get("exp.travel", "map"), sel = null, pz = null;
    const V = () => document.getElementById("travelView");
    const areaName = id => (D.areas.find(a => a[0] === id) || [id, id])[1];
    const card = p => { const L = linesAt(p.st);
      return `<div class="rg-card" id="pl-${esc(p.id)}" data-id="${esc(p.id)}"><button class="rg-say" data-say="${esc(p.ko)}" aria-label="唸名稱">🔊</button>
        <div class="rg-th" lang="ko">${esc(p.ko)}</div><div class="rg-ro">${esc(p.ro)}</div>
        <div class="rg-zh">${esc(p.zh)}<span class="rg-en">${esc(p.kind)}</span></div>
        <div class="rg-note">${esc(p.note)}</div>
        ${p.st ? `<button class="tv-chip" data-st="${esc(p.st)}" style="margin-top:8px">${L.map(l => dot(l.c)).join("")}<span lang="ko">${esc(withYeok(p.st))}</span><span class="ct">${esc(zhSt(p.st))}</span></button>` : ""}
        <span class="rg-tag">${esc(areaName(p.area))}</span></div>`; };
    const list = () => D.places.filter(p => area === "all" || p.area === area);
    function svgInner(){
      let s = baseSVG(true);
      D.lines.forEach(l => { const pts = linePts(l); if(pts.length > 1) s += `<path d="${pathD(pts)}" fill="none" stroke="${l.c}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round" opacity=".22"/>`; });
      const ps = list().filter(p => PL[p.id]);
      const items = ps.map(p => { const [x, y] = XY(PL[p.id]); return {key:p.id, x, y, text:p.ko + " " + p.zh.replace(/（.*/, ""), fs:32, fw:700, pri:1}; });
      const L = MAPKIT.layout(items, []);
      ps.forEach(p => { const [x, y] = XY(PL[p.id]), c = KIND_C[p.kind] || "#c0504d", on = p.id === sel;
        s += `<g class="tp" data-id="${esc(p.id)}" tabindex="0" role="button" aria-label="${esc(p.ko + " " + p.zh)}" style="cursor:pointer">
          <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${on ? 22 : 16}" fill="${c}" stroke="${on ? "#ffd54a" : "#fff"}" stroke-width="${on ? 6 : 4}"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="34" fill="transparent"/>
          ${MAPKIT.label(L[p.id], p.ko + " " + p.zh.replace(/（.*/, ""), 32, 700)}</g>`; });
      return s;
    }
    function render(){
      const ls = list();
      const head = subToggle(sub) + `<div class="categories" style="display:flex;margin-bottom:10px">${[["all","全部"]].concat(D.areas).map(a => `<button class="cat-btn${a[0] === area ? " active" : ""}" data-area="${esc(a[0])}">${esc(a[1])}</button>`).join("")}</div>`;
      if(sub === "map"){
        V().innerHTML = head + `<div class="rg-count">首爾景點 ${ls.length} 個・點地圖上的圓點看介紹（示意位置）</div>` + MAPKIT.shell("tvScroll")
          + `<div class="tv-legend" style="position:static;margin-top:8px">${[...new Set(D.places.map(p => p.kind))].map(k => `<span class="tv-leg"><i style="border-color:${KIND_C[k] || "#c0504d"};width:10px;height:10px;border-top-width:0;border:5px solid ${KIND_C[k] || "#c0504d"};border-radius:50%"></i>${esc(k)}</span>`).join("")}</div><div id="tvBox" style="margin-top:10px">${sel ? card(D.places.find(p => p.id === sel)) : ""}</div>`;
        const sc = document.getElementById("tvScroll"); sc.querySelector(".mk-v").innerHTML = svgInner();
        pz = MAPKIT.panzoom(sc, sc.querySelector("svg"), sc.querySelector(".mk-v"), () => [W, H], sc.querySelector(".tv-ctrl"));
        requestAnimationFrame(() => { pz.measure(); const pts = ls.filter(p => PL[p.id]).map(p => XY(PL[p.id]));
          if(pts.length){ const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]), st = pz.state(), bw = Math.max(...xs) - Math.min(...xs) + 520, bh = Math.max(...ys) - Math.min(...ys) + 200;
            pz.animTo(Math.min(st.cw / bw, st.ch / bh, 0.8), (Math.max(...xs) + Math.min(...xs)) / 2, (Math.max(...ys) + Math.min(...ys)) / 2, 1); } });
        return;
      }
      pz = null;
      V().innerHTML = head + `<div class="rg-count">首爾景點 ${ls.length} 個・點車站可以看怎麼搭地鐵</div><div class="rg-grid">${ls.map(card).join("")}</div>`;
    }
    function pick(id){ sel = id; const b = document.getElementById("tvBox"); if(b) b.innerHTML = card(D.places.find(p => p.id === id)); const g = V().querySelector(".mk-v"); if(g) g.innerHTML = svgInner(); }
    function init(){
      V().addEventListener("click", e => {
        const s = e.target.closest("[data-say]"); if(s){ speak(s.dataset.say); return; }
        const sb = e.target.closest("[data-sub]"); if(sb){ sub = sb.dataset.sub; LS.set("exp.travel", sub); render(); return; }
        const a = e.target.closest("[data-area]"); if(a){ area = a.dataset.area; render(); return; }
        const st = e.target.closest("[data-st]"); if(st){ document.getElementById("mapBtn").click(); setTimeout(() => MAP.goto(st.dataset.st, true), 0); return; }
        const g = e.target.closest("g.tp[data-id]"); if(g){ if(pz && pz.moved()) return; pick(g.dataset.id); const p = D.places.find(x => x.id === g.dataset.id); if(p) speak(p.ko); }
      });
      render();
    }
    function goto(_, id){
      const p = D.places.find(x => x.id === id); if(!p) return;
      area = "all"; sel = id; render();
      if(sub === "map"){ setTimeout(() => { if(pz && PL[id]){ const [x, y] = XY(PL[id]); pz.animTo(Math.max(pz.k(), 0.9), x, y, 320); } }, 60); return; }
      const el = document.getElementById("pl-" + id); if(!el) return;
      el.scrollIntoView({block:"center"}); el.classList.add("jump-hl");
      setTimeout(() => el.classList.add("jump-fade"), 900); setTimeout(() => el.classList.remove("jump-hl", "jump-fade"), 1600);
    }
    const MAPS = {seoul:{places:D.places.map(p => ({id:p.id, zh:p.zh, th:p.ko, ro:p.ro, note:p.note}))}};
    return {init, render, goto, MAPS};
  })();

  /* ---------- 地區・行政區（格狀示意地圖＋清單） ---------- */
  const G_C = {capital:"#c0504d", gangwon:"#3f9a5a", chung:"#d08a2c", jeolla:"#2f7fb8", gyeong:"#7a5aa8", jeju:"#d0508a"};
  const REG = (function(){
    let g = "all", query = "", inited = false, sub = LS.get("exp.reg", "map"), sel = null;
    const V = () => document.getElementById("regionView");
    const gName = id => (D.pgroups.find(x => x[0] === id) || [id, id])[1];
    const short = p => p.ko.replace(/(특별자치시|특별자치도|특별시|광역시)$/, "").replace(/^(.)[청라상](.)도$/, "$1$2").replace(/도$/, "");   // 충청북도 → 충북、경기도 → 경기
    const card = p => `<div class="rg-card"><button class="rg-say" data-say="${esc(p.ko)}" aria-label="唸名稱">🔊</button><div class="rg-th" lang="ko">${esc(p.ko)}</div><div class="rg-ro">${esc(p.ro)}</div><div class="rg-zh">${esc(p.zh)}</div>${p.note ? `<div class="rg-note">${esc(p.note)}</div>` : ""}<span class="rg-tag">${esc(p.type)}</span> <span class="rg-tag">${esc(gName(p.g))}</span></div>`;
    function tileSVG(list){
      const U = 120, GAP = 6, show = new Set(list.map(p => p.ko));
      let s = "";
      PROVINCES.forEach(p => { if(!p.t) return; const [cx, cy, w, h] = p.t, x = cx * U + GAP, y = cy * U + GAP, ww = w * U - GAP * 2, hh = h * U - GAP * 2, c = G_C[p.g] || "#888", on = show.has(p.ko), isSel = p.ko === sel;
        s += `<g class="tp" data-ko="${esc(p.ko)}" tabindex="0" role="button" aria-label="${esc(p.ko + " " + p.zh)}" style="cursor:pointer" opacity="${on ? 1 : .25}">
          <rect x="${x}" y="${y}" width="${ww}" height="${hh}" rx="16" fill="${c}" fill-opacity="${isSel ? .95 : .18}" stroke="${c}" stroke-width="${isSel ? 4 : 2}"/>
          <text x="${x + ww / 2}" y="${y + hh / 2 - 2}" text-anchor="middle" font-size="${hh < 80 ? 22 : 26}" font-weight="700" style="fill:${isSel ? "#fff" : "var(--ink)"}">${esc(short(p))}</text>
          <text x="${x + ww / 2}" y="${y + hh / 2 + 24}" text-anchor="middle" font-size="15" style="fill:${isSel ? "#fff" : "var(--muted)"}">${esc(p.zh.replace(/(特別自治道|特別自治市|特別市|廣域市)$/, ""))}</text></g>`; });
      return `<svg viewBox="0 0 ${4 * 120} ${7.2 * 120}" style="width:100%;max-width:460px;display:block;margin:0 auto" role="img" aria-label="韓國行政區示意圖">${s}</svg>`;
    }
    function render(){
      const list = PROVINCES.filter(p => (query ? true : g === "all" || p.g === g) && (!query || KO.has(p.ko, query) || KO.has(p.ro, query) || KO.has(p.zh, query) || KO.has(p.type, query)));
      const head = subToggle(sub) + `<div class="categories" style="display:flex;margin-bottom:10px">${[["all","全部 " + PROVINCES.length]].concat(D.pgroups.map(x => [x[0], x[1] + " " + PROVINCES.filter(p => p.g === x[0]).length])).map(x => `<button class="cat-btn${x[0] === g && !query ? " active" : ""}" data-g="${esc(x[0])}">${esc(x[1])}</button>`).join("")}</div>`;
      const count = `<div class="rg-count">${query ? `符合「${esc(query)}」的行政區 ${list.length} 個` : "韓國的一級行政區：1 個特別市、6 個廣域市、1 個特別自治市、6 個道、3 個特別自治道。"}</div>`;
      if(sub === "map"){
        const p = PROVINCES.find(x => x.ko === sel);
        V().innerHTML = head + count + `<div class="rg-count">格狀示意圖：每一格是一個行政區，位置大致照地理方位，大小不代表面積。⚠ 待決定：要不要改畫真實邊界（需要找有授權的地圖資料）。</div>
          <div class="rg-info" id="rgInfo" style="margin-bottom:10px">${p ? card(p) : '<div class="rg-count">點格子看名稱與唸法。</div>'}</div>${tileSVG(list)}`;
        return;
      }
      V().innerHTML = head + count + `<div class="rg-grid">${list.map(card).join("") || '<div class="rg-count">找不到符合的行政區</div>'}</div>`;
    }
    function init(){
      inited = true;
      V().addEventListener("click", e => {
        const s = e.target.closest("[data-say]"); if(s){ speak(s.dataset.say); return; }
        const sb = e.target.closest("[data-sub]"); if(sb){ sub = sb.dataset.sub; LS.set("exp.reg", sub); render(); return; }
        const t = e.target.closest("g.tp[data-ko]"); if(t){ sel = t.dataset.ko; render(); speak(sel); return; }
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
