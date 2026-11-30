const FREQ_CATS = new Set(["Verbs","Adjectives"]);
const FREQ_LABEL = {1:"★★★ 最常用", 2:"★★ 常用", 3:"★ 進階"};
const starStr = n => "★".repeat(4 - n) + "☆".repeat(n - 1);
let currentFreq = 0;   // 0＝全部常見度
// 「形容詞」排在「動詞」旁邊
{ const i = CATEGORIES.indexOf("Adjectives"), j = CATEGORIES.indexOf("Verbs"); if(i > 0 && j > 0){ CATEGORIES.splice(i, 1); CATEGORIES.splice(CATEGORIES.indexOf("Verbs") + 1, 0, "Adjectives"); } }

let currentCat = "All";
let currentSearch = "";
let currentMode = "reference";

let flashDeck = [];
let flashIndex = 0;

const numDig = v => { const m = /^泰文數字：(.+)$/.exec(v.note || ""); return m ? m[1] : ""; };   // 數字詞：泰文數字改成直接顯示成「๐ (ศูนย์)」
const thaiShow = v => numDig(v) ? numDig(v) + " (" + v.thai + ")" : v.thai;
function getFiltered(){
  const _dueSet = currentCat === "__due" ? new Set(QUIZ.dueWords().map(x => x.thai)) : null;
  return VOCAB.filter(v => {
    const q = currentSearch.trim().toLowerCase();
    const catOk = q || currentCat === "All" || (currentCat === "__fav" ? FAV.has(v.thai) : currentCat === "__due" ? _dueSet.has(v.thai) : false) || (currentCat.charAt(0) === "@" ? GROUP_OF[v.cat] === currentCat.slice(1) : v.cat === currentCat);   // 有搜尋文字時，一律搜尋全部分類
    const searchOk = !q || v.thai.includes(q) || v.roman.toLowerCase().includes(q) || v.eng.toLowerCase().includes(q);
    const freqOk = q || !currentFreq || FREQ[v.thai] === currentFreq;
    return catOk && searchOk && freqOk;
  });
}

/* 發音：有 Google 語音產生的音檔就播音檔，沒有就用瀏覽器內建的語音合成 */
let _audioEl = null;
/* 發音聲音：f＝女聲（audio/）、m＝男聲（audio/m/）；選的那一套沒有這句時，改用另一套，再沒有才用瀏覽器語音 */
let VOICE = "f";
try { const v = localStorage.getItem("voice"); if(v === "m" || v === "f") VOICE = v; } catch(e) {}
let AUTOEX = true; try{ AUTOEX = localStorage.getItem("autoex") !== "0"; }catch(e){}
let SPEED = 1;
try { const sp = parseFloat(localStorage.getItem("speed")); if(sp === 1.2 || sp === 1 || sp === 0.8) SPEED = sp; } catch(e) {}
function curRate(){ return SPEED * (document.body.classList.contains("qz-full") ? 1.2 : 1); }
function setSpeed(x){
  SPEED = x; try { localStorage.setItem("speed", String(x)); } catch(e) {}
  document.querySelectorAll("#setSpeed button").forEach(b => b.classList.toggle("active", parseFloat(b.dataset.s) === SPEED));
  try{ if(typeof _player !== "undefined") _player.playbackRate = curRate(); }catch(e){}
}
let MUTED = false;
try { MUTED = localStorage.getItem("muted") === "1"; } catch(e) {}
function setMuted(m){
  MUTED = !!m;
  try { localStorage.setItem("muted", MUTED ? "1" : "0"); } catch(e) {}
  const b = document.getElementById("muteBtn");
  if(b){ b.classList.toggle("muted", MUTED); b.setAttribute("aria-pressed", MUTED ? "true" : "false"); const tx = b.querySelector(".vt-txt"); if(tx) tx.textContent = MUTED ? "靜音" : "發音"; b.title = MUTED ? "已靜音，點一下恢復發音" : "點一下靜音"; }
  if(MUTED && _audioEl){ try{ _audioEl.pause(); }catch(e){} }
}
function setVoice(v){
  VOICE = v === "m" ? "m" : "f";
  try { localStorage.setItem("voice", VOICE); } catch(e) {}
  document.querySelectorAll("#voiceToggle button, #setVoice button").forEach(b => b.classList.toggle("active", b.dataset.v === VOICE));
  refreshForVoice();
}
/* 男聲時：句尾的女性語氣詞（คะ／ค่ะ）改成 ครับ，第一人稱（ฉัน／ดิฉัน）改成 ผม；羅馬拼音同步改 */
function toMaleTh(s){ return String(s).replace(/(?<!โย)(คะ|ค่ะ)(?=$|[\s.,?!。？！])/g, "ครับ").replace(/ดิฉัน|ฉัน/g, "ผม"); }
function toMaleRo(s){ return String(s).replace(/(^|\s)kh[âá](?=$|[\s.,?!])/g, "$1khráp").replace(/(^|[\s-])(dì-)?chǎn(?=$|[\s.,?!-])/g, "$1phǒm"); }
function exTh(ex){ return VOICE === "m" ? toMaleTh(ex.th) : ex.th; }
function exRo(ex){ return VOICE === "m" ? toMaleRo(ex.roman) : ex.roman; }
/* 切換聲音時，把已經顯示在畫面上的例句、單字卡、句型頁一起換成對應的語尾 */
function refreshForVoice(){
  try{
    document.querySelectorAll(".word-card").forEach(c => {
      if(!c._ex) return;
      c.querySelector(".ex-thai").innerHTML = exTh(c._ex);
      c.querySelector(".ex-roman").innerHTML = exRo(c._ex);
    });
    if(typeof flashDeck !== "undefined" && flashDeck.length){
      const fv = flashDeck[flashIndex];
      if(fv && fv.ex){
        document.getElementById("flashExThai").textContent = exTh(fv.ex);
        document.getElementById("flashExRoman").textContent = exRo(fv.ex);
      }
    }
    PHR.setGender(VOICE);
    if(typeof READ !== "undefined" && READ.refresh) READ.refresh();
  }catch(e){}
}
/* 有些字語音引擎念不準，改用念法相同的寫法去產生／播放音檔 */
const SAY = {
  "ฃอ ขวด": "ขอ ขวด",   // ฃ 已停用，念法同 ข
  "ฅอ คน": "คอ คน",     // ฅ 已停用，念法同 ค
  "ซอ โซ่": "ซอ, โซ่",
  "ข้างหน้า": "ข้าง หน้า",
  // 單音節動物名（ส้ม หมา แมว วัว เป็ด ม้า หนู งู）的音檔是用「念三次」的版本剪出中間那一次，所以不需要在這裡改字
};
// 站名裡的 ฯ、縮寫和阿拉伯數字，語音引擎常常念錯，換成實際的念法再送去合成／查音檔
const STN_SAY = {"แยก คปอ.":"แยก คอ ปอ ออ", "เคหะฯ":"เคหะ", "จรัญฯ 13":"จรัญสนิทวงศ์ สิบสาม", "พหลโยธิน 59":"พหลโยธิน ห้าสิบเก้า", "พหลโยธิน 24":"พหลโยธิน ยี่สิบสี่", "เพชรเกษม 48":"เพชรเกษม สี่สิบแปด", "กรมทหารราบที่ 11":"กรมทหารราบที่ สิบเอ็ด", "พระราม 9":"พระราม เก้า", "เทอร์มินอล 21":"เทอร์มินอล ยี่สิบเอ็ด"};
const sayText = t => { if(SAY[t]) return SAY[t]; for(const k in STN_SAY) if(t.includes(k)) return t.split(k).join(STN_SAY[k]); return t; };

