// SAMS office drawing: an isometric room made entirely of vectors, so it stays sharp at any size.
window.SAMS_ROOM = function(){
"use strict";
const OX = 332, OY = 136;
const P = (x,y,z=0) => [OX + (x-y)*0.866, OY + (x+y)*0.5 - z];
const pts = a => a.map(p=>P(...p).map(n=>n.toFixed(1)).join(",")).join(" ");
const poly = (a, fill, extra="") => `<polygon points="${pts(a)}" fill="${fill}" ${extra}/>`;
const line = (a, b, stroke, w=1.5, extra="") => { const [x1,y1] = P(...a), [x2,y2] = P(...b); return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" ${extra}/>`; };
// box: top, face toward lower-left (+y), face toward lower-right (+x)
const box = (x,y,z,w,d,h,t,l,r,extra="") => `<g ${extra}>` +
  poly([[x,y+d,z],[x+w,y+d,z],[x+w,y+d,z+h],[x,y+d,z+h]], l) +
  poly([[x+w,y,z],[x+w,y+d,z],[x+w,y+d,z+h],[x+w,y,z+h]], r) +
  poly([[x,y,z+h],[x+w,y,z+h],[x+w,y+d,z+h],[x,y+d,z+h]], t) + `</g>`;
// draw flat artwork on a vertical plane; u runs along the wall, v runs down from height z
const alongX = (x,y,z) => { const [a,b] = P(x,y,z); return `matrix(.866,.5,0,1,${a},${b})`; };   // wall facing lower-left
const alongY = (x,y,z) => { const [a,b] = P(x,y,z); return `matrix(.866,-.5,0,1,${a},${b})`; };  // wall facing lower-right (y = far end of u=0)
const shadow = (x,y,rx) => { const [a,b] = P(x,y,0); return `<ellipse cx="${a}" cy="${b}" rx="${rx}" ry="${rx*.45}" fill="#0f172a" opacity=".16"/>`; };

const COLORS = {blue:["#7fb0ff","#2563eb","#173a8a"], green:["#86e3a5","#16a34a","#0c5a2b"], orange:["#ffc17a","#ea7a12","#8a4306"],
  purple:["#c4a2ff","#7c3aed","#3f1a85"], red:["#ff9a92","#dc2626","#7f1515"], yellow:["#ffe58a","#e5ac08","#8a6502"]};
const defs = Object.entries(COLORS).map(([n,c])=>`<radialGradient id="g-${n}" cx=".35" cy=".28" r=".85"><stop offset="0" stop-color="${c[0]}"/><stop offset=".55" stop-color="${c[1]}"/><stop offset="1" stop-color="${c[2]}"/></radialGradient>`).join("");

// robot drawn with its feet at (0,0)
function robot(color, pose){
  const f = `url(#g-${color})`, dk = COLORS[color][2];
  const arm = (x1,y1,x2,y2,cls="") => `<g class="${cls}" style="transform-origin:${x1}px ${y1}px"><path d="M${x1} ${y1} Q${(x1+x2)/2+(x2>x1?5:-5)} ${(y1+y2)/2+3} ${x2} ${y2}" stroke="${f.startsWith("url")?COLORS[color][1]:f}" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="${x2}" cy="${y2}" r="4.4" fill="${f}"/></g>`;
  const legs = pose==="sit"
    ? `<path d="M-8 -20 L-2 -24 L8 -28" stroke="${dk}" stroke-width="9" fill="none" stroke-linecap="round"/>`
    : `<g class="leg1"><rect x="-12" y="-22" width="9" height="19" rx="4.5" fill="${f}"/><ellipse cx="-8" cy="-2.5" rx="8" ry="4.5" fill="${dk}"/></g><g class="leg2"><rect x="3" y="-22" width="9" height="19" rx="4.5" fill="${f}"/><ellipse cx="8" cy="-2.5" rx="8" ry="4.5" fill="${dk}"/></g>`;
  const arms = pose==="sit" ? arm(-13,-38,2,-30,"tapL") + arm(13,-38,22,-34,"tapR")
    : pose==="wave" ? arm(-13,-39,-21,-24) + arm(13,-40,29,-53,"wave")
    : pose==="reach" ? arm(-13,-40,-29,-51,"wave") + arm(13,-39,21,-24)
    : arm(-13,-39,-20,-22,"swingL") + arm(13,-39,20,-22,"swingR");
  return legs + `<path d="M-15 -42 Q-15 -50 0 -50 Q15 -50 15 -42 L12 -23 Q10 -17 0 -17 Q-10 -17 -12 -23 Z" fill="${f}"/>
    <circle cx="0" cy="-34" r="4" fill="#e2f6ff" opacity=".9"/>
    <rect x="-4" y="-54" width="8" height="6" fill="${dk}"/>
    <g class="head"><ellipse cx="0" cy="-66" rx="17" ry="15" fill="${f}"/>
    <rect x="-11" y="-72" width="22" height="14" rx="7" fill="#0b1220"/>
    <circle class="eye" cx="-4.5" cy="-65" r="2.6" fill="#7dd3fc"/><circle class="eye" cx="4.5" cy="-65" r="2.6" fill="#7dd3fc"/>
    <ellipse cx="-7" cy="-76" rx="5" ry="2.5" fill="#fff" opacity=".55"/>
    <rect x="-20" y="-70" width="5" height="9" rx="2.5" fill="${dk}"/><rect x="15" y="-70" width="5" height="9" rx="2.5" fill="${dk}"/></g>` + arms;
}
function agent(i, name, color, pose, x, y, move, z=0){
  const [a,b] = P(x,y,z);
  return `<g class="bot" data-a="${i}" tabindex="0" role="button" aria-label="${name}" transform="translate(${a},${b})"><g class="move ${move}">${z?"":`<ellipse cx="0" cy="0" rx="19" ry="8" fill="#0f172a" opacity=".16"/>`}<g class="body">${robot(color,pose)}</g>
    <circle class="state" cx="0" cy="-90" r="5" fill="#9ca3af" stroke="#fff" stroke-width="2"/>
    <g class="nametag" transform="translate(0,-106)"><rect x="-40" y="-10" width="80" height="17" rx="8.5" fill="#111827"/><text y="2" text-anchor="middle" font-size="9.5" font-weight="700" fill="#fff">${name}</text></g></g></g>`;
}
function label(key, title, sub, color, x, y){
  const w = Math.max(title.length*6.6, sub.length*5) + 30;
  return `<g class="label" data-l="${key}" tabindex="0" role="button" aria-label="${title}" transform="translate(${x},${y})"><rect width="${w}" height="34" rx="8" fill="#fff" stroke="#e5e7eb" filter="url(#soft)"/><circle cx="12" cy="13" r="3.5" fill="${color}"/><text x="21" y="16.5" font-size="10.5" font-weight="700" fill="#111827">${title}</text><text x="21" y="28" font-size="8.5" fill="#6b7280">${sub}</text></g>`;
}

let s = `<defs>${defs}<filter id="soft" x="-30%" y="-30%" width="160%" height="180%"><feDropShadow dx="0" dy="3" stdDeviation="4" flood-opacity=".12"/></filter>
 <linearGradient id="floor" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f7f8fb"/><stop offset="1" stop-color="#dfe2ea"/></linearGradient>
 <linearGradient id="wood" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8a5a3b"/><stop offset=".5" stop-color="#a5714c"/><stop offset="1" stop-color="#7c4f33"/></linearGradient>
 <linearGradient id="steel" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d5d9df"/><stop offset="1" stop-color="#8d95a1"/></linearGradient></defs>`;
// floor and walls
s += box(0,0,-16,440,370,16,"url(#floor)","#c8ccd6","#b9bec9");
for (let i=55;i<440;i+=55) s += line([i,0,0],[i,370,0],"#d6d9e2",.7);
for (let j=55;j<370;j+=55) s += line([0,j,0],[440,j,0],"#d6d9e2",.7);
s += box(-9,-9,0,9,379,52,"#fafbfd","#d9dde6","#e9ebf2");
s += box(0,-9,0,440,9,122,"#fafbfd","#eef0f6","#d4d8e1");
// design board
s += `<g class="hot" data-l="board" transform="${alongX(28,0,114)}"><rect width="146" height="88" rx="3" fill="#fff" stroke="#374151" stroke-width="3"/>
 <g fill="#cbd5e1"><rect x="8" y="9" width="44" height="5"/><rect x="8" y="19" width="34" height="3"/><rect x="8" y="26" width="40" height="3"/><rect x="8" y="33" width="28" height="3"/></g>
 <g fill="none" stroke="#94a3b8"><rect x="8" y="43" width="20" height="14"/><rect x="38" y="43" width="20" height="14"/><rect x="22" y="66" width="20" height="14"/><path d="M18 57v5h14v4M48 57v5H32"/></g>
 <rect x="68" y="9" width="32" height="30" fill="#93c5fd"/><rect x="104" y="9" width="34" height="30" fill="#c4b5fd"/><rect x="68" y="44" width="70" height="36" fill="#1f2937"/><path d="M74 72l14-15 11 9 15-18 17 13" stroke="#34d399" stroke-width="2.5" fill="none"/></g>`;
// skills library shelf
s += box(192,0,0,82,30,96,"#4b5563","#1f2937","#374151",`class="hot" data-l="library"`);
const binder = ["#f3f4f6","#e5e7eb","#d1d5db","#f9fafb"];
s += `<g class="hot" data-l="library" transform="${alongX(192,30,96)}">${[6,36,66].map((v,r)=>Array.from({length:9},(_,i)=>`<rect x="${6+i*8}" y="${v+(i*r%4)}" width="6.5" height="${24-(i*r%4)}" fill="${binder[(i+r)%4]}"/><rect x="${7.5+i*8}" y="${v+14}" width="3.5" height="5" fill="#6b7280"/>`).join("")+`<rect x="3" y="${v+24}" width="76" height="3" fill="#6b7280"/>`).join("")}</g>`;
// kanban wall
s += `<g class="hot" data-l="kanban" transform="${alongX(292,0,112)}"><rect width="140" height="90" fill="#fff" stroke="#9ca3af" stroke-width="2"/>
 ${["Backlog","In Progress","Review","Done"].map((t,c)=>`<text x="${6+c*34}" y="11" font-size="5.5" font-weight="700" fill="#374151">${t}</text>`+[0,1,2].slice(0,3-(c%2)).map(r=>`<rect x="${5+c*34}" y="${17+r*22}" width="28" height="18" rx="2" fill="${["#fde68a","#bfdbfe","#fbcfe8","#bbf7d0"][(c+r)%4]}"/><rect x="${8+c*34}" y="${22+r*22}" width="18" height="2" fill="#6b7280" opacity=".6"/><rect x="${8+c*34}" y="${27+r*22}" width="13" height="2" fill="#6b7280" opacity=".4"/>`).join("")).join("")}</g>`;
// vault
s += shadow(55,125,58);
s += box(12,76,0,76,84,112,"#dfe3e8","#b4bac4","url(#steel)",`class="hot" data-l="vault"`);
s += `<g class="hot" data-l="vault" transform="${alongY(88,160,112)}"><rect x="9" y="10" width="66" height="92" rx="4" fill="none" stroke="#6b7280" stroke-width="2.5"/><circle cx="45" cy="55" r="19" fill="#9aa2ae" stroke="#4b5563" stroke-width="3"/><g class="wheel" style="transform-origin:45px 55px">${[0,60,120].map(d=>`<line x1="23" y1="55" x2="67" y2="55" stroke="#374151" stroke-width="3.5" stroke-linecap="round" transform="rotate(${d} 45 55)"/>`).join("")}</g><circle cx="45" cy="55" r="6" fill="#1f2937"/><rect x="15" y="20" width="7" height="16" fill="#4b5563"/><rect x="15" y="76" width="7" height="16" fill="#4b5563"/></g>`;
s += agent(3,"Second Opinion","purple","wave",372,78,"patrol");
s += agent(2,"Mechanic","orange","reach",132,92,"patrol d1");
s += agent(1,"Bug Catcher","green","walk",232,118,"stroll");
// standing whiteboard
s += line([34,208,0],[34,208,102],"#6b7280",4) + line([34,338,0],[34,338,102],"#6b7280",4) + line([20,208,0],[52,208,0],"#6b7280",4) + line([20,338,0],[52,338,0],"#6b7280",4);
s += `<g class="hot" data-l="ideas" transform="${alongY(34,338,106)}"><rect width="130" height="80" rx="3" fill="#fff" stroke="#9ca3af" stroke-width="2.5"/><g fill="none" stroke="#64748b" stroke-width="1.4"><rect x="10" y="12" width="26" height="15"/><rect x="52" y="12" width="26" height="15"/><rect x="94" y="12" width="26" height="15"/><path d="M36 19h16M78 19h16M65 27v13M65 40H30v9M65 40h38v9"/><circle cx="30" cy="59" r="10"/><rect x="88" y="50" width="30" height="17"/></g><path d="M52 64q8-10 16 0t16 0" stroke="#2563eb" stroke-width="1.6" fill="none"/></g>`;
s += agent(5,"Librarian","yellow","reach",104,282,"draw");
// desk with two monitors
s += shadow(228,262,84);
s += box(160,204,0,10,66,40,"#6b4630","#5b3a27","#4d3020") + box(268,204,0,34,66,40,"#9a6a47","#7c4f33","#6b4630");
s += box(154,198,40,154,76,7,"url(#wood)","#6b4630","#5b3a27");
const monitor = x => box(x+25,212,47,8,5,9,"#4b5563","#374151","#1f2937") + box(x,210,56,60,5,40,"#374151","#111827","#030712") +
  `<g transform="${alongX(x+3,215,93)}"><rect width="54" height="34" fill="#0f172a"/>${[4,9,14,19,24,29].map((v,i)=>`<rect class="code" style="animation-delay:${i*.35}s" x="${4+(i%3)*4}" y="${v}" width="${[30,22,36,18,28,24][i]}" height="2" fill="${["#34d399","#60a5fa","#e5e7eb","#fbbf24"][i%4]}"/>`).join("")}</g>`;
s += `<g class="hot" data-l="desk">${monitor(168)}${monitor(234)}${box(196,240,47,48,16,3,"#f3f4f6","#cbd5e1","#d1d5db")}${box(264,245,47,9,9,12,"#fff","#e5e7eb","#d1d5db")}</g>`;
s += box(285,218,47,12,12,10,"#6b7280","#4b5563","#374151"); { const [a,b] = P(291,224,57); s += `<g transform="translate(${a},${b})" fill="#16a34a"><ellipse cx="-5" cy="-7" rx="4" ry="9" transform="rotate(-30)"/><ellipse cx="5" cy="-7" rx="4" ry="9" transform="rotate(30)"/><ellipse cy="-11" rx="4" ry="10"/></g>`; }
// chair and the Builder
s += shadow(205,320,32) + line([205,320,0],[205,320,20],"#9ca3af",5) + line([188,320,2],[222,320,2],"#9ca3af",4) + line([205,303,2],[205,337,2],"#9ca3af",4);
s += box(186,303,19,38,34,7,"#f3f4f6","#d1d5db","#c4c9d2");
s += agent(0,"Builder","blue","sit",204,314,"type",9);
s += box(186,336,24,38,7,38,"#f9fafb","#e5e7eb","#d1d5db");
// security gate
const gate = (x,y) => shadow(x+11,y+14,22) + box(x,y,0,22,26,82,"#eef0f4","#b9bfc9","url(#steel)",`class="hot" data-l="gate"`) + `<g class="hot" data-l="gate" transform="${alongY(x+22,y+26,76)}"><rect x="5" y="6" width="16" height="22" rx="2" fill="#111827"/><path class="arrow" d="M13 23V12m-4 4 4-4 4 4" stroke="#34d399" stroke-width="2" fill="none"/></g>`;
s += gate(344,150);
s += poly([[355,176,12],[355,262,12],[355,262,62],[355,176,62]],"#bfe3f5",`opacity=".45" stroke="#7dd3fc"`);
s += agent(4,"Guard","red","walk",345,300,"guard");
s += gate(344,262).replace("","");
// room labels
s += label("ideas","Whiteboard","Dr. Sage's ideas","#eab308",18,168);
s += label("vault","Vault","Saved progress","#16a34a",196,112);
s += label("board","Design Board","Open JJ QBank","#7c3aed",372,22);
s += label("library","Skills Library","Rulebook","#16a34a",488,84);
s += label("kanban","Kanban Wall","Recent updates","#ea8a1a",606,140);
s += label("desk","Desk 01","Daily report","#2563eb",246,476);
s += label("gate","Security Gate","Who can enter","#16a34a",600,404);
return `<svg id="room" viewBox="0 0 730 560" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg" font-family="Inter,system-ui,sans-serif" role="group" aria-label="Isometric office with six robots">${s}</svg>`;
};
