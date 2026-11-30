/* ===== 泰國文化・宗教・政治・歷史 ===== */
/* ===== 文化・歷史插圖（手繪風 SVG）===== */
const CULART = (function(){
const O="#3b2f2a", GOLD="#f2c14e", RED="#c0392b", SKIN="#f3c9a0", INK2="#6b5d50", MUT="#8a7f74";
const sk=(w=2)=>`stroke="${O}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const T=(x,y,t,s=12,fill=O,w=600,a="middle")=>`<text x="${x}" y="${y}" font-size="${s}" font-weight="${w}" fill="${fill}" text-anchor="${a}">${t}</text>`;
const ln=(d,c=O,w=1.6,extra="")=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
const lg=(id,stops,x2=0,y2=1)=>`<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${stops.map(([o,c])=>`<stop offset="${o}" stop-color="${c}"/>`).join("")}</linearGradient>`;
const DEFS=`<defs>
${lg("cSky",[[0,"#ffe3b8"],[1,"#fff8ea"]])}${lg("cDawn",[[0,"#ffc98a"],[.55,"#ffe6bd"],[1,"#fff6e2"]])}${lg("cNight",[[0,"#2b3a6a"],[1,"#5a6fa8"]])}
${lg("cGold",[[0,"#fff1b8"],[.45,"#f2c14e"],[1,"#c48f1a"]],1,0)}${lg("cStone",[[0,"#fffaf0"],[.55,"#f1e2c0"],[1,"#d8c196"]],1,0)}
${lg("cRoof",[[0,"#ee7c4a"],[1,"#b83a1c"]])}${lg("cRoofG",[[0,"#4fb58a"],[1,"#1f7a5c"]])}${lg("cWater",[[0,"#c4e9f7"],[1,"#6cb6dc"]])}
${lg("cGrass",[[0,"#a6d974"],[1,"#5da83c"]])}${lg("cGround",[[0,"#f3e6c6"],[1,"#e2cd9c"]])}${lg("cWood",[[0,"#d29a5e"],[1,"#9a6a38"]])}${lg("cWoodV",[[0,"#d29a5e"],[1,"#a4743f"]],1,0)}
${lg("cRobe",[[0,"#f7a03a"],[1,"#d9741a"]],1,0)}${lg("cMoon",[[0,"#fffbe0"],[1,"#fbe9a0"]])}
<radialGradient id="cGlow"><stop offset="0" stop-color="#fff6c8" stop-opacity=".95"/><stop offset="1" stop-color="#fff6c8" stop-opacity="0"/></radialGradient>
<clipPath id="cuClip"><rect x="1" y="1" width="358" height="198" rx="16"/></clipPath></defs>`;
const wrap=(inner,label,bg="url(#cSky)")=>`<svg viewBox="0 0 360 200" role="img" aria-label="${label}" font-family="inherit">${DEFS}<rect x="1" y="1" width="358" height="198" rx="16" fill="${bg}"/><g clip-path="url(#cuClip)">${inner}</g><rect x="1" y="1" width="358" height="198" rx="16" fill="none" stroke="#e9e0d4" stroke-width="2"/></svg>`;
const at=(x,y,inner,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${inner}</g>`;
const cloud=(x,y,s=1,o=.9)=>`<g transform="translate(${x} ${y}) scale(${s})" opacity="${o}"><ellipse cx="0" cy="0" rx="18" ry="7" fill="#fff"/><ellipse cx="-9" cy="-5" rx="9" ry="7" fill="#fff"/><ellipse cx="6" cy="-7" rx="11" ry="8" fill="#fff"/></g>`;
const hills=(y,c1="#cfe3b0",c2="#b6d594")=>`<path d="M0 ${y} Q40 ${y-26} 90 ${y-8} T180 ${y-14} T270 ${y-6} T360 ${y-22} V200 H0Z" fill="${c1}"/><path d="M0 ${y+8} Q60 ${y-10} 120 ${y+2} T250 ${y-2} T360 ${y+4} V200 H0Z" fill="${c2}"/>`;
const ground=(y)=>`<rect x="0" y="${y}" width="360" height="${200-y}" fill="url(#cGround)"/><path d="M0 ${y} H360" stroke="#d3bd8a" stroke-width="1.6"/>`;
const grassStrip=(y)=>`<rect x="0" y="${y}" width="360" height="${200-y}" fill="url(#cGrass)"/>`+Array.from({length:36},(_,i)=>`<path d="M${i*10+3} ${y} l-2 -5 M${i*10+6} ${y} l1 -6" stroke="#5da83c" stroke-width="1.6" stroke-linecap="round"/>`).join("");
const shadow=(x,y,w)=>`<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${w*.12}" fill="#000" opacity=".12"/>`;
const palm=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0 Q-3 -20 3 -42" fill="none" stroke="#9a6a38" stroke-width="4" stroke-linecap="round"/>${[[-26,-6],[-20,-18],[22,-8],[18,-20],[0,-26]].map(([dx,dy])=>`<path d="M3 -42 Q${3+dx*.6} ${-42+dy-8} ${3+dx} ${-42+dy+10} Q${3+dx*.5} ${-42+dy+2} 3 -42Z" fill="#4fa046"/>`).join("")}<circle cx="1" cy="-40" r="2.6" fill="#7a5a2a"/><circle cx="6" cy="-39" r="2.6" fill="#7a5a2a"/></g>`;
const star=(x,y,r,fill="#fff6c8")=>`<path d="M${x} ${y-r} l${r*.3} ${r*.7} l${r*.7} ${r*.3} l${-r*.7} ${r*.3} l${-r*.3} ${r*.7} l${-r*.3} ${-r*.7} l${-r*.7} ${-r*.3} l${r*.7} ${-r*.3}Z" fill="${fill}"/>`;

// ---- 建築零件（底部中心為原點，向上為負）----
const shade=(d)=>`<path d="${d}" fill="#7a5a2a" opacity=".14"/>`;
function steps(w,n=3,h=8){ let s=""; for(let i=0;i<n;i++){ const ww=w-i*7; s+=`<rect x="${-ww}" y="${-(i+1)*h}" width="${ww*2}" height="${h}" fill="url(#cStone)" ${sk(1.8)}/><rect x="${ww-5}" y="${-(i+1)*h+1}" width="4" height="${h-2}" fill="#7a5a2a" opacity=".12"/>`; } return s; }
function niche(x,y,w=5,h=8){ return `<path d="M${x-w/2} ${y} V${y-h+w/2} Q${x} ${y-h-w/2} ${x+w/2} ${y-h+w/2} V${y}Z" fill="${O}" opacity=".72"/>`; }
function lotusChedi(){
  return steps(34,3)+`<rect x="-15" y="-38" width="30" height="14" fill="url(#cStone)" ${sk(1.8)}/>`+niche(-8,-24,5,8)+niche(0,-24,5,8)+niche(8,-24,5,8)+`<rect x="-18" y="-43" width="36" height="5" fill="url(#cStone)" ${sk(1.8)}/><rect x="-13" y="-48" width="26" height="5" fill="url(#cGold)" ${sk(1.6)}/>`+
  `<path d="M0 -102 C17 -84 19 -66 14 -48 L-14 -48 C-19 -66 -17 -84 0 -102 Z" fill="url(#cGold)" ${sk(2)}/>`+ln("M0 -94 C-7 -80 -9 -64 -7 -50 M0 -94 C7 -80 9 -64 7 -50","#fff3c4",1.4)+ln("M-13 -60 Q0 -56 13 -60 M-14 -72 Q0 -68 14 -72","#b8841a",1.2)+`<path d="M0 -102 L0 -116" ${sk(2)}/><path d="M-3 -109 H3 M-2 -113 H2" ${sk(1.6)}/><circle cx="0" cy="-118" r="2.8" fill="${GOLD}" ${sk(1.6)}/>`;
}
function bellChedi(){
  let r=""; for(let i=0;i<7;i++){ const w=8-i*1.0; r+=`<rect x="${-w}" y="${-92-i*4.6}" width="${w*2}" height="4.6" fill="url(#cGold)" ${sk(1.4)}/>`; }
  return steps(38,3)+`<path d="M-30 -24 C-30 -52 -16 -70 -5 -78 L5 -78 C16 -70 30 -52 30 -24 Z" fill="url(#cGold)" ${sk(2)}/>`+ln("M-20 -30 C-19 -48 -11 -62 -3 -72","#fff3c4",1.6)+ln("M-30 -34 Q0 -28 30 -34 M-26 -48 Q0 -42 26 -48","#b8841a",1.2)+`<rect x="-10" y="-88" width="20" height="10" fill="url(#cStone)" ${sk(1.8)}/>`+r+`<path d="M0 -124 L0 -132" ${sk(1.8)}/><circle cx="0" cy="-134" r="2.4" fill="${GOLD}" ${sk(1.4)}/>`;
}
const trident=(y)=>`<path d="M0 ${y} L0 ${y-16} M0 ${y-6} Q-8 ${y-8} -7 ${y-16} M0 ${y-6} Q8 ${y-8} 7 ${y-16}" ${sk(1.8)} fill="none"/>`;
function prang(){
  let t=""; for(let i=0;i<5;i++){ const y0=-18-i*16, w0=26-i*4.4, w1=w0-3.6, h=16;
    t+=`<path d="M${-w0} ${y0} L${-w1} ${y0-h} H${w1} L${w0} ${y0}Z" fill="url(#cStone)" ${sk(1.8)}/>`+niche(0,y0,5.4-i*.6,h-4)+`<path d="M${-w0} ${y0} l-3 -5 l5 1Z M${w0} ${y0} l3 -5 l-5 1Z" fill="${GOLD}" ${sk(1)}/>`;
  }
  return steps(36,2,9)+t+`<path d="M-9 -98 Q-9 -112 0 -122 Q9 -112 9 -98Z" fill="url(#cStone)" ${sk(1.8)}/>`+ln("M-4 -100 Q-4 -112 0 -120 M4 -100 Q4 -112 0 -120","#c9b384",1.2)+trident(-122);
}
function watArun(){
  const small=(x)=>at(x,-18,`<path d="M-22 0 L-18 -26 Q-14 -56 0 -72 Q14 -56 18 -26 L22 0Z" fill="url(#cStone)" ${sk(3)}/>${ln("M-19 -18 Q0 -12 19 -18 M-14 -38 Q0 -33 14 -38 M-8 -54 Q0 -50 8 -54","#c9b384",2)}<path d="M0 -72 L0 -84" ${sk(2.6)}/>`,.5);
  const dots=(arr)=>arr.map(([x,y,c])=>`<circle cx="${x}" cy="${y}" r="1.8" fill="${c}"/>`).join("");
  return `<rect x="-54" y="-8" width="108" height="8" fill="url(#cStone)" ${sk(1.8)}/><rect x="-46" y="-18" width="92" height="10" fill="url(#cStone)" ${sk(1.8)}/><rect x="-38" y="-24" width="76" height="6" fill="url(#cStone)" ${sk(1.8)}/>`+
  small(-34)+small(34)+
  at(0,-24,`<path d="M-26 0 L-23 -36 Q-20 -78 0 -104 Q20 -78 23 -36 L26 0Z" fill="url(#cStone)" ${sk(2)}/>${ln("M-23 -28 Q0 -22 23 -28 M-21 -48 Q0 -42 21 -48 M-17 -68 Q0 -62 17 -68 M-11 -84 Q0 -79 11 -84","#c9b384",1.6)}<path d="M-5 0 L-5 -14 Q0 -22 5 -14 V0Z" fill="${O}" opacity=".72"/>${dots([[-14,-36,"#e8869b"],[-8,-40,"#7fc4b0"],[8,-38,"#f2c14e"],[14,-34,"#7fb2e0"],[-12,-58,"#7fc4b0"],[0,-60,"#e8869b"],[11,-56,"#f2c14e"],[-6,-76,"#f2c14e"],[6,-74,"#7fb2e0"]])}<path d="M0 -104 L0 -118" ${sk(2)}/><path d="M0 -112 Q-8 -114 -7 -122 M0 -112 Q8 -114 7 -122" ${sk(1.8)} fill="none"/>`);
}
function palace(){
  const roof=(w,y,h,fill)=>`<path d="M${-w} ${y} Q${-w+6} ${y-h*.5} ${-w+14} ${y-h} H${w-14} Q${w-6} ${y-h*.5} ${w} ${y}Z" fill="${fill}" ${sk(1.8)}/>${ln(`M${-w+3} ${y-3} H${w-3}`,"#f2c14e",2)}`;
  return `<rect x="-38" y="-30" width="76" height="30" fill="url(#cStone)" ${sk(1.8)}/>`+
   [-26,-9,9,26].map(x=>`<rect x="${x-3}" y="-30" width="6" height="30" fill="url(#cGold)" ${sk(1.2)}/>`).join("")+
   [-17,0,17].map(x=>`<path d="M${x-5} 0 V-14 Q${x} -22 ${x+5} -14 V0Z" fill="${O}" opacity=".72"/>`).join("")+
   roof(46,-30,16,"url(#cRoof)")+roof(36,-46,14,"url(#cRoofG)")+roof(26,-60,12,"url(#cRoof)")+roof(17,-72,10,"url(#cRoofG)")+
   `<path d="M-46 -30 q-5 -2 -4 -9 q4 3 8 2Z M46 -30 q5 -2 4 -9 q-4 3 -8 2Z" fill="${GOLD}" ${sk(1.2)}/>`+
   `<path d="M-9 -72 L9 -72 L0 -126 Z" fill="url(#cGold)" ${sk(1.8)}/>${ln("M-6.5 -82 H6.5 M-5 -94 H5 M-3.6 -106 H3.6 M-2.4 -116 H2.4",O,1.2)}<path d="M0 -126 V-136" ${sk(1.6)}/>`;
}
const label=(x,y,zh,th,yr)=>`<rect x="${x-39}" y="${y-14}" width="78" height="${th?42:28}" rx="9" fill="#fffaf0" stroke="#e5d6bd" stroke-width="1.4"/>`+T(x,y+1,zh,12.5)+(th?T(x,y+14,th,9.5,"#8a6d5a",500):"")+(yr?T(x,y+(th?26:14),yr,9.5,"#8a7f74",500):"");

const F={};
F.timeline=()=>wrap(
  cloud(60,28,1.1)+cloud(210,20,.9)+cloud(318,40,.8)+`<circle cx="190" cy="40" r="26" fill="url(#cGlow)"/>`+hills(120)+grassStrip(132)+
  `<path d="M70 140 H110 M162 140 H200 M252 140 H290" stroke="#fff" stroke-width="2.6" stroke-dasharray="1 7" stroke-linecap="round"/>`+
  shadow(45,134,30)+shadow(135,134,28)+shadow(225,134,34)+shadow(315,134,28)+
  at(45,134,lotusChedi(),.78)+at(135,134,prang(),.74)+at(225,134,watArun(),.78)+at(315,134,palace(),.78)+
  label(45,158,"素可泰","สุโขทัย","約 1238")+label(135,158,"大城","อยุธยา","1351–1767")+label(225,158,"吞武里","ธนบุรี","1767–1782")+label(315,158,"曼谷","รัตนโกสินทร์","1782 起"),"泰國四個時期的首都與代表建築");

F.buffer=()=>{
  const thai="M190 26 L214 24 L232 38 L238 58 L258 64 L268 82 L250 98 L238 96 L232 114 L216 122 L208 132 L204 152 L210 172 L202 188 L192 172 L190 150 L186 128 L176 108 L174 88 L168 68 L176 48Z";
  const burma="M70 20 L150 16 L176 48 L168 68 L174 88 L176 108 L170 124 L180 150 L186 188 L170 192 L150 152 L130 122 L100 102 L78 70Z";
  const indo="M236 20 L296 18 L338 52 L346 104 L326 152 L296 174 L264 152 L270 128 L252 126 L236 114 L240 96 L252 98 L268 82 L258 64 L238 58Z";
  const arrow=(x1,x2,y)=>`<path d="M${x1} ${y} H${x2}" ${sk(3.2)} stroke="${RED}" fill="none"/><path d="M${x2} ${y} l${x2>x1?-8:8} -6 M${x2} ${y} l${x2>x1?-8:8} 6" ${sk(3.2)} stroke="${RED}" fill="none"/>`;
  return wrap(
   `<rect x="0" y="0" width="360" height="200" fill="url(#cWater)"/>`+
   [[16,170],[40,186],[300,190],[336,176],[226,150],[250,178]].map(([x,y])=>ln(`M${x} ${y} q6 -4 12 0 t12 0`,"#fff",1.8,'opacity=".6"')).join("")+
   `<path d="${burma}" fill="#d6e6f4" ${sk(2)}/><path d="${indo}" fill="#e6d9f0" ${sk(2)}/>`+
   `<path d="${thai}" fill="#fbd9c8" stroke="#d49a1c" stroke-width="3.4" stroke-linejoin="round"/>`+
   T(214,52,"暹羅",15)+T(214,66,"สยาม",10,"#8a6d5a",500)+
   T(112,50,"英屬緬甸",12.5)+T(112,66,"英國",10.5,"#5b7a90",500)+
   T(298,46,"法屬",12.5)+T(298,61,"印度支那",11.5)+T(298,76,"法國",10.5,"#7a5b90",500)+
   arrow(126,166,96)+arrow(318,274,108)+
   `<rect x="8" y="136" width="122" height="56" rx="10" fill="#fffaf0" stroke="#e5d6bd" stroke-width="1.4" opacity=".96"/>`+T(69,154,"緩衝地帶",13,RED,700)+T(69,169,"夾在英、法之間",9.5,"#6b5d50",500)+T(69,182,"靠外交與改革保住獨立",9.5,"#6b5d50",500)+
   T(292,198,"　",8)
  ,"泰國夾在英屬與法屬殖民地之間的示意圖","#cfe9f6");
};

F.alms=()=>{
  const monk=(x,sc,face=true)=>at(x,150,
   `<path d="M-26 0 L-23 -52 Q0 -64 24 -52 L27 0Z" fill="url(#cRobe)" ${sk(2)}/>`+ln("M-18 -50 L16 -2 M-10 -54 L22 -22 M-22 -26 L-6 -4","#b85f0f",1.3)+
   `<path d="M-23 -52 Q-30 -36 -26 -22 L-14 -24 Q-17 -36 -14 -50Z" fill="${SKIN}" ${sk(1.8)}/>`+
   `<circle cx="0" cy="-74" r="14" fill="${SKIN}" ${sk(2.2)}/><ellipse cx="-14" cy="-74" rx="2.6" ry="4" fill="${SKIN}" ${sk(1.4)}/><ellipse cx="14" cy="-74" rx="2.6" ry="4" fill="${SKIN}" ${sk(1.4)}/>`+
   (face?`<path d="M-7 -74 q2 -2 4 0 M3 -74 q2 -2 4 0" ${sk(1.4)} fill="none"/><path d="M-4 -66 Q0 -63 4 -66" ${sk(1.4)} fill="none"/>`:"")+
   `<path d="M-20 -30 Q0 -6 22 -30Z" fill="#5b4a42" ${sk(2)}/><ellipse cx="1" cy="-30" rx="21" ry="4.4" fill="#8a7064" ${sk(1.8)}/><ellipse cx="1" cy="-31" rx="14" ry="2.4" fill="#fff"/><circle cx="-21" cy="-30" r="5" fill="${SKIN}" ${sk(1.6)}/><circle cx="23" cy="-30" r="5" fill="${SKIN}" ${sk(1.6)}/>`+
   `<path d="M-12 0 v6 M12 0 v6" ${sk(3)}/>`,sc);
  return wrap(
   `<rect width="360" height="200" fill="url(#cDawn)"/><circle cx="62" cy="116" r="52" fill="url(#cGlow)"/><circle cx="62" cy="122" r="30" fill="#ffd166"/>`+
   [...Array(12)].map((_,i)=>ln(`M62 122 L${62+Math.cos((i*30-90)*Math.PI/180)*52} ${122+Math.sin((i*30-90)*Math.PI/180)*52}`,"#ffd78a",2,'opacity=".5"')).join("")+
   `<path d="M10 128 Q40 112 70 126 T130 120 T200 126 T270 118 T350 128 V160 H10Z" fill="#e7c895" opacity=".7"/>`+
   at(300,126,`<path d="M-20 0 L-16 -22 Q-12 -40 0 -52 Q12 -40 16 -22 L20 0Z" fill="#d9b886"/><path d="M0 -52 V-62" stroke="#caa56e" stroke-width="2"/>`)+
   at(336,128,`<path d="M-16 0 V-18 L0 -34 L16 -18 V0Z" fill="#d9b886"/>`)+
   ground(146)+shadow(120,152,34)+shadow(250,152,30)+
   monk(86,.6,false)+monk(138,.98)+
   // 供養者（跪姿）
   `<g><path d="M214 152 Q218 128 230 118 L260 118 Q272 128 276 152 Z" fill="#2b8c8a" ${sk(2)}/>${ln("M222 148 Q240 138 266 148","#e8b83a",2.4)}<path d="M228 118 Q228 100 244 98 Q260 100 260 118Z" fill="#fff" ${sk(2)}/><circle cx="244" cy="82" r="13" fill="${SKIN}" ${sk(2.2)}/><path d="M231 80 Q232 64 244 64 Q256 64 257 80 Q252 72 244 72 Q236 72 231 80Z" fill="#2a211d" ${sk(1.4)}/><circle cx="244" cy="62" r="6" fill="#2a211d" ${sk(1.4)}/><path d="M240 61 q4 -5 8 0" stroke="#e8869b" stroke-width="2" fill="none"/><path d="M239 82 q1.6 -2 3 0 M247 82 q1.6 -2 3 0" ${sk(1.3)} fill="none"/><path d="M241 89 Q244 91.4 247 89" ${sk(1.3)} fill="none"/><ellipse cx="236" cy="87" rx="2.6" ry="1.6" fill="#f2a0a0" opacity=".7"/><ellipse cx="252" cy="87" rx="2.6" ry="1.6" fill="#f2a0a0" opacity=".7"/></g>`+
   ln("M232 108 L192 112",SKIN,8)+ln("M232 108 L192 112",O,1,'opacity=".25"')+`<path d="M172 118 Q190 138 208 118Z" fill="#fff" ${sk(2)}/><path d="M174 118 Q190 100 206 118Z" fill="#fffbe9" ${sk(1.8)}/><circle cx="190" cy="108" r="1.2" fill="#ddd"/><circle cx="184" cy="111" r="1.2" fill="#ddd"/><circle cx="196" cy="111" r="1.2" fill="#ddd"/><circle cx="172" cy="118" r="4.4" fill="${SKIN}" ${sk(1.4)}/>`+
   `<g transform="translate(298 150)"><path d="M-22 0 Q-24 -30 0 -34 Q24 -30 22 0Z" fill="#e8b86a" ${sk(2)}/>${ln("M-20 -14 H20 M-16 -24 H16","#c48a3a",1.3)}<ellipse cx="0" cy="-34" rx="22" ry="5" fill="#f4d9a0" ${sk(1.8)}/><circle cx="-8" cy="-40" r="6" fill="#e8869b" ${sk(1.5)}/><circle cx="6" cy="-42" r="6" fill="#ffd23f" ${sk(1.5)}/><circle cx="-1" cy="-46" r="5" fill="#fff" ${sk(1.5)}/></g>`+
   T(180,26,"ตักบาตร",17,RED,700)+T(180,44,"清晨托缽・用食物供養僧侶",11.5,"#6b5d50",500)+T(180,184,"早晨出門托缽，信眾跪著或站著把食物放進缽裡",10,"#8a7f74",500),"信眾在清晨供養托缽的僧侶");
};

F.spirit=()=>{
  const marig=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${[0,60,120,180,240,300].map(a=>`<ellipse cx="${(Math.cos(a*Math.PI/180)*3.4).toFixed(1)}" cy="${(Math.sin(a*Math.PI/180)*3.4).toFixed(1)}" rx="2.6" ry="2.6" fill="#ff9a2a"/>`).join("")}<circle r="2.4" fill="#e07a10"/></g>`;
  return wrap(
   `<rect width="360" height="200" fill="url(#cDawn)"/>`+palm(36,150,.9)+palm(332,152,.8)+hills(138,"#d3e6b6","#bcd89a")+grassStrip(150)+
   `<ellipse cx="180" cy="160" rx="52" ry="5" fill="#000" opacity=".12"/>`+
   `<rect x="170" y="108" width="20" height="46" fill="url(#cStone)" ${sk(2)}/>${ln("M170 120 H190 M170 132 H190","#cdb88e",1.2)}`+
   `<rect x="124" y="100" width="112" height="10" rx="2" fill="url(#cGold)" ${sk(2)}/>`+
   [[132,88],[222,88]].map(([x,y])=>`<path d="M${x-3} 100 V92 Q${x} 84 ${x+3} 92 V100Z" fill="url(#cGold)" ${sk(1.4)}/><circle cx="${x}" cy="85" r="1.6" fill="#e8574a"/>`).join("")+
   `<rect x="146" y="64" width="68" height="36" fill="#fff8e6" ${sk(2)}/>${[152,208].map(x=>`<rect x="${x-3}" y="64" width="6" height="36" fill="url(#cGold)" ${sk(1.2)}/>`).join("")}<path d="M170 100 V80 Q180 70 190 80 V100Z" fill="${O}" opacity=".78"/><path d="M174 100 V82 Q180 76 186 82 V100Z" fill="#7a5a3a" opacity=".6"/>`+
   `<path d="M132 64 Q140 54 150 46 H210 Q220 54 228 64Z" fill="url(#cRoof)" ${sk(2)}/>${ln("M136 61 H224","#f2c14e",2.4)}<path d="M150 46 Q156 38 164 30 H196 Q204 38 210 46Z" fill="url(#cRoofG)" ${sk(2)}/>${ln("M154 43 H206","#f2c14e",2.2)}<path d="M164 30 Q172 22 180 14 Q188 22 196 30Z" fill="url(#cRoof)" ${sk(2)}/>`+
   `<path d="M178 14 Q176 4 182 0 Q184 6 182 12Z" fill="url(#cGold)" ${sk(1.4)}/>`+
   `<path d="M132 64 q-6 0 -6 -8 q4 3 9 2Z M228 64 q6 0 6 -8 q-4 3 -9 2Z" fill="${GOLD}" ${sk(1.2)}/>`+
   [150,160,170,180,190,200,210].map((x,i)=>marig(x,68+(i%2)*3,.8)).join("")+
   // 供品
   `<rect x="88" y="128" width="14" height="24" rx="4" fill="#e74c3c" ${sk(1.8)}/><rect x="91" y="120" width="8" height="9" fill="#e74c3c" ${sk(1.6)}/>${ln("M98 120 L103 108","#fff",2.4)}<ellipse cx="95" cy="136" rx="2.4" ry="5" fill="#fff" opacity=".35"/>`+
   `<path d="M112 152 Q116 136 130 132 Q126 144 122 152Z M122 152 Q128 138 142 136 Q136 146 132 152Z" fill="#ffd84a" ${sk(1.8)}/>`+
   `<ellipse cx="250" cy="150" rx="18" ry="5" fill="url(#cStone)" ${sk(1.6)}/><circle cx="244" cy="144" r="6" fill="#e8574a" ${sk(1.4)}/><circle cx="256" cy="144" r="6" fill="#ff9a2a" ${sk(1.4)}/><circle cx="250" cy="139" r="6" fill="#9ed36a" ${sk(1.4)}/>`+
   `<rect x="272" y="138" width="18" height="12" rx="3" fill="#b9854f" ${sk(1.8)}/>${ln("M277 138 V114 M281 138 V110 M285 138 V116","#7a5a3a",1.8)}<circle cx="277" cy="114" r="1.8" fill="${RED}"/><circle cx="281" cy="110" r="1.8" fill="${RED}"/><circle cx="285" cy="116" r="1.8" fill="${RED}"/>${ln("M281 104 Q275 96 281 88 Q287 80 281 72","#fff",2,'opacity=".8"')}`+
   `<g transform="translate(150 98)"><path d="M0 0 Q2 -7 6 0Z" fill="${GOLD}" ${sk(1)}/><circle cx="3" cy="-8" r="2.2" fill="${GOLD}" ${sk(1)}/></g><g transform="translate(206 98)"><path d="M0 0 Q2 -7 6 0Z" fill="${GOLD}" ${sk(1)}/><circle cx="3" cy="-8" r="2.2" fill="${GOLD}" ${sk(1)}/></g>`+
   T(14,28,"ศาลพระภูมิ",16,RED,700,"start")+T(14,46,"土地靈屋",12,"#6b5d50",500,"start")+T(14,62,"供花、水果、飲料",10.5,"#6b5d50",500,"start")+T(180,188,"多設在院子或店門口，放在高處，每天換供品",10,"#6b5d50",500),"路邊的小神龕：土地靈屋");
};

F.wai=()=>{
  const eyes=(cx,cy)=>`<path d="M${cx-10.4} ${cy} q2.6 -2.6 5.2 0 M${cx+5.2} ${cy} q2.6 -2.6 5.2 0" ${sk(1.4)} fill="none"/>`;
  const smile=(cx,cy)=>`<path d="M${cx-4.5} ${cy} Q${cx} ${cy+3.6} ${cx+4.5} ${cy}" ${sk(1.4)} fill="none"/><ellipse cx="${cx-10}" cy="${cy-2}" rx="3" ry="1.8" fill="#f2a0a0" opacity=".6"/><ellipse cx="${cx+10}" cy="${cy-2}" rx="3" ry="1.8" fill="#f2a0a0" opacity=".6"/>`;
  const hands=(cx,hy,col)=>{ const w=hy+10; const arm=(sg)=>`M${cx+sg*22} 106 L${cx+sg*30} 131 L${cx+sg*5} ${w}`;
    return `<path d="${arm(-1)}" fill="none" stroke="${O}" stroke-width="13.6" stroke-linecap="round" stroke-linejoin="round"/><path d="${arm(1)}" fill="none" stroke="${O}" stroke-width="13.6" stroke-linecap="round" stroke-linejoin="round"/><path d="${arm(-1)}" fill="none" stroke="${col}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/><path d="${arm(1)}" fill="none" stroke="${col}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>`+
    `<g transform="translate(${cx} ${hy}) scale(.9)"><ellipse cx="9.4" cy="8" rx="3.4" ry="6" fill="#f3cfa8" ${sk(1.6)} transform="rotate(-18 9.4 8)"/><path d="M0 -21 C-3.4 -21 -4.6 -16 -5.6 -10 C-7.4 -2 -11.6 4 -11.6 10 Q-11.6 15 -7.6 18 H0Z" fill="#f8d9b8" ${sk(2)}/><path d="M0 -21 C3.4 -21 4.6 -16 5.6 -10 C7.4 -2 11 4 11 10 Q11 15 7 18 H0Z" fill="#f8d9b8" ${sk(2)}/></g>`; };
  const guide=(y,x1,x2)=>`<path d="M${x1} ${y} H${x2}" stroke="#d49a1c" stroke-width="1.4" stroke-dasharray="2 4" opacity=".7"/>`;
  const student=(cx)=>`<path d="M${cx-30} 150 L${cx-26} 95 Q${cx} 82 ${cx+26} 95 L${cx+30} 150Z" fill="#fff" ${sk(2)}/><path d="M${cx-12} 90 L${cx} 106 L${cx+12} 90" fill="#e8f0fa" ${sk(1.4)}/><path d="M${cx-30} 150 L${cx-27} 132 H${cx+27} L${cx+30} 150Z" fill="#2b3a6a" ${sk(1.6)}/><g transform="translate(0 3)"><circle cx="${cx}" cy="68" r="17" fill="${SKIN}" ${sk(2.2)}/><path d="M${cx-17} 66 Q${cx-18} 46 ${cx} 46 Q${cx+18} 46 ${cx+17} 66 Q${cx+10} 56 ${cx} 56 Q${cx-10} 56 ${cx-17} 66Z" fill="#2a211d" ${sk(1.4)}/>`+eyes(cx,70)+smile(cx,78)+'</g>';
  const elder=(cx)=>`<path d="M${cx-30} 150 L${cx-26} 95 Q${cx} 82 ${cx+26} 95 L${cx+30} 150Z" fill="#7fb59a" ${sk(2)}/>${ln(`M${cx-18} 112 q4 6 0 12 M${cx+18} 112 q-4 6 0 12`,"#5f9a7e",1.4)}<g transform="translate(0 3)"><circle cx="${cx}" cy="68" r="17" fill="${SKIN}" ${sk(2.2)}/><path d="M${cx-17} 64 Q${cx-18} 46 ${cx} 46 Q${cx+18} 46 ${cx+17} 64 Q${cx+10} 55 ${cx} 55 Q${cx-10} 55 ${cx-17} 64Z" fill="#cfd4da" ${sk(1.4)}/><circle cx="${cx-6}" cy="70" r="5" fill="#fff" fill-opacity=".55" stroke="${O}" stroke-width="1.4"/><circle cx="${cx+6}" cy="70" r="5" fill="#fff" fill-opacity=".55" stroke="${O}" stroke-width="1.4"/><path d="M${cx-9.6} 70.6 q3.6 -2.8 7.2 0 q-3.6 2 -7.2 0Z" fill="${O}"/><path d="M${cx+2.4} 70.6 q3.6 -2.8 7.2 0 q-3.6 2 -7.2 0Z" fill="${O}"/><path d="M${cx-11} 62.6 q5 -2.4 10 0 M${cx+1} 62.6 q5 -2.4 10 0" ${sk(1.3)} fill="none"/><path d="M${cx-1} 70 H${cx+1}" ${sk(1.4)}/>`+smile(cx,79)+'</g>';
  const monk=(cx)=>`<path d="M${cx-30} 150 L${cx-26} 95 Q${cx} 82 ${cx+26} 95 L${cx+30} 150Z" fill="url(#cRobe)" ${sk(2)}/>${ln(`M${cx-20} 104 L${cx+14} 148 M${cx-10} 100 L${cx+22} 130`,"#b85f0f",1.3)}<g transform="translate(0 3)"><circle cx="${cx}" cy="68" r="17" fill="${SKIN}" ${sk(2.2)}/><ellipse cx="${cx-17}" cy="69" rx="2.8" ry="4.6" fill="${SKIN}" ${sk(1.4)}/><ellipse cx="${cx+17}" cy="69" rx="2.8" ry="4.6" fill="${SKIN}" ${sk(1.4)}/>`+eyes(cx,70)+`<path d="M${cx-4} 78 Q${cx} 81 ${cx+4} 78" ${sk(1.4)} fill="none"/></g>`;
  return wrap(
   `<rect width="360" height="200" fill="url(#cSky)"/>`+cloud(40,30,.9)+cloud(320,26,.8)+ground(150)+shadow(60,152,32)+shadow(180,152,32)+shadow(300,152,32)+
   guide(100,22,98)+guide(72,140,216)+guide(60,262,338)+
   student(60)+hands(60,120,"#fff")+elder(180)+hands(180,94,"#7fb59a")+monk(300)+hands(300,84,"#f08a22")+
   `<rect x="12" y="156" width="96" height="38" rx="9" fill="#fffaf0" stroke="#e5d6bd" stroke-width="1.4"/><rect x="132" y="156" width="96" height="38" rx="9" fill="#fffaf0" stroke="#e5d6bd" stroke-width="1.4"/><rect x="252" y="156" width="96" height="38" rx="9" fill="#fffaf0" stroke="#e5d6bd" stroke-width="1.4"/>`+
   T(60,172,"平輩・朋友",12.5)+T(60,187,"手在胸前",10,"#8a7f74",500)+T(180,172,"長輩・老師",12.5)+T(180,187,"指尖到鼻尖",10,"#8a7f74",500)+T(300,172,"僧侶",12.5)+T(300,187,"指尖到眉心",10,"#8a7f74",500)+
   T(180,22,"ไหว้ 合十",16,RED,700)+T(180,38,"手的位置越高，代表越尊敬",11,"#6b5d50",500),"三種合十的高度");
};

F.festival=()=>{
  const jas=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${[0,72,144,216,288].map(a=>`<ellipse cx="${(Math.cos(a*Math.PI/180)*3.4).toFixed(1)}" cy="${(Math.sin(a*Math.PI/180)*3.4).toFixed(1)}" rx="2.6" ry="2.6" fill="#fff"/>`).join("")}<circle r="1.6" fill="#f2d86a"/></g>`;
  const drop=(x,y,s=1,c="#7cc4ee")=>`<path d="M${x} ${y} q${-4*s} ${7*s} 0 ${11*s} q${4*s} ${-4*s} 0 ${-11*s}Z" fill="${c}" ${sk(1.2)}/>`;
  const lantern=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-6 0 Q-9 -8 0 -16 Q9 -8 6 0Z" fill="#ffb02e" ${sk(1.2)}/><path d="M0 -12 Q-3 -6 0 0 Q3 -6 0 -12Z" fill="#fff3c0"/><circle cx="0" cy="-2" r="10" fill="url(#cGlow)" opacity=".8"/></g>`;
  return wrap(
   `<rect x="1" y="1" width="179" height="198" fill="url(#cSky)"/><rect x="180" y="1" width="179" height="198" fill="url(#cNight)"/>`+
   // 潑水節
   cloud(30,26,.8)+cloud(150,34,.7)+
   `<ellipse cx="82" cy="140" rx="48" ry="6" fill="#000" opacity=".12"/>`+
   `<path d="M28 98 Q28 142 82 142 Q136 142 136 98Z" fill="#dfe5ea" ${sk(2)}/><path d="M28 98 Q28 142 82 142 Q136 142 136 98Z" fill="url(#cStone)" opacity=".5"/>${ln("M36 112 Q82 124 128 112","#9aa5b3",1.6)}${[44,60,76,92,108,122].map((x,i)=>`<path d="M${x} ${118+(i%2)*3} q4 6 0 10 q-4 -4 0 -10Z" fill="#b8c2cc"/>`).join("")}<ellipse cx="82" cy="98" rx="54" ry="10" fill="#c8d0d8" ${sk(2)}/><ellipse cx="82" cy="99" rx="48" ry="7" fill="url(#cWater)" ${sk(1.6)}/>${ln("M52 99 Q60 96 68 99 M84 101 Q92 98 100 101","#fff",1.6)}`+
   jas(58,96,1)+jas(76,94,1)+jas(100,97,1)+jas(112,95,.9)+
   `<path d="M42 88 q-3 -12 3 -20 q4 6 -3 20Z M70 80 q-3 -14 3 -22 q4 6 -3 22Z M104 86 q-3 -12 3 -20 q4 6 -3 20Z" fill="#9ad6f0" ${sk(1.4)}/>`+
   `<g transform="translate(130 70) rotate(-14)"><rect x="0" y="0" width="38" height="16" rx="5" fill="#ffd84a" ${sk(1.8)}/><rect x="34" y="4" width="22" height="6" rx="2" fill="#4aa3df" ${sk(1.6)}/><rect x="4" y="-9" width="18" height="10" rx="3" fill="#4aa3df" ${sk(1.6)}/><rect x="10" y="14" width="9" height="14" rx="2" fill="#ffd84a" ${sk(1.6)}/><path d="M56 7 q8 -2 14 -8 M56 9 q10 2 16 -2" fill="none" stroke="#7cc4ee" stroke-width="3" stroke-linecap="round"/></g>`+
   drop(150,100,1)+drop(160,112,.8)+drop(142,114,.7)+
   T(90,166,"สงกรานต์",14,RED,700)+T(90,184,"潑水節 4/13–15",10.5,"#6b5d50",500)+
   // 水燈節
   star(200,30,3)+star(236,18,2.4)+star(330,44,2.6)+star(310,16,2)+star(214,56,2)+
   `<circle cx="290" cy="40" r="34" fill="url(#cGlow)"/><circle cx="290" cy="40" r="22" fill="url(#cMoon)"/><circle cx="283" cy="34" r="4" fill="#f3e2a0"/><circle cx="297" cy="47" r="3" fill="#f3e2a0"/><circle cx="296" cy="30" r="2" fill="#f3e2a0"/>`+
   lantern(214,84,1.2)+lantern(334,96,.9)+lantern(250,62,.8)+
   `<rect x="181" y="124" width="178" height="76" fill="#2f4a82"/>`+
   [0,1,2].map(i=>ln(`M184 ${134+i*14} q8 -4 16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0`,"#5a7bc0",2,'opacity=".7"')).join("")+
   `<ellipse cx="290" cy="150" rx="12" ry="3" fill="#fff3c0" opacity=".5"/><ellipse cx="290" cy="158" rx="6" ry="2" fill="#fff3c0" opacity=".35"/>`+
   `<path d="M246 140 Q270 150 294 140 Q316 138 334 144 Q312 154 286 154 Q262 154 246 140Z" fill="#7fc47f" ${sk(1.6)}/>`+
   `<path d="M262 134 Q236 130 230 114 Q250 114 264 126Z M302 134 Q328 130 334 114 Q314 114 300 126Z" fill="#ff9fba" ${sk(1.6)}/>`+
   `<path d="M270 134 Q248 118 256 98 Q276 108 282 130Z M294 134 Q316 118 308 98 Q288 108 282 130Z" fill="#ffc2d4" ${sk(1.6)}/><path d="M282 136 Q266 112 282 90 Q298 112 282 136Z" fill="#ffd9e4" ${sk(1.6)}/>`+
   `<rect x="278" y="102" width="8" height="26" rx="2" fill="#fff" ${sk(1.4)}/><path d="M282 94 Q277 102 282 106 Q287 102 282 94Z" fill="#ffb02e" ${sk(1.2)}/><circle cx="282" cy="100" r="9" fill="url(#cGlow)"/>${ln("M272 128 L266 104 M292 128 L298 104","#7a5a3a",2)}<circle cx="266" cy="103" r="1.6" fill="${RED}"/><circle cx="298" cy="103" r="1.6" fill="${RED}"/>`+
   T(270,166,"ลอยกระทง",14,"#fff0b0",700)+T(270,184,"水燈節 11月滿月",10.5,"#dfe6f5",500)+
   `<line x1="180" y1="1" x2="180" y2="199" stroke="#e9e0d4" stroke-width="2"/>`,"潑水節與水燈節");
};

F.chedis=()=>wrap(
  cloud(40,26,.9)+cloud(300,22,.8)+hills(130)+grassStrip(140)+
  shadow(62,144,34)+shadow(180,144,38)+shadow(298,144,34)+
  at(62,144,lotusChedi(),.82)+at(180,144,bellChedi(),.8)+at(298,144,prang(),.82)+
  `<rect x="14" y="152" width="100" height="42" rx="9" fill="#fffaf0" stroke="#e5d6bd" stroke-width="1.4"/><rect x="130" y="152" width="100" height="42" rx="9" fill="#fffaf0" stroke="#e5d6bd" stroke-width="1.4"/><rect x="246" y="152" width="100" height="42" rx="9" fill="#fffaf0" stroke="#e5d6bd" stroke-width="1.4"/>`+
  T(64,170,"蓮花苞塔",13)+T(64,184,"ทรงดอกบัวตูม",9.5,"#8a6d5a",500)+T(180,170,"鐘形塔",13)+T(180,184,"เจดีย์ทรงระฆัง",9.5,"#8a6d5a",500)+T(296,170,"玉米塔",13)+T(296,184,"พระปรางค์",9.5,"#8a6d5a",500)+
  T(180,20,"素可泰與大城時期常見的三種佛塔造型",11,"#6b5d50",500),"三種佛塔的造型");

F.roof=()=>{
  const blades=(side,x0,y0,dx,dy,n,sz)=>Array.from({length:n},(_,i)=>{const t=(i+1)/(n+1); const x=x0+side*dx*t, y=y0+dy*t; return `<path d="M${x} ${y} l${side*sz*.5} ${-sz*1.5} l${side*sz*.8} ${sz*1.2}Z" fill="url(#cGold)" ${sk(1)}/>`;}).join("");
  const tier=(cx,top,half,hgt)=>{
    const bot=top+hgt;
    return `<path d="M${cx} ${top} Q${cx-half*.42} ${top+hgt*.34} ${cx-half} ${bot} H${cx+half} Q${cx+half*.42} ${top+hgt*.34} ${cx} ${top}Z" fill="url(#cRoof)" ${sk(2)}/>`+
     `<path d="M${cx} ${top+4} Q${cx-half*.4} ${top+hgt*.4} ${cx-half+6} ${bot-3} H${cx+half-6} Q${cx+half*.4} ${top+hgt*.4} ${cx} ${top+4}Z" fill="none" stroke="#f2c14e" stroke-width="1.6"/>`+
     [0.3,0.5,0.7].map(t=>`<path d="M${cx-half*(0.12+t*.8)} ${top+hgt*t} H${cx+half*(0.12+t*.8)}" stroke="#a82f14" stroke-width="1" opacity=".55"/>`).join("")+
     `<path d="M${cx-10} ${bot-6} q5 -10 10 -4 q5 -6 10 4Z" fill="#f2c14e" opacity=".9"/>`;
  };
  const hang=(x,y,side)=>`<path d="M${x} ${y} q${side*9} ${3} ${side*11} ${-8} q${side*-2} ${-6} ${side*-8} ${-4} q${side*3} ${2} ${side*0} ${5} q${side*-4} ${3} ${side*-8} ${3}Z" fill="url(#cGold)" ${sk(1.4)}/><circle cx="${x+side*7}" cy="${y-6}" r="1" fill="${O}"/>`;
  const chofa=(x,y)=>`<path d="M${x-5} ${y} Q${x-9} ${y-14} ${x-1} ${y-24} Q${x+4} ${y-28} ${x+9} ${y-24} Q${x+3} ${y-23} ${x+3} ${y-16} Q${x+9} ${y-14} ${x+11} ${y-6} L${x+8} ${y}Z" fill="url(#cGold)" ${sk(1.6)}/><circle cx="${x+5}" cy="${y-22}" r="1" fill="${O}"/>`;
  const num=(x,y,n)=>`<circle cx="${x}" cy="${y}" r="8.4" fill="${RED}" ${sk(1.4)}/>`+T(x,y+4,n,11,"#fff",700);
  return wrap(
   cloud(44,30,.9)+cloud(320,28,.8)+hills(150)+ground(160)+
   `<rect x="96" y="132" width="168" height="28" fill="url(#cStone)" ${sk(2)}/>${[112,150,210,248].map(x=>`<rect x="${x-4}" y="132" width="8" height="28" fill="url(#cGold)" ${sk(1.2)}/>`).join("")}<path d="M168 160 V142 Q180 130 192 142 V160Z" fill="${O}" opacity=".78"/>`+
   tier(180,98,98,36)+blades(-1,178,100,92,34,6,5)+blades(1,182,100,92,34,6,5)+hang(86,132,-1)+hang(274,132,1)+
   tier(180,52,66,44)+blades(-1,178,54,60,42,5,5)+blades(1,182,54,60,42,5,5)+hang(114,96,-1)+hang(246,96,1)+chofa(180,56)+
   // 標註
   num(262,26,"1")+T(276,30,"ช่อฟ้า",13,RED,700,"start")+T(276,43,"屋脊頂端，像鳥喙",9,"#6b5d50",500,"start")+ln("M192 38 L254 28",O,1.1)+
   num(262,66,"2")+T(276,70,"ใบระกา",13,RED,700,"start")+T(276,83,"沿屋簷的刀片",9,"#6b5d50",500,"start")+ln("M214 78 L254 68",O,1.1)+
   num(22,84,"3")+T(36,88,"หางหงส์",13,RED,700,"start")+T(36,101,"屋簷末端的蛇頭",9,"#6b5d50",500,"start")+ln("M44 106 L88 128",O,1.1)+
   T(180,184,"泰式寺廟的屋頂層層疊落，裝飾都有守護的象徵",10.5,"#6b5d50",500),"寺廟屋頂的三種裝飾");
};

F.house=()=>wrap(
  `<rect width="360" height="200" fill="url(#cSky)"/>`+cloud(50,28,1)+cloud(310,36,.8)+palm(330,150,1)+palm(22,152,.8)+hills(142,"#d3e6b6","#bcd89a")+grassStrip(152)+
  // 洪水線
  `<path d="M0 150 Q16 144 32 150 T64 150 T96 150 T128 150 T160 150 T192 150 T224 150 T256 150 T288 150 T320 150 T352 150 T360 150 V160 H0Z" fill="url(#cWater)" opacity=".7"/>`+
  // 柱
  [112,146,180,214,248].map(x=>`<rect x="${x}" y="108" width="9" height="46" fill="url(#cWoodV)" ${sk(1.6)}/>`).join("")+
  [38,64,88].map(x=>`<rect x="${x}" y="108" width="6" height="44" fill="url(#cWoodV)" ${sk(1.4)}/>`).join("")+
  // 下方物件：水缸、雞、織布機
  `<ellipse cx="134" cy="138" rx="10" ry="13" fill="#b9854f" ${sk(1.6)}/><ellipse cx="134" cy="126" rx="7" ry="2.4" fill="#6a4a2a"/>${ln("M125 138 H143","#8a5a2e",1.2)}`+
  `<ellipse cx="232" cy="142" rx="10" ry="7" fill="#fff" ${sk(1.5)}/><circle cx="241" cy="135" r="4" fill="#fff" ${sk(1.4)}/><path d="M241 131 q1 -4 4 -2" fill="none" stroke="${RED}" stroke-width="2"/><path d="M245 136 l4 1 l-4 1Z" fill="#ff9a2a"/>`+
  `<rect x="262" y="124" width="22" height="28" rx="2" fill="none" stroke="#8a5a2e" stroke-width="2"/>${ln("M266 128 V148 M271 128 V148 M276 128 V148 M281 128 V148","#c9935a",1.2)}`+
  // 地板、外廊、樓梯
  `<rect x="96" y="100" width="180" height="8" fill="url(#cWood)" ${sk(1.8)}/><rect x="32" y="100" width="66" height="7" fill="url(#cWood)" ${sk(1.8)}/>`+
  `<path d="M4 154 L10 144 H17 V136 H23 V128 H29 V120 H35 V112 H38 V100" fill="none" ${sk(1.8)}/>`+
  `<rect x="46" y="90" width="20" height="10" rx="2" fill="#b9854f" ${sk(1.5)}/><path d="M56 90 q-4 -12 -9 -14 q-3 9 5 14 M56 90 q5 -12 11 -12 q0 8 -6 12 M56 90 V70" fill="#5fae47" ${sk(1.2)}/><circle cx="54" cy="70" r="4" fill="#ff9fba" ${sk(1.2)}/>`+
  // 內傾牆面（木板）
  `<path d="M104 100 L112 58 H248 L256 100Z" fill="url(#cWood)" ${sk(2.2)}/>${[72,84,96].map(y=>ln(`M${108+((100-y)/42)*0} ${y} H${252}`,"#8a5a30",1)).join("")}${[130,150,200,222].map(x=>ln(`M${x} 58 V100`,"#a4743f",.9)).join("")}`+
  `<rect x="164" y="64" width="34" height="36" fill="${O}" opacity=".82"/><path d="M164 64 H198 V100" fill="none" stroke="#6a4a2a" stroke-width="3"/>`+
  `<g><rect x="212" y="66" width="24" height="20" fill="#fff3c4" ${sk(1.6)}/><path d="M212 66 L206 70 V86 L212 86Z M236 66 L242 70 V86 L236 86Z" fill="#a4743f" ${sk(1.4)}/>${ln("M224 66 V86 M212 76 H236",O,1)}</g>`+
  // 陡屋頂、長屋簷
  `<path d="M66 64 L180 14 L294 64 L282 68 L180 28 L78 68Z" fill="#7a3418" ${sk(2.2)}/><path d="M78 68 L180 28 L282 68 Q232 56 180 44 Q128 56 78 68Z" fill="url(#cRoof)" ${sk(2)}/>`+
  Array.from({length:6},(_,i)=>ln(`M${84+i*8} ${66-i*3} L${176-i*0.5} ${30+i*2.4}`,"#8a2f14",.9,'opacity=".5"')).join("")+
  `<path d="M170 20 L160 4 M190 20 L200 4 M174 18 L188 2 M186 18 L172 2" fill="none" ${sk(2.2)}/>`+
  // 標註
  `<rect x="6" y="6" width="92" height="36" rx="9" fill="#fffaf0" stroke="#e5d6bd" stroke-width="1.4" opacity=".95"/>`+T(52,21,"หลังคาจั่ว",12,RED,700)+T(52,35,"陡屋頂・長屋簷",9.5,"#6b5d50",500)+
  `<rect x="276" y="22" width="80" height="38" rx="9" fill="#fffaf0" stroke="#e5d6bd" stroke-width="1.4" opacity=".95"/>`+T(316,38,"牆板向內傾",10,"#6b5d50",600)+T(316,52,"木榫相接、不用釘",9,"#6b5d50",500)+
  `<rect x="12" y="166" width="100" height="28" rx="9" fill="#fffaf0" stroke="#e5d6bd" stroke-width="1.4"/>`+T(62,178,"ชาน 外廊",11.5,RED,700)+T(62,190,"夏天乘涼、聊天",9,"#6b5d50",500)+
  `<rect x="128" y="166" width="220" height="28" rx="9" fill="#fffaf0" stroke="#e5d6bd" stroke-width="1.4"/>`+T(238,178,"ใต้ถุน 高腳下方空間",11.5,RED,700)+T(238,190,"淹水時避水、通風，平常放工具、養雞、織布",9,"#6b5d50",500),"傳統泰式高腳屋");

F.powers=()=>{
  const card=(x,zh,th,icon)=>`<rect x="${x-54}" y="96" width="108" height="86" rx="14" fill="#fffaf0" ${sk(2)}/>${icon}${T(x,154,zh,13.5)}${T(x,170,th,10,"#8a6d5a",500)}`;
  const gov=x=>`<g transform="translate(${x} 130)"><rect x="-28" y="-6" width="56" height="14" fill="url(#cStone)" ${sk(1.8)}/>${[-18,-6,6,18].map(a=>`<rect x="${a-2}" y="-6" width="4" height="14" fill="url(#cGold)" ${sk(1)}/>`).join("")}<path d="M-34 -6 L0 -24 L34 -6Z" fill="url(#cRoof)" ${sk(1.8)}/>${ln("M-30 -8 H30","#f2c14e",1.6)}<path d="M0 -24 V-32" ${sk(1.6)}/><path d="M0 -32 L10 -29 L0 -26Z" fill="#e8574a" ${sk(1)}/></g>`;
  const par=x=>`<g transform="translate(${x} 134)"><rect x="-32" y="0" width="64" height="7" fill="url(#cStone)" ${sk(1.6)}/>${[-24,-12,0,12,24].map(a=>`<rect x="${a-3}" y="-16" width="6" height="16" fill="#fff" ${sk(1.4)}/>`).join("")}<rect x="-34" y="-22" width="68" height="6" fill="url(#cStone)" ${sk(1.6)}/><path d="M-14 -22 Q-14 -38 0 -40 Q14 -38 14 -22Z" fill="url(#cGold)" ${sk(1.6)}/><path d="M0 -40 V-46" ${sk(1.4)}/></g>`;
  const crt=x=>`<g transform="translate(${x} 130)">${ln("M0 -26 V8 M-16 8 H16","#6a4a2a",3)}<circle cx="0" cy="-28" r="3" fill="url(#cGold)" ${sk(1.2)}/>${ln("M-22 -18 H22",O,2.6)}${ln("M-22 -18 L-30 -2 M-22 -18 L-14 -2 M22 -18 L14 -2 M22 -18 L30 -2",O,1.2)}<path d="M-32 -2 Q-22 8 -12 -2Z M12 -2 Q22 8 32 -2Z" fill="url(#cGold)" ${sk(1.6)}/></g>`;
  // 王權象徵：黃色王旗上的紅色神鳥 ครุฑ（พระครุฑพาห์），與只在加冕時戴的「大勝利王冠」
  const garuda=`<g transform="translate(0 2)"><path d="M-3 -4 C-10 -18 -22 -18 -22 -6 C-22 2 -16 8 -9 9 C-14 5 -15 0 -13 -4 C-10 -2 -7 -1 -3 0Z" fill="#d9382c" ${sk(1)}/><path d="M3 -4 C10 -18 22 -18 22 -6 C22 2 16 8 9 9 C14 5 15 0 13 -4 C10 -2 7 -1 3 0Z" fill="#d9382c" ${sk(1)}/>${ln("M-9 -8 L-18 -10 M-9 -3 L-19 -3 M9 -8 L18 -10 M9 -3 L19 -3","#f2c14e",1.3)}<ellipse cx="0" cy="3" rx="5.6" ry="9" fill="#e8483a" ${sk(1)}/><rect x="-6" y="6" width="12" height="4" fill="#f2c14e" ${sk(.8)}/><path d="M-4 11 L-9 19 M4 11 L9 15 L13 12" ${sk(2.4)} stroke="#d9382c" fill="none"/><path d="M-4 11 L-9 19 M4 11 L9 15 L13 12" fill="none" stroke="#f2c14e" stroke-width="1"/><circle cx="0" cy="-10" r="4.4" fill="#e8483a" ${sk(1)}/><path d="M2 -10 L8 -8 L2 -6Z" fill="#ff9a2a" ${sk(.8)}/><circle cx="1.2" cy="-11" r=".9" fill="#fff"/><path d="M-3.4 -14 L0 -25 L3.4 -14Z" fill="url(#cGold)" ${sk(.9)}/></g>`;
  const flag=`<g transform="translate(150 24)"><path d="M0 -8 V50" ${sk(2.4)}/><circle cx="0" cy="-10" r="2.6" fill="url(#cGold)" ${sk(1)}/><path d="M2 -2 Q14 -6 26 -2 T50 -2 V34 Q38 38 26 34 T2 34Z" fill="#ffd23f" ${sk(1.8)}/><g transform="translate(26 16) scale(.62)">${garuda}</g></g>`;
  const gcv=`<g transform="translate(224 72)"><path d="M-13 0 H13 L11 -6 H-11Z" fill="url(#cGold)" ${sk(1.4)}/><path d="M-11 -6 L-9 -16 H9 L11 -6Z" fill="url(#cGold)" ${sk(1.4)}/><path d="M-9 -16 L-7 -25 H7 L9 -16Z" fill="url(#cGold)" ${sk(1.4)}/><path d="M-7 -25 L-4 -33 H4 L7 -25Z" fill="url(#cGold)" ${sk(1.4)}/><path d="M-4 -33 L0 -52 L4 -33Z" fill="url(#cGold)" ${sk(1.4)}/><circle cx="-5" cy="-3" r="1.4" fill="#d9382c"/><circle cx="0" cy="-3" r="1.4" fill="#2b8c6a"/><circle cx="5" cy="-3" r="1.4" fill="#d9382c"/><circle cx="-3" cy="-11" r="1.2" fill="#2b8c6a"/><circle cx="3" cy="-11" r="1.2" fill="#d9382c"/><circle cx="0" cy="-20" r="1.2" fill="#d9382c"/><circle cx="0" cy="-53" r="2" fill="#dff4ff" ${sk(.8)}/></g>`;
  return wrap(
   `<rect width="360" height="200" fill="url(#cSky)"/>`+star(30,24,3,"#ffe9a8")+star(332,22,3,"#ffe9a8")+star(312,70,2,"#ffe9a8")+
   `<path d="M180 76 V86 M64 86 H296 M64 86 V96 M180 86 V96 M296 86 V96" stroke="#c9a58f" stroke-width="2.4" fill="none" stroke-linecap="round"/>`+
   `<circle cx="176" cy="48" r="44" fill="url(#cGlow)"/>`+flag+gcv+
   T(262,34,"國王・元首",12.5,RED,700,"start")+T(262,48,"พระมหากษัตริย์",10,"#8a6d5a",500,"start")+T(262,64,"神鳥 ครุฑ 與王冠，",9,"#6b5d50",500,"start")+T(262,76,"都是王權的象徵",9,"#6b5d50",500,"start")+
   T(178,83,"王旗・ครุฑ",8.5,"#8a6d5a",500)+T(224,83,"大勝利王冠",8.5,"#8a6d5a",500)+
   card(64,"行政","นายกรัฐมนตรี",gov(64))+card(180,"立法","รัฐสภา",par(180))+card(296,"司法","ศาล",crt(296))+
   T(180,194,"君主立憲：國王是元首，三個權力各自運作",10,"#6b5d50",500),"泰國君主立憲與三權");
};
return {F, fig:(k)=>F[k]?F[k]():""};
})();