function audioFor(text){
  text = sayText(text);
  const alt = text.replace(/\s+/g, "");   // 音檔清單有些是去掉空格登記的：找不到原句時，改用去掉空格的版本再找
  const sets = {f:[window.AUDIO_MAP, "audio/"], m:[window.AUDIO_MAP_M, "audio/m/"]};
  // 女聲模式下，對方（店員、海關…）的句子本來就是男性語尾 ครับ：女聲會唸成 krab，所以這類句子改用男聲音檔
  const krap = /ครับ(?=\s|[.?!]|$)/.test(text);
  for(const k of VOICE === "m" || krap ? ["m","f"] : ["f","m"]){
    const [map, dir] = sets[k];
    if(map && (map[text] || map[alt])) return dir + (map[text] || map[alt]);
  }
  return null;
}
// 全站共用「同一個」Audio 元素，換 src 播不同音檔：
// iOS／部分瀏覽器只有「被使用者點過、解鎖」的 Audio 元素才能在計時器、自動下一題時播放；
// 以前每個音檔各開一個新元素，沒被解鎖的就悄悄播不出來（測驗換題、自動播放中途就會沒聲音）。
const _player = new Audio(); _player.preload = "auto";
let _pSrc = "";
const _SILENT = "data:audio/wav;base64,UklGRmQGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YUAGAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA";
function _audioOf(src, bust){
  const want = bust ? src + (src.includes("?") ? "&" : "?") + "r=" + Date.now() : src;
  if(_pSrc !== want || _player.error){ _player.src = want; _pSrc = want; }
  return _player;
}
// 預先載入：只是先抓進瀏覽器快取，不佔用播放用的元素
const _warm = new Set();
function _warmAudio(src){ if(_warm.has(src)) return; if(_warm.size > 600) _warm.clear(); _warm.add(src); try{ fetch(src, {cache:"force-cache"}).catch(() => {}); }catch(e){} }
// 第一次點擊／觸碰時，用靜音檔把播放元素解鎖
(function(){
  let done = false;
  const un = () => {
    if(done) return; done = true;
    try{
      if(_pSrc && !_player.paused) return;
      _player.src = _SILENT; _pSrc = _SILENT;
      const p = _player.play();
      if(p && p.then) p.then(() => { if(_pSrc === _SILENT) _player.pause(); }).catch(() => {});
    }catch(e){}
  };
  ["pointerdown", "touchend", "keydown"].forEach(ev => window.addEventListener(ev, un, {passive:true, capture:true}));
})();
function prefetchAudio(text){ if(MUTED) return; const src = audioFor(text); if(src){ _warmAudio(src); } }
function speak(text){
  if(MUTED) return;   // 靜音：什麼都不播、也不跳提示
  try{ AUTO.pause(); }catch(e){}   // 自動播放中另外播了別的音檔：先暫停自動播放（可再按「繼續播放」接著播）
  const src = audioFor(text);
  if(src){
    try{
      if(_audioEl) _audioEl.pause();
      const a = _audioOf(src);
      a.onended = a.onerror = a.onplaying = null;
      try{ a.currentTime = 0; }catch(e){}
      // 測驗進行中（全螢幕）語音加快 1.2 倍、音高不變；其他地方維持原速
      try{ a.preservesPitch = a.webkitPreservesPitch = a.mozPreservesPitch = true; a.playbackRate = curRate(); }catch(e){}
      _audioEl = a;
      const p = a.play();
      if(p && p.catch) p.catch(err => { if(_audioEl === a && !(err && err.name === "AbortError")) ttsSpeak(text); });
      return;
    }catch(e){}
  }
  ttsSpeak(text);
}
// 按下喇叭按鈕時顯示「播放中」，播完（或停止、出錯）就恢復原狀
document.addEventListener("click", e => {
  const b = e.target.closest(".word-say, .rd-say"); if(!b || MUTED) return;
  setTimeout(() => {
    document.querySelectorAll(".speaking").forEach(x => x.classList.remove("speaking"));
    b.classList.add("speaking"); b.blur();
    const off = () => b.classList.remove("speaking"), a = _audioEl;
    if(a && !a.paused){ ["ended", "pause", "error"].forEach(ev => a.addEventListener(ev, off, {once:true})); setTimeout(off, 12000); }
    else setTimeout(off, 1800);
  }, 60);
});
let _toastT = 0;
function toast(msg){
  let t = document.getElementById("toast");
  if(!t){ t = document.createElement("div"); t.id = "toast"; t.setAttribute("role", "status"); document.body.appendChild(t); }
  t.textContent = msg; t.classList.add("show");
  clearTimeout(_toastT); _toastT = setTimeout(() => t.classList.remove("show"), 3200);
}
// 沒有音檔時：用瀏覽器內建的泰語語音（機械音）補上；裝置沒有泰語聲音時才只提示。
// 為避免卡住語音佇列：每次先 cancel()，且只在找得到泰語聲音時才呼叫 speak()。
function ttsSpeak(text){
  if(_audioEl){ try{ _audioEl.pause(); }catch(e){} }
  const ss = window.speechSynthesis;
  if(!ss || !window.SpeechSynthesisUtterance){ toast("⚠ 這句還沒有音檔，且此裝置不支援內建語音"); return; }
  const voices = ss.getVoices ? ss.getVoices() : [];
  const v = voices.find(x => /^th([-_]|$)/i.test(x.lang));
  if(!v){ toast("⚠ 這句還沒有音檔，且此裝置沒有泰語內建語音"); return; }
  try{
    ss.cancel();
    const u = new SpeechSynthesisUtterance(sayText(text));
    u.lang = v.lang; u.voice = v; u.rate = (document.body.classList.contains("qz-full") ? 1.08 : 0.9) * SPEED;
    ss.speak(u);
  }catch(e){ toast("⚠ 這句還沒有音檔，暫時無法播放"); }
}
if(window.speechSynthesis && speechSynthesis.getVoices){ speechSynthesis.getVoices(); if(speechSynthesis.addEventListener) speechSynthesis.addEventListener("voiceschanged", () => {}); }

