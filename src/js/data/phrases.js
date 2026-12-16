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
    s:[["영어 메뉴","yeong-eo me-nyu","英文菜單"],["자리","ja-ri","位子"],["와이파이","wa-i-pa-i","Wi-Fi"],["물티슈","mul-ti-syu","濕紙巾"]]},
   {th:"{X} 더 주세요.", ro:"{X} deo ju-se-yo.", zh:"請再給我一些{X}。", hap:{th:"{X} 더 주십시오.", ro:"{X} deo ju-sip-si-o."}, ban:{th:"{X} 더 줘.", ro:"{X} deo jwo."}, note:"韓國餐廳的小菜通常可以免費續加，也可以自己去自助區拿（셀프）。",
    s:[["반찬","ban-chan","小菜"],["김치","gim-chi","泡菜"],["밥","bap","白飯"],["상추","sang-chu","生菜"]]},
   {th:"{X} 할게요.", ro:"{X} hal-ge-yo.", zh:"我要{X}。", hap:{th:"{X} 하겠습니다.", ro:"{X} ha-get-seum-ni-da."}, ban:{th:"{X} 할게.", ro:"{X} hal-ge."}, note:"N(으)로 하다＝決定要…。助詞已放進空格：有收尾音用 으로（2인분으로），沒有收尾音或 ㄹ 結尾用 로（세트로、걸로）。",
    s:[["불고기 2인분으로","bul-go-gi i-in-bu-neu-ro","兩人份烤肉"],["이 세트로","i se-teu-ro","這個套餐"],["같은 걸로","ga-teun geol-lo","一樣的"],["따뜻한 걸로","tta-tteu-tan geol-lo","熱的"]]},
   {th:"{X} 들어가요?", ro:"{X} deu-reo-ga-yo?", zh:"裡面有{X}嗎？", hap:{th:"{X} 들어갑니까?", ro:"{X} deu-reo-gam-ni-kka?"}, ban:{th:"{X} 들어가?", ro:"{X} deu-reo-ga?"}, note:"過敏或不吃某些東西時用。助詞已放進空格：有收尾音用 이（땅콩이），沒有用 가（돼지고기가）。",
    s:[["돼지고기가","dwae-ji-go-gi-ga","豬肉"],["땅콩이","ttang-kong-i","花生"],["해산물이","hae-san-mu-ri","海鮮"],["우유가","u-yu-ga","牛奶"]]}
  ],
  lines:[
   {who:"them", th:"몇 분이세요?", ro:"myeot bu-ni-se-yo?", zh:"請問幾位？", hap:{th:"몇 분이십니까?", ro:"myeot bu-ni-sim-ni-kka?"}, ban:null},
   {th:"두 명이에요.", ro:"du myeong-i-e-yo.", zh:"兩位。", hap:{th:"두 명입니다.", ro:"du myeong-im-ni-da."}, ban:{th:"두 명이야.", ro:"du myeong-i-ya."}},
   {th:"뭐가 맛있어요?", ro:"mwo-ga ma-si-sseo-yo?", zh:"什麼好吃？", hap:{th:"무엇이 맛있습니까?", ro:"mu-eo-si ma-sit-seum-ni-kka?"}, ban:{th:"뭐가 맛있어?", ro:"mwo-ga ma-si-sseo?"}},
   {who:"them", th:"주문하시겠어요?", ro:"ju-mun-ha-si-ge-sseo-yo?", zh:"要點餐了嗎？", hap:{th:"주문하시겠습니까?", ro:"ju-mun-ha-si-get-seum-ni-kka?"}, ban:null},
   {th:"아직 못 정했어요.", ro:"a-jik mot jeong-hae-sseo-yo.", zh:"還沒決定好。", hap:{th:"아직 못 정했습니다.", ro:"a-jik mot jeong-haet-seum-ni-da."}, ban:{th:"아직 못 정했어.", ro:"a-jik mot jeong-hae-sseo."}},
   {th:"저기요!", ro:"jeo-gi-yo!", zh:"不好意思！（叫店員）", hap:{th:"저기요!", ro:"jeo-gi-yo!"}, ban:null, note:"叫店員過來時說，也可以說 여기요。"},
   {th:"추천해 주세요.", ro:"chu-cheon-hae ju-se-yo.", zh:"請推薦一下。", hap:{th:"추천해 주십시오.", ro:"chu-cheon-hae ju-sip-si-o."}, ban:{th:"추천해 줘.", ro:"chu-cheon-hae jwo."}},
   {th:"이거 얼마나 매워요?", ro:"i-geo eol-ma-na mae-wo-yo?", zh:"這個有多辣？", hap:{th:"이것은 얼마나 맵습니까?", ro:"i-geo-seun eol-ma-na maep-seum-ni-kka?"}, ban:{th:"이거 얼마나 매워?", ro:"i-geo eol-ma-na mae-wo?"}},
   {th:"1인분도 돼요?", ro:"i-rin-bun-do dwae-yo?", zh:"一人份也可以點嗎？", hap:{th:"1인분도 됩니까?", ro:"i-rin-bun-do doem-ni-kka?"}, ban:{th:"1인분도 돼?", ro:"i-rin-bun-do dwae?"}, note:"烤肉、火鍋店常常要點兩人份以上。1인분 唸 [이린분]。"},
   {th:"덜 맵게 해 주세요.", ro:"deol maep-ge hae ju-se-yo.", zh:"請做不那麼辣。", hap:{th:"덜 맵게 해 주십시오.", ro:"deol maep-ge hae ju-sip-si-o."}, ban:{th:"덜 맵게 해 줘.", ro:"deol maep-ge hae jwo."}},
   {who:"them", th:"드시고 가세요?", ro:"deu-si-go ga-se-yo?", zh:"內用嗎？", hap:{th:"드시고 가십니까?", ro:"deu-si-go ga-sim-ni-kka?"}, ban:null, note:"外帶說 포장（包裝）或 테이크아웃。"},
   {th:"포장해 주세요.", ro:"po-jang-hae ju-se-yo.", zh:"請幫我外帶。", hap:{th:"포장해 주십시오.", ro:"po-jang-hae ju-sip-si-o."}, ban:{th:"포장해 줘.", ro:"po-jang-hae jwo."}},
   {th:"계산해 주세요.", ro:"gye-san-hae ju-se-yo.", zh:"請結帳。", hap:{th:"계산해 주십시오.", ro:"gye-san-hae ju-sip-si-o."}, ban:{th:"계산해 줘.", ro:"gye-san-hae jwo."}, note:"韓國很多餐廳是吃完到櫃台結帳。"},
   {th:"따로 계산해 주세요.", ro:"tta-ro gye-san-hae ju-se-yo.", zh:"請分開結帳。", hap:{th:"따로 계산해 주십시오.", ro:"tta-ro gye-san-hae ju-sip-si-o."}, ban:{th:"따로 계산해 줘.", ro:"tta-ro gye-san-hae jwo."}},
   {th:"카드 돼요?", ro:"ka-deu dwae-yo?", zh:"可以刷卡嗎？", hap:{th:"카드 됩니까?", ro:"ka-deu doem-ni-kka?"}, ban:{th:"카드 돼?", ro:"ka-deu dwae?"}},
   {th:"잘 먹었어요.", ro:"jal meo-geo-sseo-yo.", zh:"吃飽了，謝謝招待。", hap:{th:"잘 먹었습니다.", ro:"jal meo-geot-seum-ni-da."}, ban:{th:"잘 먹었어.", ro:"jal meo-geo-sseo."}, note:"離開餐廳時對老闆說，最常聽到的是 합니다體的 잘 먹었습니다。"}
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
    s:[["명동","myeong-dong","明洞"],["서울역","seo-ul-lyeok","首爾站"],["인천공항","in-cheon-gong-hang","仁川機場"],["이 주소","i ju-so","這個地址"]]},
   {th:"{X} 가려면 어떻게 가야 돼요?", ro:"{X} ga-ryeo-myeon eo-tteo-ke ga-ya dwae-yo?", zh:"要去{X}該怎麼走？", hap:{th:"{X} 가려면 어떻게 가야 됩니까?", ro:"{X} ga-ryeo-myeon eo-tteo-ke ga-ya doem-ni-kka?"}, ban:{th:"{X} 가려면 어떻게 가야 돼?", ro:"{X} ga-ryeo-myeon eo-tteo-ke ga-ya dwae?"}, note:"地點後面要加 에（去…）。-(으)려면＝如果要…的話。",
    s:[["경복궁에","gyeong-bok-gung-e","景福宮"],["홍대에","hong-dae-e","弘大"],["남산타워에","nam-san-ta-wo-e","南山塔"],["공항에","gong-hang-e","機場"]]},
   {th:"{X} 타는 곳이 어디예요?", ro:"{X} ta-neun go-si eo-di-ye-yo?", zh:"{X}要在哪裡搭？", hap:{th:"{X} 타는 곳이 어디입니까?", ro:"{X} ta-neun go-si eo-di-im-ni-kka?"}, ban:{th:"{X} 타는 곳이 어디야?", ro:"{X} ta-neun go-si eo-di-ya?"},
    s:[["버스","beo-seu","公車"],["택시","taek-si","計程車"],["공항철도","gong-hang-cheol-do","機場快線"],["2호선","i-ho-seon","2號線"]]},
   {th:"이 버스 {X} 가요?", ro:"i beo-seu {X} ga-yo?", zh:"這班公車有到{X}嗎？", hap:{th:"이 버스 {X} 갑니까?", ro:"i beo-seu {X} gam-ni-kka?"}, ban:{th:"이 버스 {X} 가?", ro:"i beo-seu {X} ga?"}, note:"上車前問司機最保險。地點後面的 에 已放進空格。",
    s:[["명동에","myeong-dong-e","明洞"],["시청에","si-cheong-e","市政府"],["동대문에","dong-dae-mu-ne","東大門"]]}
  ],
  lines:[
   {th:"길을 잃어버렸어요.", ro:"gi-reul i-reo-beo-ryeo-sseo-yo.", zh:"我迷路了。", hap:{th:"길을 잃어버렸습니다.", ro:"gi-reul i-reo-beo-ryeot-seum-ni-da."}, ban:{th:"길을 잃어버렸어.", ro:"gi-reul i-reo-beo-ryeo-sseo."}},
   {th:"지도에서 좀 보여 주세요.", ro:"ji-do-e-seo jom bo-yeo ju-se-yo.", zh:"請在地圖上指給我看。", hap:{th:"지도에서 좀 보여 주십시오.", ro:"ji-do-e-seo jom bo-yeo ju-sip-si-o."}, ban:{th:"지도에서 좀 보여 줘.", ro:"ji-do-e-seo jom bo-yeo jwo."}},
   {th:"여기서 멀어요?", ro:"yeo-gi-seo meo-reo-yo?", zh:"離這裡遠嗎？", hap:{th:"여기서 멉니까?", ro:"yeo-gi-seo meom-ni-kka?"}, ban:{th:"여기서 멀어?", ro:"yeo-gi-seo meo-reo?"}},
   {th:"걸어서 갈 수 있어요?", ro:"geo-reo-seo gal su i-sseo-yo?", zh:"走得到嗎？", hap:{th:"걸어서 갈 수 있습니까?", ro:"geo-reo-seo gal su it-seum-ni-kka?"}, ban:{th:"걸어서 갈 수 있어?", ro:"geo-reo-seo gal su i-sseo?"}},
   {who:"them", th:"쭉 가다가 오른쪽으로 도세요.", ro:"jjuk ga-da-ga o-reun-jjo-geu-ro do-se-yo.", zh:"直走，然後右轉。", hap:{th:"쭉 가시다가 오른쪽으로 도십시오.", ro:"jjuk ga-si-da-ga o-reun-jjo-geu-ro do-sip-si-o."}, ban:null, note:"쭉＝一直、왼쪽＝左邊、오른쪽＝右邊、돌다＝轉彎。"},
   {who:"them", th:"걸어서 십 분쯤 걸려요.", ro:"geo-reo-seo sip bun-jjeum geol-lyeo-yo.", zh:"走路大約十分鐘。", hap:{th:"걸어서 십 분쯤 걸립니다.", ro:"geo-reo-seo sip bun-jjeum geol-lim-ni-da."}, ban:null},
   {th:"교통카드 어디서 충전해요?", ro:"gyo-tong-ka-deu eo-di-seo chung-jeon-hae-yo?", zh:"交通卡在哪裡儲值？", hap:{th:"교통카드는 어디서 충전합니까?", ro:"gyo-tong-ka-deu-neun eo-di-seo chung-jeon-ham-ni-kka?"}, ban:{th:"교통카드 어디서 충전해?", ro:"gyo-tong-ka-deu eo-di-seo chung-jeon-hae?"}, note:"T-money 卡可以在便利商店或地鐵站的機器儲值。"},
   {th:"이번 역이 어디예요?", ro:"i-beon yeo-gi eo-di-ye-yo?", zh:"這一站是哪裡？", hap:{th:"이번 역이 어디입니까?", ro:"i-beon yeo-gi eo-di-im-ni-kka?"}, ban:{th:"이번 역이 어디야?", ro:"i-beon yeo-gi eo-di-ya?"}},
   {th:"몇 호선 타야 돼요?", ro:"myeot ho-seon ta-ya dwae-yo?", zh:"要搭幾號線？", hap:{th:"몇 호선을 타야 됩니까?", ro:"myeot ho-seo-neul ta-ya doem-ni-kka?"}, ban:{th:"몇 호선 타야 돼?", ro:"myeot ho-seon ta-ya dwae?"}},
   {who:"them", th:"다음 역에서 갈아타세요.", ro:"da-eum yeo-ge-seo ga-ra-ta-se-yo.", zh:"請在下一站轉車。", hap:{th:"다음 역에서 갈아타십시오.", ro:"da-eum yeo-ge-seo ga-ra-ta-sip-si-o."}, ban:null},
   {th:"여기서 내려 주세요.", ro:"yeo-gi-seo nae-ryeo ju-se-yo.", zh:"請在這裡讓我下車。", hap:{th:"여기서 내려 주십시오.", ro:"yeo-gi-seo nae-ryeo ju-sip-si-o."}, ban:{th:"여기서 내려 줘.", ro:"yeo-gi-seo nae-ryeo jwo."}}
  ]},
 {id:"time", t:"時間・幾點", d:"0:00 到 24:00 的說法、幾點幾分、差幾分",
  pats:[
   {th:"{X}에 만나요.", ro:"{X}-e man-na-yo.", zh:"{X}見面。", hap:{th:"{X}에 만납니다.", ro:"{X}-e man-nam-ni-da."}, ban:{th:"{X}에 만나자.", ro:"{X}-e man-na-ja."}, note:"一天 24 小時的說法：시（點）前面加時段詞（새벽 凌晨、아침 早上、오전 上午、오후 下午、저녁 傍晚、밤 晚上）；12:00 說 정오，0:00 和 24:00 都可以說 자정（或 밤 열두 시）。點用固有數詞（한、두、세、네…열한、열두），分用漢字數詞（오 분、십 분）。",
    s:[["자정","ja-jeong","0:00 午夜"],["새벽 한 시","sae-byeok han si","1:00 凌晨一點"],["새벽 두 시","sae-byeok du si","2:00 凌晨兩點"],["새벽 세 시","sae-byeok se si","3:00 凌晨三點"],["새벽 네 시","sae-byeok ne si","4:00 凌晨四點"],["새벽 다섯 시","sae-byeok da-seot si","5:00 凌晨五點"],["아침 여섯 시","a-chim yeo-seot si","6:00 早上六點"],["아침 일곱 시","a-chim il-gop si","7:00 早上七點"],["아침 여덟 시","a-chim yeo-deol si","8:00 早上八點"],["오전 아홉 시","o-jeon a-hop si","9:00 上午九點"],["오전 열 시","o-jeon yeol si","10:00 上午十點"],["오전 열한 시","o-jeon yeol-han si","11:00 上午十一點"],["정오","jeong-o","12:00 中午"],["오후 한 시","o-hu han si","13:00 下午一點"],["오후 두 시","o-hu du si","14:00 下午兩點"],["오후 세 시","o-hu se si","15:00 下午三點"],["오후 네 시","o-hu ne si","16:00 下午四點"],["오후 다섯 시","o-hu da-seot si","17:00 下午五點"],["저녁 여섯 시","jeo-nyeok yeo-seot si","18:00 傍晚六點"],["저녁 일곱 시","jeo-nyeok il-gop si","19:00 晚上七點"],["저녁 여덟 시","jeo-nyeok yeo-deol si","20:00 晚上八點"],["밤 아홉 시","bam a-hop si","21:00 晚上九點"],["밤 열 시","bam yeol si","22:00 晚上十點"],["밤 열한 시","bam yeol-han si","23:00 晚上十一點"],["밤 열두 시","bam yeol-du si","24:00 半夜十二點"]]},
   {th:"세 시 {X} 지났어요.", ro:"se si {X} ji-na-sseo-yo.", zh:"三點過了{X}。", hap:{th:"세 시 {X} 지났습니다.", ro:"se si {X} ji-nat-seum-ni-da."}, ban:{th:"세 시 {X} 지났어.", ro:"se si {X} ji-na-sseo."}, note:"分鐘用漢字數詞＋분；지나다＝過、超過。",
    s:[["오 분","o bun","五分鐘"],["십 분","sip bun","十分鐘"],["십오 분","si-bo bun","十五分鐘"],["이십 분","i-sip bun","二十分鐘"],["이십오 분","i-si-bo bun","二十五分鐘"],["삼십 분","sam-sip bun","三十分鐘"]]},
   {th:"세 시 {X} 전이에요.", ro:"se si {X} jeon-i-e-yo.", zh:"離三點還差{X}。", hap:{th:"세 시 {X} 전입니다.", ro:"se si {X} jeon-im-ni-da."}, ban:{th:"세 시 {X} 전이야.", ro:"se si {X} jeon-i-ya."}, note:"분 전＝…分鐘前；세 시 오 분 전＝2:55。",
    s:[["오 분","o bun","五分鐘"],["십 분","sip bun","十分鐘"],["십오 분","si-bo bun","十五分鐘"],["이십 분","i-sip bun","二十分鐘"]]}
  ],
  lines:[
   {th:"지금 몇 시예요?", ro:"ji-geum myeot si-ye-yo?", zh:"現在幾點？", hap:{th:"지금 몇 시입니까?", ro:"ji-geum myeot si-im-ni-kka?"}, ban:{th:"지금 몇 시야?", ro:"ji-geum myeot si-ya?"}},
   {who:"them", th:"두 시 십오 분이에요.", ro:"du si si-bo bun-i-e-yo.", zh:"兩點十五分。", hap:{th:"두 시 십오 분입니다.", ro:"du si si-bo bun-im-ni-da."}, ban:{th:"두 시 십오 분이야.", ro:"du si si-bo bun-i-ya."}, note:"點用固有數詞（두 시），分用漢字數詞（십오 분）。"},
   {who:"them", th:"두 시 반이에요.", ro:"du si ban-i-e-yo.", zh:"兩點半。", hap:{th:"두 시 반입니다.", ro:"du si ban-im-ni-da."}, ban:{th:"두 시 반이야.", ro:"du si ban-i-ya."}, note:"반＝半；두 시 삼십 분 也可以，但日常多說 반。"},
   {who:"them", th:"정각 세 시예요.", ro:"jeong-gak se si-ye-yo.", zh:"三點整。", hap:{th:"정각 세 시입니다.", ro:"jeong-gak se si-im-ni-da."}, ban:{th:"정각 세 시야.", ro:"jeong-gak se si-ya."}},
   {who:"them", th:"열두 시 오 분 전이에요.", ro:"yeol-du si o bun jeon-i-e-yo.", zh:"差五分十二點。", hap:{th:"열두 시 오 분 전입니다.", ro:"yeol-du si o bun jeon-im-ni-da."}, ban:{th:"열두 시 오 분 전이야.", ro:"yeol-du si o bun jeon-i-ya."}, note:"분 전＝…分鐘前（還差幾分）；분 후＝…分鐘後。"},
   {th:"몇 시에 시작해요?", ro:"myeot si-e si-ja-kae-yo?", zh:"幾點開始？", hap:{th:"몇 시에 시작합니까?", ro:"myeot si-e si-ja-kam-ni-kka?"}, ban:{th:"몇 시에 시작해?", ro:"myeot si-e si-ja-kae?"}},
   {who:"them", th:"오후 세 시에 시작해요.", ro:"o-hu se si-e si-ja-kae-yo.", zh:"下午三點開始。", hap:{th:"오후 세 시에 시작합니다.", ro:"o-hu se si-e si-ja-kam-ni-da."}, ban:{th:"오후 세 시에 시작해.", ro:"o-hu se si-e si-ja-kae."}},
   {th:"몇 시까지예요?", ro:"myeot si-kka-ji-ye-yo?", zh:"到幾點？", hap:{th:"몇 시까지입니까?", ro:"myeot si-kka-ji-im-ni-kka?"}, ban:{th:"몇 시까지야?", ro:"myeot si-kka-ji-ya?"}},
   {who:"them", th:"밤 열두 시까지 해요.", ro:"bam yeol-du si-kka-ji hae-yo.", zh:"營業到半夜十二點。", hap:{th:"밤 열두 시까지 합니다.", ro:"bam yeol-du si-kka-ji ham-ni-da."}, ban:{th:"밤 열두 시까지 해.", ro:"bam yeol-du si-kka-ji hae."}},
   {th:"오전이에요, 오후예요?", ro:"o-jeo-ni-e-yo, o-hu-ye-yo?", zh:"是上午還是下午？", hap:{th:"오전입니까, 오후입니까?", ro:"o-jeo-nim-ni-kka, o-hu-im-ni-kka?"}, ban:{th:"오전이야, 오후야?", ro:"o-jeo-ni-ya, o-hu-ya?"}},
   {who:"them", th:"기차는 열네 시 삼십 분에 출발해요.", ro:"gi-cha-neun yeol-ne si sam-sip bu-ne chul-bal-hae-yo.", zh:"火車 14:30 出發。", hap:{th:"기차는 열네 시 삼십 분에 출발합니다.", ro:"gi-cha-neun yeol-ne si sam-sip bu-ne chul-bal-ham-ni-da."}, ban:{th:"기차는 열네 시 삼십 분에 출발해.", ro:"gi-cha-neun yeol-ne si sam-sip bu-ne chul-bal-hae."}, note:"火車、客運時刻表常用 24 小時制：열네 시＝14:00＝오후 두 시。"}
  ]},
 {id:"hotel", t:"住宿・Check-in", d:"預約確認、護照、押金、房卡、早餐、Wi-Fi、行李、退房",
  pats:[
   {th:"{X} 몇 시예요?", ro:"{X} myeot si-ye-yo?", zh:"{X}是幾點？", hap:{th:"{X} 몇 시입니까?", ro:"{X} myeot si-im-ni-kka?"}, ban:{th:"{X} 몇 시야?", ro:"{X} myeot si-ya?"}, note:"助詞已放進空格：有收尾音用 은（체크인은），沒有用 는。조식＝飯店早餐。",
    s:[["체크인은","che-keu-i-neun","入住"],["체크아웃은","che-keu-a-u-seun","退房"],["조식은","jo-si-geun","早餐"]]},
   {th:"{X} 좀 갖다주세요.", ro:"{X} jom gat-da-ju-se-yo.", zh:"可以幫我拿{X}來嗎？", hap:{th:"{X} 좀 갖다주십시오.", ro:"{X} jom gat-da-ju-sip-si-o."}, ban:null, note:"打電話到櫃台要東西時用。",
    s:[["수건","su-geon","毛巾"],["생수","saeng-su","礦泉水"],["칫솔","chit-sol","牙刷"],["베개 하나","be-gae ha-na","一個枕頭"]]},
   {th:"{X} 안 돼요.", ro:"{X} an dwae-yo.", zh:"{X}不能用。", hap:{th:"{X} 안 됩니다.", ro:"{X} an doem-ni-da."}, ban:{th:"{X} 안 돼.", ro:"{X} an dwae."}, note:"東西壞了、不能用時說。助詞已放進空格：有收尾音用 이（에어컨이），沒有用 가（와이파이가）。",
    s:[["에어컨이","e-eo-keo-ni","冷氣"],["와이파이가","wa-i-pa-i-ga","Wi-Fi"],["카드 키가","ka-deu ki-ga","房卡"],["샤워기가","sya-wo-gi-ga","蓮蓬頭"]]}
  ],
  lines:[
   {who:"them", th:"어서 오세요. 체크인하시겠어요?", ro:"eo-seo o-se-yo. che-keu-in-ha-si-ge-sseo-yo?", zh:"歡迎光臨，要辦入住嗎？", hap:{th:"어서 오십시오. 체크인하시겠습니까?", ro:"eo-seo o-sip-si-o. che-keu-in-ha-si-get-seum-ni-kka?"}, ban:null},
   {th:"예약했어요.", ro:"ye-ya-kae-sseo-yo.", zh:"我有預約。", hap:{th:"예약했습니다.", ro:"ye-ya-kaet-seum-ni-da."}, ban:{th:"예약했어.", ro:"ye-ya-kae-sseo."}},
   {who:"them", th:"성함이 어떻게 되세요?", ro:"seong-ha-mi eo-tteo-ke doe-se-yo?", zh:"請問您貴姓大名？", hap:{th:"성함이 어떻게 되십니까?", ro:"seong-ha-mi eo-tteo-ke doe-sim-ni-kka?"}, ban:null, note:"성함＝이름 的敬語，櫃台人員會這樣問。"},
   {th:"린으로 예약했어요.", ro:"ri-neu-ro ye-ya-kae-sseo-yo.", zh:"用林的名字預約的。", hap:{th:"린으로 예약했습니다.", ro:"ri-neu-ro ye-ya-kaet-seum-ni-da."}, ban:null, note:"換成你的名字：有收尾音用 으로（린으로），沒有用 로（메이로）。"},
   {who:"them", th:"네, 확인됐어요. 이 박 삼 일 맞으시죠?", ro:"ne, hwa-gin-dwae-sseo-yo. i bak sam il ma-jeu-si-jyo?", zh:"好的，確認了。是兩晚三天對嗎？", hap:{th:"네, 확인되었습니다. 이 박 삼 일 맞으십니까?", ro:"ne, hwa-gin-doe-eot-seum-ni-da. i bak sam il ma-jeu-sim-ni-kka?"}, ban:null, note:"이 박 삼 일＝2 晚 3 天，旅行常用的數法。"},
   {th:"네, 맞아요.", ro:"ne, ma-ja-yo.", zh:"是的，沒錯。", hap:{th:"네, 맞습니다.", ro:"ne, mat-seum-ni-da."}, ban:null},
   {th:"금연 방으로 부탁드려요.", ro:"geu-myeon bang-eu-ro bu-tak-deu-ryeo-yo.", zh:"麻煩給我禁菸房。", hap:{th:"금연 방으로 부탁드립니다.", ro:"geu-myeon bang-eu-ro bu-tak-deu-rim-ni-da."}, ban:null},
   {who:"them", th:"여권 보여 주시겠어요?", ro:"yeo-gwon bo-yeo ju-si-ge-sseo-yo?", zh:"可以看一下您的護照嗎？", hap:{th:"여권을 보여 주시겠습니까?", ro:"yeo-gwo-neul bo-yeo ju-si-get-seum-ni-kka?"}, ban:null},
   {who:"them", th:"보증금은 십만 원이고, 퇴실할 때 돌려 드려요.", ro:"bo-jeung-geu-meun sim-man won-i-go, toe-sil-hal ttae dol-lyeo deu-ryeo-yo.", zh:"押金是十萬韓元，退房時會退還給您。", hap:{th:"보증금은 십만 원이며, 퇴실하실 때 돌려 드립니다.", ro:"bo-jeung-geu-meun sim-man won-i-myeo, toe-sil-ha-sil ttae dol-lyeo deu-rim-ni-da."}, ban:null, note:"보증금＝押金；퇴실＝退房（飯店用語），也可以說 체크아웃。"},
   {th:"카드로 해도 돼요?", ro:"ka-deu-ro hae-do dwae-yo?", zh:"可以用信用卡嗎？", hap:{th:"카드로 해도 됩니까?", ro:"ka-deu-ro hae-do doem-ni-kka?"}, ban:null},
   {who:"them", th:"방은 오 층 오백삼 호예요. 카드 키 여기 있어요.", ro:"bang-eun o cheung o-baek-sam ho-ye-yo. ka-deu ki yeo-gi i-sseo-yo.", zh:"房間在五樓 503 號，房卡在這裡。", hap:{th:"방은 오 층 오백삼 호입니다. 카드 키 여기 있습니다.", ro:"bang-eun o cheung o-baek-sam ho-im-ni-da. ka-deu ki yeo-gi it-seum-ni-da."}, ban:null, note:"房號用漢字音數字：503 호＝오백삼 호。"},
   {th:"엘리베이터는 어디에 있어요?", ro:"el-li-be-i-teo-neun eo-di-e i-sseo-yo?", zh:"電梯在哪裡？", hap:{th:"엘리베이터는 어디에 있습니까?", ro:"el-li-be-i-teo-neun eo-di-e it-seum-ni-kka?"}, ban:null},
   {who:"them", th:"저쪽 복도 끝에 있어요.", ro:"jeo-jjok bok-do kkeu-te i-sseo-yo.", zh:"在那邊走廊的盡頭。", hap:{th:"저쪽 복도 끝에 있습니다.", ro:"jeo-jjok bok-do kkeu-te it-seum-ni-da."}, ban:null},
   {th:"짐 좀 맡겨도 돼요?", ro:"jim jom mat-gyeo-do dwae-yo?", zh:"可以寄放行李嗎？", hap:{th:"짐 좀 맡겨도 됩니까?", ro:"jim jom mat-gyeo-do doem-ni-kka?"}, ban:null, note:"還不能入住，或退房後還想去逛，都可以請櫃台寄放行李。"},
   {who:"them", th:"네, 맡아 드릴게요.", ro:"ne, ma-ta deu-ril-ge-yo.", zh:"好的，我幫您保管。", hap:{th:"네, 맡아 드리겠습니다.", ro:"ne, ma-ta deu-ri-get-seum-ni-da."}, ban:null},
   {who:"them", th:"조식은 일 층 식당에서 드세요.", ro:"jo-si-geun il cheung sik-dang-e-seo deu-se-yo.", zh:"早餐請在一樓餐廳用。", hap:{th:"조식은 일 층 식당에서 드시면 됩니다.", ro:"jo-si-geun il cheung sik-dang-e-seo deu-si-myeon doem-ni-da."}, ban:null},
   {th:"조식은 몇 시부터예요?", ro:"jo-si-geun myeot si-bu-teo-ye-yo?", zh:"早餐幾點開始？", hap:{th:"조식은 몇 시부터입니까?", ro:"jo-si-geun myeot si-bu-teo-im-ni-kka?"}, ban:null},
   {who:"them", th:"아침 일곱 시부터 열 시까지예요.", ro:"a-chim il-gop si-bu-teo yeol si-kka-ji-ye-yo.", zh:"早上七點到十點。", hap:{th:"아침 일곱 시부터 열 시까지입니다.", ro:"a-chim il-gop si-bu-teo yeol si-kka-ji-im-ni-da."}, ban:null},
   {th:"와이파이 비밀번호가 뭐예요?", ro:"wa-i-pa-i bi-mil-beon-ho-ga mwo-ye-yo?", zh:"Wi-Fi 密碼是什麼？", hap:{th:"와이파이 비밀번호가 무엇입니까?", ro:"wa-i-pa-i bi-mil-beon-ho-ga mu-eo-sim-ni-kka?"}, ban:null},
   {who:"them", th:"비밀번호는 카드 키 봉투에 적혀 있어요.", ro:"bi-mil-beon-ho-neun ka-deu ki bong-tu-e jeo-kyeo i-sseo-yo.", zh:"密碼寫在房卡的紙套上。", hap:{th:"비밀번호는 카드 키 봉투에 적혀 있습니다.", ro:"bi-mil-beon-ho-neun ka-deu ki bong-tu-e jeo-kyeo it-seum-ni-da."}, ban:null},
   {th:"방을 바꿀 수 있어요?", ro:"bang-eul ba-kkul su i-sseo-yo?", zh:"可以換房間嗎？", hap:{th:"방을 바꿀 수 있습니까?", ro:"bang-eul ba-kkul su it-seum-ni-kka?"}, ban:null},
   {th:"택시 좀 불러 주세요.", ro:"taek-si jom bul-leo ju-se-yo.", zh:"請幫我叫計程車。", hap:{th:"택시 좀 불러 주십시오.", ro:"taek-si jom bul-leo ju-sip-si-o."}, ban:null},
   {th:"체크아웃은 몇 시까지예요?", ro:"che-keu-a-u-seun myeot si-kka-ji-ye-yo?", zh:"退房到幾點？", hap:{th:"체크아웃은 몇 시까지입니까?", ro:"che-keu-a-u-seun myeot si-kka-ji-im-ni-kka?"}, ban:null},
   {who:"them", th:"열한 시까지예요.", ro:"yeol-han si-kka-ji-ye-yo.", zh:"到十一點。", hap:{th:"열한 시까지입니다.", ro:"yeol-han si-kka-ji-im-ni-da."}, ban:null},
   {th:"늦게 체크아웃할 수 있어요?", ro:"neut-ge che-keu-a-u-tal su i-sseo-yo?", zh:"可以晚一點退房嗎？", hap:{th:"늦게 체크아웃할 수 있습니까?", ro:"neut-ge che-keu-a-u-tal su it-seum-ni-kka?"}, ban:null},
   {th:"체크아웃할게요.", ro:"che-keu-a-u-tal-ge-yo.", zh:"我要退房。", hap:{th:"체크아웃하겠습니다.", ro:"che-keu-a-u-ta-get-seum-ni-da."}, ban:null},
   {who:"them", th:"즐거운 여행 되세요.", ro:"jeul-geo-un yeo-haeng doe-se-yo.", zh:"祝您旅途愉快。", hap:{th:"즐거운 여행 되십시오.", ro:"jeul-geo-un yeo-haeng doe-sip-si-o."}, ban:null}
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
