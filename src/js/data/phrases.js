/* ===== 實用句型資料 =====
   {X} 可替換的空格。who:"them" 表示對方（店員、司機）會說的話。
   語體（agent.md 附錄 G.5）：th/ro 是 해요體（預設，禮貌、日常）；hap＝합니다體（正式、店員對客人）、ban＝반말（朋友、晚輩），格式 {th, ro}；
   ban:null 表示不適用（例如店員對客人不會用 반말）。中文意思三種共用 zh。切換介面由「功能開發」做。
   반말 的 {X} 可沿用同一組替換詞；저는 → 나는。
   ⚠️ 起步用的少量資料，尚未經審核。 */
const PHRASES = [
 {id:"food", t:"點餐", d:"在餐廳、咖啡店點餐到結帳",
  pats:[
   {th:"{X} 주세요.", ro:"{X} ju-se-yo.", zh:"請給我{X}。", hap:{th:"{X} 주십시오.", ro:"{X} ju-sip-si-o."}, ban:{th:"{X} 줘.", ro:"{X} jwo."}, note:"名詞＋주세요 是最萬用的「請給我…」。",
    s:[["메뉴판","me-nyu-pan","菜單"],["물","mul","水"],["비빔밥 하나","bi-bim-bap ha-na","一份拌飯"],["아이스 아메리카노 한 잔","a-i-seu a-me-ri-ka-no han jan","一杯冰美式"],["앞접시","ap-jeop-si","小盤子"]]},
   {th:"{X} 빼 주세요.", ro:"{X} ppae ju-se-yo.", zh:"請不要加{X}。", hap:{th:"{X} 빼 주십시오.", ro:"{X} ppae ju-sip-si-o."}, ban:{th:"{X} 빼 줘.", ro:"{X} ppae jwo."},
    s:[["고수","go-su","香菜"],["얼음","eo-reum","冰塊"],["파","pa","蔥"],["오이","o-i","小黃瓜"]]},
   {th:"{X} 있어요?", ro:"{X} i-sseo-yo?", zh:"有{X}嗎？", hap:{th:"{X} 있습니까?", ro:"{X} it-seum-ni-kka?"}, ban:{th:"{X} 있어?", ro:"{X} i-sseo?"},
    s:[["영어 메뉴","yeong-eo me-nyu","英文菜單"],["자리","ja-ri","位子"],["와이파이","wa-i-pa-i","Wi-Fi"],["물티슈","mul-ti-syu","濕紙巾"]]}
  ],
  lines:[
   {who:"them", th:"몇 분이세요?", ro:"myeot bu-ni-se-yo?", zh:"請問幾位？", hap:{th:"몇 분이십니까?", ro:"myeot bu-ni-sim-ni-kka?"}, ban:null},
   {th:"두 명이에요.", ro:"du myeong-i-e-yo.", zh:"兩位。", hap:{th:"두 명입니다.", ro:"du myeong-im-ni-da."}, ban:{th:"두 명이야.", ro:"du myeong-i-ya."}},
   {th:"뭐가 맛있어요?", ro:"mwo-ga ma-si-sseo-yo?", zh:"什麼好吃？", hap:{th:"무엇이 맛있습니까?", ro:"mu-eo-si ma-sit-seum-ni-kka?"}, ban:{th:"뭐가 맛있어?", ro:"mwo-ga ma-si-sseo?"}},
   {th:"덜 맵게 해 주세요.", ro:"deol maep-ge hae ju-se-yo.", zh:"請做不那麼辣。", hap:{th:"덜 맵게 해 주십시오.", ro:"deol maep-ge hae ju-sip-si-o."}, ban:{th:"덜 맵게 해 줘.", ro:"deol maep-ge hae jwo."}},
   {who:"them", th:"드시고 가세요?", ro:"deu-si-go ga-se-yo?", zh:"內用嗎？", hap:{th:"드시고 가십니까?", ro:"deu-si-go ga-sim-ni-kka?"}, ban:null, note:"外帶說 포장（包裝）或 테이크아웃。"},
   {th:"포장해 주세요.", ro:"po-jang-hae ju-se-yo.", zh:"請幫我外帶。", hap:{th:"포장해 주십시오.", ro:"po-jang-hae ju-sip-si-o."}, ban:{th:"포장해 줘.", ro:"po-jang-hae jwo."}},
   {th:"계산해 주세요.", ro:"gye-san-hae ju-se-yo.", zh:"請結帳。", hap:{th:"계산해 주십시오.", ro:"gye-san-hae ju-sip-si-o."}, ban:{th:"계산해 줘.", ro:"gye-san-hae jwo."}, note:"韓國很多餐廳是吃完到櫃台結帳。"},
   {th:"카드 돼요?", ro:"ka-deu dwae-yo?", zh:"可以刷卡嗎？", hap:{th:"카드 됩니까?", ro:"ka-deu doem-ni-kka?"}, ban:{th:"카드 돼?", ro:"ka-deu dwae?"}}
  ]},
 {id:"shop", t:"購物", d:"問價錢、殺價、試穿、付款",
  pats:[
   {th:"{X} 얼마예요?", ro:"{X} eol-ma-ye-yo?", zh:"{X}多少錢？", hap:{th:"{X} 얼마입니까?", ro:"{X} eol-ma-im-ni-kka?"}, ban:{th:"{X} 얼마야?", ro:"{X} eol-ma-ya?"},
    s:[["이거","i-geo","這個"],["저거","jeo-geo","那個"],["이 가방","i ga-bang","這個包包"],["하나에","ha-na-e","一個"]]},
   {th:"{X} 보여 주세요.", ro:"{X} bo-yeo ju-se-yo.", zh:"請給我看{X}。", hap:{th:"{X} 보여 주십시오.", ro:"{X} bo-yeo ju-sip-si-o."}, ban:{th:"{X} 보여 줘.", ro:"{X} bo-yeo jwo."},
    s:[["다른 색","da-reun saek","別的顏色"],["큰 사이즈","keun sa-i-jeu","大一點的尺寸"],["저것","jeo-geot","那個"]]}
  ],
  lines:[
   {who:"them", th:"어서 오세요.", ro:"eo-seo o-se-yo.", zh:"歡迎光臨。", hap:{th:"어서 오십시오.", ro:"eo-seo o-sip-si-o."}, ban:null},
   {th:"그냥 구경하고 있어요.", ro:"geu-nyang gu-gyeong-ha-go i-sseo-yo.", zh:"我只是看看。", hap:{th:"그냥 구경하고 있습니다.", ro:"geu-nyang gu-gyeong-ha-go it-seum-ni-da."}, ban:{th:"그냥 구경하고 있어.", ro:"geu-nyang gu-gyeong-ha-go i-sseo."}},
   {th:"입어 봐도 돼요?", ro:"i-beo bwa-do dwae-yo?", zh:"可以試穿嗎？", hap:{th:"입어 봐도 됩니까?", ro:"i-beo bwa-do doem-ni-kka?"}, ban:{th:"입어 봐도 돼?", ro:"i-beo bwa-do dwae?"}},
   {th:"좀 깎아 주세요.", ro:"jom kka-kka ju-se-yo.", zh:"算便宜一點吧。", hap:{th:"좀 깎아 주십시오.", ro:"jom kka-kka ju-sip-si-o."}, ban:{th:"좀 깎아 줘.", ro:"jom kka-kka jwo."}, note:"市場、小店才適合殺價，百貨公司和連鎖店不行。"},
   {th:"이걸로 할게요.", ro:"i-geol-lo hal-ge-yo.", zh:"我要這個。", hap:{th:"이것으로 하겠습니다.", ro:"i-geo-seu-ro ha-get-seum-ni-da."}, ban:{th:"이걸로 할게.", ro:"i-geol-lo hal-ge."}},
   {th:"봉투 주세요.", ro:"bong-tu ju-se-yo.", zh:"請給我袋子。", hap:{th:"봉투 주십시오.", ro:"bong-tu ju-sip-si-o."}, ban:{th:"봉투 줘.", ro:"bong-tu jwo."}, note:"韓國很多店的塑膠袋要另外付費。"}
  ]},
 {id:"way", t:"問路・交通", d:"找地方、搭地鐵和計程車",
  pats:[
   {th:"{X} 어디예요?", ro:"{X} eo-di-ye-yo?", zh:"{X}在哪裡？", hap:{th:"{X} 어디입니까?", ro:"{X} eo-di-im-ni-kka?"}, ban:{th:"{X} 어디야?", ro:"{X} eo-di-ya?"},
    s:[["화장실이","hwa-jang-si-ri","洗手間"],["지하철역이","ji-ha-cheol-lyeo-gi","地鐵站"],["출구가","chul-gu-ga","出口"],["편의점이","pyeo-nui-jeo-mi","便利商店"]]},
   {th:"{X}까지 가 주세요.", ro:"{X}-kka-ji ga ju-se-yo.", zh:"請載我到{X}。", hap:{th:"{X}까지 가 주십시오.", ro:"{X}-kka-ji ga ju-sip-si-o."}, ban:{th:"{X}까지 가 줘.", ro:"{X}-kka-ji ga jwo."}, note:"跟計程車司機說目的地。",
    s:[["명동","myeong-dong","明洞"],["서울역","seo-ul-lyeok","首爾站"],["인천공항","in-cheon-gong-hang","仁川機場"],["이 주소","i ju-so","這個地址"]]}
  ],
  lines:[
   {th:"여기서 멀어요?", ro:"yeo-gi-seo meo-reo-yo?", zh:"離這裡遠嗎？", hap:{th:"여기서 멉니까?", ro:"yeo-gi-seo meom-ni-kka?"}, ban:{th:"여기서 멀어?", ro:"yeo-gi-seo meo-reo?"}},
   {th:"걸어서 갈 수 있어요?", ro:"geo-reo-seo gal su i-sseo-yo?", zh:"走得到嗎？", hap:{th:"걸어서 갈 수 있습니까?", ro:"geo-reo-seo gal su it-seum-ni-kka?"}, ban:{th:"걸어서 갈 수 있어?", ro:"geo-reo-seo gal su i-sseo?"}},
   {th:"몇 호선 타야 돼요?", ro:"myeot ho-seon ta-ya dwae-yo?", zh:"要搭幾號線？", hap:{th:"몇 호선을 타야 됩니까?", ro:"myeot ho-seo-neul ta-ya doem-ni-kka?"}, ban:{th:"몇 호선 타야 돼?", ro:"myeot ho-seon ta-ya dwae?"}},
   {who:"them", th:"다음 역에서 갈아타세요.", ro:"da-eum yeo-ge-seo ga-ra-ta-se-yo.", zh:"請在下一站轉車。", hap:{th:"다음 역에서 갈아타십시오.", ro:"da-eum yeo-ge-seo ga-ra-ta-sip-si-o."}, ban:null},
   {th:"여기서 내려 주세요.", ro:"yeo-gi-seo nae-ryeo ju-se-yo.", zh:"請在這裡讓我下車。", hap:{th:"여기서 내려 주십시오.", ro:"yeo-gi-seo nae-ryeo ju-sip-si-o."}, ban:{th:"여기서 내려 줘.", ro:"yeo-gi-seo nae-ryeo jwo."}}
  ]},
 {id:"intro", t:"自我介紹", d:"名字、國籍、興趣",
  pats:[
   {th:"저는 {X}이에요.", ro:"jeo-neun {X}-i-e-yo.", zh:"我是{X}。", hap:{th:"저는 {X}입니다.", ro:"jeo-neun {X}-im-ni-da."}, ban:{th:"나는 {X}이야.", ro:"na-neun {X}-i-ya."}, note:"前面的字有收尾音用 이에요，沒有收尾音用 예요（例：저는 민수예요）。",
    s:[["대만 사람","dae-man sa-ram","台灣人"],["학생","hak-saeng","學生"],["회사원","hoe-sa-won","上班族"]]},
   {th:"저는 {X} 좋아해요.", ro:"jeo-neun {X} jo-a-hae-yo.", zh:"我喜歡{X}。", hap:{th:"저는 {X} 좋아합니다.", ro:"jeo-neun {X} jo-a-ham-ni-da."}, ban:{th:"나는 {X} 좋아해.", ro:"na-neun {X} jo-a-hae."}, note:"空格裡要帶受詞助詞 을/를：有收尾音用 을（음식을、여행을、케이팝을），沒有用 를（드라마를）。",
    s:[["한국 음식을","han-guk eum-si-geul","韓國菜"],["케이팝을","ke-i-pa-beul","K-pop"],["여행을","yeo-haeng-eul","旅行"],["드라마를","deu-ra-ma-reul","韓劇"]]}
  ],
  lines:[
   {th:"만나서 반가워요.", ro:"man-na-seo ban-ga-wo-yo.", zh:"很高興認識你。", hap:{th:"만나서 반갑습니다.", ro:"man-na-seo ban-gap-seum-ni-da."}, ban:{th:"만나서 반가워.", ro:"man-na-seo ban-ga-wo."}},
   {who:"them", th:"이름이 뭐예요?", ro:"i-reu-mi mwo-ye-yo?", zh:"你叫什麼名字？", hap:{th:"이름이 무엇입니까?", ro:"i-reu-mi mu-eo-sim-ni-kka?"}, ban:{th:"이름이 뭐야?", ro:"i-reu-mi mwo-ya?"}},
   {th:"한국어를 조금 할 수 있어요.", ro:"han-gu-geo-reul jo-geum hal su i-sseo-yo.", zh:"我會說一點韓語。", hap:{th:"한국어를 조금 할 수 있습니다.", ro:"han-gu-geo-reul jo-geum hal su it-seum-ni-da."}, ban:{th:"한국어 조금 할 수 있어.", ro:"han-gu-geo jo-geum hal su i-sseo."}},
   {th:"천천히 말해 주세요.", ro:"cheon-cheon-hi mal-hae ju-se-yo.", zh:"請說慢一點。", hap:{th:"천천히 말씀해 주십시오.", ro:"cheon-cheon-hi mal-sseum-hae ju-sip-si-o."}, ban:{th:"천천히 말해 줘.", ro:"cheon-cheon-hi mal-hae jwo."}},
   {th:"다시 한번 말해 주세요.", ro:"da-si han-beon mal-hae ju-se-yo.", zh:"請再說一次。", hap:{th:"다시 한번 말씀해 주십시오.", ro:"da-si han-beon mal-sseum-hae ju-sip-si-o."}, ban:{th:"다시 한번 말해 줘.", ro:"da-si han-beon mal-hae jwo."}}
  ]}
];
