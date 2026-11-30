/* ===== 探索區（路線圖、景點、地區、文化）：韓文版還沒做 =====
   泰文版的 MAP（BTS／MRT）、TRAVEL、REG（77 府地圖）、CUL 已拿掉，這裡只留其他模組會呼叫的介面，
   導覽列也暫時不顯示「探索」。之後由「內容」提供首爾地鐵、景點、17 個行政區、文化資料，「功能開發」重做模組。 */
const MAP = {init(){}, nodes: () => []};
const TRAVEL = {init(){}, MAPS: {}, goto(){}};
const PROVINCES = [];
const REG = {init(){}, getQuery: () => "", setQuery(){}};
function setChrome(show){
  document.getElementById("categoryBar").style.display = show ? "flex" : "none";
}
function hideTravel(){ document.getElementById("travelView").style.display = "none"; document.getElementById("travelBtn").classList.remove("active"); }
function hideRegion(){ document.getElementById("regionView").style.display = "none"; document.getElementById("regionBtn").classList.remove("active"); }
function hideCul(){ document.getElementById("culView").style.display = "none"; document.getElementById("culBtn").classList.remove("active"); }
(function(){
  const soon = (btn, view, label) => {
    document.getElementById(btn).onclick = () => {
      ["referenceView","flashcardView","mapView","travelView","regionView","culView"].forEach(id => document.getElementById(id).style.display = "none");
      const v = document.getElementById(view); v.style.display = "block";
      v.innerHTML = '<div class="empty">' + label + '：韓文版準備中。</div>';
      setChrome(false);
    };
  };
  soon("mapBtn", "mapView", "首爾地鐵路線圖"); soon("travelBtn", "travelView", "旅遊景點");
  soon("regionBtn", "regionView", "地區・行政區"); soon("culBtn", "culView", "文化・歷史");
})();

// init
renderCategoryBar();
renderReference();
if('speechSynthesis' in window){
  window.speechSynthesis.onvoiceschanged = () => {};
}
