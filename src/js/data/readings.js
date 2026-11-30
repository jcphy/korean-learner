/* ===== 主題短文：每句由「韓文|拼音|意思」組成，詞和詞用半形空格分開 =====
   韓文本身以語節（어절）分寫，一個語節＝一個詞（助詞不拆開，⚠️ 待使用者決定，見 agent.md 附錄 G.4）。
   意思前面加「·」表示功能詞（不放進字卡）。lv：1 初級、2 中級、3 進階。
   前兩篇起步用；day、family、restaurant、seasons、cvs 是第二批（2026-11-30）。⚠️ 第二批尚未經審核。 */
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
  ]}
];

// 字卡的例句（每個單字另外造的新句子）：[韓文, 拼音, 中文]。沒有的詞會用原文整句代替。
const READ_EX = {};