const CUL = (function(){
  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  const TABS = [
   {id:"hist", ic:"cul_hist", t:"歷史", th:"ประวัติศาสตร์", ro:"bprà-wàt-dtì-sàat",
    intro:"泰國是東南亞少數沒有被西方殖民的國家。從十三世紀的素可泰開始，歷經大城、吞武里，到現在的曼谷王朝（จักรี），每一個時期的首都都留下了寺廟與遺跡。",
    time:[
     ["約 1238","素可泰王朝 <b>สุโขทัย</b>","傳統上視為泰族建立的第一個王國；蘭甘亨大王（พ่อขุนรามคำแหง）相傳創造了泰文。"],
     ["1351–1767","大城王朝 <b>อยุธยา</b>","首都超過四百年，是東南亞重要的貿易大城；1767 年被緬甸軍隊攻陷。"],
     ["1767–1782","吞武里 <b>ธนบุรี</b>","達信大帝（พระเจ้าตากสิน）擊退緬甸後建立短暫的新首都。"],
     ["1782 起","曼谷王朝 <b>รัตนโกสินทร์</b>","拉瑪一世遷都曼谷，延續至今的卻克里王朝（จักรี）。"],
     ["1868–1910","拉瑪五世 朱拉隆功","推動現代化：廢除奴隸制、建立鐵路與學校，並在列強夾縫中保住獨立。"],
     ["1932","立憲革命 <b>ปฏิวัติ 2475</b>","由君主專制改為君主立憲（2475 是佛曆年，見「宗教」）。"],
     ["1939","國名改為泰國","由 สยาม（暹羅）改為 ประเทศไทย（泰國），「ไทย」有「自由」之意。"],
     ["1932 以後","多次政變","軍方與文人政府交替執政，近年的政變有 2006 與 2014 年。"],
     ["約 1283","蘭甘亨石碑 <b>ศิลาจารึก</b>","傳統上認為是最早的泰文碑文；文字借鑑自高棉文，並發展出聲調符號。"],
     ["14–18 世紀","大城時期的借詞","大量借用巴利語、梵語（宗教、教育、王室）與高棉語（王室用語）。"],
     ["19 世紀","華人與西方借詞","潮州話帶來食物與商業詞（如 ก๋วยเตี๋ยว 粿條），葡萄牙語、英語也帶來新詞。"],
     ["1921 起","義務教育與標準泰語","推行義務教育，以曼谷的中部泰語為標準語，透過學校傳到全國。"],
     ["今天","網路時代的泰語","年輕人愛用縮寫與英語借詞；<b>55555</b> 表示大笑，因為 5 讀 ห้า，像笑聲 ฮ่า。"]],
    secs:[
     {h:"為什麼泰國沒有被殖民？",p:["十九世紀英國控制緬甸與馬來亞，法國控制印度支那，泰國位在兩者之間，成為緩衝地帶。","拉瑪四世、五世採取靈活外交並進行改革，割讓部分邊境領土換取獨立。"]},
     {h:"「暹羅」與「泰國」",p:["對外長期稱 Siam，泰人自稱 ไทย。1939 年正式改名；現今仍有 สยามสแควร์（暹羅廣場）等地名保留舊稱。"]},
     {h:"泰語從哪裡來？",p:["泰語屬於壯侗語系（ไท-กะได），和寮語、撣語是近親。泰族祖先從中國南方一帶慢慢遷到今天的泰國，語言也跟著改變。","泰語原本的詞多半只有一個音節，靠 <b>วรรณยุกต์</b>（聲調）區分意思，現代標準泰語有五個聲調。"]},
     {h:"文字的誕生與演變",p:["傳統認為蘭甘亨大王在 1283 年前後創造泰文，並刻在素可泰的 <b>ศิลาจารึก</b>（石碑）上。這套文字借鑑高棉文，高棉文又源自印度的婆羅米系文字。","早期的元音和子音寫在同一行，後來才分到子音的上、下、前、後；聲調符號也是逐漸加上去的。現代泰文有 44 個子音字母，四個聲調符號。"]},
     {h:"一層一層的借詞",p:["泰語像一面鏡子，反映了歷史上的接觸：<b>บาลี</b>（巴利語）與 <b>สันสกฤต</b>（梵語）提供宗教與學術詞，例如 มหาวิทยาลัย（大學）；<b>เขมร</b>（高棉語）是王室用語 <b>ราชาศัพท์</b> 的重要來源。","潮州話帶來 ก๋วยเตี๋ยว（粿條）、เจ๊（姊姊）；葡萄牙語留下 สบู่（肥皂）、ขนมปัง（麵包）；近代再加入大量英語詞，例如 คอมพิวเตอร์（電腦）、ออนไลน์（線上）。這些詞叫 <b>คำยืม</b>（借詞）。"]},
     {h:"標準泰語與各地方言",p:["現在的標準泰語以曼谷一帶的中部泰語為基礎，透過學校、廣播與電視推廣到全國，皇家學術院負責編字典與訂定標準拼寫。","各地仍有自己的 <b>ภาษาถิ่น</b>（方言）：北部的 <b>คำเมือง</b>、東北的 อีสาน（和寮語很接近）、南部的 ใต้ 都有不同的 <b>สำเนียง</b>（口音）和詞彙，但書寫都使用同一套文字。"]}],
    words:[["ประวัติศาสตร์","bprà-wàt-dtì-sàat","歷史"],["สยาม","sà-yǎam","暹羅"],["อาณาจักร","aa-naa-jàk","王國"],["ราชวงศ์","râat-chá-wong","王朝"],["พระมหากษัตริย์","phrá-má-hǎa-gà-sàt","國王（君主）"],["รัชกาล","rát-chá-gaan","朝代、在位時期"],["โบราณ","boo-raan","古老的"],["เอกราช","èek-gà-râat","獨立"],["อาณานิคม","aa-naa-ní-khom","殖民地"],["สงคราม","sǒng-khraam","戰爭"],["ปฏิวัติ","bpà-dtì-wát","革命"],["รัฐประหาร","rát-thà-bprà-hǎan","政變"],["ศิลาจารึก","sì-laa-jaa-rʉ̀ek","石碑銘文"],["ภาษา","phaa-sǎa","語言"],["อักษร","àk-sɔ̌ɔn","文字"],["วรรณยุกต์","wan-ná-yúk","聲調"],["พยัญชนะ","phá-yan-chá-ná","子音"],["สระ","sà-rà","元音"],["บาลี","baa-lii","巴利語"],["สันสกฤต","sǎn-sà-grìt","梵語"],["เขมร","khà-měen","高棉"],["คำยืม","kham-yʉʉm","借詞"],["ราชาศัพท์","raa-chaa-sàp","王室用語"],["ภาษาถิ่น","phaa-sǎa-thìn","方言"],["สำเนียง","sǎm-niang","口音"],["คำเมือง","kham-mʉang","北部泰語"],["มาตรฐาน","mâat-dtrà-thǎan","標準"],["ปฏิรูป","bpà-dtì-rûup","改革"],["ทาส","thâat","奴隸"],["ยกเลิก","yók-lə̂ək","廢除"],["เมืองหลวง","mʉang-lǔang","首都"],["รัตนโกสินทร์","rát-dtá-naa-goo-sǐn","曼谷王朝時期"]]},
   {id:"rel", ic:"cul_rel", t:"宗教", th:"ศาสนา", ro:"sàat-sà-nǎa",
    intro:"佛教是泰國人日常生活的核心：節日、教育、生命禮俗都與寺廟有關。泰國憲法保障信仰自由，並由國王作為所有宗教的護持者。",
    time:[
     ["約 93–95%","佛教 <b>ศาสนาพุทธ</b>","以上座部佛教（เถรวาท）為主。"],
     ["約 5%","伊斯蘭教 <b>ศาสนาอิสลาม</b>","集中在南部的北大年、也拉、陶公一帶。"],
     ["少數","基督教、印度教、錫克教等","基督教主要在北部山區與曼谷；印度教與錫克教社群集中在大城市。"]],
    secs:[
     {h:"僧侶與寺廟",p:["男性一生可以暫時出家（<b>บวช</b>），時間從幾週到一個雨季不等，被視為對父母報恩。僧侶穿橘黃色僧衣（จีวร），每天早上出門托缽，信眾用食物供養（<b>ตักบาตร</b>）。","女性不能碰觸僧侶，遞東西要放在布或桌上；進寺廟要穿著端莊、脫鞋。"]},
     {h:"重要的佛教節日",p:["萬佛節 <b>มาฆบูชา</b>（二、三月）、衛塞節 <b>วิสาขบูชา</b>（五月）、三寶節 <b>อาสาฬหบูชา</b>（七月）、入夏安居 <b>เข้าพรรษา</b>（七月）和出夏 <b>ออกพรรษา</b>（十月）。這些日子常會禁售酒類。"]},
     {h:"佛曆與民間信仰",p:["泰國官方使用佛曆（พ.ศ.），公元年加 543 就是佛曆年；例如公元 2026 年是佛曆 2569 年。","路邊常見的小神龕是土地靈屋 <b>ศาลพระภูมิ</b>，供奉守護土地的神靈，人們會供上花、水果與飲料。四面佛來自印度教的梵天（พระพรหม），是曼谷最受歡迎的參拜地之一。"]}],
    words:[["ศาสนา","sàat-sà-nǎa","宗教"],["พุทธ","phút","佛教的"],["พระสงฆ์","phrá-sǒng","僧侶"],["พระพุทธรูป","phrá-phút-thá-rûup","佛像"],["วัด","wát","寺廟"],["บวช","bùat","出家"],["ทำบุญ","tham-bun","做功德"],["ตักบาตร","dtàk-bàat","供養僧侶（托缽）"],["สวดมนต์","sùat-mon","誦經"],["ไหว้พระ","wâi-phrá","拜佛"],["นั่งสมาธิ","nâng-sà-maa-thí","打坐"],["เจดีย์","jee-dii","佛塔"],["โบสถ์","bòot","大殿（也指教堂）"],["มัสยิด","mát-sà-yìt","清真寺"],["ศาลพระภูมิ","sǎan-phrá-phuum","土地靈屋"],["ธูป","thûup","香"],["ดอกบัว","dɔ̀ɔk-bua","蓮花"],["บุญ","bun","功德"],["บาป","bàap","罪"],["กรรม","gam","業（因果）"],["พุทธศักราช","phút-thá-sàk-gà-ràat","佛曆"],["เข้าพรรษา","khâo-phan-sǎa","入夏安居"]]},
   {id:"cul", ic:"cul_cul", t:"文化・習俗", th:"วัฒนธรรม", ro:"wát-thá-ná-tham",
    intro:"泰國被稱為「微笑之國」。社會重視尊重長輩、避免衝突和保持愉快，這些價值反映在語言、禮儀和節日中。",
    time:[
     ["日常","合十 <b>ไหว้</b>","雙手合十，手的位置越高代表越尊敬；對長輩、僧侶、老師尤其重要。"],
     ["性格","不好意思 <b>เกรงใจ</b>","顧慮別人感受，不願意添麻煩。"],
     ["性格","沒關係 <b>ไม่เป็นไร</b>","遇到不順心的事就先放下，也是泰國人面對衝突的常見態度。"],
     ["樂趣","好玩 <b>สนุก</b>","工作和生活都希望有趣；沒有 สนุก 的事就比較難堅持。"]],
    secs:[
     {h:"禮儀要點",p:["頭是最高貴的部位，不要摸別人的頭；腳最低，不要用腳指東西或踩在別人的物品上。","公共場所（學校、車站）每天早上八點和傍晚六點會播放國歌，大家會暫停起立；電影院開演前也會播放尊崇國王的短片，觀眾要起立。"]},
     {h:"稱呼與語言",p:["泰國人互稱綽號 <b>ชื่อเล่น</b>（nickname），本名很少用；長輩叫 พี่，晚輩叫 น้อง，一般人稱 คุณ。","語尾 ครับ／ค่ะ 表示禮貌，男女用法不同（見句型單元）。"]},
     {h:"節慶與藝術",p:["潑水節 <b>สงกรานต์</b>（4 月 13–15 日）、水燈節 <b>ลอยกระทง</b>（11 月滿月）、國王生日、母親節都很重要。","傳統藝術包括古典舞 <b>รำไทย</b>、面具舞劇 <b>โขน</b>、泰拳 <b>มวยไทย</b>、泰絲 <b>ผ้าไหม</b>，以及傳統服飾 <b>ชุดไทย</b>。"]}],
    words:[["วัฒนธรรม","wát-thá-ná-tham","文化"],["ประเพณี","bprà-phee-nii","傳統習俗"],["ขนบธรรมเนียม","khà-nòp-tham-niam","禮俗"],["มารยาท","maa-rá-yâat","禮儀"],["ไหว้","wâi","合十問候"],["ยิ้ม","yím","微笑"],["เกรงใจ","greeng-jai","顧慮、不好意思"],["ใจเย็น","jai-yen","冷靜、耐心"],["สนุก","sà-nùk","好玩"],["สบาย","sà-baai","舒服"],["ชื่อเล่น","chûue-lên","綽號"],["พี่","phîi","哥哥姐姐／前輩"],["น้อง","nɔ́ɔng","弟弟妹妹／後輩"],["คุณ","khun","您、先生小姐"],["เทศกาล","thêet-sà-gaan","節慶"],["สงกรานต์","sǒng-graan","潑水節"],["ลอยกระทง","lɔɔi-grà-thong","水燈節"],["รำไทย","ram-thai","泰國古典舞"],["โขน","khǒon","面具舞劇"],["มวยไทย","muai-thai","泰拳"],["ผ้าไหม","phâa-mǎi","絲綢"],["ชุดไทย","chút-thai","泰國傳統服飾"],["เพลงชาติ","phleeng-châat","國歌"]]},
   {id:"arch", ic:"cul_arch", t:"建築", th:"สถาปัตยกรรม", ro:"sà-thǎa-bpàt-dtà-yá-gam",
    intro:"泰國的建築受到氣候與信仰影響：高溫多雨，所以屋頂陡、屋簷長；佛教是生活中心，所以寺廟的造型與裝飾最精緻。各個時期的首都，也各有不同的風格。",
    time:[
     ["素可泰","蓮花苞佛塔","佛塔頂端像一朵尚未盛開的蓮花，線條柔和，是素可泰時期的代表。"],
     ["大城","<b>พระปรางค์</b> 高塔","受高棉建築影響的玉米形高塔，例如大城的拉嘉布拉那寺。"],
     ["北部","蘭納 <b>ล้านนา</b> 風格","清邁、清萊一帶的木造寺廟，屋頂層層疊落，雕花精細。"],
     ["曼谷","大皇宮與鄭王廟","大皇宮結合泰式屋頂與歐式建築；鄭王廟的佛塔外牆鑲著彩色瓷片，是曼谷的象徵。"],
     ["近代","<b>ตึกแถว</b> 排屋","一樓做生意、樓上住家的連棟店屋；普吉舊城有許多中葡混合風格的老建築。"],
     ["現代","曼谷的摩天大樓","例如 MahaNakhon 大樓，外觀像數位像素，樓高約 314 公尺，是泰國最高的建築之一。"]],
    secs:[
     {h:"傳統泰式高腳屋 เรือนไทย",p:["傳統住宅用柚木（<b>ไม้สัก</b>）建造，把房子架高，下方的空間叫 <b>ใต้ถุน</b>，用來避免淹水、通風，也可以放工具、休息或養動物。","屋頂陡斜、屋簷很長，方便排雨水和遮陽；牆板略向內傾斜，結構用木榫連接，不用釘子，整棟房子可以拆開重組。吉姆湯普森之家就是把幾棟傳統柚木屋重新組合而成。"]},
     {h:"寺廟的建築與裝飾",p:["大殿 <b>โบสถ์</b> 用來舉行受戒等儀式，外圍有界石（ใบเสมา）；<b>วิหาร</b> 供奉佛像，信眾平時在這裡禮拜；<b>เจดีย์</b> 是供奉佛骨或聖物的佛塔。","屋頂兩端常有像鳥或蛇的裝飾：<b>ช่อฟ้า</b>、<b>ใบระกา</b>、<b>หางหงส์</b>，象徵守護。色彩多用金色、紅色、綠色與彩色瓷片，充滿 ลายไทย（泰式紋樣）。清萊的白廟 วัดร่องขุ่น 則是現代藝術家創作的白色寺廟。"]},
     {h:"逛建築時的小提醒",p:["進入寺廟要穿著端莊、脫鞋；不要用腳指著佛像或爬到佛塔上；參觀王宮也有服裝規定。許多老房子仍有人居住，拍照前請先問過。"]}],
    words:[["สถาปัตยกรรม","sà-thǎa-bpàt-dtà-yá-gam","建築（學）"],["อาคาร","aa-khaan","建築物、大樓"],["ตึก","dtʉ̀k","樓房"],["ตึกระฟ้า","dtʉ̀k-rá-fáa","摩天大樓"],["ตึกแถว","dtʉ̀k-thɛ̌ɛo","連棟店屋"],["เรือนไทย","rʉan-thai","泰式傳統住宅"],["ใต้ถุน","dtâai-thǔn","高腳屋下方空間"],["ไม้สัก","máai-sàk","柚木"],["หลังคา","lǎng-khaa","屋頂"],["กระเบื้อง","grà-bʉ̂ang","瓷磚、瓦片"],["ปูน","bpuun","水泥、灰泥"],["ลายไทย","laai-thai","泰式紋樣"],["พระปรางค์","phrá-bpraang","高棉式高塔"],["วิหาร","wí-hǎan","佛堂"],["โบสถ์","bòot","大殿"],["เจดีย์","jee-dii","佛塔"],["มณฑป","mon-dòp","方形尖頂亭殿"],["ศาลา","sǎa-laa","涼亭"],["ช่อฟ้า","chɔ̂ɔ-fáa","屋脊飾（鳥形）"],["พระราชวัง","phrá-râat-chá-wang","王宮"],["พระที่นั่ง","phrá-thîi-nâng","王宮殿堂"],["สะพาน","sà-phaan","橋"],["กำแพง","gam-phɛɛng","城牆、圍牆"]]},
   {id:"pol", ic:"cul_pol", t:"政治・制度", th:"การเมือง", ro:"gaan-mʉang",
    intro:"泰國採行君主立憲：國王是國家元首，政府由總理領導，國會與憲法決定權力分工。以下只介紹基本制度與常用詞彙，帶有爭議的政治評論不在這裡展開。",
    time:[
     ["元首","國王 <b>พระมหากษัตริย์</b>","現任是拉瑪十世瓦吉拉隆功（2016 年繼位）。"],
     ["行政","總理 <b>นายกรัฐมนตรี</b>","由國會推選產生，領導內閣（คณะรัฐมนตรี）。"],
     ["立法","國會 <b>รัฐสภา</b>","分下議院 สภาผู้แทนราษฎร（500 席）與參議院 วุฒิสภา（200 席）。"],
     ["司法","法院 <b>ศาล</b>","分為憲法法院、司法法院、行政法院等。"],
     ["地方","77 個府 <b>จังหวัด</b>","76 個府加上特別行政區曼谷（กรุงเทพมหานคร）。"]],
    secs:[
     {h:"憲法與選舉",p:["自 1932 年以來泰國已經有大約二十部憲法，現行憲法是 2017 年版本。國會議員由人民選舉（<b>เลือกตั้ง</b>），再由國會與參議院共同決定總理人選。","最近一次全國大選是 2023 年；現任政府與總理請以最新新聞為準。"]},
     {h:"旅客與留學生要知道的",p:["泰國法律對王室有嚴格保護（刑法第 112 條），不當言論可能涉及刑責，外國人也適用；公開場合與網路上討論王室請特別謹慎。","外國人不能參與政治集會或示威；在泰國的行為要遵守泰國法律。"]}],
    words:[["การเมือง","gaan-mʉang","政治"],["รัฐบาล","rát-thà-baan","政府"],["นายกรัฐมนตรี","naa-yók-rát-thà-mon-dtrii","總理"],["รัฐมนตรี","rát-thà-mon-dtrii","部長"],["รัฐสภา","rát-thà-sà-phaa","國會"],["สภาผู้แทนราษฎร","sà-phaa-phûu-thɛɛn-râat-sà-dɔɔn","下議院"],["วุฒิสภา","wút-thí-sà-phaa","參議院"],["รัฐธรรมนูญ","rát-thà-tham-má-nuun","憲法"],["เลือกตั้ง","lʉ̂ak-dtâng","選舉"],["พรรคการเมือง","phák-gaan-mʉang","政黨"],["ประชาธิปไตย","bprà-chaa-thí-bpà-dtai","民主"],["ประชาชน","bprà-chaa-chon","人民"],["กฎหมาย","gòt-mǎai","法律"],["ศาล","sǎan","法院"],["จังหวัด","jang-wàt","府（省）"],["ผู้ว่าราชการจังหวัด","phûu-wâa-râat-chá-gaan-jang-wàt","府尹（省長）"],["ทหาร","thá-hǎan","軍人"],["ตำรวจ","dtam-rùat","警察"],["ภาษี","phaa-sǐi","稅"],["ราชวงศ์","râat-chá-wong","王室"]]}
  ];

  const ROM = {"สุโขทัย": "sù-khǒo-thai", "อยุธยา": "à-yút-thá-yaa", "ธนบุรี": "thon-bù-rii", "จักรี": "jàk-grii", "พ่อขุนรามคำแหง": "phɔ̂ɔ-khǔn-raam-khām-hɛ̌ng", "พระเจ้าตากสิน": "phrá-jâo-dtàak-sǐn", "ปฏิวัติ": "bpà-dtì-wát", "สยาม": "sà-yǎam", "ประเทศไทย": "bprà-thêet-thai", "ไทย": "thai", "ศาสนาพุทธ": "sàat-sà-nǎa-phút", "เถรวาท": "thɛ́-rá-wâat", "ศาสนาอิสลาม": "sàat-sà-nǎa-ìt-sà-laam", "จีวร": "jii-wɔɔn", "มาฆบูชา": "maa-khá-buu-chaa", "วิสาขบูชา": "wí-sǎa-khà-buu-chaa", "อาสาฬหบูชา": "aa-sǎan-hà-buu-chaa", "ออกพรรษา": "ɔ̀ɔk-phan-sǎa", "เข้าพรรษา": "khâo-phan-sǎa", "พระพรหม": "phrá-phrom", "ไม่เป็นไร": "mâi-bpen-rai", "เกรงใจ": "greeng-jai", "ครับ": "kráp", "ค่ะ": "khâ", "พระมหากษัตริย์": "phrá-má-hǎa-gà-sàt", "นายกรัฐมนตรี": "naa-yók-rát-thà-mon-dtrii", "คณะรัฐมนตรี": "ká-ná-rát-thà-mon-dtrii", "กรุงเทพมหานคร": "grung-thêep-má-hǎa-ná-khɔɔn", "ใบเสมา": "bai-sǎ-mǎa", "ใบระกา": "bai-rá-gaa", "หางหงส์": "hǎang-hǒng", "วัดร่องขุ่น": "wát-rɔ̂ng-khùn", "ล้านนา": "láan-naa", "รัตนโกสินทร์": "rát-dtá-naa-goo-sǐn", "บวช": "bùat", "ตักบาตร": "dtàk-bàat", "ศาลพระภูมิ": "sǎan-phrá-phuum", "พี่": "phîi", "น้อง": "nɔ́ɔng", "คุณ": "khun", "ชื่อเล่น": "chûue-lên", "สงกรานต์": "sǒng-graan", "ลอยกระทง": "lɔɔi-grà-thong", "รำไทย": "ram-thai", "โขน": "khǒon", "มวยไทย": "muai-thai", "ผ้าไหม": "phâa-mǎi", "ชุดไทย": "chút-thai", "เลือกตั้ง": "lʉ̂ak-dtâng", "ศาล": "sǎan", "จังหวัด": "jang-wàt", "รัฐสภา": "rát-thà-sà-phaa", "วุฒิสภา": "wút-thí-sà-phaa", "สภาผู้แทนราษฎร": "sà-phaa-phûu-thɛɛn-râat-sà-dɔɔn", "ไหว้": "wâi", "สนุก": "sà-nùk", "ลายไทย": "laai-thai", "ใต้ถุน": "dtâai-thǔn", "ไม้สัก": "máai-sàk", "ตึกแถว": "dtʉ̀k-thɛ̌ɛo", "เรือนไทย": "rʉan-thai", "พระปรางค์": "phrá-bpraang", "วิหาร": "wí-hǎan", "โบสถ์": "bòot", "เจดีย์": "jee-dii", "ช่อฟ้า": "chɔ̂ɔ-fáa"};
  TABS.forEach(t => t.words.forEach(w => { ROM[w[0]] = w[1]; }));
  // 文字裡的泰文：點一下就唸，有拼音的會顯示在上方
  const thaiLink = h => String(h).replace(/(<[^>]+>)|([\u0e00-\u0e7f]+)/g, (m, tag, th) => tag ? tag :
    `<span class="cu-th" data-th="${th}">` + (ROM[th] ? `<ruby>${th}<rt>${ROM[th]}</rt></ruby>` : th) + `</span>`);
  const FIGS = {hist:{intro:"timeline",0:"buffer"}, rel:{0:"alms",2:"spirit"}, cul:{intro:"wai",2:"festival"}, arch:{intro:"chedis",0:"house",1:"roof"}, pol:{intro:"powers"}};
  const figOf = (id, pos) => { const k = (FIGS[id] || {})[pos]; return k ? `<figure class="cu-fig">${CULART.fig(k)}</figure>` : ""; };
  let cur = "hist", inited = false;
  function tab(){ return TABS.find(x => x.id === cur); }
  function render(){
    const T = tab();
    const chips = TABS.map(x => `<button class="cat-btn${x.id === cur ? " active" : ""}" data-t="${x.id}"><span class="ico-w">${ART.ui(x.ic)}</span> ${x.t}</button>`).join("");
    const time = T.time.map(r => `<div class="cu-row"><div class="cu-k">${esc(r[0])}</div><div class="cu-b"><b>${thaiLink(r[1])}</b><span>${thaiLink(esc(r[2]))}</span></div></div>`).join("");
    const secs = T.secs.map((s, i) => `<div class="cu-sec"><h3>${thaiLink(esc(s.h))}</h3>${s.p.map(p => `<p>${thaiLink(p)}</p>`).join("")}</div>` + figOf(T.id, i)).join("");
    const words = T.words.map(w => `<button class="cu-w" data-th="${esc(w[0])}"><span class="cu-wt">${esc(w[0])}</span><span class="cu-wr">${esc(w[1])}</span><span class="cu-wz">${esc(w[2])}</span></button>`).join("");
    $("culBody").innerHTML = `<div class="cu-chips">${chips}</div>
      <div class="cu-head"><div><b>${esc(T.th)}</b><small>${esc(T.ro)}</small></div><button class="rd-say" data-th="${esc(T.th)}" aria-label="朗讀">🔊</button></div>
      <p class="cu-intro">${thaiLink(T.intro)}</p>${figOf(T.id, "intro")}
      <div class="cu-time">${time}</div>${secs}
      <h3 class="cu-wh">相關單字 <span>點一下聽發音</span></h3><div class="cu-words">${words}</div>`;
    ICONIZE && ICONIZE.run && ICONIZE.run($("culBody"));
  }
  function init(){
    if(inited) return; inited = true;
    $("culBody").addEventListener("click", e => {
      const c = e.target.closest("[data-t]"); if(c){ cur = c.dataset.t; render(); window.scrollTo(0, 0); return; }
      const w = e.target.closest("[data-th]"); if(w) speak(w.dataset.th);
    });
    render();
  }
  function allTexts(){ const o = []; TABS.forEach(t => { o.push(t.th); t.words.forEach(w => o.push(w[0])); }); return o; }
  return {init, render, allTexts};
})();

function hideCul(){
  document.getElementById("culView").style.display = "none";
  document.getElementById("culBtn").classList.remove("active");
}
["refBtn","flashBtn","mapBtn","travelBtn","phraseBtn","alphaBtn","regionBtn","readBtn"].forEach(id => document.getElementById(id).addEventListener("click", hideCul));
{ const ci = document.getElementById("culBtnIc"); ci.className = "ico-w"; ci.innerHTML = ART.ui("rd_culture"); }
document.getElementById("culBtn").onclick = () => {
  currentMode = "cul";
  hideTravel(); hidePhrases(); hideAlpha(); hideRegion(); hideRead();
  ["refBtn","flashBtn","mapBtn"].forEach(id => document.getElementById(id).classList.remove("active"));
  document.getElementById("culBtn").classList.add("active");
  ["referenceView","flashcardView","mapView"].forEach(id => document.getElementById(id).style.display = "none");
  document.getElementById("culView").style.display = "block";
  setChrome(false);
  CUL.init();
};

