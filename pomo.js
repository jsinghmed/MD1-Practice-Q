// Pomodoro timer + study music. A pill in the top bar (and the exam-screen bar) opens the panel.
// Timer state lives in localStorage (end time), so it survives page changes and reloads.
// Music: YouTube player kept off-screen; it plays during focus and pauses on breaks.
(function(){
  const K = "jj-pomo", LS = {get(k,d){ try{ const v = localStorage.getItem(k); return v==null ? d : JSON.parse(v); }catch(e){ return d; } }, set(k,v){ try{ localStorage.setItem(k, JSON.stringify(v)); }catch(e){} }};
  const TRACKS = [
    {name:"Saxophone study session", v:"MtJi1euDm9k"},
    {name:"Smooth jazz saxophone", v:"_ytFg0hFad8"},
    {name:"Lofi", v:"sF80I-TQiW0"},
    {name:"Ambient study music", v:"sjkrrmBnpGE"},
    {name:"Classical study music", v:"65J3eJH_yMY"},
    {name:"Brown noise", v:"0GDfOAuUvQ0"},
    {name:"Trap beats for focus", v:"7VAUDImpqGQ"},
    {name:"Study mix", v:"POH5DmNygI0"},
    {name:"Violin Trap Beat", v:"KnDmv5JAYz8"},
  ];
  let st = Object.assign({mode:"focus", round:1, end:0, left:25*60, run:false, len:{focus:25, short:5, long:15}, music:true, vol:60, track:0, custom:null}, LS.get(K, {}));
  const save = ()=>LS.set(K, st);
  const today = ()=>new Date().toISOString().slice(0,10);
  const cnt = ()=>{ const c = LS.get(K+"-n", {}); return c.d===today() ? c.n : 0; };
  const bump = ()=>LS.set(K+"-n", {d:today(), n:cnt()+1});
  const fmt = s=>{ s = Math.max(0, Math.round(s)); return String(Math.floor(s/60)).padStart(2,"0")+":"+String(s%60).padStart(2,"0"); };
  const remain = ()=>st.run ? Math.max(0, (st.end-Date.now())/1000) : st.left;
  const started = ()=>st.run || Math.round(remain()) !== st.len[st.mode]*60;
  const LAB = {focus:"Focus", short:"Short break", long:"Long break"};
  const esc = s=>String(s).replace(/[&<>"]/g, c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));

  // ---- chime
  function chime(){ try{ const A = new (window.AudioContext||window.webkitAudioContext)(); [0,0.25,0.5].forEach((t,i)=>{ const o = A.createOscillator(), g = A.createGain(); o.type="sine"; o.frequency.value=[880,1047,1319][i]; g.gain.setValueAtTime(0.0001,A.currentTime+t); g.gain.exponentialRampToValueAtTime(0.25,A.currentTime+t+0.02); g.gain.exponentialRampToValueAtTime(0.0001,A.currentTime+t+0.6); o.connect(g); g.connect(A.destination); o.start(A.currentTime+t); o.stop(A.currentTime+t+0.7); }); }catch(e){} }

  // ---- YouTube (hidden)
  let yt = null, ytReady = false, ytErr = "", ytWant = false;
  function parseYT(u){ u = String(u||"").trim(); let m;
    if ((m = u.match(/[?&]list=([\w-]+)/))) return {list:m[1]};
    if ((m = u.match(/(?:youtu\.be\/|v=|embed\/|shorts\/|live\/)([\w-]{11})/))) return {v:m[1]};
    if (/^[\w-]{11}$/.test(u)) return {v:u}; return null; }
  const cur = ()=> st.track===-1 && st.custom ? st.custom : TRACKS[st.track] || TRACKS[0];
  function loadAPI(){ if (window.YT && window.YT.Player) return makePlayer(); if (document.getElementById("ytApi")) return;
    const s = document.createElement("script"); s.id="ytApi"; s.src="https://www.youtube.com/iframe_api"; document.head.appendChild(s);
    const prev = window.onYouTubeIframeAPIReady; window.onYouTubeIframeAPIReady = ()=>{ if (prev) try{prev();}catch(e){} makePlayer(); }; }
  function makePlayer(){ if (yt) return; let box = document.getElementById("pomoYT");
    if (!box) { box = document.createElement("div"); box.id="pomoYT"; box.setAttribute("aria-hidden","true"); box.innerHTML='<div id="pomoYTp"></div>'; document.body.appendChild(box); }
    const t = cur(), pv = {autoplay:0, controls:0, loop:1, playsinline:1, rel:0};
    if (t.list) { pv.listType="playlist"; pv.list=t.list; } else pv.playlist = t.v;
    yt = new YT.Player("pomoYTp", {width:200, height:200, videoId:t.v||undefined, playerVars:pv,
      events:{ onReady:()=>{ ytReady=true; ytErr=""; try{ yt.setVolume(st.vol); resume(); }catch(e){} setTimeout(()=>{ sync(); paint(); }, 300); },
               onError:()=>{ ytErr="This video can't play here. Paste a different link."; paint(); },
               onStateChange:()=>paint() }}); }
  // remember the song and spot, so a refresh carries on where it stopped
  const tkey = t => t.list || t.v;
  function savePos(){ try{ if (!ytReady || !playing()) return; const t = cur();
    st.pos = {k:tkey(t), i:t.list ? Math.max(0, yt.getPlaylistIndex()) : 0, t:Math.floor(yt.getCurrentTime())}; save(); }catch(e){} }
  function resume(){ const t = cur(), p = st.pos; if (!p || p.k !== tkey(t) || !(p.t > 0 || p.i > 0)) return;
    if (t.list) yt.cuePlaylist({listType:"playlist", list:t.list, index:p.i, startSeconds:p.t}); else yt.cueVideoById({videoId:t.v, startSeconds:p.t}); }
  window.JJ_POMO_BUSY = () => !!st.run || playing();   // the site never reloads itself during a Pomodoro or while music plays
  setInterval(savePos, 5000); window.addEventListener("pagehide", savePos);
  function loadTrack(){ ytErr=""; st.pos = null; save(); if (!ytReady) return; const t = cur(), was = playing();
    try{ if (t.list) (was ? yt.loadPlaylist : yt.cuePlaylist).call(yt, {listType:"playlist", list:t.list}); else (was ? yt.loadVideoById : yt.cueVideoById).call(yt, t.v); }catch(e){} setTimeout(()=>{ sync(); paint(); }, 400); }
  // previous / next: songs inside a pasted playlist, otherwise the track list (your pasted video counts as the last one)
  function step(d){ const t = cur();
    if (t.list && ytReady) { try{ d<0 ? yt.previousVideo() : yt.nextVideo(); }catch(e){} setTimeout(paint, 500); return; }
    const ids = TRACKS.map((x,i)=>i).concat(st.custom ? [-1] : []), i = ids.indexOf(st.track);
    st.track = ids[((i<0?0:i)+d+ids.length) % ids.length]; save(); loadTrack(); paint(); }
  function pos(){ try{ if (!ytReady) return null; const d = yt.getDuration(), c = yt.getCurrentTime(); return d>0 ? {c, d} : null; }catch(e){ return null; } }
  const hms = s=>{ s = Math.max(0, Math.floor(s)); const h = Math.floor(s/3600), m = Math.floor(s%3600/60), x = s%60;
    return (h ? h+":"+String(m).padStart(2,"0") : String(m)) + ":" + String(x).padStart(2,"0"); };
  function seekTick(){ const r = document.getElementById("pmSeek"); if (!r || document.activeElement===r && r.dataset.drag) return; const P = pos();
    r.disabled = !P; r.max = P ? Math.floor(P.d) : 1; r.value = P ? Math.floor(P.c) : 0;
    document.getElementById("pmCur").textContent = P ? hms(P.c) : "0:00"; document.getElementById("pmDur").textContent = P ? hms(P.d) : "--:--"; }
  function playing(){ try{ return ytReady && yt.getPlayerState()===1; }catch(e){ return false; } }
  function sync(){ ytWant = st.music && st.run && st.mode==="focus";
    if (ytWant && !yt) { loadAPI(); return; }
    if (!ytReady) return;
    try{ if (ytWant) { if (!playing()) yt.playVideo(); } else if (playing()) yt.pauseVideo(); }catch(e){} }

  // ---- timer
  function setMode(m, autostart){ st.mode=m; st.left=st.len[m]*60; st.run=!!autostart; if (st.run) st.end=Date.now()+st.left*1000; save(); sync(); paint(); }
  function start(){ if (st.run) return; const r = remain(); st.run=true; st.end=Date.now()+r*1000; save(); sync(); paint(); }
  function pause(){ if (!st.run) return; st.left=remain(); st.run=false; save(); sync(); paint(); }
  // +/- on the clock: changes THIS session only, never the lengths below. Never drops under a minute, so the
  // timer cannot be nudged into finishing by accident; caps at three hours.
  function nudge(mins){ const r = remain(), n = Math.min(180*60, Math.max(Math.min(r, 60), r + mins*60));
    if (st.run) st.end = Date.now() + n*1000; else st.left = n;
    save(); paint(); }
  function reset(){ st.run=false; st.left=st.len[st.mode]*60; save(); sync(); paint(); }
  function finish(){ chime();
    if (st.mode==="focus") { bump(); const r = st.round; st.round = r%4+1; setMode(r%4===0 ? "long" : "short", true); }
    else setMode("focus", true);
    try{ if (window.Notification && Notification.permission==="granted") new Notification(st.mode==="focus" ? "Break over, back to focus" : "Focus done, take a break"); }catch(e){} }
  setInterval(()=>{ if (st.run && remain()<=0) finish(); tick(); }, 1000);

  // ---- UI
  const ICON = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2M9 3h6"/></svg>';
  const NOTE = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M9 18V5l10-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="16" cy="16" r="3"/></svg>';
  function pillHTML(){ const on = started();
    return `<button class="pomopill ${st.run?"run":""} ${st.mode!=="focus"?"brk":""}" data-pomo="1" title="Pomodoro timer and study music">${ICON}<span class="pt">${on ? fmt(remain()) : "Pomodoro"}</span>${st.run && st.mode==="focus" && st.music && playing() ? `<span class="pn">${NOTE}</span>` : ""}</button>`; }
  function mount(){ document.querySelectorAll(".pomoSlot").forEach(el=>{ if (!el.querySelector(".pomopill")) el.innerHTML = pillHTML(); }); }
  function tick(){ document.querySelectorAll(".pomopill").forEach(b=>{ const on = started();
      b.querySelector(".pt").textContent = on ? fmt(remain()) : "Pomodoro"; b.classList.toggle("run", st.run); b.classList.toggle("brk", st.mode!=="focus"); });
    const big = document.getElementById("pomoBig"); if (big) big.textContent = fmt(remain()); seekTick();
    if (st.run) { if (!document.title.startsWith("⏱")) baseTitle = document.title; document.title = "⏱ " + fmt(remain()) + " · " + LAB[st.mode]; }
    else if (document.title.startsWith("⏱")) document.title = baseTitle; }
  let baseTitle = document.title;
  function panelHTML(){ const t = cur(), np = playing();
    return `<div class="pomomodes">${["focus","short","long"].map(m=>`<button class="${st.mode===m?"on":""}" data-pm="${m}">${m==="focus"?"Focus":m==="short"?"Short":"Long"} ${st.len[m]}</button>`).join("")}</div>
      <div class="pomoadj"><button data-pn="-5" title="Take 5 minutes off this session" aria-label="Five minutes less">\u2212\u20095</button><div class="pomobig" id="pomoBig">${fmt(remain())}</div><button data-pn="5" title="Add 5 minutes to this session" aria-label="Five minutes more">+\u20095</button></div>
      <div class="pomolab">${st.mode==="focus" ? `Round ${st.round} of 4 · focus` : LAB[st.mode]}</div>
      <div class="pomoctl"><button class="pgo" data-pa="${st.run?"pause":"start"}">${st.run?"Pause":"Start"}</button><button data-pa="reset">Reset</button><button data-pa="skip" title="Skip to the next session">Skip</button></div>
      <div class="pomomus">
        <div class="pmh">${NOTE}<b>Study music</b><label class="pmsw"><input type="checkbox" id="pmOn" ${st.music?"checked":""}> On</label></div>
        <div class="pmnow"><div><div class="pmt">${esc(t.name)}</div><div class="pms">${ytErr ? `<span class="pmerr">${esc(ytErr)}</span>` : !st.music ? "Music off" : np ? "Playing" : st.run && st.mode!=="focus" ? "Paused for break" : "Plays during focus"}</div></div>
          <div class="pmbtns"><button class="pmbtn pmsk" data-pa="prev" title="${t.list?"Previous song":"Previous track"}" aria-label="Previous"><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M6 5h2v14H6zM20 5v14L9 12z"/></svg></button><button class="pmbtn" data-pa="mtoggle" title="${np?"Pause music":"Play music now"}">${np?"❚❚":"▶"}</button><button class="pmbtn pmsk" data-pa="next" title="${t.list?"Next song":"Next track"}" aria-label="Next"><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M16 5h2v14h-2zM4 5v14l11-7z"/></svg></button></div></div>
        <div class="pmseek"><span id="pmCur">0:00</span><input type="range" id="pmSeek" min="0" max="1" step="1" value="0" aria-label="Position in track" disabled><span id="pmDur">--:--</span></div>
        <div class="pmvolr" title="Volume"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg><input type="range" id="pmVol" min="0" max="100" step="1" value="${st.vol}" aria-label="Music volume"></div>
        <div class="pmpick"><select id="pmPick" aria-label="Choose study music">${TRACKS.map((x,i)=>`<option value="${i}" ${st.track===i?"selected":""}>${esc(x.name)}</option>`).join("")}${st.custom ? `<option value="-1" ${st.track===-1?"selected":""}>${esc(st.custom.name)}</option>` : ""}</select></div>
        <form class="pmform" id="pmForm"><input id="pmUrl" placeholder="Paste a YouTube link" autocomplete="off"><button>Use</button></form>
      </div>
      <div class="pomofoot"><span>Pomodoros today: <b>${cnt()}</b></span><button data-pa="lens">Lengths</button></div>
      <div class="pomolens" id="pomoLens" hidden>${["focus","short","long"].map(m=>`<label>${m==="focus"?"Focus":m==="short"?"Short break":"Long break"} <input type="number" min="1" max="120" step="1" data-pl="${m}" value="${st.len[m]}"> min</label>`).join("")}</div>`; }
  let panel = null, anchor = null;
  function place(){ if (!panel || !anchor) return; const r = anchor.getBoundingClientRect(), w = 320;
    panel.style.top = (r.bottom+8)+"px"; panel.style.left = Math.max(8, Math.min(window.innerWidth-w-8, r.right-w))+"px"; }
  function paint(){ mount(); tick(); document.querySelectorAll(".pomopill").forEach(b=>{ const n = b.querySelector(".pn"), want = st.run && st.mode==="focus" && st.music && playing();
      if (want && !n) b.insertAdjacentHTML("beforeend", `<span class="pn">${NOTE}</span>`); if (!want && n) n.remove(); });
    if (panel) { const S0 = document.getElementById("pmSeek"); if (S0 && S0.dataset.drag) return;
      const L0 = document.getElementById("pomoLens"), lensOpen = !!(L0 && !L0.hidden); panel.innerHTML = panelHTML(); if (lensOpen) document.getElementById("pomoLens").hidden = false; seekTick(); } }
  function open(btn){ if (panel) { close(); return; } anchor = btn; panel = document.createElement("div"); panel.className="pomopanel"; document.body.appendChild(panel); paint(); place(); }
  function close(){ if (panel) panel.remove(); panel = null; anchor = null; }
  document.addEventListener("click", e=>{
    const p = e.target.closest(".pomopill"); if (p) { e.preventDefault(); open(p); return; }
    if (!panel) return; if (!panel.contains(e.target)) { close(); return; }
    const n = e.target.closest("[data-pn]"); if (n) { nudge(+n.dataset.pn); return; }
    const m = e.target.closest("[data-pm]"); if (m) { setMode(m.dataset.pm, false); return; }
    const a = e.target.closest("[data-pa]"); if (a) { const k = a.dataset.pa;
      if (k==="start") start(); else if (k==="pause") pause(); else if (k==="reset") reset();
      else if (k==="skip") { st.run=false; finish(); }
      else if (k==="prev") step(-1); else if (k==="next") step(1);
      else if (k==="lens") { const L = document.getElementById("pomoLens"); L.hidden = !L.hidden; }
      else if (k==="mtoggle") { if (!yt) { st.music=true; save(); loadAPI(); ytWant=true; setTimeout(()=>{ try{ yt && ytReady && yt.playVideo(); }catch(e){} }, 1500); return; }
        try{ playing() ? yt.pauseVideo() : yt.playVideo(); }catch(e){} setTimeout(paint, 300); }
      return; }
  });
  document.addEventListener("change", e=>{
    if (e.target.id==="pmSeek") { delete e.target.dataset.drag; try{ ytReady && yt.seekTo(+e.target.value, true); }catch(er){} return; }
    if (e.target.id==="pmPick") { st.track = +e.target.value; save(); loadTrack(); paint(); return; }
    if (e.target.id==="pmOn") { st.music = e.target.checked; save(); sync(); paint(); }
    if (e.target.dataset && e.target.dataset.pl) { const v = Math.max(1, Math.min(120, Math.round(+e.target.value||1))); st.len[e.target.dataset.pl] = v; if (!st.run && st.mode===e.target.dataset.pl) st.left = v*60; save(); tick(); }
  });
  document.addEventListener("input", e=>{ if (e.target.id==="pmSeek") { e.target.dataset.drag = "1"; const c = document.getElementById("pmCur"); if (c) c.textContent = hms(+e.target.value); return; }
    if (e.target.id==="pmVol") { st.vol = +e.target.value; save(); try{ yt && ytReady && yt.setVolume(st.vol); }catch(er){} } });
  document.addEventListener("submit", e=>{ if (e.target.id!=="pmForm") return; e.preventDefault();
    const inp = document.getElementById("pmUrl"), r = parseYT(inp.value);
    if (!r) { inp.value=""; inp.placeholder="That isn't a YouTube link"; return; }
    st.custom = Object.assign({name:r.list ? "Your playlist" : "Your video"}, r); st.track = -1; save(); loadTrack(); paint(); });
  window.addEventListener("resize", place); document.addEventListener("keydown", e=>{ if (e.key==="Escape") close(); });
  new MutationObserver(mount).observe(document.documentElement, {childList:true, subtree:true});
  window.JJPOMO = {mount, open, state:()=>st};
  if (st.run && st.mode==="focus" && st.music) document.addEventListener("click", function once(){ document.removeEventListener("click", once, true); sync(); }, true);
  mount();
})();
