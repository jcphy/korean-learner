/* ===== 主題短文：每句由「韓文|拼音|意思」組成，詞和詞用半形空格分開 =====
   韓文本身以語節（어절）分寫，一個語節＝一個詞（助詞不拆開，⚠️ 待使用者決定，見 agent.md 附錄 G.4）。
   意思前面加「·」表示功能詞（不放進字卡）。lv：1 初級、2 中級、3 進階。
   ⚠️ 起步用的兩篇，尚未經審核。 */
const READINGS = [
 {id:"me", ic:"🙋", th:"제 소개", ro:"je so-gae", zh:"自我介紹", lv:1,
  s:[
   {t:"안녕하세요|an-nyeong-ha-se-yo|你好", zh:"你好。"},
   {t:"저는|jeo-neun|我（是） 대만|dae-man|台灣 사람이에요|sa-ra-mi-e-yo|是人", zh:"我是台灣人。"},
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
  ]}
];

// 字卡的例句（每個單字另外造的新句子）：[韓文, 拼音, 中文]。沒有的詞會用原文整句代替。
const READ_EX = {};
