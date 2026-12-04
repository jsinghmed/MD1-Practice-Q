// The SAMS office. The room and robots are pictures rendered in real 3D (sams/render.py);
// labels, hover areas, status lights and movement are drawn on top so every part stays clickable and sharp.
window.SAMS_ROOM = function(){
const D = {"view":[12,-30,1976,1527],"w":2000,"h":1509,"robots":{"blue":{"x":589,"y":758,"w":179,"h":265,"foot":[664.9,1036.5],"head":[664.9,778.1],"grounded":false},"green":{"x":1102,"y":659,"w":198,"h":287,"foot":[1220.4,912.0],"head":[1220.4,674.7],"grounded":true},"orange":{"x":992,"y":382,"w":201,"h":285,"foot":[1074.2,634.0],"head":[1074.2,396.7],"grounded":true},"purple":{"x":1555,"y":730,"w":177,"h":289,"foot":[1627.5,983.7],"head":[1627.5,746.4],"grounded":true},"red":{"x":868,"y":963,"w":172,"h":279,"foot":[955.0,1211.3],"head":[955.0,974.0],"grounded":true},"yellow":{"x":376,"y":608,"w":142,"h":289,"foot":[446.7,861.7],"head":[446.7,624.4],"grounded":true}},"hot":{"ideas":["193,552 521,368 539,378 539,615 211,799 193,789"],"vault":["573,299 775,186 968,294 968,600 766,713 573,605"],"board":["950,113 964,105 1315,301 1315,555 1301,562 950,366"],"library":["1274,402 1342,364 1535,472 1535,736 1468,774 1274,665"],"kanban":["1544,465 1558,458 1873,634 1873,898 1859,905 1544,729"],"desk":["627,658 807,558 1162,756 1162,1020 982,1121 627,922"],"gate":["1288,808 1355,771 1414,803 1414,1035 1346,1073 1288,1040","1027,954 1094,916 1153,949 1153,1181 1085,1219 1027,1186"]},"points":{"ideas":[240,541],"vault":[865,379],"board":[1238,258],"library":[1427,446],"kanban":[1783,588],"desk":[825,1109],"gate":[1220,1012]}};
const small = innerWidth < 700, k = small ? 1.7 : 1, V = "?v=1";
const NAMES = ["blue","green","orange","purple","red","yellow"];
const AGENTS = ["Builder","Bug Catcher","Mechanic","Second Opinion","Guard","Librarian"];
// robots hidden partly behind furniture can only breathe; the ones in open floor can walk
const MOVE = {blue:"sit", green:"stroll", orange:"idle", purple:"patrol", red:"guard", yellow:"idle"};
const attr = (s)=>`tabindex="0" role="button" aria-label="${s}"`;
let s = `<defs><radialGradient id="ground"><stop offset="0" stop-color="#000" stop-opacity=".30"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
<filter id="lift" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="0" dy="6" stdDeviation="9" flood-color="#0f172a" flood-opacity=".18"/></filter></defs>
<image href="sams/3d/room.webp${V}" x="0" y="0" width="${D.w}" height="${D.h}"/>`;
Object.entries(D.hot).forEach(([key,list])=>list.forEach(p=>s += `<polygon class="hot" data-h="${key}" points="${p}"/>`));
// far robots first so nearer ones overlap them
[..."orange,green,purple,yellow,blue,red".split(",")].forEach(n=>{
  const r = D.robots[n], i = NAMES.indexOf(n), cx = r.head[0], top = r.head[1] - 22*k;
  s += `<g class="bot" data-a="${i}" ${attr(AGENTS[i])}><g class="${MOVE[n]}">`
    + (r.grounded ? `<ellipse cx="${r.foot[0]}" cy="${r.foot[1]+4}" rx="66" ry="30" fill="url(#ground)"/>` : "")
    + `<image class="body" href="sams/3d/${n}.webp${V}" x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}"/>`
    + `<circle class="state" cx="${cx}" cy="${top}" r="${11*k}" fill="#9ca3af" stroke="#fff" stroke-width="${4*k}"/>`
    + `<g class="nametag" transform="translate(${cx},${top-26*k}) scale(${k})"><rect x="-100" y="-30" width="200" height="40" rx="12" fill="#111827"/><text y="-3" text-anchor="middle" font-size="24" font-weight="600" fill="#fff">${AGENTS[i]}</text></g></g></g>`;
});
const COL = {ideas:"#eab308", vault:"#16a34a", board:"#7c3aed", library:"#16a34a", kanban:"#ea8a1a", desk:"#2563eb", gate:"#16a34a"};
const TXT = {ideas:["Whiteboard","Ideas & planning"], vault:["Vault","Saved progress"], board:["Design Board","Open JJ QBank"], library:["Skills Library","Rulebook"], kanban:["Kanban Wall","Recent updates"], desk:["Desk 01","Daily report"], gate:["Security Gate","Access control"]};
const AT = {ideas:[-205,-85], vault:[-255,45], board:[-40,-80], library:[-10,-75], kanban:[-45,-75], desk:[-290,25], gate:[130,-5]};
const label = (key, x, y, color, title, sub) => {
  const w = Math.max(title.length*17, small ? 0 : sub.length*13) + 76, h = small ? 58 : 88, f = small ? k : 1;
  const [vx,vy,vw,vh] = D.view; x = Math.max(vx+6, Math.min(x, vx+vw-w*f-6)); y = Math.max(vy+6, Math.min(y, vy+vh-h*f-6));
  return `<g class="label" data-l="${key}" ${attr(title+": "+sub)} transform="translate(${x},${y}) scale(${f})"><rect width="${w}" height="${h}" rx="14" fill="#fff" fill-opacity=".97" filter="url(#lift)"/>`
    + `<circle cx="28" cy="${small?29:31}" r="9" fill="${color}"/><text x="50" y="${small?39:40}" font-size="29" font-weight="700" fill="#111827">${title}</text>`
    + (small ? "" : `<text x="50" y="70" font-size="23" fill="#4b5563">${sub}</text>`) + `</g>`;
};
Object.keys(TXT).forEach(key=>{ const p = D.points[key]; s += label(key, p[0]+AT[key][0], p[1]+AT[key][1], COL[key], TXT[key][0], TXT[key][1]); });
s += label("sage", D.view[0]+10, D.view[1]+D.view[3]-110, "#0f766e", "Dr. Sage", "AI study advisor");
return `<svg id="room" viewBox="${D.view.join(" ")}" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg" font-family="Inter,system-ui,sans-serif" role="group" aria-label="3D office with six robots">${s}</svg>`;
};
