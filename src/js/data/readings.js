/* ===== 主題短文：每句由「韓文|拼音|意思」組成，詞和詞用半形空格分開 =====
   韓文本身以語節（어절）分寫，一個語節＝一個詞（助詞不拆開，⚠️ 待使用者決定，見 agent.md 附錄 G.4）。
   意思前面加「·」表示功能詞（不放進字卡）。lv：1 初級、2 中級、3 進階。
   前兩篇起步用；day、family、restaurant、seasons、cvs 是第二批（2026-11-30）。⚠️ 第二批尚未經審核。
   第三批（2026-11-30）：中級 jeonju、plans、clinic、kimjang、metro；進階 hangeul、ppalli、chuseok、jeonse、hallyu。⚠️ 尚未經審核。
   選填欄位（程式還沒顯示，由「功能開發」接上）：st＝整篇語體（해요體／합니다體／한다體／반말），g＝這句的文法、發音說明，who＝對話的說話者（plans：A、지수）。 */
const READINGS = [
 {id:"me", ic:"🙋", th:"제 소개", ro:"je so-gae", zh:"自我介紹", lv:1,
  s:[
   {t:"안녕하세요|an-nyeong-ha-se-yo|你好", zh:"你好。"},
   {t:"저는|jeo-neun|我 대만|dae-man|台灣 사람이에요|sa-ra-mi-e-yo|是人", zh:"我是台灣人。"},
   {t:"저는|jeo-neun|我 한국어를|han-gu-geo-reul|韓語 공부해요|gong-bu-hae-yo|學習", zh:"我在學韓語。"},
   {t:"한국|han-guk|韓國 음식을|eum-si-geul|食物 좋아해요|jo-a-hae-yo|喜歡", zh:"我喜歡韓國菜。"},
   {t:"특히|teu-ki|尤其 떡볶이가|tteok-bo-kki-ga|辣炒年糕 맛있어요|ma-si-sseo-yo|好吃", zh:"尤其辣炒年糕很好吃。"},
   {t:"만나서|man-na-seo|見到你 반가워요|ban-ga-wo-yo|很高興", zh:"很高興認識你。"}
  ]},
 {id:"seoul", ic:"🚇", th:"서울 여행", ro:"seo-ul yeo-haeng", zh:"首爾旅行", lv:1,
  s:[
   {t:"어제|eo-je|昨天 서울에|seo-u-re|到首爾 왔어요|wa-sseo-yo|來了", zh:"我昨天來到首爾。"},
   {t:"지하철을|ji-ha-cheo-reul|地鐵 타고|ta-go|搭 명동에|myeong-dong-e|到明洞 갔어요|ga-sseo-yo|去了", zh:"我搭地鐵去了明洞。"},
   {t:"사람이|sa-ra-mi|人 정말|jeong-mal|真的 많았어요|ma-na-sseo-yo|很多", zh:"人真的很多。"},
   {t:"길에서|gi-re-seo|在路上 호떡을|ho-tteo-geul|糖餅 샀어요|sa-sseo-yo|買了", zh:"我在路上買了糖餅。"},
   {t:"날씨가|nal-ssi-ga|天氣 추웠지만|chu-wot-ji-man|雖然冷 재미있었어요|jae-mi-i-sseo-sseo-yo|很好玩", zh:"天氣雖然冷，但很好玩。"},
   {t:"내일은|nae-i-reun|明天 경복궁에|gyeong-bok-gung-e|到景福宮 갈|gal|要去的 거예요|geo-ye-yo|·（打算）", zh:"明天我要去景福宮。"}
  ]},
 {id:"day", ic:"⏰", th:"나의 하루", ro:"na-ui ha-ru", zh:"我的一天", lv:1,
  s:[
   {t:"저는|jeo-neun|我 매일|mae-il|每天 일곱|il-gop|七 시에|si-e|點 일어나요|i-reo-na-yo|起床", zh:"我每天七點起床。"},
   {t:"아침에는|a-chi-me-neun|早上 빵과|ppang-gwa|麵包和 커피를|keo-pi-reul|咖啡 먹어요|meo-geo-yo|吃", zh:"早上吃麵包配咖啡。"},
   {t:"지하철을|ji-ha-cheo-reul|地鐵 타고|ta-go|搭 회사에|hoe-sa-e|到公司 가요|ga-yo|去", zh:"搭地鐵去公司。"},
   {t:"점심은|jeom-si-meun|午餐 동료들과|dong-nyo-deul-gwa|和同事們 같이|ga-chi|一起 먹어요|meo-geo-yo|吃", zh:"午餐和同事一起吃。"},
   {t:"여섯|yeo-seot|六 시에|si-e|點 일이|i-ri|工作 끝나요|kkeun-na-yo|結束", zh:"六點下班。"},
   {t:"저녁에는|jeo-nyeo-ge-neun|晚上 한국어를|han-gu-geo-reul|韓語 공부해요|gong-bu-hae-yo|學習", zh:"晚上學韓語。"},
   {t:"열한|yeol-han|十一 시쯤|si-jjeum|點左右 자요|ja-yo|睡覺", zh:"大約十一點睡覺。"}
  ]},
 {id:"family", ic:"👪", th:"우리 가족", ro:"u-ri ga-jok", zh:"我的家人", lv:1,
  s:[
   {t:"우리|u-ri|我們 가족은|ga-jo-geun|家人 네|ne|四 명이에요|myeong-i-e-yo|個人", zh:"我家有四個人。"},
   {t:"아버지는|a-beo-ji-neun|父親 회사원이에요|hoe-sa-wo-ni-e-yo|是上班族", zh:"爸爸是上班族。"},
   {t:"어머니는|eo-meo-ni-neun|母親 요리를|yo-ri-reul|做菜 정말|jeong-mal|真的 잘해요|jal-hae-yo|很擅長", zh:"媽媽很會做菜。"},
   {t:"남동생은|nam-dong-saeng-eun|弟弟 고등학생이에요|go-deung-hak-saeng-i-e-yo|是高中生", zh:"弟弟是高中生。"},
   {t:"주말에는|ju-ma-re-neun|週末 가족과|ga-jok-gwa|和家人 같이|ga-chi|一起 산책해요|san-chae-kae-yo|散步", zh:"週末和家人一起散步。"},
   {t:"저는|jeo-neun|我 우리|u-ri|我們 가족을|ga-jo-geul|家人 사랑해요|sa-rang-hae-yo|愛", zh:"我愛我的家人。"}
  ]},
 {id:"restaurant", ic:"🍲", th:"식당에서", ro:"sik-dang-e-seo", zh:"在餐廳", lv:1,
  s:[
   {t:"점심에|jeom-si-me|中午 친구와|chin-gu-wa|和朋友 식당에|sik-dang-e|到餐廳 갔어요|ga-sseo-yo|去了", zh:"中午和朋友去了餐廳。"},
   {t:"저는|jeo-neun|我 김치찌개를|gim-chi-jji-gae-reul|泡菜鍋 시켰어요|si-kyeo-sseo-yo|點了", zh:"我點了泡菜鍋。"},
   {t:"친구는|chin-gu-neun|朋友 비빔밥을|bi-bim-ba-beul|拌飯 먹었어요|meo-geo-sseo-yo|吃了", zh:"朋友吃了拌飯。"},
   {t:"반찬이|ban-cha-ni|小菜 많이|ma-ni|很多 나왔어요|na-wa-sseo-yo|上來了", zh:"上了很多小菜。"},
   {t:"김치찌개가|gim-chi-jji-gae-ga|泡菜鍋 좀|jom|有點 매웠지만|mae-wot-ji-man|雖然辣 맛있었어요|ma-si-sseo-sseo-yo|很好吃", zh:"泡菜鍋有點辣，但很好吃。"},
   {t:"반찬은|ban-cha-neun|小菜 무료로|mu-ryo-ro|免費 더|deo|再 줘요|jwo-yo|給", zh:"小菜可以免費續。"}
  ]},
 {id:"seasons", ic:"🌸", th:"한국의 사계절", ro:"han-gu-gui sa-gye-jeol", zh:"韓國的四季", lv:1,
  s:[
   {t:"한국에는|han-gu-ge-neun|在韓國 사계절이|sa-gye-jeo-ri|四季 있어요|i-sseo-yo|有", zh:"韓國有四季。"},
   {t:"봄에는|bo-me-neun|春天 벚꽃이|beot-kko-chi|櫻花 많이|ma-ni|很多 펴요|pyeo-yo|開", zh:"春天開很多櫻花。"},
   {t:"여름은|yeo-reu-meun|夏天 덥고|deop-go|熱而且 비가|bi-ga|雨 자주|ja-ju|常常 와요|wa-yo|下", zh:"夏天又熱又常下雨。"},
   {t:"가을에는|ga-eu-re-neun|秋天 날씨가|nal-ssi-ga|天氣 시원해요|si-won-hae-yo|涼爽", zh:"秋天天氣涼爽。"},
   {t:"겨울은|gyeo-u-reun|冬天 정말|jeong-mal|真的 추워요|chu-wo-yo|冷", zh:"冬天真的很冷。"},
   {t:"저는|jeo-neun|我 가을을|ga-eu-reul|秋天 제일|je-il|最 좋아해요|jo-a-hae-yo|喜歡", zh:"我最喜歡秋天。"}
  ]},
 {id:"cvs", ic:"🏪", th:"편의점", ro:"pyeo-nui-jeom", zh:"便利商店", lv:1,
  s:[
   {t:"한국에는|han-gu-ge-neun|在韓國 편의점이|pyeo-nui-jeo-mi|便利商店 정말|jeong-mal|真的 많아요|ma-na-yo|多", zh:"韓國的便利商店真的很多。"},
   {t:"편의점에서|pyeo-nui-jeo-me-seo|在便利商店 라면을|ra-myeo-neul|泡麵 먹을|meo-geul|吃（的） 수|su|·（能） 있어요|i-sseo-yo|有、可以", zh:"可以在便利商店吃泡麵。"},
   {t:"삼각김밥도|sam-gak-gim-bap-do|三角飯糰也 싸고|ssa-go|便宜而且 맛있어요|ma-si-sseo-yo|好吃", zh:"三角飯糰也便宜又好吃。"},
   {t:"교통카드도|gyo-tong-ka-deu-do|交通卡也 충전할|chung-jeon-hal|儲值（的） 수|su|·（能） 있어요|i-sseo-yo|可以", zh:"也可以儲值交通卡。"},
   {t:"밤에도|ba-me-do|晚上也 문을|mu-neul|門 열어요|yeo-reo-yo|開", zh:"晚上也開著。"},
   {t:"그래서|geu-rae-seo|所以 저는|jeo-neun|我 편의점에|pyeo-nui-jeo-me|到便利商店 자주|ja-ju|常常 가요|ga-yo|去", zh:"所以我常去便利商店。"}
  ]},
 {id:"jeonju", ic:"🏯", th:"전주 여행", ro:"jeon-ju yeo-haeng", zh:"全州旅行", lv:2, st:"해요體",
  s:[
   {t:"지난|ji-nan|上個 주말에|ju-ma-re|週末 친구와|chin-gu-wa|和朋友 전주에|jeon-ju-e|到全州 다녀왔어요|da-nyeo-wa-sseo-yo|去了一趟", zh:"上週末和朋友去了一趟全州。", g:"다녀오다：去了又回來（去一趟）。"},
   {t:"서울에서|seo-u-re-seo|從首爾 기차를|gi-cha-reul|火車 타면|ta-myeon|搭的話 두|du|兩 시간쯤|si-gan-jjeum|小時左右 걸려요|geol-lyeo-yo|要花", zh:"從首爾搭火車大約要兩個小時。", g:"-(으)면：如果…的話。"},
   {t:"전주는|jeon-ju-neun|全州 비빔밥으로|bi-bim-ba-beu-ro|以拌飯 유명한|yu-myeong-han|有名的 도시예요|do-si-ye-yo|是城市", zh:"全州是以拌飯出名的城市。", g:"N(으)로 유명하다：以 N 出名。"},
   {t:"도착하자마자|do-cha-ka-ja-ma-ja|一到達就 비빔밥을|bi-bim-ba-beul|拌飯 먹으러|meo-geu-reo|去吃 갔어요|ga-sseo-yo|去了", zh:"一到就去吃了拌飯。", g:"-자마자：一…就…；-(으)러 가다：去做…。"},
   {t:"한옥마을에는|ha-nong-ma-eu-re-neun|在韓屋村 옛날|yen-nal|從前的 집이|ji-bi|房子 그대로|geu-dae-ro|原樣 남아|na-ma|留下 있어요|i-sseo-yo|·（著）", zh:"韓屋村裡，老房子都原樣保留著。", g:"-아/어 있다：表示動作完成後的狀態持續。"},
   {t:"한복을|han-bo-geul|韓服 입고|ip-go|穿著 사진을|sa-ji-neul|照片 많이|ma-ni|很多 찍었어요|jji-geo-sseo-yo|拍了", zh:"穿著韓服拍了很多照片。", g:"-고：先後或同時發生的動作（穿著…做…）。"},
   {t:"서울에서는|seo-u-re-seo-neun|在首爾 한복을|han-bo-geul|韓服 입으면|i-beu-myeon|穿的話 고궁에|go-gung-e|古宮 무료로|mu-ryo-ro|免費 들어갈|deu-reo-gal|進去 수|su|·（能） 있대요|it-dae-yo|聽說可以", zh:"聽說在首爾穿韓服可以免費進古宮。", g:"-대요：聽說（-다고 해요 的縮寫）。"},
   {t:"다음에는|da-eu-me-neun|下次 가족과|ga-jok-gwa|和家人 같이|ga-chi|一起 가고|ga-go|去 싶어요|si-peo-yo|想", zh:"下次想和家人一起去。", g:"-고 싶다：想做…。"}
  ]},
 {id:"plans", ic:"💬", th:"약속 바꾸기", ro:"yak-sok ba-kku-gi", zh:"改約（朋友間的訊息）", lv:2, st:"반말",
  s:[
   {who:"A", t:"지수야|ji-su-ya|智秀啊 미안한데|mi-an-han-de|不好意思（但） 내일|nae-il|明天 약속|yak-sok|約 좀|jom|·（一下） 바꿀|ba-kkul|改 수|su|·（能） 있어|i-sseo|可以嗎", zh:"智秀，不好意思，明天的約可以改一下嗎？", g:"這篇是朋友之間的반말訊息。名字＋야／아 是叫人；-ㄴ데 先鋪陳背景再說正事。"},
   {who:"A", t:"갑자기|gap-ja-gi|突然 회사에|hoe-sa-e|公司 일이|i-ri|事情 생겼어|saeng-gyeo-sseo|發生了", zh:"公司突然有事。"},
   {who:"지수", t:"괜찮아|gwaen-cha-na|沒關係 언제가|eon-je-ga|什麼時候 좋아|jo-a|好", zh:"沒關係，什麼時候方便？"},
   {who:"A", t:"토요일|to-yo-il|星期六 오후는|o-hu-neun|下午 어때|eo-ttae|怎麼樣", zh:"星期六下午怎麼樣？"},
   {who:"지수", t:"좋아|jo-a|好 그럼|geu-reom|那麼 두|du|兩 시에|si-e|點 강남역|gang-nam-nyeok|江南站 앞에서|a-pe-seo|在前面 만나자|man-na-ja|見面吧", zh:"好，那兩點在江南站前面見吧。", g:"-자：반말 的「…吧」；해요體用 -아요/어요（만나요）；-(으)ㅂ시다 較正式，不對長輩用。강남역 唸 [강남녁]。"},
   {who:"A", t:"늦으면|neu-jeu-myeon|遲到的話 연락할게|yeol-la-kal-ge|會聯絡你", zh:"如果會遲到我再跟你說。", g:"-(으)ㄹ게：說話者對聽者的承諾。"},
   {who:"지수", t:"알았어|a-ra-sseo|知道了 토요일에|to-yo-i-re|星期六 보자|bo-ja|見吧", zh:"知道了，星期六見！"}
  ]},
 {id:"clinic", ic:"🏥", th:"병원에 가다", ro:"byeong-wo-ne ga-da", zh:"去看醫生", lv:2, st:"해요體",
  s:[
   {t:"어제부터|eo-je-bu-teo|從昨天 목이|mo-gi|喉嚨 아프고|a-peu-go|痛而且 열이|yeo-ri|燒 났어요|na-sseo-yo|發了", zh:"從昨天開始喉嚨痛，還發燒。", g:"열이 나다：發燒。"},
   {t:"그래서|geu-rae-seo|所以 오늘|o-neul|今天 아침에|a-chi-me|早上 동네|dong-ne|社區 병원에|byeong-wo-ne|到醫院 갔어요|ga-sseo-yo|去了", zh:"所以今天早上去了家附近的診所。"},
   {t:"외국인이라서|oe-gu-gi-ni-ra-seo|因為是外國人 여권을|yeo-gwo-neul|護照 보여|bo-yeo|出示 줬어요|jwo-sseo-yo|給了", zh:"因為是外國人，所以出示了護照。", g:"N(이)라서：因為是 N。여권 唸 [여꿘]。"},
   {t:"의사|ui-sa|醫生 선생님이|seon-saeng-ni-mi|·（敬稱） 감기라고|gam-gi-ra-go|說是感冒 하셨어요|ha-syeo-sseo-yo|說了", zh:"醫生說是感冒。", g:"N(이)라고 하다：轉述「說是 N」；-시-：尊敬主語。"},
   {t:"약을|ya-geul|藥 사흘|sa-heul|三天 동안|dong-an|期間 먹어야|meo-geo-ya|必須吃 해요|hae-yo|·（必須）", zh:"藥要吃三天。", g:"-아/어야 하다：必須。사흘＝三天（固有詞）。"},
   {t:"하루에|ha-ru-e|一天 세|se|三 번|beon|次 식후에|sik-hu-e|飯後 드세요|deu-se-yo|請服用", zh:"「一天三次，飯後服用。」", g:"드세요 是 먹다 的尊敬說法 드시다 的命令形。"},
   {t:"따뜻한|tta-tteu-tan|溫的 물을|mu-reul|水 많이|ma-ni|多 마시고|ma-si-go|喝 푹|puk|好好地 쉬라고|swi-ra-go|叫我休息 하셨어요|ha-syeo-sseo-yo|說了", zh:"醫生叫我多喝溫水、好好休息。", g:"-(으)라고 하다：轉述命令（叫人做…）。"},
   {t:"간단한|gan-dan-han|簡單的 감기약은|gam-gi-ya-geun|感冒藥 편의점에서도|pyeo-nui-jeo-me-seo-do|在便利商店也 살|sal|買 수|su|·（能） 있어요|i-sseo-yo|可以", zh:"簡單的感冒藥在便利商店也買得到。", g:"韓國的便利商店可以賣部分常備藥（안전상비의약품），例如感冒藥、退燒藥。"}
  ]},
 {id:"kimjang", ic:"🥬", th:"김장", ro:"gim-jang", zh:"醃過冬泡菜（김장）", lv:2, st:"해요體",
  s:[
   {t:"김장은|gim-jang-eun|醃過冬泡菜 겨울을|gyeo-u-reul|冬天 준비하면서|jun-bi-ha-myeon-seo|一邊準備 김치를|gim-chi-reul|泡菜 많이|ma-ni|大量 담그는|dam-geu-neun|醃製的 거예요|geo-ye-yo|·（是…的事）", zh:"김장就是為了準備過冬，一次醃很多泡菜。", g:"-(으)면서：一邊…一邊…；V-는 거예요：說明「就是做…」。"},
   {t:"보통|bo-tong|通常 십일월|si-bi-rwol|十一月 말이나|ma-ri-na|底或 십이월|si-bi-wol|十二月 초에|cho-e|初 해요|hae-yo|做", zh:"通常在十一月底或十二月初做。"},
   {t:"가족과|ga-jok-gwa|家人和 이웃이|i-u-si|鄰居 모여서|mo-yeo-seo|聚在一起 함께|ham-kke|一起 만들어요|man-deu-reo-yo|做", zh:"家人和鄰居聚在一起做。", g:"-아/어서：先…然後（動作順序）。"},
   {t:"배추를|bae-chu-reul|白菜 소금에|so-geu-me|用鹽 절인|jeo-rin|醃過的 다음|da-eum|之後 양념을|yang-nyeo-meul|調味料 넣어요|neo-eo-yo|放入", zh:"白菜用鹽醃過之後，再抹上調味料。", g:"-(으)ㄴ 다음：做完…之後。"},
   {t:"양념에는|yang-nyeo-me-neun|調味料裡 고춧가루|go-chut-ga-ru|辣椒粉 마늘|ma-neul|大蒜 젓갈|jeot-gal|醃海鮮 같은|ga-teun|像…的 재료가|jae-ryo-ga|材料 들어가요|deu-reo-ga-yo|放進去", zh:"調味料裡有辣椒粉、大蒜、醃海鮮等材料。", g:"N 같은 N：像…這樣的。"},
   {t:"이렇게|i-reo-ke|這樣 만든|man-deun|做好的 김치는|gim-chi-neun|泡菜 겨울|gyeo-ul|冬天 내내|nae-nae|整個 먹어요|meo-geo-yo|吃", zh:"這樣做好的泡菜整個冬天都吃。", g:"V-(으)ㄴ N：過去的動作修飾名詞（做好的泡菜）。"},
   {t:"김장|gim-jang|醃過冬泡菜 문화는|mun-hwa-neun|文化 유네스코|yu-ne-seu-ko|聯合國教科文組織 인류무형문화유산이에요|il-lyu-mu-hyeong-mun-hwa-yu-sa-ni-e-yo|是人類非物質文化遺產", zh:"김장文化是聯合國教科文組織的人類非物質文化遺產。"}
  ]},
 {id:"metro", ic:"🚇", th:"지하철 예절", ro:"ji-ha-cheol ye-jeol", zh:"搭地鐵的禮儀", lv:2, st:"해요體",
  s:[
   {t:"서울|seo-ul|首爾 지하철은|ji-ha-cheo-reun|地鐵 빠르고|ppa-reu-go|快而且 편리해요|pyeol-li-hae-yo|方便", zh:"首爾地鐵又快又方便。", g:"편리 唸 [펼리]（流音化）。"},
   {t:"하지만|ha-ji-man|但是 지켜야|ji-kyeo-ya|必須遵守 할|hal|·（要） 예절도|ye-jeol-do|禮儀也 있어요|i-sseo-yo|有", zh:"不過也有要遵守的禮儀。"},
   {t:"분홍색|bun-hong-saek|粉紅色 자리는|ja-ri-neun|座位 임산부를|im-san-bu-reul|孕婦 위한|wi-han|為了…的 자리예요|ja-ri-ye-yo|是座位", zh:"粉紅色的座位是給孕婦的。", g:"N을/를 위한 N：為了…的。"},
   {t:"노약자석에는|no-yak-ja-seo-ge-neun|在博愛座 젊은|jeol-meun|年輕的 사람이|sa-ra-mi|人 잘|jal|·（通常） 앉지|an-ji|坐 않아요|a-na-yo|不", zh:"年輕人通常不坐博愛座。", g:"-지 않다：不…（比 안 正式）。노약자석＝老弱者席。"},
   {t:"전화는|jeon-hwa-neun|電話 작은|ja-geun|小的 목소리로|mok-so-ri-ro|用聲音 해야|hae-ya|必須講 돼요|dwae-yo|·（必須）", zh:"講電話要小聲。", g:"-아/어야 되다：必須（口語，同 -아/어야 하다）。"},
   {t:"내릴|nae-ril|要下車的 사람이|sa-ra-mi|人 먼저|meon-jeo|先 내린|nae-rin|下車 후에|hu-e|之後 타세요|ta-se-yo|請上車", zh:"請等要下車的人先下車再上車。", g:"-(으)ㄹ N：還沒發生的（要下車的人）；-(으)ㄴ 후에：…之後。"},
   {t:"백팩은|baek-pae-geun|後背包 앞으로|a-peu-ro|往前 메면|me-myeon|背的話 좋아요|jo-a-yo|好", zh:"後背包背在前面比較好。"}
  ]},
 {id:"hangeul", ic:"📜", th:"한글의 탄생", ro:"han-geu-rui tan-saeng", zh:"韓文字的誕生", lv:3, st:"한다體",
  s:[
   {t:"한글은|han-geu-reun|韓文字 조선의|jo-seo-nui|朝鮮的 네|ne|第四 번째|beon-jjae|·（第…個） 왕인|wang-in|身為國王的 세종대왕이|se-jong-dae-wang-i|世宗大王 만들었다|man-deu-reot-da|創造了", zh:"韓文字是朝鮮第四代國王世宗大王創造的。", g:"這篇是書面語 한다體（句尾 -다），報紙、書本常用。"},
   {t:"세종대왕은|se-jong-dae-wang-eun|世宗大王 천사백사십삼|cheon-sa-baek-sa-sip-sam|一四四三 년에|nyeo-ne|年 훈민정음을|hun-min-jeong-eu-meul|訓民正音 완성하고|wan-seong-ha-go|完成並 삼|sam|三 년|nyeon|年 뒤에|dwi-e|之後 반포했다|ban-po-haet-da|頒布了", zh:"世宗大王在 1443 年完成訓民正音，三年後頒布。"},
   {t:"그전에는|geu-jeo-ne-neun|在那之前 한자를|han-ja-reul|漢字 썼기|sseot-gi|使用 때문에|ttae-mu-ne|因為 글을|geu-reul|文字 읽고|il-go|讀和 쓸|sseul|寫 줄|jul|·（會） 아는|a-neun|知道的 사람이|sa-ra-mi|人 많지|man-chi|多 않았다|a-nat-da|不", zh:"在那之前用的是漢字，所以會讀寫的人不多。", g:"-기 때문에：因為；-(으)ㄹ 줄 알다：會（做某事）。"},
   {t:"훈민정음은|hun-min-jeong-eu-meun|訓民正音 백성을|baek-seong-eul|百姓 가르치는|ga-reu-chi-neun|教導的 바른|ba-reun|正確的 소리라는|so-ri-ra-neun|叫做…聲音的 뜻이다|tteu-si-da|是意思", zh:"「訓民正音」的意思是「教導百姓的正確聲音」。", g:"N(이)라는 N：叫做…的、…這個（引用）。"},
   {t:"자음은|ja-eu-meun|子音 소리를|so-ri-reul|聲音 낼|nael|發出 때|ttae|時候 발음|ba-reum|發音 기관의|gi-gwa-nui|器官的 모양을|mo-yang-eul|形狀 본떴다|bon-tteot-da|模仿了", zh:"子音模仿發音時發音器官的形狀。", g:"-(으)ㄹ 때：…的時候。發音器官指嘴唇、舌頭、牙齒、喉嚨：ㄱ 像舌根擋住喉嚨、ㅁ 像嘴、ㅅ 像牙齒、ㅇ 像喉嚨。"},
   {t:"모음은|mo-eu-meun|母音 하늘|ha-neul|天 땅|ttang|地 사람을|sa-ra-meul|人 뜻하는|tteu-ta-neun|代表的 점과|jeom-gwa|點和 선으로|seo-neu-ro|用線 이루어져|i-ru-eo-jyeo|組成 있다|it-da|·（著）", zh:"母音由代表天、地、人的點和線組成。", g:"-아/어지다＋-아/어 있다：被（組成）的狀態。"},
   {t:"그래서|geu-rae-seo|所以 한글은|han-geu-reun|韓文字 배우기|bae-u-gi|學習 쉬운|swi-un|容易的 글자로|geul-ja-ro|作為文字 알려져|al-lyeo-jyeo|被知道 있다|it-da|·（著）", zh:"因此韓文字以容易學習著稱。", g:"V-기 쉽다：容易做…；N(으)로 알려지다：以 N 聞名。"},
   {t:"오늘날|o-neul-lal|如今 한국에서는|han-gu-ge-seo-neun|在韓國 시월|si-wol|十月 구|gu|九 일을|i-reul|日 한글날로|han-geul-lal-lo|作為韓文日 기념한다|gi-nyeom-han-da|紀念", zh:"如今韓國把 10 月 9 日訂為韓文日來紀念。", g:"十月寫成 시월（不是 십월）。오늘날 唸 [오늘랄]、한글날 唸 [한글랄]。"}
  ]},
 {id:"ppalli", ic:"⚡", th:"빨리빨리 문화", ro:"ppal-li-ppal-li mun-hwa", zh:"「快快」文化", lv:3, st:"한다體",
  s:[
   {t:"한국을|han-gu-geul|韓國 방문한|bang-mun-han|訪問過的 외국인들이|oe-gu-gin-deu-ri|外國人們 가장|ga-jang|最 먼저|meon-jeo|先 배우는|bae-u-neun|學會的 말|mal|話 중|jung|·（之中） 하나는|ha-na-neun|一個 빨리빨리다|ppal-li-ppal-li-da|是「快快」", zh:"來韓國的外國人最先學會的話之一，就是「快快」。", g:"N 중 하나：…之一。"},
   {t:"음식을|eum-si-geul|食物 주문하면|ju-mun-ha-myeon|點了 몇|myeot|幾 분|bun|分鐘 만에|ma-ne|·（就） 나오고|na-o-go|出來而且 택배는|taek-bae-neun|宅配 다음|da-eum|隔 날|nal|天 도착한다|do-cha-kan-da|到達", zh:"點了菜幾分鐘就上桌，宅配隔天就到。", g:"時間＋만에：只花了…就。"},
   {t:"이런|i-reon|這樣的 문화는|mun-hwa-neun|文化 짧은|jjal-beun|短的 시간에|si-ga-ne|時間內 경제가|gyeong-je-ga|經濟 빠르게|ppa-reu-ge|快速地 성장하면서|seong-jang-ha-myeon-seo|一邊成長 생겼다는|saeng-gyeot-da-neun|說是產生的 분석이|bun-seo-gi|分析 많다|man-ta|多", zh:"很多分析認為，這種文化是在經濟短時間內快速成長的過程中形成的。", g:"-다는 N：引用內容修飾名詞（認為…的分析）。"},
   {t:"그|geu|那 덕분에|deok-bu-ne|多虧 생활은|saeng-hwa-reun|生活 아주|a-ju|很 편리해졌다|pyeol-li-hae-jeot-da|變方便了", zh:"多虧如此，生活變得非常方便。", g:"-아/어지다：變得…。"},
   {t:"하지만|ha-ji-man|但是 너무|neo-mu|太 서두르다|seo-du-reu-da|急 보면|bo-myeon|·（一直…的話） 실수가|sil-su-ga|失誤 생기기도|saeng-gi-gi-do|也會發生 한다|han-da|·（也會）", zh:"可是太急的話，有時也會出錯。", g:"-다 보면：一直…下去的話；-기도 하다：有時也會…。"},
   {t:"요즘에는|yo-jeu-me-neun|最近 천천히|cheon-cheon-hi|慢慢地 사는|sa-neun|生活的 삶을|sal-meul|人生 찾는|chan-neun|尋找的 사람도|sa-ram-do|人也 늘고|neul-go|增加 있다|it-da|·（正在）", zh:"最近追求慢活的人也越來越多。", g:"-고 있다：正在…；찾는 唸 [찬는]。"}
  ]},
 {id:"chuseok", ic:"🌕", th:"추석", ro:"chu-seok", zh:"中秋節", lv:3, st:"합니다體",
  s:[
   {t:"추석은|chu-seo-geun|中秋節 음력|eum-nyeok|農曆 팔월|pa-rwol|八月 십오|si-bo|十五 일로|il-lo|日 한국의|han-gu-gui|韓國的 가장|ga-jang|最 큰|keun|大的 명절|myeong-jeol|節日 중|jung|·（之中） 하나입니다|ha-na-im-ni-da|是之一", zh:"中秋節在農曆八月十五日，是韓國最大的節日之一。", g:"這篇用正式的 합니다體（演講、新聞、介紹常用）。음력 唸 [음녁]。"},
   {t:"추석에는|chu-seo-ge-neun|中秋節時 많은|ma-neun|很多 사람들이|sa-ram-deu-ri|人們 고향에|go-hyang-e|到故鄉 내려갑니다|nae-ryeo-gam-ni-da|回去", zh:"中秋節很多人會回故鄉。", g:"내려가다：從首爾到地方常說「下去」。"},
   {t:"그래서|geu-rae-seo|所以 고속도로가|go-sok-do-ro-ga|高速公路 몇|myeot|幾 시간씩|si-gan-ssik|小時（地） 막히기도|ma-ki-gi-do|塞 합니다|ham-ni-da|·（有時會）", zh:"所以高速公路有時會塞好幾個小時。"},
   {t:"가족들은|ga-jok-deu-reun|家人們 조상에게|jo-sang-e-ge|向祖先 차례를|cha-rye-reul|祭禮 지내고|ji-nae-go|舉行並 성묘를|seong-myo-reul|掃墓 합니다|ham-ni-da|做", zh:"家人們會祭祖、掃墓。", g:"차례（茶禮）：節日早上的祭祖儀式；성묘（省墓）：掃墓。"},
   {t:"대표적인|dae-pyo-jeo-gin|代表性的 음식은|eum-si-geun|食物 송편입니다|song-pyeo-nim-ni-da|是松片", zh:"代表性的食物是松片（一種半月形的年糕）。"},
   {t:"송편은|song-pyeo-neun|松片 쌀가루|ssal-ga-ru|米粉 반죽에|ban-ju-ge|在麵糰裡 깨나|kkae-na|芝麻或 콩을|kong-eul|豆子 넣고|neo-ko|放入 솔잎과|sol-lip-gwa|和松葉 함께|ham-kke|一起 찝니다|jjim-ni-da|蒸", zh:"松片是在米粉麵糰裡包芝麻或豆子，和松葉一起蒸。", g:"넣고 唸 [너코]、솔잎과 唸 [솔립꽈]。"},
   {t:"요즘에는|yo-jeu-me-neun|最近 연휴에|yeon-hyu-e|在連假 해외여행을|hae-oe-yeo-haeng-eul|出國旅行 가는|ga-neun|去的 사람도|sa-ram-do|人也 많아졌습니다|ma-na-jeot-seum-ni-da|變多了", zh:"最近趁連假出國旅行的人也變多了。"}
  ]},
 {id:"jeonse", ic:"🏢", th:"전세", ro:"jeon-se", zh:"韓國的全租房", lv:3, st:"합니다體",
  s:[
   {t:"한국에는|han-gu-ge-neun|在韓國 전세라는|jeon-se-ra-neun|叫做全租的 독특한|dok-teu-kan|獨特的 집|jip|房屋 계약|gye-yak|契約 방식이|bang-si-gi|方式 있습니다|it-seum-ni-da|有", zh:"韓國有一種叫「全租」的獨特租屋方式。", g:"전세（傳貰）：一次付一大筆押金、不付月租。"},
   {t:"월세처럼|wol-se-cheo-reom|像月租那樣 매달|mae-dal|每月 돈을|do-neul|錢 내지|nae-ji|付 않고|an-ko|不 처음에|cheo-eu-me|一開始 큰|keun|大筆的 보증금을|bo-jeung-geu-meul|保證金 맡깁니다|mat-gim-ni-da|寄放", zh:"不像月租每月付錢，而是一開始交一大筆保證金。", g:"N처럼：像 N 一樣；-지 않고：不…而…。"},
   {t:"보증금은|bo-jeung-geu-meun|保證金 보통|bo-tong|通常 집|jip|房屋 가격의|ga-gyeo-gui|價格的 절반이|jeol-ba-ni|一半 넘습니다|neom-seum-ni-da|超過", zh:"保證金通常超過房價的一半。"},
   {t:"계약이|gye-ya-gi|契約 끝나면|kkeun-na-myeon|結束的話 집주인이|jip-ju-i-ni|房東 보증금을|bo-jeung-geu-meul|保證金 그대로|geu-dae-ro|原封不動 돌려줍니다|dol-lyeo-jum-ni-da|還給", zh:"契約結束時，房東會把保證金原封不動退還。", g:"돌려주다：還給（돌려받다：拿回）。"},
   {t:"집주인은|jip-ju-i-neun|房東 그|geu|那 돈을|do-neul|錢 은행에|eun-haeng-e|銀行 넣거나|neo-keo-na|存或 투자해서|tu-ja-hae-seo|投資 이익을|i-i-geul|利益 얻습니다|eot-seum-ni-da|得到", zh:"房東把那筆錢存銀行或拿去投資來獲利。", g:"-거나：或者。"},
   {t:"하지만|ha-ji-man|但是 최근에는|choe-geu-ne-neun|最近 보증금을|bo-jeung-geu-meul|保證金 돌려받지|dol-lyeo-bat-ji|拿回 못하는|mo-ta-neun|不能的 전세|jeon-se|全租 사기가|sa-gi-ga|詐騙 사회|sa-hoe|社會 문제가|mun-je-ga|問題 되었습니다|doe-eot-seum-ni-da|成為了", zh:"但最近拿不回保證金的全租詐騙成了社會問題。", g:"-지 못하다：沒辦法…。"},
   {t:"그래서|geu-rae-seo|所以 월세를|wol-se-reul|月租 선택하는|seon-tae-ka-neun|選擇的 사람이|sa-ra-mi|人 늘고|neul-go|增加 있습니다|it-seum-ni-da|·（正在）", zh:"因此選擇月租的人越來越多。"}
  ]},
 {id:"hallyu", ic:"🎬", th:"한류", ro:"hal-lyu", zh:"韓流", lv:3, st:"한다體",
  s:[
   {t:"한류는|hal-lyu-neun|韓流 한국의|han-gu-gui|韓國的 대중문화가|dae-jung-mun-hwa-ga|大眾文化 해외에서|hae-oe-e-seo|在海外 인기를|in-gi-reul|人氣 얻는|eon-neun|得到的 현상을|hyeon-sang-eul|現象 말한다|mal-han-da|指", zh:"韓流是指韓國大眾文化在海外受歡迎的現象。", g:"한류 唸 [할류]；인기 唸 [인끼]。"},
   {t:"이|i|這個 말은|ma-reun|詞 천구백구십|cheon-gu-baek-gu-sip|一九九〇 년대|nyeon-dae|年代 말|mal|末 중국에서|jung-gu-ge-seo|在中國 처음|cheo-eum|最初 쓰이기|sseu-i-gi|被使用 시작했다|si-ja-kaet-da|開始", zh:"這個詞是 1990 年代末在中國開始使用的。", g:"-기 시작하다：開始做…；쓰이다：被使用。"},
   {t:"처음에는|cheo-eu-me-neun|起初 드라마가|deu-ra-ma-ga|電視劇 중심이었지만|jung-si-mi-eot-ji-man|雖然是主軸 지금은|ji-geu-meun|現在 케이팝|ke-i-pap|K-pop 영화|yeong-hwa|電影 웹툰까지|wep-tun-kka-ji|連網路漫畫都 퍼졌다|peo-jeot-da|擴散了", zh:"起初以電視劇為主，現在已擴展到 K-pop、電影、網路漫畫。", g:"-지만：雖然…但是；N까지：連 N 都。"},
   {t:"한류|hal-lyu|韓流 덕분에|deok-bu-ne|多虧 한국어를|han-gu-geo-reul|韓語 배우는|bae-u-neun|學的 외국인도|oe-gu-gin-do|外國人也 크게|keu-ge|大幅 늘었다|neu-reot-da|增加了", zh:"多虧韓流，學韓語的外國人也大幅增加。", g:"N 덕분에：多虧 N。"},
   {t:"한국|han-guk|韓國 음식과|eum-sik-gwa|食物和 화장품도|hwa-jang-pum-do|化妝品也 함께|ham-kke|一起 인기를|in-gi-reul|人氣 끌고|kkeul-go|吸引 있다|it-da|·（正在）", zh:"韓國食物和化妝品也一起受到歡迎。", g:"인기를 끌다：受歡迎。"},
   {t:"한편|han-pyeon|另一方面 한류가|hal-lyu-ga|韓流 일시적인|il-si-jeo-gin|一時的 유행으로|yu-haeng-eu-ro|作為流行 끝나지|kkeun-na-ji|結束 않으려면|a-neu-ryeo-myeon|若要不 다양한|da-yang-han|多樣的 콘텐츠가|kon-ten-cheu-ga|內容 필요하다는|pi-ryo-ha-da-neun|說需要的 의견도|ui-gyeon-do|意見也 있다|it-da|有", zh:"另一方面也有人認為，韓流若不想只是一時的流行，就需要更多樣的內容。", g:"-(으)려면：如果想要…的話。"}
  ]}
];

// 字卡的例句（每個單字另外造的新句子）：[韓文, 拼音, 中文]。沒有的詞會用原文整句代替。
const READ_EX = {};