function clearSearchBox(){   // 點分類／常見度選單時，自動清掉搜尋
  if(!currentSearch && !document.getElementById("searchInput").value) return;
  currentSearch = ""; const i = document.getElementById("searchInput"); i.value = "";
  const x = document.getElementById("searchClear"); if(x) x.hidden = true;
}
function addFreqSelect(bar){
  if(!FREQ_CATS.has(currentCat)) return;
  const sel = document.createElement("select");
  sel.className = "freq-sel"; sel.setAttribute("aria-label", "選擇常見度");
  sel.innerHTML = `<option value="0">常見度：全部</option>` + [1,2,3].map(n => `<option value="${n}">${FREQ_LABEL[n]}</option>`).join("");
  sel.value = String(currentFreq);
  sel.onchange = () => {
    clearSearchBox(); currentFreq = +sel.value;
    if(currentMode === "reference") renderReference(); else startFlashcards();
  };
  bar.appendChild(sel);
}
let catCollapsed = false;   // 選好分類後，把其他分類收起來，只留目前選的那個（點它再展開）
function renderCategoryBar(){ if(window.SCOPE) SCOPE.bar(); }   // 範圍選擇在 uxJs

/* ---- 「時間」分類最上面的 24 小時對照表：12 AM – 11 PM，每個鐘點的口語說法與正式說法 ---- */
const TIME_ROWS = (() => {
  const N = ["ศูนย์","หนึ่ง","สอง","สาม","สี่","ห้า","หก","เจ็ด","แปด","เก้า","สิบ","สิบเอ็ด","สิบสอง","สิบสาม","สิบสี่","สิบห้า","สิบหก","สิบเจ็ด","สิบแปด","สิบเก้า","ยี่สิบ","ยี่สิบเอ็ด","ยี่สิบสอง","ยี่สิบสาม"];
  const R = ["sǔun","nʉ̀ng","sɔ̌ɔng","sǎam","sìi","hâa","hòk","jèt","bpɛ̀ɛt","gâao","sìp","sìp-èt","sìp-sɔ̌ɔng","sìp-sǎam","sìp-sìi","sìp-hâa","sìp-hòk","sìp-jèt","sìp-bpɛ̀ɛt","sìp-gâao","yîi-sìp","yîi-sìp-èt","yîi-sìp-sɔ̌ɔng","yîi-sìp-sǎam"];
  const SPOKEN = [   // [泰文, 拼音, 時段]
    ["เที่ยงคืน","thîang-khʉʉn","午夜"],["ตีหนึ่ง","dtii-nʉ̀ng","凌晨"],["ตีสอง","dtii-sɔ̌ɔng","凌晨"],["ตีสาม","dtii-sǎam","凌晨"],["ตีสี่","dtii-sìi","凌晨"],["ตีห้า","dtii-hâa","凌晨"],
    ["หกโมงเช้า","hòk-moong-cháao","早上"],["เจ็ดโมงเช้า","jèt-moong-cháao","早上"],["แปดโมงเช้า","bpɛ̀ɛt-moong-cháao","早上"],["เก้าโมงเช้า","gâao-moong-cháao","早上"],["สิบโมงเช้า","sìp-moong-cháao","早上"],["สิบเอ็ดโมงเช้า","sìp-èt-moong-cháao","早上"],
    ["เที่ยง","thîang","中午"],["บ่ายโมง","bàai-moong","下午"],["บ่ายสองโมง","bàai-sɔ̌ɔng-moong","下午"],["บ่ายสามโมง","bàai-sǎam-moong","下午"],
    ["สี่โมงเย็น","sìi-moong-yen","傍晚"],["ห้าโมงเย็น","hâa-moong-yen","傍晚"],["หกโมงเย็น","hòk-moong-yen","傍晚"],
    ["หนึ่งทุ่ม","nʉ̀ng-thûm","晚上"],["สองทุ่ม","sɔ̌ɔng-thûm","晚上"],["สามทุ่ม","sǎam-thûm","晚上"],["สี่ทุ่ม","sìi-thûm","晚上"],["ห้าทุ่ม","hâa-thûm","晚上"]];
  return SPOKEN.map((x, h) => ({h, en: (h % 12 === 0 ? 12 : h % 12) + (h < 12 ? " AM" : " PM"), clock: String(h).padStart(2, "0") + ":00",
    sp: x[0], spRo: x[1], per: x[2], fm: N[h] + "นาฬิกา", fmRo: R[h] + "-naa-lí-gaa"}));
})();
function timeTableHTML(){
  const esc2 = t => String(t).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  const cell = (th, ro) => `<div class="tt-c"><div class="tt-th">${esc2(th)}</div><div class="tt-ro">${esc2(ro)}</div></div><button class="tt-say" data-say="${esc2(th)}" aria-label="唸出來">🔊</button>`;
  return `<div class="tt-wrap" data-v="${window._ttV || "sp"}"><div class="tt-title">一天 24 小時怎麼說（12 AM – 11 PM）</div>
    <div class="tt-sub">口語：凌晨用 <b>ตี</b>、白天用 <b>โมง</b>、晚上用 <b>ทุ่ม</b>；正式（公文、時刻表）：數字＋<b>นาฬิกา</b>。後面加 <b>ครึ่ง</b> 是「半」，例如 <b>แปดโมงครึ่ง</b>（八點半）。</div>
    <div class="tt-seg" role="tablist"><span class="tt-thumb"></span><button type="button" data-v="sp" role="tab">口語說法</button><button type="button" data-v="fm" role="tab">正式說法（24 小時制）</button></div>
    <div class="tt-scroll"><table class="tt"><thead><tr><th>時間</th><th class="c-sp">口語</th><th class="c-fm">正式</th></tr></thead><tbody>` +
    TIME_ROWS.map(r => `<tr class="tt-p-${["午夜","凌晨"].includes(r.per) ? "n" : r.per === "早上" ? "m" : r.per === "中午" ? "d" : r.per === "下午" ? "a" : r.per === "傍晚" ? "e" : "o"}"><td class="tt-t"><b>${r.en}</b><span>${r.clock}・${r.per}</span></td><td class="c-sp"><div class="tt-cell">${cell(r.sp, r.spRo)}</div></td><td class="c-fm"><div class="tt-cell">${cell(r.fm, r.fmRo)}</div></td></tr>`).join("") +
    `</tbody></table></div></div>`;
}
function renderReference(){
  AUTO.stop();
  const view = document.getElementById("referenceView");
  const items = getFiltered();
  if(items.length === 0){
    view.innerHTML = '<div class="empty">' + (currentCat === "__fav" && !currentSearch.trim() ? "還沒有收藏的單字。在單字卡或字卡上按愛心「收藏」就會加進來。" : "找不到符合的單字。") + '</div>';
    return;
  }
  view.innerHTML = "";
  view.insertAdjacentHTML("afterbegin", '<div class="auto-bar"><button class="auto-btn" type="button">▶ 自動播放</button><span class="auto-n">依序唸出這個分類的 ' + items.length + ' 個單字</span></div>');
  if(currentCat === "Time" && !currentSearch.trim()){
    const tw = document.createElement("div"); tw.innerHTML = timeTableHTML(); view.appendChild(tw.firstElementChild);
    view.querySelectorAll(".tt-say").forEach(b => b.onclick = () => speak(b.dataset.say));
    const ttw = view.querySelector(".tt-wrap"), ttSet = v => { window._ttV = v; ttw.dataset.v = v; };
    ttw.querySelectorAll(".tt-seg button").forEach(b => b.onclick = () => ttSet(b.dataset.v));
    let tx0 = 0, ty0 = 0;   // 表格上左右滑動也能切換
    ttw.addEventListener("touchstart", e => { tx0 = e.touches[0].clientX; ty0 = e.touches[0].clientY; }, {passive:true});
    ttw.addEventListener("touchend", e => { const dx = e.changedTouches[0].clientX - tx0, dy = e.changedTouches[0].clientY - ty0; if(Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) ttSet(dx < 0 ? "fm" : "sp"); }, {passive:true});
  }
  const grid = document.createElement("div");
  grid.className = "grid";
  const mk1 = (v, i) => {
    const card = document.createElement("div");
    card.className = "word-card";
    card.dataset.th = v.thai;
    card._ex = v.ex;
    card.innerHTML = `
      ${v.rgb ? swatchHTML(v.rgb) : ""}
      ${ART.hasFood(v.thai, v.cat) ? `<div class="card-art">${ART.food(v.thai, v.cat)}</div>` : ""}
      ${FREQ[v.thai] ? `<div class="freq-stars" title="常見度">${starStr(FREQ[v.thai])}</div>` : ""}
      <div class="thai-row"><div class="thai">${thaiShow(v)}</div><button class="word-say" type="button" aria-label="唸單字">${ART.ui("speaker", "ico")}</button></div>
      <div class="roman">${v.roman}</div>
      <div class="eng">${v.eng}</div>
      ${v.note && !numDig(v) ? `<div class="note${v.cat === "Numbers" ? " num" : ""}">${v.note}</div>` : ""}
      <div class="tip" id="tip-${i}">${v.tip}</div>
      <div class="example" id="example-${i}">
        <div class="ex-head"><div class="ex-thai">${exTh(v.ex)}</div><button class="word-say ex-say" type="button" aria-label="唸例句" title="唸例句">${ART.ui("speaker", "ico")}</button></div>
        <div class="ex-roman">${exRo(v.ex)}</div>
        <div class="ex-en">${v.ex.en}</div>
      </div>
      <div class="card-actions">
        <button class="icon-btn tip-btn">💡 提示</button>
        <button class="icon-btn example-btn">📝 例句</button>
        <button class="icon-btn fav-btn${FAV.has(v.thai) ? " on" : ""}">${favLbl(FAV.has(v.thai))}</button>
        ${v.fact ? '<button class="icon-btn fact-btn">🧠 冷知識</button>' : ""}
      </div>
      ${v.fact ? `<div class="fact">${factHTML(v.fact)}</div>` : ""}
    `;
    card.querySelector(".word-say").onclick = e => { e.stopPropagation(); speak(v.thai); };
    card.querySelector(".tip-btn").onclick = () => {
      card.querySelector(".tip").classList.toggle("show");
    };
    card.querySelector(".example-btn").onclick = () => {
      card.querySelector(".example").classList.toggle("show");
    };
    card.querySelector(".fav-btn").onclick = e => {
      const on = FAV.toggle(v.thai), b = e.currentTarget; b.classList.toggle("on", on); b.innerHTML = favLbl(on);
      renderCategoryBar();
      if(!on && currentCat === "__fav" && !currentSearch.trim()){ card.remove(); if(!document.querySelector("#referenceView .word-card")) renderReference(); }
    };
    card.querySelector(".ex-say").onclick = e => { e.stopPropagation(); speak(exTh(v.ex)); };
    if(v.fact) card.querySelector(".fact-btn").onclick = () => card.querySelector(".fact").classList.toggle("show");
    grid.appendChild(card);
  };
  view.appendChild(grid);
  // 一次只放一部分卡片，往下捲到底再補；自動播放、跳到某個字時先補齊
  let shown = 0;
  const more = k => { const end = Math.min(items.length, shown + k); for(; shown < end; shown++) mk1(items[shown], shown); if(shown >= items.length && io) io.disconnect(); };
  const sent = document.createElement("div"); sent.className = "ref-more"; view.appendChild(sent);
  const io = window.IntersectionObserver ? new IntersectionObserver(es => { if(es.some(e => e.isIntersecting)) more(60); }, {rootMargin:"1500px 0px"}) : null;
  more(io ? 48 : items.length);
  if(io && shown < items.length) io.observe(sent);
  window._refAll = () => more(Infinity);
  window._refShow = th => { const k = items.findIndex(v => v.thai === th); if(k >= shown) more(k - shown + 12); };
}

