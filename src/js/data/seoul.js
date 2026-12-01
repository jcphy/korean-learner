/* ===== 探索區資料（由「內容」維護，格式見 src/js/app/explore.js 的 SEOUL_SEED 註解）=====
   這裡只放要蓋過起步資料的欄位；沒放的欄位（lines、stations、areas、places…）沿用 SEOUL_SEED。
   一級行政區 16 個（使用者 2026-12-01 決定採最新區劃）：光州廣域市與全羅南道於 2026-07-01 合併為 전남광주통합특별시。
   parts：合併前的區域，也是 KOREA_GEO.prov 裡的邊界鍵，地圖要把這幾塊畫成同一個區（由「功能開發」接上）。
   ⚠️ 合併後的中文名稱「全南光州統合特別市」是照韓文漢字直譯，尚未找到官方中文標示；拼音照 RR（통합 名詞保留 h：tong-hap）。 */
const SEOUL = {
  provinces: [
    {ko:"서울특별시", ro:"seo-ul-teuk-byeol-si", zh:"首爾特別市", type:"特別市", g:"capital"},
    {ko:"인천광역시", ro:"in-cheon-gwang-yeok-si", zh:"仁川廣域市", type:"廣域市", g:"capital"},
    {ko:"경기도", ro:"gyeong-gi-do", zh:"京畿道", type:"道", g:"capital"},
    {ko:"강원특별자치도", ro:"gang-won-teuk-byeol-ja-chi-do", zh:"江原特別自治道", type:"特別自治道", g:"gangwon"},
    {ko:"대전광역시", ro:"dae-jeon-gwang-yeok-si", zh:"大田廣域市", type:"廣域市", g:"chung"},
    {ko:"세종특별자치시", ro:"se-jong-teuk-byeol-ja-chi-si", zh:"世宗特別自治市", type:"特別自治市", g:"chung"},
    {ko:"충청북도", ro:"chung-cheong-buk-do", zh:"忠清北道", type:"道", g:"chung"},
    {ko:"충청남도", ro:"chung-cheong-nam-do", zh:"忠清南道", type:"道", g:"chung"},
    {ko:"전북특별자치도", ro:"jeon-buk-teuk-byeol-ja-chi-do", zh:"全北特別自治道", type:"特別自治道", g:"jeolla"},
    {ko:"전남광주통합특별시", ro:"jeon-nam-gwang-ju-tong-hap-teuk-byeol-si", zh:"全南光州統合特別市", type:"統合特別市", g:"jeolla", parts:["광주광역시","전라남도"], note:"2026-07-01 由光州廣域市與全羅南道合併而成。"},
    {ko:"부산광역시", ro:"bu-san-gwang-yeok-si", zh:"釜山廣域市", type:"廣域市", g:"gyeong"},
    {ko:"대구광역시", ro:"dae-gu-gwang-yeok-si", zh:"大邱廣域市", type:"廣域市", g:"gyeong"},
    {ko:"울산광역시", ro:"ul-san-gwang-yeok-si", zh:"蔚山廣域市", type:"廣域市", g:"gyeong"},
    {ko:"경상북도", ro:"gyeong-sang-buk-do", zh:"慶尚北道", type:"道", g:"gyeong"},
    {ko:"경상남도", ro:"gyeong-sang-nam-do", zh:"慶尚南道", type:"道", g:"gyeong"},
    {ko:"제주특별자치도", ro:"je-ju-teuk-byeol-ja-chi-do", zh:"濟州特別自治道", type:"特別自治道", g:"jeju"}
  ]
};
