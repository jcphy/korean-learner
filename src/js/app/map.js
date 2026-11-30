const MAP = (function(){
  const COLORS = {sukhumvit:"#6cb33f", silom:"#00704a", blue:"#1e56a0", arl:"#d6001c"};
  const LINE_NAMES = {sukhumvit:"BTS Sukhumvit Line", silom:"BTS Silom Line", blue:"MRT Blue Line", arl:"Airport Rail Link"};
  const nodes = {};   // key -> node
  const labelsOrder = [];
  const paths = [];
  const links = [];

  function node(key, en, th, x, y, line, pos, extra){
    if(nodes[key]){
      if(!nodes[key].lines.includes(line)) nodes[key].lines.push(line);
      if(extra && extra.label) nodes[key].labelOverride = extra;
      return nodes[key];
    }
    nodes[key] = Object.assign({key, en, th, x, y, lines:[line], pos}, extra||{});
    return nodes[key];
  }

  // ---- BTS Sukhumvit: north -> Siam
  const north = [
    ["khukhot","Khu Khot","คูคต"],["yaekkpa","Yaek Kor Por Aor","แยก คปอ."],
    ["airforce","Royal Thai Air Force Museum","พิพิธภัณฑ์กองทัพอากาศ"],
    ["bhumibol","Bhumibol Adulyadej Hospital","โรงพยาบาลภูมิพลอดุลยเดช"],
    ["saphanmai","Saphan Mai","สะพานใหม่"],["saiyut","Sai Yut","สายหยุด"],
    ["pyt59","Phahon Yothin 59","พหลโยธิน 59"],["wpsm","Wat Phra Sri Mahathat","วัดพระศรีมหาธาตุ"],
    ["inf11","11th Infantry Regiment","กรมทหารราบที่ 11"],["bangbua","Bang Bua","บางบัว"],
    ["forest","Royal Forest Department","กรมป่าไม้"],["kasetsart","Kasetsart University","มหาวิทยาลัยเกษตรศาสตร์"],
    ["senanikhom","Sena Nikhom","เสนานิคม"],["ratchayothin","Ratchayothin","รัชโยธิน"],
    ["pyt24","Phahon Yothin 24","พหลโยธิน 24"],["hylp","Ha Yaek Lat Phrao","ห้าแยกลาดพร้าว"],
    ["mochit","Mo Chit","หมอชิต"],["saphankhwai","Saphan Khwai","สะพานควาย"],
    ["senaruam","Sena Ruam","เสนาร่วม"],["ari","Ari","อารีย์"],["sanampao","Sanam Pao","สนามเป้า"],
    ["victory","Victory Monument","อนุสาวรีย์ชัยสมรภูมิ"],["phayathai","Phaya Thai","พญาไท"],
    ["ratchathewi","Ratchathewi","ราชเทวี"],["siam","Siam","สยาม"]
  ];
  const TRUNK_X = 520, TOP_Y = 60, SIAM_Y = 700;
  north.forEach((s,i)=>{
    const y = TOP_Y + i*(SIAM_Y-TOP_Y)/(north.length-1);
    node(s[0], s[1], s[2], TRUNK_X, y, "sukhumvit", "left");
  });
  const east = [
    ["chitlom","Chit Lom","ชิดลม"],["phloenchit","Phloen Chit","เพลินจิต"],["nana","Nana","นานา"],
    ["asok","Asok","อโศก"],["phromphong","Phrom Phong","พร้อมพงษ์"],["thonglo","Thong Lo","ทองหล่อ"],
    ["ekkamai","Ekkamai","เอกมัย"],["phrakhanong","Phra Khanong","พระโขนง"],["onnut","On Nut","อ่อนนุช"],
    ["bangchak","Bang Chak","บางจาก"],["punnawithi","Punnawithi","ปุณณวิถี"],["udomsuk","Udom Suk","อุดมสุข"],
    ["bangna","Bang Na","บางนา"],["bearing","Bearing","แบริ่ง"],["samrong","Samrong","สำโรง"],
    ["puchao","Pu Chao","ปู่เจ้า"],["changerawan","Chang Erawan","ช้างเอราวัณ"],
    ["navalacademy","Royal Thai Naval Academy","โรงเรียนนายเรือ"],["paknam","Pak Nam","ปากน้ำ"],
    ["srinagarindra","Srinagarindra","ศรีนครินทร์"],["phraeksa","Phraek Sa","แพรกษา"],
    ["sailuat","Sai Luat","สายลวด"],["kheha","Kheha","เคหะฯ"]
  ];
  east.forEach((s,i)=> node(s[0], s[1], s[2], TRUNK_X + 52*(i+1), SIAM_Y, "sukhumvit", "up"));
  paths.push({line:"sukhumvit", d:`M${TRUNK_X},${TOP_Y} L${TRUNK_X},${SIAM_Y} L${TRUNK_X+52*east.length},${SIAM_Y}`});

  // ---- BTS Silom
  node("nationalstadium","National Stadium","สนามกีฬาแห่งชาติ",460,SIAM_Y,"silom","below-left");
  nodes.siam.lines.push("silom");
  const silomN = [["ratchadamri","Ratchadamri","ราชดำริ"],["saladaeng","Sala Daeng","ศาลาแดง"],
    ["chongnonsi","Chong Nonsi","ช่องนนทรี"],["saintlouis","Saint Louis","เซนต์หลุยส์"],
    ["surasak","Surasak","สุรศักดิ์"],["saphantaksin","Saphan Taksin","สะพานตากสิน"]];
  silomN.forEach((s,i)=> node(s[0], s[1], s[2], TRUNK_X, 744+44*i, "silom", "left"));
  const silomW = [["krungthonburi","Krung Thon Buri","กรุงธนบุรี"],["wongwianyai","Wongwian Yai","วงเวียนใหญ่"],
    ["phonimit","Pho Nimit","โพธิ์นิมิตร"],["talatphlu","Talat Phlu","ตลาดพลู"],
    ["wutthakat","Wutthakat","วุฒากาศ"],["bangwa","Bang Wa","บางหว้า"]];
  silomW.forEach((s,i)=> node(s[0], s[1], s[2], 420-70*i, 1010, "silom", "down"));
  paths.push({line:"silom", d:`M460,${SIAM_Y} L${TRUNK_X},${SIAM_Y} L${TRUNK_X},964 L480,1010 L70,1010`});

  // ---- MRT Blue
  const COLX = 70, BL_Y = 810, RX = 745;
  // west column (Tha Phra up to Bang Sue)
  const col = [["charan13","Charan 13","จรัญฯ 13"],["faichai","Fai Chai","ไฟฉาย"],["bangkhunnon","Bang Khun Non","บางขุนนนท์"],
    ["bangyikhan","Bang Yi Khan","บางยี่ขัน"],["sirindhorn","Sirindhorn","สิรินธร"],["bangphlat","Bang Phlat","บางพลัด"],
    ["bango","Bang O","บางอ้อ"],["bangpho","Bang Pho","บางโพ"],["taopoon","Tao Poon","เตาปูน"],["bangsue","Bang Sue","บางซื่อ"]];
  node("thaphra","Tha Phra","ท่าพระ",COLX,BL_Y,"blue","left");
  col.forEach((s,i)=> node(s[0], s[1], s[2], COLX, BL_Y-60*(i+1), "blue", "left"));
  // south branch from Bang Wa
  const south = [["phetkasem48","Phetkasem 48","เพชรเกษม 48"],["phasicharoen","Phasi Charoen","ภาษีเจริญ"],
    ["bangkhae","Bang Khae","บางแค"],["laksong","Lak Song","หลักสอง"]];
  node("bangwa","Bang Wa","บางหว้า",COLX,1010,"blue","left");
  node("bangphai","Bang Phai","บางไผ่",COLX,910,"blue","left");
  south.forEach((s,i)=> node(s[0], s[1], s[2], COLX, 1070+60*i, "blue", "left"));
  // west run (Tha Phra -> east)
  const run = [["itsaraphap","Itsaraphap","อิสรภาพ"],["sanamchai","Sanam Chai","สนามไชย"],["samyot","Sam Yot","สามยอด"],
    ["watmangkon","Wat Mangkon","วัดมังกร"],["hualamphong","Hua Lamphong","หัวลำโพง"],["samyan","Sam Yan","สามย่าน"]];
  run.forEach((s,i)=> node(s[0], s[1], s[2], 120+55*i, BL_Y, "blue", "up"));
  node("silommrt","Silom","สีลม",590,BL_Y,"blue","down");
  node("lumphini","Lumphini","ลุมพินี",650,BL_Y,"blue","down");
  node("khlongtoei","Khlong Toei","คลองเตย",710,BL_Y,"blue","down");
  node("qsncc","Queen Sirikit National Convention Centre","ศูนย์การประชุมแห่งชาติสิริกิติ์",RX,780,"blue","right",{short:"Queen Sirikit Nat'l Convention Centre"});
  node("sukhumvitmrt","Sukhumvit","สุขุมวิท",RX,740,"blue","right");
  // north vertical (Kamphaeng Phet ... Phetchaburi)
  const vert = [["kamphaengphet","Kamphaeng Phet","กำแพงเพชร"],["chatuchak","Chatuchak Park","สวนจตุจักร"],
    ["pyt","Phahon Yothin","พหลโยธิน"],["latphrao","Lat Phrao","ลาดพร้าว"],["ratchadaphisek","Ratchadaphisek","รัชดาภิเษก"],
    ["sutthisan","Sutthisan","สุทธิสาร"],["huaikhwang","Huai Khwang","ห้วยขวาง"],
    ["tcc","Thailand Cultural Centre","ศูนย์วัฒนธรรมแห่งประเทศไทย"],["phraram9","Phra Ram 9","พระราม 9"]];
  vert.forEach((s,i)=> node(s[0], s[1], s[2], RX, 90+48*i, "blue", "right"));
  node("phetchaburi","Phetchaburi","เพชรบุรี",RX,522,"blue","left");
  paths.push({line:"blue", d:`M${COLX},${BL_Y} L${COLX},30 L${RX},30 L${RX},${BL_Y} L${COLX},${BL_Y}`});
  paths.push({line:"blue", d:`M${COLX},${BL_Y} L${COLX},1250`});

  // ---- Airport Rail Link
  node("phayathai","Phaya Thai","พญาไท",TRUNK_X,north[22]?SIAM_Y-2*(SIAM_Y-TOP_Y)/24:647,"arl","left");
  const arl = [["ratchaprarop","Ratchaprarop","ราชปรารภ",690],["makkasan","Makkasan","มักกะสัน",745],
    ["ramkhamhaeng","Ramkhamhaeng","รามคำแหง",850],["huamak","Hua Mak","หัวหมาก",950],
    ["banthapchang","Ban Thap Chang","บ้านทับช้าง",1050],["latkrabang","Lat Krabang","ลาดกระบัง",1150],
    ["suvarnabhumi","Suvarnabhumi Airport","สุวรรณภูมิ",1250]];
  arl.forEach(s=>{
    if(s[0]==="makkasan"){ nodes.phetchaburi.lines.push("arl"); nodes.phetchaburi.alias="Makkasan"; nodes.phetchaburi.aliasTh="มักกะสัน"; }
    else node(s[0], s[1], s[2], s[3], 522, "arl", "up");
  });
  const py = nodes.phayathai.y;
  paths.push({line:"arl", d:`M${TRUNK_X},${py} L${TRUNK_X+125},${py-125} L1250,522`});

  nodes.asok.pos="left-below"; nodes.siam.pos="above-left"; nodes.bangwa.pos="left"; nodes.phetchaburi.pos="left-below";
  // interchange links (walkways)
  links.push(["mochit","chatuchak"],["hylp","pyt"],["asok","sukhumvitmrt"],["saladaeng","silommrt"]);

  // 把整張圖的間距拉長，讓每個站名都放得下（字的大小不變）
  const SC = 1.45;
  Object.values(nodes).forEach(n => { n.x = Math.round(n.x * SC); n.y = Math.round(n.y * SC); });
  paths.forEach(p => { p.d = p.d.replace(/(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/g, (m, a, b) => Math.round(a * SC) + "," + Math.round(b * SC)); });

  // ---- notes for the info panel
  const NOTES = {
    siam:"BTS Sukhumvit Line 與 Silom Line 的轉乘站——全系統最繁忙的車站，位於主要購物商圈中心。",
    mochit:"步行連通道可前往 MRT Chatuchak Park 站（附近有恰圖恰週末市集）。",
    chatuchak:"步行連通道可前往 BTS Mo Chit 站。",
    hylp:"步行連通道可前往 MRT Phahon Yothin 站。",
    pyt:"步行連通道可前往 BTS Ha Yaek Lat Phrao 站。",
    asok:"與 MRT Sukhumvit 站轉乘。",
    sukhumvitmrt:"與 BTS Asok 站轉乘。",
    saladaeng:"與 MRT Silom 站轉乘。",
    silommrt:"與 BTS Sala Daeng 站轉乘。",
    phayathai:"BTS Sukhumvit Line 與 Airport Rail Link（往 Suvarnabhumi 機場）的轉乘站。",
    phetchaburi:"MRT Phetchaburi 站可轉乘 Airport Rail Link 的 Makkasan 站。",
    bangwa:"BTS Silom Line（終點站）與 MRT Blue Line 的轉乘站。",
    thaphra:"Blue Line 的自我轉乘站：在此形成環狀——一條支線往 Lak Song，另一條往北至 Tao Poon。",
    hualamphong:"緊鄰曼谷歷史悠久的鐵路總站。",
    suvarnabhumi:"終點站——Suvarnabhumi Airport。",
    kheha:"Sukhumvit Line 的終點站（東南端）。",
    khukhot:"Sukhumvit Line 的終點站（北端）。",
    laksong:"MRT Blue Line 的終點站（西端）。"
  };

  // ---- rendering
  let labelMode = "en";   // en | th | both
  let selected = null;
  function labelOf(n){
    const en = n.short || n.en;
    const base = labelMode==="en" ? en : labelMode==="th" ? n.th : en + "  " + n.th;
    return n.alias && labelMode!=="th" ? base + " / " + n.alias : base;
  }
  function isInterchange(n){ return n.lines.length>1; }
  function esc(s){ return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;"); }

  /* ---------- 自動排站名：每個站名試幾個方向，挑不會壓到其他站名、站點和路線的位置 ---------- */
  const _cv = document.createElement("canvas").getContext("2d");
  const FONT_STACK = "-apple-system,'Segoe UI',Helvetica,Arial,'PingFang TC','Microsoft JhengHei','Noto Sans Thai',sans-serif";
  const fsOf = n => (isInterchange(n) || links.some(l => l.includes(n.key))) ? 22 : 20;
  function geom(n, pos, w){
    const fs = fsOf(n);
    let tx = n.x, ty = n.y, anchor = "start", rot = 0, dy = 7;
    switch(pos){
      case "left":  tx = n.x-12; anchor = "end"; break;
      case "right": tx = n.x+12; break;
      case "up":    tx = n.x+3; ty = n.y-10; rot = -45; dy = 0; break;
      case "down":  tx = n.x+3; ty = n.y+12; rot = 45; dy = 6; break;
      case "vup":   tx = n.x+7; ty = n.y-12; rot = -90; dy = 0; break;
      case "vdown": tx = n.x-7; ty = n.y+12; rot = 90; dy = 0; break;
      case "below-left": tx = n.x-4; ty = n.y+20; anchor = "end"; break;
      case "left-below": tx = n.x-12; ty = n.y+16; anchor = "end"; break;
      case "above-left": tx = n.x-12; ty = n.y-14; anchor = "end"; break;
      case "above-right": tx = n.x+12; ty = n.y-14; break;
      case "below-right": tx = n.x+12; ty = n.y+20; break;
    }
    const x0 = anchor === "end" ? -w : 0, x1 = anchor === "end" ? 0 : w, y0 = -fs*0.85, y1 = fs*0.3;
    const a = rot * Math.PI / 180, c = Math.cos(a), sn = Math.sin(a);
    const poly = [[x0,y0],[x1,y0],[x1,y1],[x0,y1]].map(([lx,ly]) => { const px = lx, py = dy + ly; return [tx + px*c - py*sn, ty + px*sn + py*c]; });
    return {pos, tx, ty, anchor, rot, dy, poly};
  }
  function sat(A, B){
    for(const P of [A, B]) for(let i = 0; i < P.length; i++){
      const p = P[i], q = P[(i+1) % P.length], nx = q[1]-p[1], ny = p[0]-q[0];
      let aMin = 1e9, aMax = -1e9, bMin = 1e9, bMax = -1e9;
      A.forEach(v => { const d = v[0]*nx + v[1]*ny; aMin = Math.min(aMin, d); aMax = Math.max(aMax, d); });
      B.forEach(v => { const d = v[0]*nx + v[1]*ny; bMin = Math.min(bMin, d); bMax = Math.max(bMax, d); });
      if(aMax <= bMin || bMax <= aMin) return false;
    }
    return true;
  }
  function rectAround(x0, y0, x1, y1, hw){
    const dx = x1-x0, dy = y1-y0, L = Math.hypot(dx, dy) || 1, ux = dx/L, uy = dy/L, nx = -uy*hw, ny = ux*hw;
    return [[x0+nx,y0+ny],[x1+nx,y1+ny],[x1-nx,y1-ny],[x0-nx,y0-ny]];
  }
  let _placeCache = null, _placeMode = "", _unplaced = 0;
  function layoutLabels(){
    if(_placeCache && _placeMode === labelMode) return _placeCache;
    const obst = [];
    paths.forEach(p => { const pts = [...p.d.matchAll(/(-?[\d.]+),(-?[\d.]+)/g)].map(m => [+m[1], +m[2]]); for(let i = 0; i < pts.length-1; i++) obst.push(rectAround(pts[i][0], pts[i][1], pts[i+1][0], pts[i+1][1], 5)); });
    const circles = Object.values(nodes).map(n => ({k:n.key, poly:rectAround(n.x-9, n.y, n.x+9, n.y, 9)}));
    const placed = {}, boxes = [];
    const ALT = ["right","left","above-right","above-left","below-right","left-below","up","down","vup","vdown","below-left"];
    const all = Object.values(nodes);
    const order = all.filter(n => isInterchange(n) || links.some(l => l.includes(n.key))).concat(all.filter(n => !(isInterchange(n) || links.some(l => l.includes(n.key)))));
    _unplaced = 0;
    order.forEach(n => {
      const fs = fsOf(n), isI = fs === 22;
      _cv.font = `${isI ? 700 : 400} ${fs}px ${FONT_STACK}`;
      const w = _cv.measureText(labelOf(n)).width + 8;
      const cands = [n.pos || "right"].concat(ALT.filter(p => p !== n.pos));
      let best = null, bestCost = 1e9;
      for(const pos of cands){
        const g = geom(n, pos, w);
        let cost = 0;
        obst.forEach(o => { if(sat(g.poly, o)) cost += 2; });
        circles.forEach(c => { if(c.k !== n.key && sat(g.poly, c.poly)) cost += 3; });
        boxes.forEach(b => { if(sat(g.poly, b)) cost += 4; });
        cost += cands.indexOf(pos) * 0.01;
        if(cost < bestCost){ bestCost = cost; best = g; }
        if(cost < 0.5) break;
      }
      if(bestCost >= 1) _unplaced++;
      placed[n.key] = best; boxes.push(best.poly);
    });
    _placeCache = placed; _placeMode = labelMode;
    return placed;
  }

  function render(){
    const PL = layoutLabels();
    let s = "";
    paths.forEach(p=>{
      s += `<path d="${p.d}" fill="none" stroke="${COLORS[p.line]}" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/>`;
    });
    links.forEach(l=>{
      const a=nodes[l[0]], b=nodes[l[1]];
      s += `<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="#999" stroke-width="2" stroke-dasharray="4 4"/>`;
    });
    Object.values(nodes).forEach(n=>{
      const ic = isInterchange(n) || links.some(l=>l.includes(n.key));
      const r = ic ? 7 : 4.5;
      const fill = "#fff";
      const stroke = ic ? "#222" : COLORS[n.lines[0]];
      const sel = selected===n.key;
      const fs = ic ? 22 : 20;   // 字體放大一倍
      const fw = ic ? 700 : 400;
      const L = PL[n.key];
      const tx = L.tx, ty = L.ty, anchor = L.anchor, dy = L.dy, rot = L.rot ? `rotate(${L.rot} ${L.tx} ${L.ty})` : "";
      s += `<g class="stn" data-key="${n.key}" style="cursor:pointer">`;
      s += `<circle cx="${n.x}" cy="${n.y}" r="${r+(sel?3:0)}" fill="${sel?'#ffd54a':fill}" stroke="${stroke}" stroke-width="${ic?3:2.5}"/>`;
      s += `<text x="${tx}" y="${ty+dy}" text-anchor="${anchor}" font-size="${fs}" font-weight="${fw}" ${rot?`transform="${rot}"`:""} fill="#222" stroke="#faf7f2" stroke-width="5" paint-order="stroke" style="paint-order:stroke">${esc(labelOf(n))}</text>`;
      s += `</g>`;
    });
    return s;
  }

  function lineBadges(n){
    return n.lines.map(l=>`<span style="display:inline-block;padding:2px 8px;border-radius:10px;background:${COLORS[l]};color:#fff;font-size:12px;margin-right:4px">${LINE_NAMES[l]}</span>`).join("");
  }

  function showInfo(key, silent){
    selected = key;
    const n = nodes[key];
    const panel = document.getElementById("mapInfo");
    const note = NOTES[key] ? `<div class="note" style="margin-top:6px">${NOTES[key]}</div>` : "";
    panel.innerHTML = `
      <div style="font-size:28px;font-weight:700;display:flex;align-items:center;gap:8px;flex-wrap:wrap"><span>${n.th}</span><button class="map-say" id="mapSayName" aria-label="唸站名" title="唸站名">🔊</button>${n.aliasTh ? `<span style="font-size:20px;color:#7a6a58">/ ${n.aliasTh}</span><button class="map-say" id="mapSayAlias" aria-label="唸 ${n.aliasTh}" title="唸 ${n.aliasTh}">🔊</button>` : ""}</div>
      <div style="font-size:16px;color:#c0392b;margin:2px 0 6px">${n.en}${n.alias?` / ${n.alias} (${n.aliasTh})`:""}</div>
      <div>${lineBadges(n)}</div>
      ${note}
      <div class="example show" style="margin-top:10px;display:block">
        <div class="ex-thai map-line"><span>ไป${n.th}ยังไง</span><button class="map-say" id="mapSayAsk" aria-label="唸「怎麼去…？」" title="唸這句">🔊</button></div>
        <div class="ex-en">「怎麼去 ${n.en}？」</div>
        <div class="ex-thai map-line" style="margin-top:8px"><span>ลงที่สถานี${n.th}</span><button class="map-say" id="mapSayOff" aria-label="唸「在…站下車」" title="唸這句">🔊</button></div>
        <div class="ex-en">「在 ${n.en} 站下車。」</div>
      </div>`;
    document.getElementById("mapSayName").onclick = ()=> speak(n.th);
    if(n.aliasTh) document.getElementById("mapSayAlias").onclick = ()=> speak(n.aliasTh);
    document.getElementById("mapSayAsk").onclick = ()=> speak("ไป"+n.th+"ยังไง");
    document.getElementById("mapSayOff").onclick = ()=> speak("ลงที่สถานี"+n.th);
    if(!silent) speak(n.th);
    draw();
  }

  function draw(){
    const g = document.getElementById("mapG");
    g.innerHTML = render();
    g.querySelectorAll(".stn").forEach(el=>{
      el.addEventListener("click", ()=>{ if(!_moved) showInfo(el.dataset.key); });
      el.setAttribute("tabindex","0"); el.setAttribute("role","button"); el.setAttribute("aria-label", "車站 " + (el.textContent || "").trim());
      el.addEventListener("keydown", e=>{ if(e.key==="Enter"||e.key===" "){ e.preventDefault(); showInfo(el.dataset.key); } });
    });
    scheduleCull();
  }

  /* ---------- 縮放與平移（跟旅遊景點地圖同一套操作：拖曳、滾輪、雙指、＋－⤢、雙擊） ---------- */
  const WW = Math.round(2100 * SC), WH = Math.round(1330 * SC);
  let _moved = false, cw = 0, ch = 0, kFit = 1;
  const V = {k:1, tx:0, ty:0};
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const kMin = () => kFit, kMax = () => Math.max(kFit * 10, 1.6);   // 不能縮得比「填滿畫面」更小，看不到地圖外面
  // 縮小時標籤會互相蓋住：停下來之後，依重要性（轉乘站優先）把會重疊的標籤暫時隱藏，放大就會出現
  let _ct = 0;
  function scheduleCull(){ clearTimeout(_ct); _ct = setTimeout(cullLabels, 120); }
  function cullLabels(){   // 所有站名都顯示（不處理文字重疊）
    const g = document.getElementById("mapG"); if(!g) return;
    g.querySelectorAll(".stn text").forEach(t => { t.style.display = ""; });
  }
  let _raf = 0, _mt = 0;
  function apply(){
    if(_raf) return;
    _raf = requestAnimationFrame(() => {   // 同一個畫面只重畫一次；移動中先關掉文字描邊，比較順
      _raf = 0;
      const g = document.getElementById("mapV"), box = document.getElementById("mapScroll");
      if(!g) return;
      box.classList.add("moving"); clearTimeout(_mt); _mt = setTimeout(() => box.classList.remove("moving"), 140);
      g.setAttribute("transform", `translate(${V.tx.toFixed(2)} ${V.ty.toFixed(2)}) scale(${V.k.toFixed(4)})`);
      scheduleCull();
    });
  }
  function clampView(){ const w = WW*V.k, h = WH*V.k; V.tx = clamp(V.tx, Math.min(0, cw - w), Math.max(0, cw - w)); V.ty = clamp(V.ty, Math.min(0, ch - h), Math.max(0, ch - h)); }
  function fitNow(){ kFit = Math.max(cw/WW, ch/WH); V.k = kFit; V.tx = (cw - WW*kFit)/2; V.ty = (ch - WH*kFit)/2; apply(); }
  function zoomAt(sx, sy, f){
    const k2 = clamp(V.k * f, kMin(), kMax());
    V.tx = sx - (sx - V.tx) * k2 / V.k; V.ty = sy - (sy - V.ty) * k2 / V.k; V.k = k2; clampView(); apply();
  }
  let anim = 0;
  function zoomTo(f, sx, sy, dur){
    cancelAnimationFrame(anim);
    const k0 = V.k, k2 = clamp(V.k * f, kMin(), kMax()), px = (sx - V.tx)/k0, py = (sy - V.ty)/k0, t0 = performance.now(); dur = dur || 280;
    const step = now => { const t = Math.min(1, (now - t0)/dur), e = t < .5 ? 4*t*t*t : 1 - Math.pow(-2*t + 2, 3)/2, k = k0 * Math.pow(k2/k0, e);
      V.k = k; V.tx = sx - px*k; V.ty = sy - py*k; clampView(); apply(); if(t < 1) anim = requestAnimationFrame(step); };
    anim = requestAnimationFrame(step);
  }
  function measure(){
    const box = document.getElementById("mapScroll"), r = box.getBoundingClientRect();
    if(!r.width || !r.height) return;
    if(cw && ch){
      const cx = (cw/2 - V.tx)/V.k, cy = (ch/2 - V.ty)/V.k, wasFit = Math.abs(V.k - kFit) < 1e-6;
      cw = r.width; ch = r.height; kFit = Math.max(cw/WW, ch/WH);
      if(wasFit) fitNow(); else { V.tx = cw/2 - cx*V.k; V.ty = ch/2 - cy*V.k; clampView(); apply(); }
    } else { cw = r.width; ch = r.height; fitNow(); }
  }
  function bindView(){
    const box = document.getElementById("mapScroll"), svg = document.getElementById("mapSvg");
    const rel = e => { const r = box.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    const ptrs = new Map(); let drag = null, pinch = null;
    svg.addEventListener("pointerdown", e => {
      ptrs.set(e.pointerId, rel(e)); _moved = false; cancelAnimationFrame(anim);
      if(ptrs.size === 1){ const q = rel(e); drag = {x:q[0], y:q[1], tx:V.tx, ty:V.ty}; }
      if(ptrs.size === 2){ const [a, b] = [...ptrs.values()]; pinch = {d:Math.hypot(a[0]-b[0], a[1]-b[1]), k:V.k, mx:(a[0]+b[0])/2, my:(a[1]+b[1])/2, tx:V.tx, ty:V.ty}; _moved = true; }
    });
    svg.addEventListener("pointermove", e => {
      if(!ptrs.has(e.pointerId)) return;
      ptrs.set(e.pointerId, rel(e));
      if(pinch && ptrs.size >= 2){
        const [a, b] = [...ptrs.values()], d = Math.hypot(a[0]-b[0], a[1]-b[1]), mx = (a[0]+b[0])/2, my = (a[1]+b[1])/2;
        const k2 = clamp(pinch.k * d / pinch.d, kMin(), kMax()), px = (pinch.mx - pinch.tx)/pinch.k, py = (pinch.my - pinch.ty)/pinch.k;
        V.k = k2; V.tx = mx - px*k2; V.ty = my - py*k2; clampView(); apply(); return;
      }
      if(drag && ptrs.size === 1){
        const q = rel(e), dx = q[0] - drag.x, dy = q[1] - drag.y;
        if(!_moved && Math.hypot(dx, dy) > 4){ _moved = true; box.classList.add("dragging"); }
        if(_moved){ V.tx = drag.tx + dx; V.ty = drag.ty + dy; clampView(); apply(); }
      }
    });
    const end = e => { ptrs.delete(e.pointerId); if(ptrs.size < 2) pinch = null;
      if(ptrs.size === 1){ const q = [...ptrs.values()][0]; drag = {x:q[0], y:q[1], tx:V.tx, ty:V.ty}; _moved = true; }   // 兩指縮放放開一指後，以剩下的手指「當下位置」重新當拖曳起點，否則地圖會跳回舊位置
      if(ptrs.size === 0){ drag = null; box.classList.remove("dragging"); setTimeout(() => { _moved = false; }, 0); } };
    svg.addEventListener("pointerup", end); svg.addEventListener("pointercancel", end);
    let wz = null;   // 滾輪縮放：累積目標倍率，每一格畫面慢慢靠過去（不會一格一格跳）
    const wheelStep = () => {
      if(!wz) return;
      const cur = V.k, tgt = wz.k, k2 = Math.abs(tgt - cur) / tgt < 0.004 ? tgt : cur * Math.pow(tgt / cur, 0.28);
      zoomAt(wz.x, wz.y, k2 / cur);
      if(k2 !== tgt) wz.raf = requestAnimationFrame(wheelStep); else wz = null;
    };
    svg.addEventListener("wheel", e => {
      e.preventDefault(); cancelAnimationFrame(anim);
      const q = rel(e), dy = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaY, f = Math.exp(-dy * (e.ctrlKey ? 0.01 : 0.0018));
      if(wz){ cancelAnimationFrame(wz.raf); wz.k = clamp(wz.k * f, kMin(), kMax()); wz.x = q[0]; wz.y = q[1]; }
      else wz = {k:clamp(V.k * f, kMin(), kMax()), x:q[0], y:q[1], raf:0};
      wz.raf = requestAnimationFrame(wheelStep);
    }, {passive:false});
    svg.addEventListener("dblclick", e => { const q = rel(e); zoomTo(1.8, q[0], q[1], 300); });
    document.getElementById("mapZoomIn").onclick = () => zoomTo(1.6, cw/2, ch/2);
    document.getElementById("mapZoomOut").onclick = () => zoomTo(1/1.6, cw/2, ch/2);
    document.getElementById("mapFit").onclick = () => { cancelAnimationFrame(anim); fitNow(); };
    if(window.ResizeObserver) new ResizeObserver(measure).observe(box);
    window.addEventListener("resize", measure);
  }

  function init(){
    showInfo("phayathai", true);   // 預設先顯示 Phaya Thai 的字卡（不自動發音）
    document.querySelectorAll("#mapLabelMode button").forEach(b=>{
      b.onclick = ()=>{
        labelMode = b.dataset.mode;
        document.querySelectorAll("#mapLabelMode button").forEach(x=>x.classList.toggle("active", x===b));
        draw();
      };
    });
    bindView();
    measure();
  }
  return {init, nodes: () => Object.values(nodes), unplaced: () => { layoutLabels(); return _unplaced; }};
})();

function setChrome(show){
  document.getElementById("categoryBar").style.display = show ? "flex" : "none";
}
let mapReady = false;
document.getElementById("mapBtn").onclick = () => {
  currentMode = "map";
  ["refBtn","flashBtn"].forEach(id=>document.getElementById(id).classList.remove("active"));
  document.getElementById("mapBtn").classList.add("active");
  document.getElementById("referenceView").style.display = "none";
  document.getElementById("flashcardView").style.display = "none";
  document.getElementById("mapView").style.display = "block";
  setChrome(false);
  if(!mapReady){ MAP.init(); mapReady = true; }
};

// init
renderCategoryBar();
renderReference();
if('speechSynthesis' in window){
  window.speechSynthesis.onvoiceschanged = () => {};
}