function shuffle(arr){
  const a = arr.slice();
  for(let i = a.length - 1; i > 0; i--){
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function startFlashcards(){
  AUTO.stop();
  flashDeck = getFiltered();
  flashIndex = 0;
  renderFlashcard();
}

let _backT = 0;
function pageAnim(el, dir){   // 翻頁動畫：下一張從右邊滑進來、上一張從左邊滑進來
  if(!el || !el.animate || (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches)) return;
  try{ el.animate([{transform:"translateX(" + (dir * 70) + "px) rotate(" + (dir * 2.5) + "deg)", opacity:0}, {transform:"none", opacity:1}], {duration:300, easing:"cubic-bezier(.2,.8,.25,1)"}); }catch(_){}
}
function updFavBtn(){
  const b = document.getElementById("favFlashBtn"), v = flashDeck[flashIndex]; if(!b || !v) return;
  const on = FAV.has(v.thai); b.classList.toggle("on", on); b.innerHTML = favLbl(on);
}
let _hintIdx = -1, _hintDone = false;   // 提示只在第一張字卡出現，翻到第二張以後就不再顯示
function renderFlashcard(){
  if(_hintIdx < 0) _hintIdx = flashIndex; else if(flashIndex !== _hintIdx) _hintDone = true;
  { const h = document.getElementById("flashHint"); if(h) h.style.visibility = _hintDone ? "hidden" : ""; }
  const cardEl = document.getElementById("flashcard");
  const progressEl = document.getElementById("flashProgress");
  const wasFlipped = cardEl.classList.contains("flipped");
  cardEl.classList.remove("flipped");
  clearTimeout(_backT);

  if(flashDeck.length === 0){
    document.getElementById("flashThai").textContent = "—";
    document.getElementById("flashRoman").textContent = "此分類沒有單字";
    document.getElementById("flashEng").textContent = "";
    document.getElementById("flashThaiB").textContent = ""; document.getElementById("flashRomanB").textContent = "";
    document.getElementById("flashNote").textContent = "";
    document.getElementById("flashTip").textContent = "";
    document.getElementById("flashExThai").textContent = "";
    document.getElementById("flashExRoman").textContent = "";
    document.getElementById("flashExEn").textContent = "";
    document.getElementById("flashFact").innerHTML = "";
    document.getElementById("flashSwatch").innerHTML = "";
    document.getElementById("flashArt").innerHTML = "";
    progressEl.textContent = "";
    return;
  }
  const v = flashDeck[flashIndex];
  document.getElementById("flashThai").textContent = thaiShow(v);
  document.getElementById("flashRoman").textContent = v.roman;
  document.getElementById("flashThaiB").textContent = thaiShow(v); document.getElementById("flashRomanB").textContent = v.roman;
  // 從背面（意思）換下一張時，這張卡先翻回正面，翻到一半背面看不到了才換掉背面的內容，
  // 這樣不會閃過下一個字的意思
  const fillBack = () => {
    document.getElementById("flashEng").textContent = v.eng;
    document.getElementById("flashNote").textContent = numDig(v) ? "" : (v.note || "");
    document.getElementById("flashNote").classList.toggle("num", v.cat === "Numbers");
    document.getElementById("flashTip").textContent = v.tip;
    document.getElementById("flashExThai").textContent = exTh(v.ex);
    document.getElementById("flashExRoman").textContent = exRo(v.ex);
    document.getElementById("flashExEn").textContent = v.ex.en;
    document.getElementById("flashFact").innerHTML = v.fact ? factHTML(v.fact) : "";
    document.getElementById("flashSwatch").innerHTML = v.rgb ? swatchHTML(v.rgb) : "";
    document.getElementById("flashArt").innerHTML = ART.hasFood(v.thai, v.cat) ? ART.food(v.thai, v.cat) : "";
  };
  if(wasFlipped) _backT = setTimeout(fillBack, 520); else fillBack();
  updFavBtn();
  progressEl.textContent = `${flashIndex + 1} / ${flashDeck.length} — ${currentSearch.trim() ? "搜尋結果（全部分類）" : catLabel(currentCat)}`;
}

document.getElementById("favFlashBtn").addEventListener("click", () => {
  const v = flashDeck[flashIndex]; if(!v) return;
  FAV.toggle(v.thai); updFavBtn(); renderCategoryBar();
});
let _swiped = false;
document.getElementById("flashcard").addEventListener("click", e => {
  if(_swiped){ _swiped = false; return; }
  if(!document.getElementById("flashWrap").classList.contains("focus")){ if(e.target.closest && e.target.closest("button")) return; flashFocus(true); return; }
  flipCard(e);
});
// 點字卡 → 卡片與按鈕移到畫面中央、背景變暗；點背景、✕ 或按 Esc 回到原位
function flashFocus(on){
  const w = document.getElementById("flashWrap");
  if(w.classList.contains("focus") === on) return;
  w.classList.toggle("focus", on);
  document.body.style.overflow = on ? "hidden" : "";
}
document.getElementById("flashClose").onclick = () => flashFocus(false);
document.getElementById("flashWrap").addEventListener("click", e => { if(e.target === e.currentTarget) flashFocus(false); });
let _flipBusy = false;
function flipCard(e){
  const card = document.getElementById("flashcard");
  const inner = card.querySelector(".flashcard-inner");
  const byBtn = !!(e && e.target && e.target.closest && e.target.closest("button"));
  const apply = () => {
    card.classList.toggle("flipped");
    // 翻到背面（看意思）時，順便再唸一次單字
    if(card.classList.contains("flipped") && flashDeck.length && !byBtn) speak(flashDeck[flashIndex].thai);
  };
  const still = !inner.animate || (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);
  if(still){ apply(); return; }
  if(_flipBusy) return;
  _flipBusy = true;
  // 繞著中線轉 180°：前半段轉到側面（看不到卡片）時換面，後半段從另一側轉回來；兩面高度不同時，高度同步平滑變化
  const dir = card.classList.contains("flipped") ? 1 : -1;
  const P = "perspective(1400px) ";
  const h0 = card.offsetHeight;
  card.style.setProperty("--fh", h0 + "px");
  inner.style.willChange = "transform";
  const faceH = () => { const f = card.querySelector(card.classList.contains("flipped") ? ".flash-back" : ".flash-front"); return Math.max(f ? f.offsetHeight : h0, 0); };
  const finish = () => { card.style.removeProperty("--fh"); card.classList.remove("flipping"); inner.style.willChange = ""; _flipBusy = false; };
  card.classList.add("flipping");
  let a1;
  try{
    a1 = inner.animate([
      {transform:P + "rotateY(0deg) scale(1)"},
      {transform:P + "rotateY(" + (dir * 90) + "deg) scale(.97)"}
    ], {duration:170, easing:"cubic-bezier(.5,0,.9,.55)", fill:"forwards"});
  }catch(_){ apply(); finish(); return; }
  a1.onfinish = () => {
    apply();
    const h1 = faceH();
    card.style.setProperty("--fh", h1 + "px");
    const a2 = inner.animate([
      {transform:P + "rotateY(" + (-dir * 90) + "deg) scale(.97)"},
      {transform:P + "rotateY(0deg) scale(1)"}
    ], {duration:260, easing:"cubic-bezier(.1,.6,.2,1)"});
    a1.cancel();
    a2.onfinish = a2.oncancel = finish;
  };
}

document.getElementById("nextBtn").onclick = flashNext;
function flashNext(){
  AUTO.stop();
  if(flashDeck.length === 0) return;
  flashIndex = (flashIndex + 1) % flashDeck.length;
  renderFlashcard(); pageAnim(document.getElementById("flashcard"), 1);
  speak(flashDeck[flashIndex].thai);   // 換到下一張時自動唸新的單字
}
document.getElementById("prevBtn").onclick = flashPrev;
function flashPrev(){
  AUTO.stop();
  if(flashDeck.length === 0) return;
  flashIndex = (flashIndex - 1 + flashDeck.length) % flashDeck.length;
  renderFlashcard(); pageAnim(document.getElementById("flashcard"), -1);
  speak(flashDeck[flashIndex].thai);
}
document.getElementById("shuffleBtn").onclick = () => {
  AUTO.stop();
  flashDeck = shuffle(flashDeck);
  flashIndex = 0;
  renderFlashcard();
};
document.getElementById("speakFlashBtn").innerHTML = ART.ui("speaker", "ico");
document.getElementById("speakFlashBtn").onclick = (e) => {
  e.stopPropagation();
  if(flashDeck.length === 0) return;
  speak(flashDeck[flashIndex].thai);
};
document.getElementById("speakFlashExBtn").innerHTML = ART.ui("speaker", "ico");
document.getElementById("speakFlashExBtn").onclick = (e) => {
  e.stopPropagation();
  if(flashDeck.length === 0) return;
  speak(exTh(flashDeck[flashIndex].ex));
};

/* ---- 自動播放：把目前分類的單字一個一個唸出來，紅框跟著移動（單字表、字卡都能用） ---- */
const AUTO = (function(){
  let tok = 0, on = false;
  let prog = "";
  let paused = null, cur = null;   // paused：被別的音檔打斷時記住播到哪；cur：目前這一步的「重新播這一步」函式
  // 自動播放時讓螢幕保持亮著（Screen Wake Lock）；停止、離開頁面就放開
  let _wl = null, _wlBusy = false;
  const wake = async want => {
    try{
      if(want){ if(!_wl && !_wlBusy && navigator.wakeLock){ _wlBusy = true; try{ const l = await navigator.wakeLock.request("screen"); l.addEventListener("release", () => { if(_wl === l) _wl = null; }); _wl = l; if(!on){ _wl = null; await l.release(); } } finally { _wlBusy = false; } } }
      else if(_wl){ const w = _wl; _wl = null; await w.release(); }
    }catch(e){ _wl = null; }
  };
  const sync0 = () => document.querySelectorAll(".auto-btn").forEach(b => { b.classList.toggle("on", on); b.classList.toggle("paused", !!paused && !on); b.textContent = on ? "■ 停止播放" + (prog ? "（" + prog + "）" : "") : paused ? "▶ 繼續播放" + (prog ? "（" + prog + "）" : "") : "▶ 自動播放"; });
  const sync = () => { sync0(); wake(on); };
  const opened = new Set();
  function clear(){ document.querySelectorAll(".auto-hl").forEach(e => e.classList.remove("auto-hl")); opened.forEach(ex => ex.classList.remove("show")); opened.clear(); }
  function stop(){ tok++; on = false; prog = ""; ctx = null; paused = null; cur = null; clear(); sync(); }
  // 自動播放時，如果使用者另外點了別的音檔（單字喇叭、例句、短文單字…）：不要整個停掉，改成「暫停播放」，
  // 記住播到哪一步；按「繼續播放」會從被打斷的那一步重新唸起，接著往下播
  function pause(){
    if(!on || !cur) return;
    tok++; on = false; ctx = null; paused = {fn: cur}; cur = null; sync();
  }
  function resume(){ const p = paused; paused = null; if(p) p.fn(); }
  // 播一句並等它「真的播完」才回呼。某個音檔載入失敗／被瀏覽器擋下時：先換一個新的 Audio 重試一次，
  // 還是不行就改用內建語音，再不行才依字數等一小段時間，不會連續快速跳過後面的句子。
  function speakWait(text, done, alive){
    if(MUTED){ setTimeout(done, 1300); return; }
    const src = audioFor(text);
    const waitMs = Math.max(1600, String(text).length * 110);
    const fallback = () => {
      if(!alive()) return;
      try{ if(_audioEl) _audioEl.pause(); }catch(e){}
      try{ ttsSpeak(text); }catch(e){}
      setTimeout(done, waitMs);
    };
    if(!src){ fallback(); return; }
    const attempt = n => {
      if(!alive()) return;
      try{ if(_audioEl) _audioEl.pause(); }catch(e){}
      let a;
      a = _audioOf(src, n > 0);
      try{ a.currentTime = 0; }catch(e){}
      try{ a.preservesPitch = a.webkitPreservesPitch = a.mozPreservesPitch = true; a.playbackRate = curRate(); }catch(e){}
      _audioEl = a;
      let settled = false, started = false;
      const bad = () => { if(settled) return; settled = true; clearTimeout(wd); clearTimeout(cap); if(!alive()) return; n < 1 ? attempt(n + 1) : fallback(); };
      const good = () => { if(settled) return; settled = true; clearTimeout(wd); clearTimeout(cap); done(); };
      a.onplaying = () => { started = true; clearTimeout(wd); };
      a.onended = good; a.onerror = bad;
      const wd = setTimeout(() => { if(!started) bad(); }, 6000);      // 6 秒內沒開始播＝卡住或被擋
      const cap = setTimeout(() => { if(!settled) good(); }, 40000);   // 保險：最久等 40 秒
      let pr; try{ pr = a.play(); }catch(e){ bad(); return; }
      if(pr && pr.catch) pr.catch(err => { if(err && err.name === "AbortError") return; bad(); });
    };
    attempt(0);
  }
  function speakThen(text, cb, my){
    let fin = false;
    const finish = () => { if(fin) return; fin = true; setTimeout(() => { if(tok === my) cb(); }, 600); };
    speakWait(text, finish, () => tok === my);
  }
  // 單字表、短文單字表：播放中可以自由上下滑，點哪一個字就從那裡接著播
  let ctx = null, lastUser = 0;
  const touch = () => { lastUser = Date.now(); };
  ["wheel", "touchmove", "touchstart", "pointerdown"].forEach(ev => window.addEventListener(ev, touch, {passive:true, capture:true}));
  const idle = () => Date.now() - lastUser > 3500;   // 剛剛有手動滑動／點擊就先不要自動捲動，免得和手打架
  function runList(rows, textOf, rowSel, i0, showProg, exOf){
    if(!rows.length) return;
    const my = ++tok; on = true; ctx = {rows, rowSel, go: i => runList(rows, textOf, rowSel, i, showProg, exOf)}; sync();
    const step = i => { clear(); if(tok !== my) return;
      if(i >= rows.length || !rows[i].isConnected){ stop(); return; }
      if(showProg){ prog = (i + 1) + "/" + rows.length; sync(); }
      cur = () => runList(rows, textOf, rowSel, i, showProg, exOf);
      const r = rows[i]; r.classList.add("auto-hl"); if(idle() || i === i0) r.scrollIntoView({block:"center", behavior:"smooth"});
      const exT = AUTOEX && exOf ? exOf(r) : "";
      if(exT){ const ex = r.querySelector(".example"); if(ex && !ex.classList.contains("show")){ ex.classList.add("show"); opened.add(ex); } }
      speakThen(textOf(r), () => { if(exT) speakThen(exT, () => step(i + 1), my); else step(i + 1); }, my); };
    step(i0 || 0);
  }
  function runRef(){ if(window._refAll) _refAll(); runList([...document.querySelectorAll("#referenceView .word-card")], c => c.dataset.th, ".word-card", 0, false, c => c._ex ? exTh(c._ex) : ""); }
  function runFlash(){
    if(!flashDeck.length) return;
    const my = ++tok; on = true; sync();
    const step = i => { if(tok !== my) return; if(i >= flashDeck.length){ stop(); return; }
      flashIndex = i; cur = () => runFlash(); renderFlashcard(); const el = document.getElementById("flashcard"); pageAnim(el, 1); el.classList.add("auto-hl");
      const v = flashDeck[i], fin = () => { el.classList.remove("auto-hl"); step(i + 1); };
      speakThen(v.thai, () => { if(AUTOEX && v.ex){ el.classList.add("flipped"); speakThen(exTh(v.ex), fin, my); } else fin(); }, my); };
    step(flashIndex);
  }
  function runPhr(i0){   // 句型：把每個句型的所有替換組合、再加上對話，依序全部唸一遍；播放中點哪一句就從那裡接著播
    const steps = PHR.autoSteps(); if(!steps.length) return;
    const my = ++tok; on = true; prog = "1/" + steps.length; sync();
    ctx = {rows: steps, allow: ".ph-slot, .ph-say", go: i => runPhr(i),
      find: t => { const ln = t.closest(".ph-line"); if(ln) return steps.findIndex(x => x.el === ln);
        const sl = t.closest(".ph-slot"), card = t.closest(".ph-pat"); if(!card) return -1; const key = card.dataset.key;
        const want = sl ? +sl.dataset.i : PHR.pickOf(key); return steps.findIndex(x => x.key === key && x.si === (want || 0)); }};
    const step = i => { clear(); if(tok !== my) return;
      if(i >= steps.length){ stop(); return; }
      prog = (i + 1) + "/" + steps.length; sync(); cur = () => runPhr(i);
      const el = steps[i].go(); if(!el || !el.isConnected){ stop(); return; }
      el.classList.add("auto-hl"); if(idle() || i === i0) el.scrollIntoView({block:"center", behavior:"smooth"});
      speakThen(steps[i].text, () => step(i + 1), my); };
    step(i0 || 0);
  }
  function runRdWords(){   // 短文的單字表：一個字一個字依序唸
    runList([...document.querySelectorAll("#rdBody .rd-wr")], r => { const b = r.querySelector(".rd-say[data-say]"); return b ? b.dataset.say : r.querySelector("b").textContent; }, ".rd-wr", 0, true);
  }
  function runRdText(){   // 短文閱讀：標題＋一句一句唸；播放中點哪一句就從那裡接著播
    runList([...document.querySelectorAll("#rdBody .rd-title, #rdBody .rd-sent")], r => r.dataset.th, ".rd-title, .rd-sent", 0, true);
  }
  function toggle(){ if(on){ stop(); return; }
    if(paused){ resume(); return; }
    if(document.getElementById("readView").style.display === "block" && document.querySelector("#rdBody .rd-wr")) runRdWords();
    else if(document.getElementById("readView").style.display === "block" && document.querySelector("#rdBody .rd-text")) runRdText();
    else if(document.getElementById("phraseView").style.display === "block") runPhr();
    else if(currentMode === "flashcards") runFlash(); else runRef(); }
  // 離開頁面（切到別的 App／分頁、鎖屏）時，瀏覽器會暫停音訊，回來後計時器還在跑但音檔出不來：所以一離開就停止自動播放，回來按一下再開始
  const leave = () => { if(on){ stop(); try{ if(_audioEl) _audioEl.pause(); }catch(e){} } };
  document.addEventListener("visibilitychange", () => { if(document.hidden) leave(); });
  window.addEventListener("pagehide", leave);
  document.addEventListener("click", e => { if(on && e.target.closest("#viewTabs button")) leave(); }, true);   // 切到別的分頁（地圖、測驗…）也停止
  document.addEventListener("click", e => {   // 播放中點某個字／某一句：從那裡重新開始接著播
    if(!on || !ctx) return; const t = e.target; if(!t.closest || t.closest(".auto-btn")) return;
    if(t.closest(".rd-tok, #rdPop, .rd-pop")){ pause(); try{ if(_audioEl) _audioEl.pause(); }catch(x){} return; }   // 點到短文裡的單字：暫停自動播放（可按「繼續播放」接著播），照原本的方式唸單字並顯示意思
    let i = -1;
    if(ctx.find) i = ctx.find(t); else { const row = ctx.rowSel && t.closest(ctx.rowSel); if(row) i = ctx.rows.indexOf(row); }
    if(i < 0) return;
    if(t.closest("button, a, input, select, textarea") && !t.closest(ctx.allow || ".rd-say")) return;   // 卡片裡的其他按鈕照原本功能
    e.stopPropagation(); e.preventDefault(); ctx.go(i);
  }, true);
  return {stop, toggle, pause};
})();
document.addEventListener("click", e => { if(e.target.closest && e.target.closest(".auto-btn")){ e.stopPropagation(); AUTO.toggle(); } }, true);
["refBtn","flashBtn","mapBtn","travelBtn","phraseBtn","alphaBtn","regionBtn","readBtn","culBtn"].forEach(id => document.getElementById(id).addEventListener("click", () => AUTO.stop()));
function refCurrentWord(){   // 單字表目前看的單字：最後點過的卡片，否則是畫面最上面那張
  const cards = [...document.querySelectorAll("#referenceView .word-card")];
  if(window._refLast && cards.some(c => c.dataset.th === window._refLast)) return window._refLast;
  const c = cards.find(c => c.getBoundingClientRect().bottom > 110);
  return c ? c.dataset.th : null;
}
document.getElementById("referenceView").addEventListener("click", e => { const c = e.target.closest(".word-card"); if(c) window._refLast = c.dataset.th; });
document.getElementById("refBtn").onclick = () => {
  const prev = currentMode, w = prev === "flashcards" && flashDeck[flashIndex] ? flashDeck[flashIndex].thai : null;
  currentMode = "reference";
  document.getElementById("refBtn").classList.add("active");
  document.getElementById("flashBtn").classList.remove("active");
  document.getElementById("referenceView").style.display = "block";
  document.getElementById("flashcardView").style.display = "none";
  document.getElementById("mapView").style.display = "none";
  document.getElementById("mapBtn").classList.remove("active");
  setChrome(true);
  renderCategoryBar();
  renderReference();
  if(w){ window._refLast = w; if(window._refShow) _refShow(w); const el = [...document.querySelectorAll("#referenceView .word-card")].find(c => c.dataset.th === w);
    if(el){ el.scrollIntoView({block:"center"}); } }
};
document.getElementById("flashBtn").onclick = () => {
  const prev = currentMode, w = prev === "reference" ? refCurrentWord() : null;
  currentMode = "flashcards";
  document.getElementById("flashBtn").classList.add("active");
  document.getElementById("refBtn").classList.remove("active");
  document.getElementById("referenceView").style.display = "none";
  document.getElementById("flashcardView").style.display = "block";
  document.getElementById("mapView").style.display = "none";
  document.getElementById("mapBtn").classList.remove("active");
  setChrome(true);
  renderCategoryBar();
  startFlashcards();
  if(w){ const k = flashDeck.findIndex(x => x.thai === w); if(k > 0){ flashIndex = k; renderFlashcard(); } }
};

// 手機：在字卡上左右滑動切換；電腦：空白鍵／Enter 翻面、左右方向鍵切換
(function(){
  const card = document.getElementById("flashcard");
  let tx = 0, ty = 0;
  card.addEventListener("touchstart", e => { const t = e.touches[0]; tx = t.clientX; ty = t.clientY; _swiped = false; }, {passive:true});
  card.addEventListener("touchend", e => {
    const t = e.changedTouches[0], dx = t.clientX - tx, dy = t.clientY - ty;
    if(Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5){ _swiped = true; dx < 0 ? flashNext() : flashPrev(); }
  }, {passive:true});
  document.addEventListener("keydown", e => {
    if(e.key === "Escape" && document.getElementById("flashWrap").classList.contains("focus")){ flashFocus(false); return; }
    if(currentMode !== "flashcards" || e.metaKey || e.ctrlKey || e.altKey) return;
    const tg = e.target, tag = tg && tg.tagName;
    if(tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || (tg && tg.isContentEditable)) return;
    if(e.key === "ArrowRight"){ e.preventDefault(); flashNext(); }
    else if(e.key === "ArrowLeft"){ e.preventDefault(); flashPrev(); }
    else if(e.key === " " || e.key === "Spacebar" || e.key === "Enter"){
      // 字卡區自己的按鈕（上一張、下一張…）照原本的方式動作；其他地方剛點過的按鈕（分類、上方分頁）不要被空白鍵再按一次
      if(tag === "BUTTON" && tg.closest("#flashcardView")) return;
      if(tag === "BUTTON") tg.blur();
      e.preventDefault(); flipCard(null);
    }
  });
})();

// 句型頁也使用最上方的搜尋欄（跟搜尋單字一樣）；各自記住自己的搜尋文字
let _topMode = "";
function refreshTopSearch(){
  const vis = id => document.getElementById(id).style.display === "block";
  const mode = vis("phraseView") ? "phr" : vis("regionView") ? "reg" : "";
  if(mode === "" && _topMode === "" && currentMode !== "reference" && currentMode !== "flashcards") return;   // 地圖、景點、字母、短文：搜尋欄只當全站搜尋用，不動它的內容
  const inp = document.getElementById("searchInput"), box = document.querySelector(".search");
  if(mode === _topMode){ if(mode) box.style.visibility = "visible"; return; }
  _topMode = mode;
  if(mode === "phr"){ inp.value = PHR.getQuery(); box.style.visibility = "visible"; }
  else if(mode === "reg"){ inp.value = REG.getQuery(); box.style.visibility = "visible"; }
  else { inp.value = currentSearch; }
}
document.getElementById("viewTabs").addEventListener("click", () => setTimeout(refreshTopSearch, 0));
document.getElementById("searchInput").addEventListener("input", (e) => {
  if(_topMode === "phr"){ PHR.setQuery(e.target.value); return; }
  if(_topMode === "reg"){ REG.setQuery(e.target.value); return; }
  // 單字表／字卡：打字時只在搜尋欄下方列出符合的單字，不會直接篩選或跳到字卡；點選結果才跳到單字表。清空搜尋欄時恢復完整列表。
  if(!e.target.value && currentSearch){
    currentSearch = "";
    if(currentMode === "reference") renderReference(); else if(currentMode === "flashcards") startFlashcards();
  }
});


(function(){
  const inp = document.getElementById("searchInput"), x = document.getElementById("searchClear"); if(!inp || !x) return;
  const sync = () => { x.hidden = !inp.value; };
  inp.addEventListener("input", sync);
  x.addEventListener("click", () => { inp.value = ""; inp.dispatchEvent(new Event("input", {bubbles:true})); sync(); inp.focus(); });
  setInterval(sync, 400);   // 其他地方（切換分頁）改了搜尋欄內容時也同步
})();


(function(){
  var b = document.getElementById("toTop"); if(!b) return;
  b.addEventListener("click", function(){ try{ window.scrollTo({top:0, behavior: window.scrollY > 4000 ? "auto" : "smooth"}); }catch(e){ window.scrollTo(0, 0); } });
})();

// ================= BTS / MRT MAP (schematic) =================
