/* ===== 旅遊景點地圖（互動示意圖：拖曳平移、滾輪／雙指縮放、標籤自動避讓、群集展開）===== */
const TRAVEL = (function(){
  const $ = id => document.getElementById(id);
  const WATER = "#a9d6ee";
  const FONT = "-apple-system,'Segoe UI',Helvetica,Arial,'PingFang TC','Microsoft JhengHei',sans-serif";
  const KIND = {
    sight:{zh:"景點",      dot:"#2b2420", fill:"#ffffff", stroke:"#2b2420"},
    shop: {zh:"百貨・購物", dot:"#b7791f", fill:"#fff1d6", stroke:"#b7791f"},
    market:{zh:"夜市・市集", dot:"#2f855a", fill:"#e0f4e8", stroke:"#2f855a"},
    trans:{zh:"交通",      dot:"#5b3fa0", fill:"#efe8fb", stroke:"#5b3fa0"},
    uni:  {zh:"大學",      dot:"#1f5fa8", fill:"#e3eefb", stroke:"#1f5fa8"}
  };
  const kindOf = p => p.air ? "trans" : (p.k || "sight");
  const CL = 30;   // 兩個圖釘在螢幕上距離小於這個值（px）就合併成群集

  // pts 皆為 [lat, lon]；k = 類別（sight / shop / trans）
  const MAPS = {
    bkk: {
      W:1500, H:1420, bbox:[100.42,13.60,100.80,13.95],
      roads:[
        {w:12, pts:[[13.7647,100.5386],[13.7795,100.5446],[13.8022,100.5538],[13.8157,100.5610],[13.8400,100.5675],[13.8750,100.5850],[13.9126,100.6067],[13.95,100.6130]]},
        {w:12, pts:[[13.7436,100.5432],[13.7405,100.5554],[13.7305,100.5697],[13.7197,100.5851],[13.7056,100.6010],[13.6615,100.6050],[13.62,100.6200],[13.60,100.6350]]},
        {w:10, pts:[[13.7384,100.5170],[13.7324,100.5290],[13.7260,100.5450],[13.7227,100.5600],[13.7190,100.5800]]},
        {w:10, pts:[[13.7284,100.5342],[13.7250,100.5200],[13.7230,100.5100]]},
        {w:10, pts:[[13.7210,100.5320],[13.7200,100.5100],[13.7216,100.4953],[13.7200,100.4760],[13.7205,100.4568],[13.7000,100.4350]]},
        {w:10, pts:[[13.7456,100.5200],[13.7456,100.5341],[13.7442,100.5432]]},
        {w:10, pts:[[13.7500,100.4930],[13.7567,100.5018],[13.7600,100.5100],[13.7700,100.5150]]},
        {w:10, pts:[[13.7500,100.5410],[13.7510,100.5600],[13.7435,100.6030],[13.7370,100.6440],[13.7290,100.6900]]},
        {w:10, pts:[[13.7507,100.5651],[13.7660,100.5701],[13.7783,100.5738],[13.7981,100.5723],[13.8061,100.5614]]}
      ],
      water:[
        {w:26, pts:[[13.95,100.515],[13.90,100.520],[13.86,100.505],[13.82,100.500],[13.79,100.505],[13.77,100.500],[13.756,100.4875],[13.745,100.4885],[13.735,100.500],[13.72,100.510],[13.705,100.505],[13.69,100.510],[13.66,100.550],[13.62,100.580],[13.60,100.590]]}
      ],
      lines:[
        {name:"BTS Sukhumvit", color:"#6cb33f", w:9, dots:true, pts:[[13.8434,100.5760],[13.8157,100.5610],[13.8022,100.5538],[13.7795,100.5446],[13.7625,100.5372],[13.7456,100.5341],[13.7442,100.5432],[13.7405,100.5554],[13.7371,100.5604],[13.7305,100.5697],[13.7243,100.5784],[13.7197,100.5851],[13.7056,100.6010],[13.6615,100.6043],[13.6460,100.5950]]},
        {name:"BTS Silom", color:"#00704a", w:9, dots:true, pts:[[13.7465,100.5290],[13.7456,100.5341],[13.7393,100.5395],[13.7284,100.5342],[13.7236,100.5290],[13.7186,100.5143],[13.7216,100.4953],[13.7200,100.4760],[13.7205,100.4568]]},
        {name:"MRT Blue", color:"#1e4d9b", w:9, dots:true, pts:[[13.7384,100.5170],[13.7324,100.5290],[13.7260,100.5450],[13.7227,100.5600],[13.7377,100.5609],[13.7507,100.5651],[13.7660,100.5701],[13.7783,100.5738],[13.7981,100.5723],[13.8061,100.5614],[13.8030,100.5530],[13.8056,100.5388],[13.8061,100.5300],[13.8070,100.5190],[13.8060,100.5050],[13.7940,100.4900],[13.7850,100.4800],[13.7620,100.4775],[13.7380,100.4800],[13.7250,100.4745],[13.7390,100.4860],[13.7437,100.4933],[13.7449,100.5000],[13.7427,100.5090],[13.7384,100.5170]]},
        {name:"Airport Rail Link", color:"#d4252c", w:9, dots:true, pts:[[13.7568,100.5340],[13.7510,100.5600],[13.7435,100.6030],[13.7370,100.6440],[13.7290,100.6900],[13.7220,100.7300],[13.6900,100.7501]]},
        {name:"Chao Phraya 快船", color:"#f08a00", w:6, dash:[16,10], op:0.95, pts:[[13.90,100.520],[13.86,100.505],[13.82,100.500],[13.79,100.505],[13.77,100.500],[13.756,100.4875],[13.745,100.4885],[13.735,100.500],[13.72,100.510]]},
        {name:"Saen Saeb 運河船", color:"#1a73a8", w:6, dash:[16,10], op:0.95, pts:[[13.7545,100.5040],[13.7520,100.5240],[13.7515,100.5400],[13.7480,100.5600],[13.7490,100.5890],[13.7570,100.6300]]}
      ],
      texts:[{ll:[13.835,100.488],t:"Chao Phraya River",c:"#5a9ec4"}],
      places:[
        {id:"palace",e:"👑",zh:"大皇宮",th:"พระบรมมหาราชวัง",ro:"phrá-bɔɔ-rom-má-hǎa-râat-chá-wang",ll:[13.7500,100.4913],note:"曼谷最具代表性的皇家宮殿群，內有玉佛寺。"},
        {id:"pho",e:"🛕",zh:"臥佛寺",th:"วัดโพธิ์",ro:"wát-phoo",ll:[13.7465,100.4927],note:"以巨大的臥佛聞名，也是泰式按摩的發源地。"},
        {id:"arun",e:"🛕",zh:"鄭王廟",th:"วัดอรุณ",ro:"wát-à-run",ll:[13.7437,100.4889],note:"矗立在河西岸的大佛塔，日落時分特別美。"},
        {id:"saket",e:"🛕",zh:"金山寺",th:"วัดสระเกศ",ro:"wát-sà-gèet",ll:[13.7536,100.5066],note:"又稱「金山」，爬上樓梯可俯瞰舊城區。"},
        {id:"khaosan",e:"🎒",zh:"考山路",th:"ถนนข้าวสาร",ro:"thà-nǒn-khâao-sǎan",ll:[13.7589,100.4974],note:"背包客聚集的老街，餐廳、酒吧和小店林立。"},
        {id:"yaowarat",e:"🏮",zh:"唐人街",th:"เยาวราช",ro:"yao-wá-râat",ll:[13.7405,100.5099],note:"曼谷的華人街區，晚上街邊小吃特別熱鬧。"},
        {id:"erawan",e:"🙏",zh:"四面佛",th:"ศาลพระพรหม",ro:"sǎan-phrá-phrom",ll:[13.7443,100.5400],note:"位於 Ratchaprasong 路口，香火鼎盛的梵天神壇。"},
        {id:"jim",e:"🏠",zh:"吉姆湯普森之家",th:"บ้านจิมทอมป์สัน",ro:"bâan-jim-thɔɔm-sân",ll:[13.7491,100.5287],note:"泰絲大王的故居博物館，展示傳統泰式建築。"},
        {id:"lumphini",e:"🌳",zh:"倫披尼公園",th:"สวนลุมพินี",ro:"sǔan lum-phi-nii",ll:[13.7314,100.5415],note:"市中心的大公園，清晨和傍晚很多人慢跑。中間的 พิ 照拼寫規則應該是高調，但實際上念平調（phi）；當地人多半直接簡稱 สวนลุม（sǔan lum）。公園以佛陀誕生地藍毗尼（Lumbini）命名，原本是拉瑪六世的私人土地，1925 年捐給國家。"},
        {id:"natmuseum",e:"🖼",zh:"國家博物館",th:"พิพิธภัณฑสถานแห่งชาติ พระนคร",ro:"phí-phít-thá-phan-thá-sà-thǎan hɛ̀ng châat phrá-ná-khɔɔn",ll:[13.7576,100.4921],note:"泰國最大的國立博物館，1874 年成立，收藏泰國歷史、佛教藝術文物，包括聯合國教科文組織世界記憶遺產的蘭甘亨石碑。"},
        {id:"museumsiam",e:"🖼",zh:"暹羅博物館",th:"มิวเซียมสยาม",ro:"miu-sîam sà-yǎam",ll:[13.7441,100.4941],note:"設在 1920 年代的前商業部大樓，用互動展覽介紹什麼是「泰國性」，就在臥佛寺旁邊。"},
        {id:"bacc",e:"🖼",zh:"曼谷藝術文化中心",th:"หอศิลปวัฒนธรรมแห่งกรุงเทพมหานคร",ro:"hɔ̌ɔ sìn-lá-bpà-wát-thá-ná-tham hɛ̀ng grung-thêep-má-hǎa-ná-khɔɔn",ll:[13.7467,100.5303],note:"2008 年開幕的當代藝術中心，BTS National Stadium 站旁，有展覽、藝廊、書店和咖啡廳。"},
        {id:"songwat",e:"🏠",zh:"嵩越路",th:"ถนนทรงวาด",ro:"thà-nǒn song-wâat",ll:[13.7385,100.5065],note:"沿著昭披耶河的老街，1892 年由拉瑪五世下令修築，曾是海產與蔬果貿易的要道；現在是老倉庫改成的咖啡廳和街頭彩繪聚集的街區，在唐人街旁的 Talat Noi 一帶（位置為大致示意）。"},
        {id:"democracy",e:"🗽",zh:"民主紀念碑",th:"อนุสาวรีย์ประชาธิปไตย",ro:"à-nú-sǎa-wá-rii bprà-chaa-thíp-bpà-dtai",ll:[13.7567,100.5018],note:"1940 年落成，紀念 1932 年結束君主專制的暹羅革命，位在拉差丹能大道上，是舊城區的地標。"},
        {id:"victory",e:"🗼",zh:"戰勝紀念碑",th:"อนุสาวรีย์ชัยสมรภูมิ",ro:"à-nú-sǎa-wá-rii chai-sà-mɔɔ-rá-phuum",ll:[13.7647,100.5386],note:"為紀念 1940–1941 年法泰戰爭的泰方將士而建，位在大圓環中央，BTS Victory Monument 站就在旁邊，周圍是轉運站和一大片小吃。"},
        {id:"bkk",air:1,e:"✈",zh:"素萬那普機場 BKK",th:"ท่าอากาศยานสุวรรณภูมิ",ro:"thâa-aa-gàat-sà-yaan-sù-wan-ná-phuum",ll:[13.6900,100.7501],note:"曼谷主要國際機場，可搭 Airport Rail Link 進市區。"},
        {id:"dmk",air:1,e:"✈",zh:"廊曼機場 DMK",th:"ท่าอากาศยานดอนเมือง",ro:"thâa-aa-gàat-sà-yaan-dɔɔn-mʉang",ll:[13.9126,100.6067],note:"主要起降廉價航空與部分國內線。"},
        {id:"bangsue",k:"trans",e:"🚉",zh:"曼谷中央車站",th:"สถานีกลางกรุงเทพอภิวัฒน์",ro:"sà-thǎa-nii-glaang-grung-thêep-à-phí-wát",ll:[13.8060,100.5395],note:"長途火車的主要起點，往大城、清邁的列車多從這裡出發。"},
        {id:"chula",k:"uni",e:"🎓",zh:"朱拉隆功大學",th:"จุฬาลงกรณ์มหาวิทยาลัย",ro:"jù-laa-long-gɔɔn-má-hǎa-wít-thá-yaa-lai",ll:[13.7364,100.5332],note:"泰國第一所大學，代表色是粉紅色，位在 BTS National Stadium 站和 MRT Sam Yan 站之間。"},
         {id:"thammasat",k:"uni",e:"🎓",zh:"法政大學（塔帕蔡校區）",th:"มหาวิทยาลัยธรรมศาสตร์",ro:"má-hǎa-wít-thá-yaa-lai-tham-má-sàat",ll:[13.7557,100.4900],note:"緊鄰昭披耶河與 Tha Phra Chan 碼頭，代表色是黃色和紅色，附近有護身符市場。"},
         {id:"mahidol",k:"uni",e:"🎓",zh:"Mahidol 大學（詩里拉校區）",th:"มหาวิทยาลัยมหิดล ศิริราช",ro:"má-hǎa-wít-thá-yaa-lai-má-hì-don sì-rì-râat",ll:[13.7600,100.4850],note:"以醫學聞名，詩里拉醫院是泰國歷史最悠久的醫院之一，位在河的西岸。"},
         {id:"kasetsart",k:"uni",e:"🎓",zh:"農業大學（Kasetsart）",th:"มหาวิทยาลัยเกษตรศาสตร์",ro:"má-hǎa-wít-thá-yaa-lai-gà-sèet-sàat",ll:[13.8476,100.5696],note:"以農業聞名，代表色是綠色，校園旁有 BTS Kasetsart University 站。"},
         {id:"chatuchak",k:"market",e:"🛒",zh:"恰圖恰週末市集",th:"ตลาดนัดจตุจักร",ro:"dtà-làat-nát-jà-dtù-jàk",ll:[13.7999,100.5502],note:"週末限定的超大型市集，靠近 Mo Chit / Chatuchak Park 站。"},
        {id:"iconsiam",k:"shop",e:"🛍",zh:"ICONSIAM",th:"ไอคอนสยาม",ro:"ai-khɔɔn-sà-yǎam",ll:[13.7267,100.5107],note:"河畔大型購物中心，地下樓層有室內水上市場造景，附近有觀光船碼頭。"},
        {id:"asiatique",k:"market",e:"🎡",zh:"Asiatique 河濱夜市",th:"เอเชียทีค",ro:"ee-chia-thíik",ll:[13.7048,100.5038],note:"河邊的夜市與摩天輪，可搭接駁船前往。"},
        {id:"paragon",k:"shop",e:"🛍",zh:"暹羅百麗宮 Siam Paragon",th:"สยามพารากอน",ro:"sà-yǎam-phaa-raa-gɔɔn",ll:[13.7462,100.5347],note:"就在 BTS Siam 站旁，精品與美食街齊全，地下樓層還有水族館。"},
        {id:"centralworld",k:"shop",e:"🛍",zh:"中央世界 CentralWorld",th:"เซ็นทรัลเวิลด์",ro:"sen-thran-wəən",ll:[13.7468,100.5393],note:"曼谷最大型的購物中心之一，門前廣場年底有跨年倒數活動。"},
        {id:"siam",k:"shop",e:"🛍",zh:"暹羅廣場 Siam Square",th:"สยามสแควร์",ro:"sà-yǎam-sà-khwɛɛ",ll:[13.7446,100.5333],note:"Siam 站南側的街區，年輕人逛街、補習班與小吃集中。"},
        {id:"mbk",k:"shop",e:"🛍",zh:"瑪布恭 MBK Center",th:"มาบุญครอง",ro:"maa-bun-khrɔɔng",ll:[13.7446,100.5299],note:"National Stadium 站旁的老牌商場，平價 3C、手機和紀念品很多。"},
        {id:"chidlom",k:"shop",e:"🛍",zh:"中央百貨 奇隆店",th:"เซ็นทรัลชิดลม",ro:"sen-thran-chít-lom",ll:[13.7441,100.5442],note:"BTS Chit Lom 站旁的中央百貨旗艦店。"},
        {id:"embassy",k:"shop",e:"🛍",zh:"Central Embassy",th:"เซ็นทรัลเอ็มบาสซี",ro:"sen-thran-em-bàat-sîi",ll:[13.7436,100.5468],note:"BTS Phloen Chit 站旁的精品百貨，以流線造型的建築外觀聞名。"},
        {id:"terminal21",k:"shop",e:"🛍",zh:"Terminal 21",th:"เทอร์มินอล 21",ro:"thəə-mi-nɔn-yîi-sìp-èt",ll:[13.7377,100.5604],note:"BTS Asok 站旁，每層樓以一座世界城市為主題，美食街很平價。"},
        {id:"emquartier",k:"shop",e:"🛍",zh:"EmQuartier／Emporium",th:"เอ็มควอเทียร์",ro:"em-khwaa-thia",ll:[13.7317,100.5697],note:"BTS Phrom Phong 站兩側，兩間商場隔著馬路相對，偏精品路線。"},
        {id:"ladprao",k:"shop",e:"🛍",zh:"中央百貨 拉抛店",th:"เซ็นทรัลลาดพร้าว",ro:"sen-thran-lâat-phráao",ll:[13.8166,100.5610],note:"MRT Phahon Yothin 站旁的老牌購物中心，就在恰圖恰市集北邊。"},
        {id:"trainrat",k:"market",e:"🌙",zh:"火車夜市（拉差達）",th:"ตลาดนัดรถไฟรัชดา",ro:"dtà-làat-nát-rót-fai-rát-chá-daa",ll:[13.7650,100.5660],note:"復古風的夜市，有帳篷、二手貨、小吃與酒吧，傍晚開始營業，靠近 Thailand Cultural Centre 站。"},
        {id:"pratunam",k:"market",e:"🛒",zh:"水門市場",th:"ตลาดประตูน้ำ",ro:"dtà-làat-bprà-dtuu-náam",ll:[13.7512,100.5400],note:"以成衣批發聞名，衣服、布料、飾品都很便宜，旁邊就是水門大樓。"},
        {id:"pakklong",k:"market",e:"🛒",zh:"帕空花市",th:"ปากคลองตลาด",ro:"bpàak-khlɔɔng-dtà-làat",ll:[13.7413,100.4975],note:"曼谷最大的花卉與蔬果批發市場，鮮花全天候供應，夜晚特別熱鬧。"},
        {id:"sampheng",k:"market",e:"🛒",zh:"三聘巷",th:"สำเพ็ง",ro:"sǎm-phèng",ll:[13.7425,100.5035],note:"唐人街裡的狹長批發小巷，賣雜貨、文具、飾品與小東西。"},
        {id:"wanglang",k:"market",e:"🛒",zh:"汪朗市場",th:"ตลาดวังหลัง",ro:"dtà-làat-wang-lǎng",ll:[13.7580,100.4835],note:"又稱 Siriraj 市場，靠近渡輪碼頭，小吃與平價服飾很多。"},
        {id:"patpong",k:"market",e:"🌙",zh:"帕蓬夜市",th:"พัฒน์พงศ์",ro:"phát-phong",ll:[13.7292,100.5325],note:"席隆區的傳統夜市，賣紀念品與仿品，要記得殺價。"},
        {id:"ortorkor",k:"market",e:"🛒",zh:"生鮮市場 อ.ต.ก.",th:"ตลาดอ.ต.ก.",ro:"dtà-làat ɔɔ-dtɔɔ-gɔɔ",ll:[13.7995,100.5490],note:"就在恰圖恰公園旁，賣新鮮水果、蔬菜與熟食，水果品質好又不貴。"}
      ]
    },

    ayu: {
      W:900, H:1430, bbox:[100.50,14.21,100.63,14.41],
      roads:[
        {w:12, pts:[[14.41,100.600],[14.35,100.615],[14.29,100.620],[14.21,100.615]]},
        {w:10, pts:[[14.3560,100.5500],[14.3560,100.5730],[14.3560,100.5900],[14.3500,100.6100]]},
        {w:10, pts:[[14.385,100.582],[14.357,100.578],[14.335,100.585],[14.30,100.585],[14.2327,100.5792],[14.21,100.58]]}
      ],
      areas:[
        {fill:"#ece3d2", stroke:"none", pts:[[14.385,100.552],[14.384,100.575],[14.380,100.592],[14.360,100.595],[14.340,100.592],[14.335,100.585],[14.336,100.565],[14.343,100.549],[14.350,100.547],[14.365,100.549]]}
      ],
      water:[
        {w:24, close:true, pts:[[14.385,100.552],[14.384,100.575],[14.380,100.592],[14.360,100.595],[14.340,100.592],[14.335,100.585],[14.336,100.565],[14.343,100.549],[14.350,100.547],[14.365,100.549]]},
        {w:24, pts:[[14.335,100.585],[14.310,100.580],[14.270,100.585],[14.235,100.585],[14.210,100.590]]},
        {w:22, pts:[[14.41,100.520],[14.395,100.535],[14.385,100.552]]}
      ],
      lines:[
        {name:"鐵路（往曼谷／北方）", color:"#555", w:6, dash:[18,10], op:0.9, pts:[[14.215,100.5775],[14.2300,100.5775],[14.30,100.578],[14.357,100.578],[14.40,100.5785]]},
        {name:"河上遊船（繞城）", color:"#f08a00", w:5, dash:[14,9], op:0.95, pts:[[14.385,100.552],[14.384,100.575],[14.380,100.592],[14.360,100.595],[14.340,100.592],[14.335,100.585],[14.336,100.565],[14.343,100.549],[14.350,100.547],[14.365,100.549],[14.385,100.552]]}
      ],
      texts:[{ll:[14.300,100.592],t:"Chao Phraya River",c:"#5a9ec4"}],
      places:[
        {id:"mahathat",e:"🛕",zh:"瑪哈泰寺（樹中佛頭）",th:"วัดมหาธาตุ",ro:"wát-má-hǎa-thâat",ll:[14.3562,100.5679],note:"樹根纏住佛頭的景象是大城最著名的畫面。"},
        {id:"sisanphet",e:"🛕",zh:"西善佩寺（三塔）",th:"วัดพระศรีสรรเพชญ์",ro:"wát-phrá-sǐi-sǎn-phét",ll:[14.3571,100.5565],note:"三座並列的佛塔是大城的象徵。"},
        {id:"ratchaburana",e:"🛕",zh:"拉嘉布拉那寺",th:"วัดราชบูรณะ",ro:"wát-râat-chá-buu-rá-ná",ll:[14.3576,100.5642],note:"高聳的主塔，可爬進塔內地宮看壁畫。"},
        {id:"chaiwat",e:"🛕",zh:"柴瓦塔那蘭寺",th:"วัดไชยวัฒนาราม",ro:"wát-chai-wát-ta-naa-raam",ll:[14.3452,100.5424],note:"位於河畔的高棉式佛塔，夕陽時特別受歡迎。"},
        {id:"phraram",e:"🛕",zh:"帕蘭寺",th:"วัดพระราม",ro:"wát-phrá-raam",ll:[14.3548,100.5717],note:"位於湖畔，傍晚倒影很漂亮。"},
        {id:"mongkhon",e:"🛕",zh:"蒙空博碧寺",th:"วิหารพระมงคลบพิตร",ro:"wí-hǎan-phrá-mong-khon-bɔ-phít",ll:[14.3551,100.5578],note:"供奉大型青銅坐佛的寺廟，緊鄰西善佩寺。"},
        {id:"lokaya",e:"🛕",zh:"洛卡亞蘇塔寺（臥佛）",th:"วัดโลกยสุธาราม",ro:"wát-lôok-gà-yá-sù-thaa-raam",ll:[14.3591,100.5535],note:"露天的白色大臥佛，位於城西。"},
        {id:"yaichai",e:"🛕",zh:"大佛塔寺",th:"วัดใหญ่ชัยมงคล",ro:"wát-yài-chai-mong-khon",ll:[14.3448,100.5850],note:"有巨大的佛塔與一排排佛像。"},
        {id:"phanan",e:"🛕",zh:"帕南彭寺",th:"วัดพนัญเชิง",ro:"wát-phá-nan-chəəng",ll:[14.3380,100.5915],note:"供奉巨大金身坐佛，是當地人常來祈福的寺廟。"},
        {id:"bangpain",e:"👑",zh:"邦芭茵夏宮",th:"พระราชวังบางปะอิน",ro:"phrá-râat-chá-wang-baang-bpà-in",ll:[14.2327,100.5792],note:"泰國王室的夏季行宮，建築融合泰式與歐式。"},
        {id:"station",k:"trans",e:"🚉",zh:"大城火車站",th:"สถานีรถไฟอยุธยา",ro:"sà-thǎa-nii-rót-fai-à-yút-tá-yaa",ll:[14.3570,100.5780],note:"從曼谷搭火車約 1.5 小時可到。"},
        {id:"huaro",k:"market",e:"🛒",zh:"華羅市場",th:"ตลาดหัวรอ",ro:"dtà-làat-hǔa-rɔɔ",ll:[14.3665,100.5730],note:"大城市區的傳統市場，約凌晨到傍晚營業，有生鮮、日用品與現打水果冰沙；早上五點到七點最熱鬧。"},
        {id:"dmk",air:1,e:"✈",zh:"廊曼機場 DMK（↓ 南方約 50 公里）",th:"ท่าอากาศยานดอนเมือง",ro:"thâa-aa-gàat-sà-yaan-dɔɔn-mʉang",xy:[250,1385],note:"位於曼谷北邊，距大城直線約 50 公里（概略）。"},
        {id:"bkk",air:1,e:"✈",zh:"素萬那普機場 BKK（↓ 南方約 75 公里）",th:"ท่าอากาศยานสุวรรณภูมิ",ro:"thâa-aa-gàat-sà-yaan-sù-wan-ná-phuum",xy:[250,1310],note:"曼谷主要國際機場，距大城直線約 75 公里（概略）。"}
      ]
    },

    cnx: {
      W:1500, H:1130, bbox:[98.90,18.735,99.04,18.835],
      roads:[
        {w:10, pts:[[18.7970,98.9800],[18.7970,98.9965],[18.7800,98.9965],[18.7800,98.9800],[18.7970,98.9800]]},
        {w:12, pts:[[18.7875,98.9935],[18.7870,99.0040],[18.7843,99.0147]]},
        {w:12, pts:[[18.835,99.0010],[18.7960,99.0010],[18.7800,99.0035],[18.7600,99.0040],[18.7350,99.0070]]},
        {w:12, pts:[[18.7960,98.9810],[18.7990,98.9680],[18.8062,98.9494]]},
        {w:10, pts:[[18.7810,98.9830],[18.7700,98.9720],[18.7668,98.9626]]},
        {w:10, pts:[[18.7870,98.9700],[18.7870,98.9500],[18.7807,98.9506]]}
      ],
      areas:[
        {fill:"#ebe2cf", stroke:"#c9b98f", sw:2, pts:[[18.7960,98.9810],[18.7960,98.9955],[18.7810,98.9955],[18.7810,98.9810]]}
      ],
      water:[
        {w:24, pts:[[18.835,99.025],[18.820,99.018],[18.805,99.010],[18.795,99.007],[18.785,99.0045],[18.770,99.0045],[18.750,99.008],[18.735,99.012]]},
        {w:12, close:true, pts:[[18.7960,98.9810],[18.7960,98.9955],[18.7810,98.9955],[18.7810,98.9810]]}
      ],
      lines:[
        {name:"鐵路", color:"#555", w:6, dash:[18,10], op:0.9, pts:[[18.745,99.040],[18.765,99.028],[18.7843,99.0147]]},
        {name:"紅色雙條車（往素帖山，示意）", color:"#d4252c", w:5, dash:[14,9], op:0.9, pts:[[18.7960,98.9810],[18.8000,98.9600],[18.8030,98.9400],[18.8048,98.9215]]},
        {name:"週日夜市（Ratchadamnoen 路）", color:"#d96ba0", w:10, op:0.8, pts:[[18.7875,98.9935],[18.7884,98.9817]]}
      ],
      texts:[{ll:[18.822,99.012],t:"Ping River",c:"#5a9ec4"},{ll:[18.7925,98.9883],t:"Old City",c:"#a08c5c",small:1}],
      places:[
        {id:"suthep",e:"🛕",zh:"素帖山雙龍寺",th:"วัดพระธาตุดอยสุเทพ",ro:"wát-phrá-thâat-dɔɔi-sù-thêep",ll:[18.8048,98.9215],note:"位於山上的金色佛塔，可俯瞰清邁市區。"},
        {id:"phrasing",e:"🛕",zh:"帕辛寺",th:"วัดพระสิงห์",ro:"wát-phrá-sǐng",ll:[18.7884,98.9817],note:"古城內最重要的寺廟之一。"},
        {id:"chediluang",e:"🛕",zh:"契迪龍寺",th:"วัดเจดีย์หลวง",ro:"wát-jee-dii-lǔang",ll:[18.7870,98.9867],note:"有一座巨大的古佛塔遺跡。"},
        {id:"thaphae",e:"🚪",zh:"塔佩門",th:"ประตูท่าแพ",ro:"bprà-dtuu-thâa-phɛɛ",ll:[18.7875,98.9935],note:"古城東門，也是許多活動的集合點。"},
        {id:"chiangman",e:"🛕",zh:"清曼寺",th:"วัดเชียงมั่น",ro:"wát-chiang-mân",ll:[18.7938,98.9893],note:"清邁最古老的寺廟之一。"},
        {id:"nimman",e:"☕",zh:"寧曼路",th:"ถนนนิมมานเหมินท์",ro:"thà-nǒn-nim-maan-hěe-min",ll:[18.7990,98.9680],note:"咖啡店、文青小店與餐廳集中的區域。"},
        {id:"suandok",e:"🛕",zh:"花園寺",th:"วัดสวนดอก",ro:"wát-sǔan-dɔ̀ɔk",ll:[18.7873,98.9718],note:"白色佛塔群的寺廟，位於古城西側。"},
        {id:"umong",e:"🛕",zh:"隧道寺",th:"วัดอุโมงค์",ro:"wát-ù-mong",ll:[18.7807,98.9506],note:"有隧道與森林環繞的寺院，安靜適合散步。"},
        {id:"zoo",e:"🐼",zh:"清邁動物園",th:"สวนสัตว์เชียงใหม่",ro:"sǔan-sàt-chiang-mài",ll:[18.8062,98.9494],note:"位於山腳下，園區範圍很大。"},
        {id:"cnx",air:1,e:"✈",zh:"清邁國際機場 CNX",th:"ท่าอากาศยานเชียงใหม่",ro:"thâa-aa-gàat-sà-yaan-chiang-mài",ll:[18.7668,98.9626],note:"離古城僅約 15 分鐘車程。"},
        {id:"station",k:"trans",e:"🚉",zh:"清邁火車站",th:"สถานีรถไฟเชียงใหม่",ro:"sà-thǎa-nii-rót-fai-chiang-mài",ll:[18.7843,99.0147],note:"北線鐵路的終點站，有夜車往曼谷。"},
        {id:"cmu",k:"uni",e:"🎓",zh:"清邁大學",th:"มหาวิทยาลัยเชียงใหม่",ro:"má-hǎa-wít-thá-yaa-lai-chiang-mài",ll:[18.8028,98.9531],note:"清邁最大的大學，校園很大，位在素帖山山腳下，也是北部第一所大學。"},
         {id:"sunday",k:"market",e:"🌙",zh:"週日夜市",th:"ถนนคนเดินวันอาทิตย์",ro:"thà-nǒn-khon-dəən-wan-aa-thít",ll:[18.7880,98.9905],note:"每週日傍晚封街的步行街夜市。"},
        {id:"warorot",k:"market",e:"🛒",zh:"瓦洛洛市場",th:"ตลาดวโรรส",ro:"dtà-làat-wá-roo-rót",ll:[18.7915,99.0000],note:"在地人買菜與小吃的大市場。"},
        {id:"nightbazaar",k:"market",e:"🛍",zh:"清邁夜市",th:"ไนท์บาซาร์",ro:"nái-baa-saa",ll:[18.7855,99.0010],note:"每晚營業的夜市，位在 Chang Khlan 路。"},
        {id:"wualai",k:"market",e:"🌙",zh:"週六夜市（瓦萊路）",th:"ถนนคนเดินวัวลาย",ro:"thà-nǒn-khon-dəən-wua-laai",ll:[18.7810,98.9875],note:"每週六傍晚封街的步行街夜市，以銀器、手工藝品與小吃出名。"},
        {id:"changphuak",k:"market",e:"🌙",zh:"象門夜市",th:"ตลาดประตูช้างเผือก",ro:"dtà-làat-bprà-dtuu-cháang-phʉ̀ak",ll:[18.7960,98.9880],note:"在城北象門旁邊，每晚有許多當地人愛吃的小吃攤，價格平實。"},
        {id:"tonlamyai",k:"market",e:"🛒",zh:"龍眼樹花市",th:"ตลาดต้นลำไย",ro:"dtà-làat-dtôn-lam-yai",ll:[18.7935,99.0005],note:"緊鄰瓦洛洛市場，賣鮮花、水果與北部小吃，也能買伴手禮。"},
        {id:"jingjai",k:"market",e:"🛒",zh:"真心市集",th:"จริงใจมาร์เก็ต",ro:"jing-jai-mâa-gét",ll:[18.8060,98.9957],note:"清邁的有機農夫市集，週末早上 6:30 開始，有手作、麻布衣、陶器與咖啡，品質比一般夜市高；平日也有固定店家營業。"}
      ]
    }
  };

  // 站名（與上方各路線 pts 一一對應；null = 不標名稱）
  const STN = {bkk:{
    "BTS Sukhumvit":["Kasetsart University","Ha Yaek Lat Phrao","Mo Chit","Ari","Victory Monument","Siam","Chit Lom","Nana","Asok","Phrom Phong","Thong Lo","Ekkamai","On Nut","Bearing","Samrong"],
    "BTS Silom":["National Stadium","Siam","Ratchadamri","Sala Daeng","Chong Nonsi","Saphan Taksin","Wongwian Yai","Talat Phlu","Bang Wa"],
    "MRT Blue":["Hua Lamphong","Sam Yan","Lumphini","QSNCC","Sukhumvit","Phetchaburi","Phra Ram 9","Huai Khwang","Ratchadaphisek","Phahon Yothin","Chatuchak Park","Bang Sue","Tao Poon","Bang Pho","Bang O","Bang Phlat","Sirindhorn","Bang Khun Non",null,"Tha Phra","Itsaraphap","Sanam Chai","Sam Yot","Wat Mangkon",null],
    "Airport Rail Link":["Phaya Thai","Makkasan","Ramkhamhaeng","Hua Mak","Ban Thap Chang","Lat Krabang",null],
    "Chao Phraya 快船":["Nonthaburi N30",null,null,null,"Phra Arthit N13","Tha Chang N9","Tha Tien N8","Ratchawong N5","Sathorn CEN"],
    "Saen Saeb 運河船":["Phan Fa Lilat",null,"Pratunam","Asok",null,null]
  }};
  Object.keys(STN).forEach(mk => MAPS[mk].lines.forEach(l => { if(STN[mk][l.name]) l.stn = STN[mk][l.name]; }));

  let cur = "bkk", labelMode = "zh", selId = null, hoverKey = null, hoverPid = null, spider = null;
  const hidKinds = new Set(), hidLines = new Set();
  const V = {k:1, tx:0, ty:0};
  let kFit = 1, cw = 0, ch = 0, raf = 0, anim = 0, lastHint = "", nodesCache = [];

  const esc = s => String(s).replace(/[&<>"]/g, c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  const mkP = m => { const [x0,y0,x1,y1] = m.bbox, sx = m.W/(x1-x0), sy = m.H/(y1-y0);
    return ll => [(ll[1]-x0)*sx, (y1-ll[0])*sy]; };
  const mapXY = (P,p) => p.xy || P(p.ll);
  const S = q => [q[0]*V.k + V.tx, q[1]*V.k + V.ty];
  const kMin = () => kFit, kMax = () => kFit*14;   // 不能縮到比「剛好填滿畫面」更小，所以看不到地圖外面
  const clamp = (v,a,b) => Math.max(a, Math.min(b, v));
  const placeById = id => MAPS[cur].places.find(p => p.id === id);

  // 文字寬度：有 canvas 就精確量，沒有就估算
  let ctx = null; try { ctx = document.createElement("canvas").getContext("2d"); } catch(e) {}
  function tw(s, size, wt){
    if(ctx){ ctx.font = `${wt} ${size}px ${FONT}`; return ctx.measureText(s).width; }
    let n = 0; for(const c of String(s)) n += /[ัิ-ฺ็-๎]/.test(c) ? 0 : /[฀-๿]/.test(c) ? 0.6 : /[⺀-鿿＀-￯]/.test(c) ? 1 : 0.58;
    return n * size;
  }
  const ov = (a,b) => Math.max(0, Math.min(a.x+a.w, b.x+b.w) - Math.max(a.x, b.x)) * Math.max(0, Math.min(a.y+a.h, b.y+b.h) - Math.max(a.y, b.y));

  function linesFor(p, extra){
    const plus = extra ? `  +${extra}` : "";
    if(labelMode === "th") return [{t:p.th + plus, s:15, w:700, c:"#2b2420"}];
    if(labelMode === "both") return [{t:p.zh + plus, s:14, w:700, c:"#2b2420"}, {t:p.th, s:12.5, w:500, c:"#6b5f54"}];
    return [{t:p.zh + plus, s:14, w:700, c:"#2b2420"}];
  }

  /* ---------- 群集：依目前縮放，把螢幕上太近的圖釘合併；被點開的群集改成放射狀展開 ---------- */
  function buildNodes(){
    const m = MAPS[cur], P = mkP(m);
    const vis = m.places.map((p,i) => ({p, rank: i + (p.air ? -100 : 0)})).filter(o => !hidKinds.has(kindOf(o.p)));
    vis.forEach(o => { const q = S(mapXY(P, o.p)); o.x = q[0]; o.y = q[1]; });
    vis.sort((a,b) => a.rank - b.rank);
    const nodes = [];
    let rest = vis;
    if(spider){
      const grp = vis.filter(o => spider.includes(o.p.id));
      if(grp.length > 1){
        rest = vis.filter(o => !spider.includes(o.p.id));
        const cx = grp.reduce((a,o)=>a+o.x,0)/grp.length, cy = grp.reduce((a,o)=>a+o.y,0)/grp.length;
        const R = Math.max(42, grp.length * 12);
        grp.forEach((o,i) => {
          const a = -Math.PI/2 + i * 2*Math.PI/grp.length;
          nodes.push({key:o.p.id, p:o.p, rank:o.rank, x:cx + R*Math.cos(a), y:cy + R*Math.sin(a), r:o.p.air?16:14, leg:[o.x,o.y]});
        });
      } else spider = null;
    }
    const cl = [];
    for(const o of rest){
      const c = cl.find(c => Math.hypot(c.sx - o.x, c.sy - o.y) < CL);
      if(c) c.m.push(o); else cl.push({sx:o.x, sy:o.y, m:[o]});
    }
    for(const c of cl){
      if(c.m.length === 1){ const o = c.m[0]; nodes.push({key:o.p.id, p:o.p, rank:o.rank, x:o.x, y:o.y, r:o.p.air?16:14}); continue; }
      const x = c.m.reduce((a,o)=>a+o.x,0)/c.m.length, y = c.m.reduce((a,o)=>a+o.y,0)/c.m.length;
      nodes.push({key:"c:" + c.m.map(o=>o.p.id).join(","), cl:true, members:c.m.map(o=>o.p), p:c.m[0].p, rank:c.m[0].rank, x, y, r:18});
    }
    nodes.forEach(n => {
      n.lines = linesFor(n.p, n.cl ? n.members.length - 1 : 0);
      n.w = Math.ceil(Math.max(...n.lines.map(l => tw(l.t, l.s, l.w)))) + 18;
      n.h = Math.ceil(n.lines.reduce((a,l) => a + l.s*1.32, 0)) + 9;
      n.sel = n.p.id === selId || (n.cl && n.members.some(p => p.id === selId));
      n.hot = n.key === hoverKey || (hoverPid && (n.p.id === hoverPid || (n.cl && n.members.some(p => p.id === hoverPid))));
    });
    return nodes;
  }

  /* ---------- 標籤避讓：每個標籤試 16 個候選位置（8 方位 × 近／遠＋引線），挑重疊最少的 ---------- */
  const DIRS = [[1,0],[-1,0],[0.72,-0.7],[0.72,0.7],[-0.72,-0.7],[-0.72,0.7],[0,-1],[0,1]];
  function candidate(n, d, far){
    const g = n.r + (far ? 30 : 5), ax = n.x + d[0]*g, ay = n.y + d[1]*g;
    const x = d[0] > 0.3 ? ax : d[0] < -0.3 ? ax - n.w : ax - n.w/2;
    const y = d[1] > 0.3 ? ay : d[1] < -0.3 ? ay - n.h : ay - n.h/2;
    return {x, y, w:n.w, h:n.h, ax, ay, d, far};
  }
  function layout(nodes){
    const placed = [];
    const pins = nodes.map(n => ({x:n.x-n.r-3, y:n.y-n.r-3, w:2*n.r+6, h:2*n.r+6, key:n.key}));
    const order = nodes.slice().sort((a,b) => (b.sel - a.sel) || (a.rank - b.rank));
    const view = {x:6, y:6, w:cw-12, h:ch-12};
    let hidden = 0;
    for(const n of order){
      let best = null;
      for(let far = 0; far < 2; far++) DIRS.forEach((d,i) => {
        const b = candidate(n, d, far);
        let lab = 0; for(const q of placed) lab += ov(b, q);
        let pin = 0; for(const q of pins) if(q.key !== n.key) pin += ov(b, q);
        const out = b.w*b.h - ov(b, view);
        b.lab = lab; b.cost = i*0.7 + far*6 + lab*0.6 + pin*0.35 + out*0.03;
        if(!best || b.cost < best.cost) best = b;
      });
      if(best.lab > 3 && !n.sel){ n.box = null; hidden++; continue; }
      n.box = best; placed.push(best);
    }
    return hidden;
  }
  function soloBox(n){ // 滑過被收起的標籤時，單獨替它找個位置畫在最上層
    let best = null;
    DIRS.forEach((d,i) => { const b = candidate(n, d, 0); const out = b.w*b.h - ov(b, {x:6,y:6,w:cw-12,h:ch-12}); b.cost = i + out; if(!best || b.cost < best.cost) best = b; });
    return best;
  }

  /* ---------- 繪製 ---------- */
  function req(){ if(!raf) raf = requestAnimationFrame(draw); }
  function draw(){
    raf = 0;
    if(!cw || !ch) return;
    const m = MAPS[cur], P = mkP(m);
    const f = clamp(V.k, 0.42, 1.15);
    const D = (pts, close) => pts.map((p,i) => { const q = S(P(p)); return (i?"L":"M") + q[0].toFixed(1) + " " + q[1].toFixed(1); }).join(" ") + (close ? " Z" : "");
    let s = `<rect width="100%" height="100%" fill="#f4efe6"/>`;
    const tl = S([0,0]);
    s += `<rect x="${tl[0].toFixed(1)}" y="${tl[1].toFixed(1)}" width="${(m.W*V.k).toFixed(1)}" height="${(m.H*V.k).toFixed(1)}" fill="#f7f3eb" stroke="#e6dccb" stroke-dasharray="4 6"/>`;
    (m.areas||[]).forEach(a => s += `<path d="${D(a.pts,true)}" fill="${a.fill}" stroke="${a.stroke||"none"}" stroke-width="${(a.sw||0)*f}"/>`);
    (m.roads||[]).forEach(r => s += `<path d="${D(r.pts)}" fill="none" stroke="#d9c9a8" stroke-width="${((r.w+4)*f).toFixed(1)}" stroke-linecap="round" stroke-linejoin="round"/>`);
    (m.roads||[]).forEach(r => s += `<path d="${D(r.pts)}" fill="none" stroke="#fffdf7" stroke-width="${(r.w*f).toFixed(1)}" stroke-linecap="round" stroke-linejoin="round"/>`);
    (m.water||[]).forEach(w => s += `<path d="${D(w.pts,w.close)}" fill="none" stroke="${WATER}" stroke-width="${(w.w*f).toFixed(1)}" stroke-linecap="round" stroke-linejoin="round"/>`);
    (m.lines||[]).forEach(l => {
      if(hidLines.has(l.name)) return;
      s += `<path d="${D(l.pts)}" fill="none" stroke="${l.color}" stroke-width="${(l.w*f).toFixed(1)}" stroke-linecap="round" stroke-linejoin="round"${l.dash?` stroke-dasharray="${l.dash.map(v=>(v*f).toFixed(1)).join(" ")}"`:""} opacity="${l.op||0.85}"/>`;
      if(!l.dots && l.stn) l.pts.forEach((p,i) => { if(!l.stn[i]) return; const q = S(P(p)); s += `<circle cx="${q[0].toFixed(1)}" cy="${q[1].toFixed(1)}" r="${(4*f).toFixed(1)}" fill="#fff" stroke="${l.color}" stroke-width="${(2*f).toFixed(1)}"/>`; });
      if(l.dots) l.pts.forEach(p => { const q = S(P(p)); s += `<circle cx="${q[0].toFixed(1)}" cy="${q[1].toFixed(1)}" r="${(4.5*f).toFixed(1)}" fill="#fff" stroke="${l.color}" stroke-width="${(2*f).toFixed(1)}"/>`; });
    });
    (m.texts||[]).forEach(t => { const q = S(P(t.ll)); s += `<text x="${q[0].toFixed(1)}" y="${q[1].toFixed(1)}" font-size="${((t.small?20:24)*f).toFixed(1)}" font-style="italic" fill="${t.c}" text-anchor="middle" pointer-events="none">${esc(t.t)}</text>`; });

    const all = buildNodes();
    const nodes = all.filter(n => n.x > -80 && n.x < cw + 80 && n.y > -60 && n.y < ch + 60);
    nodesCache = nodes;
    const hidden = layout(nodes);
    const hot = nodes.find(n => n.hot);
    if(hot && !hot.box) hot.box = soloBox(hot);

    let legs = "", pins = "", labs = "", top = "";
    nodes.forEach(n => {
      if(n.leg) legs += `<line x1="${n.leg[0].toFixed(1)}" y1="${n.leg[1].toFixed(1)}" x2="${n.x.toFixed(1)}" y2="${n.y.toFixed(1)}" stroke="#8a7f74" stroke-width="1.4" stroke-dasharray="3 3"/><circle cx="${n.leg[0].toFixed(1)}" cy="${n.leg[1].toFixed(1)}" r="3.5" fill="#8a7f74"/>`;
      if(n.box && n.box.far){ const b = n.box; legs += `<line x1="${(n.x+b.d[0]*n.r).toFixed(1)}" y1="${(n.y+b.d[1]*n.r).toFixed(1)}" x2="${b.ax.toFixed(1)}" y2="${b.ay.toFixed(1)}" stroke="${n.sel?"#c0392b":"#a3968a"}" stroke-width="1.3"/>`; }
      pins += pinSVG(n);
      if(n.box){ const L = labelSVG(n, hot && n !== hot ? "dim" : ""); if(n === hot || n.sel) top += L; else labs += L; }
    });
    $("travelSvg").innerHTML = s + stationSVG(m, P, nodes) + legs + pins + labs + top;

    const hint = hidden ? `${hidden} 個名稱暫時收起，放大或把滑鼠移到圖釘上就會出現` : "滾輪或雙指縮放 · 拖曳平移 · 點數字圓圈展開";
    if(hint !== lastHint){ $("tvHint").innerHTML = `<span>${esc(hint)}</span>`; lastHint = hint; }
    hoverCard(hot);
  }

  // 小小的灰色站名：排在地點標籤之後，避開圖釘、標籤和彼此；放不下就不畫
  function stationSVG(m, P, nodes){
    const obst = [], seen = new Set(), view = {x:4, y:4, w:cw-8, h:ch-8}, fs = 10.5;
    const g = 4 + 4.5*clamp(V.k, 0.42, 1.15);
    nodes.forEach(n => { obst.push({x:n.x-n.r-2, y:n.y-n.r-2, w:2*n.r+4, h:2*n.r+4}); if(n.box) obst.push(n.box); });
    let out = "";
    (m.lines||[]).forEach(l => {
      if(!l.stn || hidLines.has(l.name)) return;
      l.pts.forEach((pt, i) => {
        const name = l.stn[i]; if(!name || seen.has(name)) return;
        const q = S(P(pt)); if(q[0] < -30 || q[0] > cw+30 || q[1] < -20 || q[1] > ch+20) return;
        const w = tw(name, fs, 500) + 4, h = fs + 3;
        const cands = [[q[0]+g, q[1]-h/2], [q[0]-g-w, q[1]-h/2], [q[0]-w/2, q[1]-g-h], [q[0]-w/2, q[1]+g], [q[0]+g*0.7, q[1]-g*0.7-h], [q[0]+g*0.7, q[1]+g*0.7]];
        for(const [x, y] of cands){
          const b = {x, y, w, h};
          if(ov(b, view) < w*h - 1 || obst.some(o => ov(b, o) > 0)) continue;
          obst.push(b); seen.add(name);
          out += `<text x="${(x+2).toFixed(1)}" y="${(y+h-3).toFixed(1)}" font-size="${fs}" font-weight="500" fill="#8f857a" pointer-events="none" style="paint-order:stroke;stroke:#f7f3eb;stroke-width:3px;stroke-linejoin:round">${esc(name)}</text>`;
          break;
        }
      });
    });
    return out;
  }

  function pinSVG(n){
    const x = n.x.toFixed(1), y = n.y.toFixed(1);
    if(n.cl){
      return `<g class="tp" data-key="${esc(n.key)}">
        <circle cx="${(n.x+4).toFixed(1)}" cy="${(n.y-3).toFixed(1)}" r="${n.r}" fill="#e9dfd0" stroke="#fff" stroke-width="2"/>
        <circle cx="${x}" cy="${y}" r="${n.r + (n.hot?3:0)}" fill="${n.sel?"#c0392b":"#2b2420"}" stroke="#fff" stroke-width="3"/>
        <text x="${x}" y="${(n.y+1).toFixed(1)}" font-size="15" font-weight="700" fill="#fff" text-anchor="middle" dominant-baseline="central">${n.members.length}</text>
      </g>`;
    }
    const st = KIND[kindOf(n.p)], r = n.r + (n.hot ? 3 : 0) + (n.sel ? 3 : 0);
    const fill = n.p.air ? "#6a3fb5" : st.fill, stroke = n.sel ? "#c0392b" : (n.p.air ? "#4a2a85" : st.stroke);
    return `<g class="tp" data-key="${esc(n.key)}">
      ${n.sel ? `<circle cx="${x}" cy="${y}" r="${r+7}" fill="rgba(192,57,43,.14)" stroke="#c0392b" stroke-width="1.5" stroke-dasharray="3 3"/>` : ""}
      <circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${n.sel?3.5:2.2}"/>
      <svg x="${(n.x - r*0.72).toFixed(1)}" y="${(n.y - r*0.72).toFixed(1)}" width="${(r*1.44).toFixed(1)}" height="${(r*1.44).toFixed(1)}" viewBox="0 0 64 64" pointer-events="none">${ART.placeInner(ART.placeKey(n.p.e))}</svg>
    </g>`;
  }

  function labelSVG(n, cls){
    const b = n.box, sel = n.sel && !n.cl;
    let t = "", y = b.y + 4;
    n.lines.forEach(l => { y += l.s*1.32; t += `<text x="${(b.x+9).toFixed(1)}" y="${(y - l.s*0.32).toFixed(1)}" font-size="${l.s}" font-weight="${l.w}" fill="${sel ? "#fff" : l.c}">${esc(l.t)}</text>`; });
    return `<g class="tl ${cls}" data-key="${esc(n.key)}"><rect x="${b.x.toFixed(1)}" y="${b.y.toFixed(1)}" width="${b.w}" height="${b.h}" rx="8" fill="${sel?"#c0392b":(n.hot?"#fffaf0":"#fffdf9")}" stroke="${sel?"#c0392b":(n.hot?"#c99a3d":"#e0d4c2")}" stroke-width="${n.hot?1.8:1}"/>${t}</g>`;
  }

  function hoverCard(n){
    const el = $("tvHover");
    if(!n){ el.classList.remove("show"); return; }
    let h;
    if(n.cl) h = `<div class="k">這裡擠了 ${n.members.length} 個地點 · 點一下放大展開</div>` + n.members.map(p => `<div class="hv-row">${ART.place(ART.placeKey(p.e))} ${esc(p.zh)}</div>`).join("");
    else h = `<div class="k">${KIND[kindOf(n.p)].zh}</div><div class="th">${esc(n.p.th)}</div><div class="ro">${esc(n.p.ro)}</div><div class="hv-row">${ART.place(ART.placeKey(n.p.e))} ${esc(n.p.zh)}</div>`;
    el.innerHTML = h;
    el.classList.add("show");
    const w = el.offsetWidth || 220, hh = el.offsetHeight || 80;
    let x = n.x + n.r + 14, y = n.y - hh/2;
    if(x + w > cw - 8) x = n.x - n.r - 14 - w;
    el.style.left = clamp(x, 8, Math.max(8, cw - w - 8)) + "px";
    el.style.top = clamp(y, 8, Math.max(8, ch - hh - 8)) + "px";
  }

  /* ---------- 視角：縮放、平移、動畫 ---------- */
  function computeFit(){ const m = MAPS[cur]; kFit = Math.max(cw/m.W, ch/m.H); }
  function clampView(){
    const m = MAPS[cur], w = m.W*V.k, h = m.H*V.k;
    V.tx = clamp(V.tx, Math.min(0, cw - w), Math.max(0, cw - w)); V.ty = clamp(V.ty, Math.min(0, ch - h), Math.max(0, ch - h));   // 碰到地圖邊界就不能再移
  }
  function fitNow(){
    const m = MAPS[cur]; computeFit();
    V.k = kFit; V.tx = (cw - m.W*kFit)/2; V.ty = (ch - m.H*kFit)/2; spider = null; req();
  }
  function zoomAt(sx, sy, factor){
    cancelAnimationFrame(anim);
    const k2 = clamp(V.k * factor, kMin(), kMax()); if(Math.abs(k2 - V.k) < 1e-9) return;
    V.tx = sx - (sx - V.tx) * k2 / V.k; V.ty = sy - (sy - V.ty) * k2 / V.k; V.k = k2;
    spider = null; clampView(); req();
  }
  function flyTo(k2, mx, my, dur){
    cancelAnimationFrame(anim);
    k2 = clamp(k2, kMin(), kMax());
    const k0 = V.k, c0 = [(cw/2 - V.tx)/V.k, (ch/2 - V.ty)/V.k], t0 = performance.now(); dur = dur || 450;
    const step = now => {
      const t = Math.min(1, (now - t0)/dur), e = t < .5 ? 4*t*t*t : 1 - Math.pow(-2*t + 2, 3)/2;
      V.k = k0 * Math.pow(k2/k0, e);
      const cx = c0[0] + (mx - c0[0])*e, cy = c0[1] + (my - c0[1])*e;
      V.tx = cw/2 - cx*V.k; V.ty = ch/2 - cy*V.k; clampView();
      draw();
      if(t < 1) anim = requestAnimationFrame(step);
    };
    anim = requestAnimationFrame(step);
  }
  function measure(){
    const r = $("travelMap").getBoundingClientRect();
    if(!r.width || !r.height) return;
    if(cw && ch){
      const cx = (cw/2 - V.tx)/V.k, cy = (ch/2 - V.ty)/V.k;
      cw = r.width; ch = r.height; computeFit();
      V.tx = cw/2 - cx*V.k; V.ty = ch/2 - cy*V.k; clampView(); req();
    } else { cw = r.width; ch = r.height; fitNow(); }
  }

  // 點群集：放大到成員彼此分得開；就算放到最大還是太擠，就改成放射狀展開
  function expand(ids){
    const P = mkP(MAPS[cur]);
    const pts = ids.map(id => mapXY(P, placeById(id)));
    let dmin = Infinity;
    for(let i = 0; i < pts.length; i++) for(let j = i+1; j < pts.length; j++) dmin = Math.min(dmin, Math.hypot(pts[i][0]-pts[j][0], pts[i][1]-pts[j][1]));
    const cx = pts.reduce((a,q)=>a+q[0],0)/pts.length, cy = pts.reduce((a,q)=>a+q[1],0)/pts.length;
    const need = (CL + 10) / Math.max(dmin, 0.01);
    if(need <= kMax()){
      const xs = pts.map(q=>q[0]), ys = pts.map(q=>q[1]);
      const bw = Math.max(...xs) - Math.min(...xs), bh = Math.max(...ys) - Math.min(...ys);
      const fitK = Math.min(cw*0.55/Math.max(bw,1), ch*0.55/Math.max(bh,1));
      spider = null;
      flyTo(Math.min(kMax(), Math.max(need*1.08, V.k*1.4, Math.min(fitK, kMax()))), cx, cy);
    } else {
      spider = ids.slice();
      flyTo(V.k, cx, cy, 300);
    }
  }

  function select(id, fly){
    const p = placeById(id); if(!p) return;
    selId = id; hoverPid = null;
    showInfo(p); renderList();
    if(fly){
      if(hidKinds.has(kindOf(p))){ hidKinds.delete(kindOf(p)); renderFilters(); renderList(); }
      const P = mkP(MAPS[cur]), q = mapXY(P, p);
      let d = Infinity;
      MAPS[cur].places.forEach(o => { if(o !== p && !hidKinds.has(kindOf(o))){ const r = mapXY(P, o); d = Math.min(d, Math.hypot(r[0]-q[0], r[1]-q[1])); } });
      if(spider && !spider.includes(id)) spider = null;
      flyTo(Math.max(V.k, Math.min(kMax(), (CL + 10)/Math.max(d, 0.01) * 1.08)), q[0], q[1]);
    } else req();
  }

  function showInfo(p){
    $("travelInfo").innerHTML = `
      <div class="tv-kind" style="--kc:${KIND[kindOf(p)].dot}">${KIND[kindOf(p)].zh}</div>
      <div class="tv-th">${esc(p.th)}</div>
      <div class="tv-zh">${ART.place(ART.placeKey(p.e))} ${esc(p.zh)}</div>
      <div class="tv-ro">${esc(p.ro)}</div>
      <div class="note" style="margin-top:6px">${esc(p.note)}</div>
      <div class="example show" style="margin-top:10px;display:block">
        <div class="ex-head"><div class="ex-thai">ไป${esc(p.th)}ยังไง</div><button class="word-say ex-say" id="trSayAsk" type="button" aria-label="唸「怎麼去…？」" title="唸這句">${ART.ui("speaker", "ico")}</button></div>
        <div class="ex-en">「怎麼去 ${esc(p.zh)}？」</div>
      </div>
      <div class="card-actions">
        <button class="icon-btn" id="trSayName">🔊 唸名稱</button>
        <button class="icon-btn" id="trCenter">📍 置中</button>
      </div>`;
    $("trSayName").onclick = () => speak(p.th);
    $("trSayAsk").onclick = () => speak("ไป" + p.th + "ยังไง");
    $("trCenter").onclick = () => select(p.id, true);
    speak(p.th);
  }
  function emptyInfo(){
    $("travelInfo").innerHTML = `<div class="tv-empty"><div style="font-size:26px">🧭</div><b>點地圖上的圖釘，或從下方清單選一個地點</b><span>會顯示泰文名稱、拼音和「怎麼去…？」的問路句。</span></div>`;
  }

  /* ---------- 側欄清單、篩選、圖例 ---------- */
  function renderList(){
    const g = {sight:[], shop:[], market:[], trans:[], uni:[]};
    MAPS[cur].places.forEach(p => g[kindOf(p)].push(p));
    $("travelList").innerHTML = Object.keys(g).filter(k => g[k].length && !hidKinds.has(k)).map(k =>
      `<div class="tv-gh"><span><i style="background:${KIND[k].dot}"></i>${KIND[k].zh}</span><span>${g[k].length}</span></div>` +
      g[k].map(p => `<button class="tv-row${p.id===selId?" on":""}" data-id="${p.id}"><span class="e">${ART.place(ART.placeKey(p.e))}</span><span class="n"><b>${esc(p.zh)}</b><small>${esc(p.th)}</small></span></button>`).join("")
    ).join("") || `<div class="tv-gh">所有類別都隱藏了</div>`;
    const on = $("travelList").querySelector(".tv-row.on"); if(on && on.scrollIntoView) on.scrollIntoView({block:"nearest"});
  }
  function renderFilters(){
    const cnt = {sight:0, shop:0, market:0, trans:0, uni:0}; MAPS[cur].places.forEach(p => cnt[kindOf(p)]++);
    $("travelFilters").innerHTML = Object.keys(KIND).filter(k => cnt[k]).map(k =>
      `<button class="tv-chip${hidKinds.has(k)?" off":""}" data-kind="${k}"><span class="dot" style="border-color:${KIND[k].dot};background:${KIND[k].fill}"></span>${KIND[k].zh}<span class="ct">${cnt[k]}</span></button>`).join("");
  }
  function renderLegend(){
    $("travelLegend").innerHTML = MAPS[cur].lines.map(l =>
      `<span class="tv-leg"><i style="border-top-color:${l.color};border-top-style:${l.dash?"dashed":"solid"}"></i><span>${esc(l.name)}</span></span>`).join("");
  }

  /* ---------- 事件 ---------- */
  function init(){
    const svg = $("travelSvg"), box = $("travelMap");
    const ptrs = new Map(); let drag = null, pinch = null;
    const rel = e => { const r = svg.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    const keyAt = e => { const g = e.target && e.target.closest && e.target.closest("[data-key]"); return g ? g.dataset.key : null; };

    svg.addEventListener("pointerdown", e => {
      if(e.button > 0) return;
      ptrs.set(e.pointerId, rel(e));
      try { svg.setPointerCapture(e.pointerId); } catch(_) {}
      if(ptrs.size === 1){ const q = rel(e); drag = {x:q[0], y:q[1], tx:V.tx, ty:V.ty, moved:false, key:keyAt(e)}; }
      else if(ptrs.size === 2){
        const [a,b] = [...ptrs.values()];
        pinch = {d:Math.hypot(a[0]-b[0], a[1]-b[1]), k:V.k, mx:(a[0]+b[0])/2, my:(a[1]+b[1])/2, tx:V.tx, ty:V.ty};
        if(drag) drag.moved = true;
      }
    });
    svg.addEventListener("pointermove", e => {
      if(ptrs.has(e.pointerId)) ptrs.set(e.pointerId, rel(e));
      if(pinch && ptrs.size >= 2){
        const [a,b] = [...ptrs.values()];
        const d = Math.hypot(a[0]-b[0], a[1]-b[1]), mx = (a[0]+b[0])/2, my = (a[1]+b[1])/2;
        const k2 = clamp(pinch.k * d / pinch.d, kMin(), kMax());
        const px = (pinch.mx - pinch.tx)/pinch.k, py = (pinch.my - pinch.ty)/pinch.k;
        V.k = k2; V.tx = mx - px*k2; V.ty = my - py*k2; spider = null; clampView(); req();
        return;
      }
      if(drag && ptrs.size === 1){
        const q = rel(e), dx = q[0] - drag.x, dy = q[1] - drag.y;
        if(!drag.moved && Math.hypot(dx, dy) > 4){ drag.moved = true; box.classList.add("dragging"); cancelAnimationFrame(anim); hoverKey = null; }
        if(drag.moved){ V.tx = drag.tx + dx; V.ty = drag.ty + dy; clampView(); req(); }
        return;
      }
      const k = keyAt(e);
      if(k !== hoverKey){ hoverKey = k; req(); }
    });
    const end = e => {
      ptrs.delete(e.pointerId);
      if(ptrs.size < 2) pinch = null;
      if(ptrs.size === 1){ const q = [...ptrs.values()][0]; drag = {x:q[0], y:q[1], tx:V.tx, ty:V.ty, moved:true, key:null}; }   // 放開一指後以剩下的手指重新當拖曳起點，避免地圖跳回舊位置
      if(drag && ptrs.size === 0){
        if(!drag.moved){
          const k = drag.key;
          if(k && k.startsWith("c:")) expand(k.slice(2).split(","));
          else if(k) select(k, false);
          else if(spider){ spider = null; req(); }
        }
        drag = null; box.classList.remove("dragging");
      }
    };
    svg.addEventListener("pointerup", end);
    svg.addEventListener("pointercancel", end);
    svg.addEventListener("pointerleave", () => { if(!drag && hoverKey){ hoverKey = null; req(); } });
    svg.addEventListener("wheel", e => {
      e.preventDefault();
      const q = rel(e), dy = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaY;
      zoomAt(q[0], q[1], Math.exp(-dy * (e.ctrlKey ? 0.01 : 0.0018)));
    }, {passive:false});
    svg.addEventListener("dblclick", e => { const q = rel(e); flyTo(V.k*1.8, (q[0]-V.tx)/V.k, (q[1]-V.ty)/V.k, 300); });

    $("tvZoomIn").onclick  = () => flyTo(V.k*1.6, (cw/2-V.tx)/V.k, (ch/2-V.ty)/V.k, 280);
    $("tvZoomOut").onclick = () => flyTo(V.k/1.6, (cw/2-V.tx)/V.k, (ch/2-V.ty)/V.k, 280);
    $("tvFit").onclick = () => { spider = null; const m = MAPS[cur]; computeFit(); flyTo(kFit, m.W/2, m.H/2, 400); };

    const list = $("travelList");
    list.addEventListener("click", e => { const b = e.target.closest(".tv-row"); if(b) select(b.dataset.id, true); });
    list.addEventListener("mouseover", e => { const b = e.target.closest(".tv-row"); const id = b ? b.dataset.id : null; if(id !== hoverPid){ hoverPid = id; req(); } });
    list.addEventListener("mouseleave", () => { hoverPid = null; req(); });

    $("travelFilters").addEventListener("click", e => {
      const b = e.target.closest(".tv-chip"); if(!b) return;
      const k = b.dataset.kind, all = Object.keys(KIND);
      // 按下去只顯示那一類；再按一次（或按已選的那一類）回到全部
      const onlyThis = all.every(x => x === k ? !hidKinds.has(x) : hidKinds.has(x));
      hidKinds.clear();
      if(!onlyThis) all.forEach(x => { if(x !== k) hidKinds.add(x); });
      spider = null; renderFilters(); renderList(); req();
    });
    document.querySelectorAll("#travelTabs button").forEach(b => b.onclick = () => {
      cur = b.dataset.map; selId = null; spider = null; hoverKey = hoverPid = null;
      document.querySelectorAll("#travelTabs button").forEach(x => x.classList.toggle("active", x === b));
      emptyInfo(); renderFilters(); renderLegend(); renderList(); fitNow();
    });
    document.querySelectorAll("#travelLabelMode button").forEach(b => b.onclick = () => {
      labelMode = b.dataset.mode;
      document.querySelectorAll("#travelLabelMode button").forEach(x => x.classList.toggle("active", x === b));
      req();
    });

    if(window.ResizeObserver) new ResizeObserver(measure).observe(box);
    window.addEventListener("resize", measure);
    emptyInfo(); renderFilters(); renderLegend(); renderList();
    measure();
  }
  function goto(mk, id){ const b = document.querySelector('#travelTabs button[data-map="' + mk + '"]'); if(b && cur !== mk) b.click(); setTimeout(() => select(id, true), 120); }
  return {init, MAPS, goto, _state:() => ({V, kFit, cw, ch, nodes:nodesCache, selId, spider}), _expand:expand, _select:select, _zoomAt:zoomAt, _fit:fitNow};
})();

function hideTravel(){
  document.getElementById("travelView").style.display = "none";
  document.getElementById("travelBtn").classList.remove("active");
}
["refBtn","flashBtn","mapBtn"].forEach(id => document.getElementById(id).addEventListener("click", hideTravel));
let travelReady = false;
document.getElementById("travelBtn").onclick = () => {
  currentMode = "travel";
  ["refBtn","flashBtn","mapBtn"].forEach(id => document.getElementById(id).classList.remove("active"));
  document.getElementById("travelBtn").classList.add("active");
  ["referenceView","flashcardView","mapView"].forEach(id => document.getElementById(id).style.display = "none");
  document.getElementById("travelView").style.display = "block";
  setChrome(false);
  if(!travelReady){ TRAVEL.init(); travelReady = true; }
};

