// =====================================================================
// JJ QBank pages: Study Planner, Study Tools, JJ Method, What's New, Settings, Help, and the dashboard widgets.
// The app runs in its own closure and hands us what we need through JJP.bind() (see index.html).
// Planner state lives in S.plan and syncs with the rest of the account:
//   S.plan = {since, hours, iv:[days], anki, pre, ramp, rest:"none"|"sat"|"sun", subj:{code:bool}, done:{taskId:1}, blocks:[{id,d,x,t,rep}], v:"week"|"day"|"month"}
// Schedules live in schedule/*.js as window.JJ_SCHED[id] = {name, start, end, ev:[{d,t,c,x,sgd,f,k,m}]}.
// =====================================================================
(function(){
  let A = null;
  const $ = id => document.getElementById(id);
  const esc = x => A ? A.esc(x) : String(x);
  const J = window.JJP = { bind(a){ A = a; } };

  // ---------- dates (local time) ----------
  const pad = n => (n < 10 ? "0" : "") + n;
  const iso = d => d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
  const parse = s => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
  const addD = (s, n) => { const d = parse(s); d.setDate(d.getDate() + n); return iso(d); };
  const today = () => iso(new Date());
  const diff = (a, b) => Math.round((parse(b) - parse(a)) / 864e5);
  const DOW = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], MON = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  const MONL = ["January","February","March","April","May","June","July","August","September","October","November","December"];
  const nice = s => { const d = parse(s); return DOW[d.getDay()] + ", " + MON[d.getMonth()] + " " + d.getDate(); };
  const longDate = s => { const d = parse(s); return MONL[d.getMonth()] + " " + d.getDate() + ", " + d.getFullYear(); };
  const t12 = t => { if (!t) return ""; let [h, m] = t.split(":").map(Number); const ap = h >= 12 ? "PM" : "AM"; h = h % 12 || 12; return h + ":" + pad(m) + " " + ap; };
  const monday = s => { const d = parse(s); const k = (d.getDay() + 6) % 7; d.setDate(d.getDate() - k); return iso(d); };
  const mins = m => m >= 60 ? (Math.floor(m / 60) + " h" + (m % 60 ? " " + (m % 60) + " min" : "")) : m + " min";

  // ---------- icons ----------
  const IC = {
    chev:'<path d="M9 6l6 6-6 6"/>', back:'<path d="M15 18l-6-6 6-6"/>', plus:'<path d="M12 5v14M5 12h14"/>', x:'<path d="M18 6L6 18M6 6l12 12"/>',
    cal:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>', clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    star:'<path d="M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.6 6.6 19.5l1.2-6L3.3 9.3l6.1-.7z"/>', search:'<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>',
    layers:'<path d="M12 2l9 5-9 5-9-5z"/><path d="M3 12l9 5 9-5M3 17l9 5 9-5"/>', spark:'<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6"/>',
    check:'<path d="M20 6L9 17l-5-5"/>', ext:'<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
    book:'<path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z"/><path d="M5 17a3 3 0 0 1 3-3h11"/>', cards:'<rect x="3" y="6" width="14" height="14" rx="2"/><path d="M7 3h12a2 2 0 0 1 2 2v12"/>',
    pen:'<path d="M4 20h4L19 9l-4-4L4 16v4z"/>', play:'<path d="M7 4.5v15l12-7.5z"/>', link:'<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>', q:'<path d="M6 3h9l4 4v14H6z"/><path d="M15 3v4h4M9 12h7M9 16h5"/>', draw:'<path d="M3 21c3-1 5-3 7-6l7-7a2 2 0 0 0-3-3l-7 7c-3 2-5 4-6 7z"/>',
    globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>', trash:'<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
    sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    gamepad:'<rect x="2" y="7" width="20" height="11" rx="5"/><path d="M7 11v3M5.5 12.5h3M15.5 12h.01M18 13.5h.01"/>', screen:'<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4"/>',
    heart:'<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>', wave:'<path d="M2 12h4l2-6 4 12 3-9 2 3h5"/>', cube:'<path d="M12 2l9 5v10l-9 5-9-5V7z"/><path d="M12 22V12M21 7l-9 5-9-5"/>',
    map:'<path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/>', lab:'<path d="M9 3h6M10 3v6L5 19a1 1 0 0 0 1 2h12a1 1 0 0 0 1-2l-5-10V3"/>'
  };
  const ic = (k, s, cls) => `<svg ${cls ? `class="${cls}" ` : ""}width="${s || 18}" height="${s || 18}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[k] || ""}</svg>`;
  J.ic = ic;

  // ---------- schedule ----------
  const SCHEDS = () => window.JJ_SCHED || {};
  let EV = null, EV_BY_D = null;
  function events(){
    if (EV) return EV;
    EV = []; Object.values(SCHEDS()).forEach(s => (s.ev || []).forEach(e => EV.push(e)));
    EV.sort((a, b) => (a.d + a.t).localeCompare(b.d + b.t));
    EV_BY_D = {}; EV.forEach(e => (EV_BY_D[e.d] ??= []).push(e));
    return EV;
  }
  const dayEv = d => (events(), EV_BY_D[d] || []);
  const schedEnd = () => Object.values(SCHEDS()).map(s => s.end).sort().pop() || "";
  const schedStart = () => Object.values(SCHEDS()).map(s => s.start).sort()[0] || "";
  const exams = () => events().filter(e => e.k === "exam");
  const BIG = /End Module Exam|NBME \d/i;
  J.nextExams = (n, from) => { from = from || today(); return exams().filter(e => e.d >= from).slice(0, n || 99); };
  J.nextExam = () => J.nextExams(1)[0] || null;
  J.daysTo = d => diff(today(), d);

  // Course codes on the schedule -> subject, color and the site section it maps to.
  const SUBJ = {
    P1:{n:"Physiology", k:"phys", sec:/physiology/i}, B1:{n:"Biochemistry", k:"bio", sec:/biochem/i}, A1:{n:"Anatomy", k:"anat", sec:/anatomy/i},
    E1:{n:"Embryology", k:"emb", sec:/embryo/i}, H1:{n:"Histology", k:"his", sec:/histolog/i}, "H1 Lab":{n:"Histology lab", k:"his", sec:/histolog/i},
    CB:{n:"Cell Biology", k:"cb", sec:/cell/i}, MG:{n:"Genetics", k:"gen", sec:/genetic/i, course:"gen"}, ETHICS:{n:"Ethics", k:"eth", course:"eth"},
    PBMR1:{n:"PBMR", k:"pbmr", course:"pbmr"}, ICM1:{n:"ICM", k:"icm"}, "ICM1 Lab":{n:"ICM lab", k:"icm"}, TBL:{n:"TBL", k:"tbl"},
    SDOH:{n:"SDOH", k:"oth"}, "Career Advising":{n:"Career advising", k:"oth"}, "NBME Orientation":{n:"NBME orientation", k:"oth"}
  };
  const SUBJ_PICK = [["phys","Physiology"],["bio","Biochemistry"],["anat","Anatomy"],["emb","Embryology"],["his","Histology"],["cb","Cell Biology"],["gen","Genetics"],["eth","Ethics"],["pbmr","PBMR"],["icm","ICM"],["tbl","TBL"]];
  const subjOf = e => SUBJ[e.c] || {n:e.c || "Class", k:"oth"};
  const SC = {phys:"#3b82f6", bio:"#8b5cf6", anat:"#ef4444", emb:"#f59e0b", his:"#ec4899", cb:"#22c55e", gen:"#14b8a6", eth:"#64748b", pbmr:"#0ea5e9", icm:"#84cc16", tbl:"#78716c", oth:"#64748b"};
  const SUBJ_N = Object.fromEntries(SUBJ_PICK);
  // which color is which class: any block (questions, videos, your own study time) with a class gets that class's color
  const subjLegend = () => `<div class="jxsleg"><b>Class colors</b>${SUBJ_PICK.map(([k, n]) => `<span><i style="background:${SC[k]}"></i>${n}</span>`).join("")}<small>Pick a class when you add a block and it takes that color. Blocks without a class stay yellow.</small></div>`;
  // a block's links: [{u, n}] (older blocks kept one link in b.u)
  const blinks = b => (b.links && b.links.length ? b.links : (b.u ? [{u:b.u, n:""}] : [])).filter(l => /^https?:\/\//i.test(l.u));
  const lname = l => l.n || l.u.replace(/^https?:\/\/(www\.)?/i, "").split("/")[0];
  const label = e => { const s = subjOf(e); return (e.c && s.k !== "oth" ? s.n + ": " : "") + e.x + (e.sgd ? " (SGD)" : ""); };

  // ---------- planner state ----------
  const DEF = {type:"", cls:false, lec:true, usmle:true, hours:4, iv:[1,3,7,14], anki:true, pre:false, ramp:10, rest:"none", v:"week",
    subj:{phys:1,bio:1,anat:1,emb:1,his:1,cb:1,gen:1,eth:1,pbmr:1,icm:0,tbl:0}, done:{}, blocks:[], weak:[], hist:[], vd:{}, ord:{}, akf:[], mb:true, miss:{}, tpl:[], roll:""};
  function P(){
    const S = A.S; S.plan ??= {};
    for (const k in DEF) if (S.plan[k] === undefined) S.plan[k] = JSON.parse(JSON.stringify(DEF[k]));
    for (const k in DEF.subj) if (S.plan.subj[k] === undefined) S.plan.subj[k] = DEF.subj[k];
    if (!S.plan.since) S.plan.since = today();
    return S.plan;
  }
  const studied = e => e.k === "class" && P().subj[subjOf(e).k];
  const isRest = d => { const r = P().rest; const w = parse(d).getDay(); return (r === "sat" && w === 6) || (r === "sun" && w === 0); };

  // Link a class to its lecture on the site, by subject and the words they share.
  const STOP = new Set("introduction part with from into their that this these those review session overview system systems structure and the of in sgd lab dissection dr sampath pradeep maria shetty metabolism regulation development formation clinical correlate correlates cardiac pressure volume blood disorders continued".split(" "));
  const words = s => String(s).toLowerCase().replace(/[^a-z0-9 ]+/g, " ").split(/\s+/).filter(w => w.length > 3 && !STOP.has(w)).map(w => w.replace(/(ies|es|s)$/, ""));
  const matchCache = {};
  // Hand-checked links for classes the word match gets wrong ("" = no lecture on the site for it).
  const LINK_FIX = {
    "P1|the Cardiac Cycle: Pressure and Volume Changes":"Lecture 4 · The Cardiac Cycle", "P1|the Cardiac Cycle: Pressure and Volume Loop":"Lecture 5 · Cardiac Output & Pressure-Volume Loops",
    "P1|the Cardiac Output":"Lecture 5 · Cardiac Output & Pressure-Volume Loops", "P1|Conductive System & Autonomic Nervous System Control of the Heart Dr. Sampath":"Lecture 3 · Effects of Cardiac Nerves",
    "P1|Cardiac Cycle Dr. Sampath":"Lecture 4 · The Cardiac Cycle", "B1|Ecosanoids Metabolism":"Lecture 5 · Eicosanoid Metabolism",
    "A1|Dissection Lab: SGD. Thoracic Wall":"Lecture 1 · Introduction to Thorax & Intercostal Spaces", "A1|Respiratory System- clinical Correlates":"", "H1|Lab: Respiratory Histology":"", "P1|Long Term Blood Pressure Regulation":"Lecture 8 · Regulation of Blood Pressure", "P1|Short Term Blood Pressure Regulation":"Lecture 8 · Regulation of Blood Pressure",
    "MG|Transcription and Structure of a Gene":"", "A1|CVS Clinical Correlates":"Lecture 6 · CVS Clinicals & Chest Radiology",
    "P1|Electrocardiogram Introduction and Lead Placement":"Lecture 9 · ECG Essentials Part 1", "P1|Electrocardiogram: Waves, Intervals and Segments":"Lecture 9 · ECG Essentials Part 1",
    "P1|Electrocardiogram: Clinical Application":"Lecture 10 · ECG Part 2: Blocks & Arrhythmias", "P1|Interpreting Pressure-volume Loops in Clinical States":"Lecture 5 · Cardiac Output & Pressure-Volume Loops",
    "P1|Venous Return":"Lecture 7 · Cardiac & Vascular Function Curves", "B1|Hemoglobinopathies":"Lecture 8 · Hemoglobin & Myoglobin",
    "H1|RBC & WBC":"Lecture 4 · Histology of Blood", "PBMR1|Developing a Research Topic and Hypothesis":"Lecture 4 · Research Question & Hypothesis", "PBMR1|Study Plan and Project Management":""
  };
  function lectureFor(e){
    const ck = e.d + e.t + e.x; if (ck in matchCache) return matchCache[ck];
    const s = subjOf(e); let out = null;
    const secs = A.sections().filter(x => s.course ? x.course === s.course : (x.course === e.m && s.sec && s.sec.test(x.name)));
    if (secs.length) {
      const sec = secs[0], lecs = A.chapters().filter(c => c.pfx === sec.prefix && /:x:Lecture \d/.test(c.key) && !c.sub && !/·.*·/.test(c.key.split(":x:")[1] || ""));
      const fix = LINK_FIX[e.c + "|" + e.x];
      let best = null;
      if (fix !== undefined) best = fix ? lecs.find(c => c.name === fix) || null : null;
      else {
        const ew = new Set(words(e.x)); let bs = 0;
        lecs.forEach(c => { const cw = words(c.name.replace(/^Lecture \d+ · /, "")), sc = cw.filter(w => ew.has(w)).length;
          // a single shared word only counts when it's most of what the class is about
          if ((sc >= 2 || (sc === 1 && ew.size <= 2)) && sc > bs) { bs = sc; best = c; } });
      }
      out = best ? {key:best.key, name:best.name, sec:sec.name} : {key:sec.prefix + ":all", name:sec.all || sec.name, sec:sec.name, whole:true};
    }
    return (matchCache[ck] = out);
  }

  // AnKing / UWorld lists that belong to a lecture chapter key like "cpr:x:Lecture 15 · Blood Groups & Transfusion"
  function akKey(chap){ const m = String(chap || "").match(/^(\w+):x:(.+)$/); return m ? m[1] + "|" + m[2] : null; }
  function linkBtns(chap, opts){
    if (!chap) return "";
    const k = akKey(chap), L = k && A.links ? A.links(k) : {};
    return `${opts && opts.q === false ? "" : `<button class="lnk sm" data-jpact='${esc(JSON.stringify({chap}))}'>Questions</button>`}${L.ak ? `<button class="lnk sm" data-anking="${esc(k)}">AnKing</button>` : ""}${L.uw ? `<button class="lnk sm" data-uworld="${esc(k)}">UWorld</button>` : ""}`;
  }
  function sectionFor(re, course){ const x = A.sections().find(s => (course ? s.course === course : true) && re.test(s.name)); return x ? x.prefix + ":all" : null; }

  // ---------- tasks for a day ----------
  // Each task: {id, type, title, sub, mins, act, steps?, ref?}
  const RAMP_NOTE = e => /NBME/i.test(e.x) ? "NBME bank in timed blocks, then redo incorrect and marked"
    : BIG.test(e.x) ? "NBME bank timed block, redo incorrect and marked, NBME study guide"
    : /Lab Exam/i.test(e.x) ? "Spotter and viva questions, 3D atlas" : /OSCE/i.test(e.x) ? "Practice the stations and checklists"
    : /Quiz/i.test(e.x) ? "Questions from the lectures it covers" : "Go back over the lectures and their questions";
  const RAMP_ACT = e => BIG.test(e.x) ? {view:"guides", label:"NBME Dashboard"} : /Lab Exam/i.test(e.x) ? {view:"viva", label:"Anatomy Lab"} : /OSCE/i.test(e.x) ? {view:"osce", label:"OSCE Room"}
    : /Genetic/i.test(e.x) ? (sectionFor(/genetic/i, "gen") ? {chap:sectionFor(/genetic/i, "gen"), label:"Genetics questions"} : null)
    : /Ethic/i.test(e.x) ? {course:"eth", label:"Ethics questions"} : /PBMR/i.test(e.x) ? (sectionFor(/./, "pbmr") ? {chap:sectionFor(/./, "pbmr"), label:"PBMR questions"} : null)
    : /Quiz/i.test(e.x) ? {view:"qbank", label:"QBank"} : null;
  function moduleEnd(m){ const x = exams().find(e => e.m === m && BIG.test(e.x) && /End Module/i.test(e.x)); return x ? x.d : schedEnd(); }
  const taskCache = {};
  // tasks for a day, after any you dragged to another day (S.plan.mv = {task id: new day})
  function tasksFor(d){
    const mv = P().mv || {}, out = baseTasks(d).filter(t => !mv[t.id] || mv[t.id] === d);
    for (const id in mv) { if (mv[id] !== d) continue; const from = id.split("|")[0]; if (from === d) continue;
      const t = baseTasks(from).find(x => x.id === id); if (t) out.push(Object.assign({}, t, {moved:from, sub:(t.sub ? t.sub + " · " : "") + "moved from " + nice(from)})); }
    return out;
  }
  function baseTasks(d){
    const p = P(), ck = d + "|" + JSON.stringify([p.iv, p.anki, p.pre, p.ramp, p.rest, p.subj, p.blocks, p.mb, missVer, p.weak.length]);
    if (taskCache[ck]) return taskCache[ck];
    const T = [], rest = isRest(d), lecs = dayEv(d).filter(studied), flex = p.type === "flex";
    if (p.anki && !flex) T.push({id:d + "|anki", type:"anki", title:"Anki reviews, spread through the day", sub:"Your own cards and AnKing, in small chunks between classes", mins:45});
    if (!rest && !flex) {
      if (p.lec) lecs.forEach(e => {
        const L = lectureFor(e), sgd = !!e.sgd;
        T.push({id:d + "|L|" + e.t + "|" + e.c, type:"lec", k:subjOf(e).k, title:label(e), sub:t12(e.t) + (L && !L.whole ? " · " + L.name : ""),
          mins:sgd ? 30 : 75, act:L ? (L.whole ? {chap:L.key, label:"All " + subjOf(e).n + " Qs"} : {chap:L.key}) : null, ref:L,
          steps:[["Go through the slides and make your own cards from memory", sgd ? 15 : 40], ["Easy and Hard questions on this lecture", sgd ? 10 : 20, L && !L.whole ? L.key : null], ["Turn misses into new cards", sgd ? 5 : 15]]});
      });
      const prev = dayEv(addD(d, -1)).filter(e => studied(e) && !e.sgd && ["phys","bio","anat","emb","his","cb","gen"].includes(subjOf(e).k));
      if (prev.length && p.usmle) { const st = []; prev.forEach(e => { const L = lectureFor(e); const nm = L && !L.whole ? L.name.replace(/^Lecture \d+ · /, "") : e.x; if (!st.some(x => x[0].endsWith(nm))) st.push([subjOf(e).n + ": " + nm, 10, L && !L.whole ? L.key : null, 1]); });
        T.push({id:d + "|usmle", type:"usmle", title:"USMLE-style questions on yesterday's lectures", sub:"UWorld IDs, AnKing cards and the Mehlman pages on each question", mins:Math.min(60, 15 * st.length), steps:st}); }
      if (p.pre) { let n = addD(d, 1), k = 0; while (!dayEv(n).length && k++ < 4) n = addD(n, 1);
        const nx = dayEv(n).filter(e => studied(e) && !e.sgd);
        if (nx.length) T.push({id:d + "|pre", type:"pre", title:"Skim the slides for " + DOW[parse(n).getDay()] + "'s lectures", sub:nx.map(e => subjOf(e).n).filter((v, i, a) => a.indexOf(v) === i).join(", "), mins:20}); }
    }
    // spaced reviews: a lecture comes back after each interval (moved past a rest day)
    // Spaced reviews, one task per earlier class day and interval, with each lecture as a step.
    // A review that would land on a rest day moves to the day after.
    const reviewSrc = [];
    p.iv.forEach(n => { reviewSrc.push([addD(d, -n), n]); if (isRest(addD(d, -1))) reviewSrc.push([addD(d, -n - 1), n]); });
    if (!rest && !flex) reviewSrc.forEach(([sd, n]) => {
      const L = []; dayEv(sd).filter(e => studied(e) && !e.sgd && !["icm","tbl","oth"].includes(subjOf(e).k) && d <= moduleEnd(e.m)).forEach(e => {
        const l = lectureFor(e), nm = l && !l.whole ? l.name.replace(/^Lecture \d+ · /, "") : e.x, key = l ? l.key : e.x;
        if (!L.some(x => x.key === key)) L.push({key, nm, chap:l ? l.key : null, subj:subjOf(e).n});
      });
      if (!L.length) return;
      T.push({id:d + "|R|" + sd, type:"rev", title:"Review " + DOW[parse(sd).getDay()] + "'s lectures · Day " + n, sub:L.map(x => x.nm).join(", "), mins:Math.min(60, 12 * L.length),
        act:L[0].chap ? {chap:L[0].chap} : null, steps:L.map(x => [x.subj + ": " + x.nm + " · redo incorrect, then Hard", 12, x.chap])});
    });
    // exam ramp-up
    if (!flex) exams().forEach(e => {
      const left = diff(d, e.d); if (left < 1) return;
      const span = BIG.test(e.x) ? p.ramp : Math.min(3, p.ramp);
      if (left > span || rest && !BIG.test(e.x)) return;
      T.push({id:d + "|X|" + e.d + "|" + e.x, type:"ramp", title:"Prep: " + e.x, sub:(left === 1 ? "Tomorrow" : "In " + left + " days") + " · " + RAMP_NOTE(e), mins:BIG.test(e.x) ? 120 : 45, act:RAMP_ACT(e)});
    });
    // missed questions and weak points come back a few days later
    if (p.mb) {
      const L = missFor(addD(d, -MISS_GAP));
      const W = (p.weak || []).filter(w => [3, 7].some(n => iso(new Date(w.at)) === addD(d, -n)));
      if (L.length || W.length) T.push({id:d + "|W", type:"weak", title:"Missed questions and weak points", sub:[L.length ? L.reduce((a, x) => a + x.n, 0) + " missed " + MISS_GAP + " days ago" : "", W.length ? W.length + " weak point" + (W.length > 1 ? "s" : "") : ""].filter(Boolean).join(" · "),
        mins:Math.min(60, Math.max(10, L.reduce((a, x) => a + x.n, 0) * 2 + W.length * 10)),
        steps:L.map(x => [x.subj + ": " + x.nm + " · redo " + x.n + " missed" + (x.left ? (x.left < x.n ? " (" + x.left + " left)" : "") : " (all fixed)"), 2 * x.n, x.key, 0, 1, !x.left]).concat(W.map(w => ["Weak point: " + w.x, 10]))});
    }
    // your own blocks
    p.blocks.forEach(b => { if (b.d === d || (b.rep && b.d <= d && parse(b.d).getDay() === parse(d).getDay()))
      T.push({id:"B|" + b.id + "|" + d, type:"me", k:b.c || "", title:b.x, sub:[b.c && SUBJ_N[b.c], b.t ? t12(b.t) : (b.rep ? "Every " + DOW[parse(b.d).getDay()] : "All day"), b.pg ? b.pg + " page" + (b.pg == 1 ? "" : "s") : "", b.n ? b.n + " Anki card" + (b.n == 1 ? "" : "s") : ""].filter(Boolean).join(" · "),
        mins:b.m || 0, mine:b.id, col:b.col || ((b.c || qsSubj(b.qs)) ? SC[b.c || qsSubj(b.qs)] : ""), links:blinks(b), note:b.note || "", qs:b.qs || null, day:d, pg:b.pg || 0, tm:b.t || "", rep:!!b.rep, vid:b.vid || ""}); });
    return (taskCache[ck] = T);
  }
  const isDone = t => t.steps ? t.steps.every((s, i) => P().done[t.id + ":" + i] || s[5]) : !!P().done[t.id];
  const stepsDone = t => t.steps ? t.steps.filter((s, i) => P().done[t.id + ":" + i] || s[5]).length : 0;
  J.tasksFor = tasksFor;

  // ---------- rendering pieces ----------
  const TY = {anki:["Anki","t-anki"], lec:["Lecture","t-lec"], usmle:["USMLE Qs","t-usmle"], rev:["Review","t-rev"], ramp:["Exam prep","t-ramp"], pre:["Pre-read","t-pre"], me:["My block","t-me"], weak:["Weak points","t-weak"]};
  function taskRow(t, opts){
    opts = opts || {};
    const done = isDone(t), ty = TY[t.type];
    const act = t.act ? `<button class="pbtn" data-jpact='${esc(JSON.stringify(t.act))}'>${t.act.label || (t.act.chap ? (t.type === "rev" ? "Start review" : "Questions") : "Open")}</button>` : "";
    let steps = "";
    if (t.steps && opts.steps !== false) steps = `<div class="psteps">` + t.steps.map((s, i) => { const on = !!P().done[t.id + ":" + i] || !!s[5];
      return `<div class="pstepw"><button class="pstep ${on ? "on" : ""}" data-jpstep="${esc(t.id)}" data-i="${i}"><span class="pchk sm">${on ? ic("check", 11) : ""}</span>${esc(s[0])}</button><span class="plinks">${s[4] && s[2] ? `<button class="lnk sm" data-jxmiss="${esc(s[2])}">Redo missed</button>` : s[2] ? linkBtns(s[2], {q:true}) : ""}</span></div>`; }).join("") + `</div>`;
    const own = t.mine && !opts.noDel, drag = opts.drag ? ` draggable="true" data-jxdrag="${esc(t.id)}"` : "";
    const sel = opts.sel && t.mine && !t.rep ? `<button class="jxsel ${selIds.has(t.mine) ? "on" : ""}" data-jxsel="${esc(t.mine)}" aria-label="Select">${selIds.has(t.mine) ? ic("check", 11) : ""}</button>` : "";
    return `<div class="ptask ${done ? "done" : ""} ${t.type} ${t.col ? "hasc" : ""}"${t.col ? ` style="--tc:${esc(t.col)}"` : ""}${drag}>${sel}
      <button class="pchk" data-jpdone="${esc(t.id)}" aria-label="${done ? "Mark not done" : "Mark done"}">${done ? ic("check", 13) : ""}</button>
      <div class="ptt"><b>${esc(t.title)}</b><small>${esc(t.sub || "")}${t.steps && opts.steps === false ? ` · ${stepsDone(t)}/${t.steps.length} steps` : ""}</small>${t.note ? `<p class="jxnote">${esc(t.note)}</p>` : ""}${t.links && t.links.length ? `<span class="jxlinks">${t.links.map(l => `<a class="lnk sm" href="${esc(l.u)}" target="_blank" rel="noopener">${ic("link", 12)}${esc(lname(l))}</a>`).join("")}</span>` : ""}${steps}</div>
      <span class="ptype ${ty[1]}">${ty[0]}</span>${t.mins ? `<span class="pmins">${mins(t.mins)}</span>` : `<span class="pmins"></span>`}
      ${opts.noAct ? "" : act}${t.type === "lec" && t.act && t.act.chap && opts.steps !== false ? `<span class="plinks">${linkBtns(t.act.chap, {q:false})}</span>` : ""}${t.qs ? qsBtn(t) : ""}${own ? `<button class="pdel" data-jxedit="${esc(t.mine)}" title="Edit">${ic("pen", 15)}</button><button class="pdel" data-jxdup="${esc(t.mine)}" title="Duplicate">${ic("layers", 15)}</button><button class="pdel" data-jpdel="${esc(t.mine)}" title="Delete this block">${ic("trash", 15)}</button>` : ""}</div>`;
  }
  const evBlock = (e, lt) => e.k === "exam" ? `<div class="pev exam"><b>${esc(e.x)}</b><small>${t12(e.t)}</small></div>`
    : e.k === "review" ? `<div class="pev rv"><b>${esc(e.x)}</b></div>` : e.k === "remedial" ? ""
    : `<div ${lt ? `role="button" tabindex="0" data-jxpop="${esc(lt.id)}"` : ""} class="pev ${studied(e) ? "" : "dim"} s-${subjOf(e).k} ${lt && isDone(lt) ? "done" : ""} ${lt ? "hasw" : ""}">${lt ? wchk(lt) : ""}<b>${esc(label(e))}</b><small>${t12(e.t)}${lt ? ` · ${stepsDone(lt)}/${lt.steps.length}` : ""}</small></div>`;

  // ---------- planner page ----------
  let cur = null;   // date the planner is looking at
  let pick = "";
  function chooser(){
    const p = P(), td = today(), end = schedEnd(); let m = 0;
    const save = p.type; p.type = "jj"; for (const k in taskCache) delete taskCache[k];
    for (let d = td; d <= end; d = addD(d, 1)) m += tasksFor(d).reduce((a, t) => a + (t.mins || 0), 0);
    p.type = save; for (const k in taskCache) delete taskCache[k];
    const inc = [["lec","Lecture work: slides, your own cards, Easy + Hard questions"],["iv","Spaced review of every lecture"],["anki","Daily Anki"],["usmle","USMLE-style questions"],["ramp","Exam ramp-up"]];
    const on = k => k === "iv" ? p.iv.length > 0 : k === "ramp" ? true : !!p[k];
    A.showPage(`<div class="page jpage jp-plan">${ptabs()}<div class="jp-choose"><h2 class="chh">Choose Your Plan Type</h2>
      <div class="chgrid">
        <button class="card chcard ${pick === "jj" ? "on" : ""}" data-jppick="jj"><div class="chtop"><span class="chrad"></span><h3>JJ Method</h3>${end && end >= td ? `<div class="chhrs"><b>${Math.round(m / 60)} hrs</b><small>Needed to complete</small></div>` : ""}</div>
          <p>Best for keeping up with class. Your plan is built from the class schedule: every lecture gets its JJ Method steps on the day you have it, comes back for spaced review, and every exam gets a ramp-up. Add your own blocks as needed.</p>
          <div class="chinc">This plan includes</div>${inc.map(([k, l]) => `<span class="chck ${on(k) ? "on" : ""}" ${k === "ramp" ? "" : `data-jpinc="${k}"`}>${on(k) ? ic("check", 12) : ""}</span><span class="chl">${l}</span>`).map(x => `<div class="chrow">${x}</div>`).join("")}</button>
        <button class="card chcard ${pick === "flex" ? "on" : ""}" data-jppick="flex"><div class="chtop"><span class="chrad"></span><h3>Max Flex</h3></div>
          <p>Best for those who want full control. Starts with a blank calendar showing only your exams, and lets you add your own study blocks to build your own plan. Turn on Show classes any time.</p></button>
      </div>
      <div class="chgo"><button class="pbtn pri big" data-jpstart ${pick ? "" : "disabled"}>Get Started</button><div><button class="lnk" data-jpptab="method">How does the JJ Method work?</button></div></div></div></div>`);
  }
  let ptab = "plan", lastView = "";
  J.left = () => { lastView = ""; };
  const PTABS = [["plan","cal","My Plan"],["videos","screen","Videos"],["weak","spark","Weak Points"],["hist","clock","History"],["method","star","The JJ Method"]];
  const ptabs = () => `<div class="ptabs">${PTABS.map(([k, i, l]) => `<button class="${ptab === k ? "on" : ""}" data-jpptab="${k}">${ic(i, 16)}${l}</button>`).join("")}</div>`;
  J.page = function(tab){
    if (tab) ptab = tab; else if (A.view !== lastView) ptab = "plan";
    lastView = "planner";
    const p = P(); cur = cur || today();
    if (ptab === "plan") scanMisses();
    if (ptab === "method") { A.showPage(`<div class="page jpage jp-plan">${ptabs()}${methodHTML()}</div>`); return; }
    if (ptab === "videos") { A.showPage(`<div class="page jpage jp-plan">${ptabs()}${videosHTML()}</div>`); return; }
    if (ptab === "weak") { A.showPage(`<div class="page jpage jp-plan">${ptabs()}${weakHTML()}</div>`); const wi = $("jxWeakX"); if (wi) wi.onkeydown = e => { if (e.key === "Enter") document.querySelector("[data-jxweakadd]").click(); }; return; }
    if (ptab === "hist") { A.showPage(`<div class="page jpage jp-plan">${ptabs()}${histHTML()}</div>`); const hi = $("jxHistQ"); if (hi) hi.oninput = () => { histQ = hi.value; const pos = hi.selectionStart; J.page(); const h2 = $("jxHistQ"); h2.focus(); h2.setSelectionRange(pos, pos); }; return; }
    if (!p.type) { chooser(); return; }
    const v = p.v || "week", end = schedEnd();
    let body = "";
    if (v === "day") body = dayView(cur); else if (v === "month") body = monthView(cur); else body = weekView(cur);
    const title = v === "day" ? nice(cur) : v === "month" ? MONL[parse(cur).getMonth()] + " " + parse(cur).getFullYear()
      : (() => { const m = monday(cur), e = addD(m, 6); return MON[parse(m).getMonth()] + " " + parse(m).getDate() + " – " + MON[parse(e).getMonth()] + " " + parse(e).getDate(); })();
    const after = cur > end && end ? `<div class="pnote">${ic("cal", 16)}<span>Your class schedule ends on ${nice(end)}. The next semester's schedule will be added here once it's released; until then the planner keeps your own blocks and Anki.</span></div>` : "";
    A.showPage(`<div class="page jpage jp-plan">${ptabs()}
      <div class="phead"><div><h2>Study Planner</h2><p class="sub">Built from the class schedule and the JJ Method. Tick things off as you go.</p></div>
        <div class="pnav"><button class="pbtn ${p.cls ? "on" : ""}" data-jptog="cls" aria-pressed="${!!p.cls}">${ic("cal", 15)}${p.cls ? "Hide classes" : "Show classes"}</button><div class="seg">${["day","week","month"].map(k => `<button class="${v === k ? "on" : ""}" data-jpv="${k}">${k[0].toUpperCase() + k.slice(1)}</button>`).join("")}</div>
          <button class="ibtn" data-jpgo="-1" title="Previous">${ic("back", 16)}</button><button class="pbtn" data-jpgo="0">Today</button><button class="ibtn" data-jpgo="1" title="Next">${ic("chev", 16)}</button><b class="ptitle">${title}</b><button class="pbtn" data-jxtpls>${ic("layers", 15)}Templates</button>${window.JJ_CLAUDE_URL ? `<button class="pbtn" data-cc-open>${ic("link", 15)}Connect Claude</button>` : ""}</div></div>
      ${after}${v === "month" ? "" : rollBanner() + examStrip()}
      <div class="pgrid ${v === "day" ? "" : "wide"}"><div class="pmain">${body}${subjLegend()}</div><div class="pside">${sidePanel()}</div></div></div>`);
  };
  function load(d){ const T = tasksFor(d); return {T, m:T.reduce((a, t) => a + (t.mins || 0), 0),
    left:T.reduce((a, t) => a + (isDone(t) ? 0 : (t.mins || 0)), 0), dn:T.filter(isDone).length}; }
  function weekView(d){
    const m = monday(d), td = today();
    return `<div class="pweek">` + [0,1,2,3,4,5,6].map(i => {
      const day = addD(m, i), L = load(day), over = L.m > P().hours * 60 + 60;
      return `<div class="pday ${day === td ? "today" : ""} ${isRest(day) ? "rest" : ""}" data-wday="${day}"><button class="pdh" data-jpday="${day}"><span>${DOW[parse(day).getDay()]}</span><b>${parse(day).getDate()}</b></button>
        <div class="pevs">${dayEv(day).filter(e => P().cls || e.k === "exam").map(e => { const lt = L.T.find(t => t.type === "lec" && t.id === day + "|L|" + e.t + "|" + e.c); return evBlock(e, lt); }).join("")}</div>
        <div class="pwt">${doneLast(ordered(day, L.T.filter(t => t.type !== "lec" || !P().cls || t.moved))).map(t => `<div role="button" tabindex="0"${t.mine && t.rep ? "" : ` draggable="true" data-jxwd="${esc(t.mine ? "B|" + t.mine : t.id)}"`} class="pwtask ${t.type} ${isDone(t) ? "done" : ""} ${t.col ? "hasc" : ""}"${t.col ? ` style="--tc:${esc(t.col)}"` : ""} data-jxpop="${esc(t.id)}" title="${esc(t.title + (t.sub ? " · " + t.sub : ""))}">${wchk(t)}<span>${t.qs ? `<button class="pwplay" data-jxqs="${esc(t.mine)}|${t.day}" title="Go to these questions" aria-label="Go to these questions">${ic("play", 9)}</button>` : ""}${esc(t.type === "rev" ? "Review " + (t.steps.length) + " · " + t.title.split(" · ").pop() : t.type === "anki" ? "Anki" : t.type === "usmle" ? "USMLE Qs" : t.type === "weak" ? "Missed Qs · " + stepsDone(t) + "/" + t.steps.length : t.type === "lec" ? t.title + " · " + stepsDone(t) + "/" + t.steps.length : t.title.replace(/^Prep: /, "Prep · "))}${t.tm || t.mins ? `<small class="pwm">${t.tm ? `<em>${t12(t.tm)}</em>` : ""}${t.mins ? ic("clock", 10) + mins(t.mins).replace(" min", "m").replace(" h", "h") : ""}</small>` : ""}</span></div>`).join("")}</div>
        <div class="pdf ${over ? "over" : ""}">${L.T.length ? `${L.dn}/${L.T.length} done · ${L.left ? mins(L.left) + " left" : "all done"}` : (isRest(day) ? "Rest day" : "")}</div>
        <button class="padd" data-jpadd="${day}">${ic("plus", 13)} Add</button></div>`;
    }).join("") + `</div><div class="plegend"><span><i class="t-lec"></i>Lecture work</span><span><i class="t-rev"></i>Spaced review</span><span><i class="t-anki"></i>Anki</span><span><i class="t-usmle"></i>USMLE Qs</span><span><i class="t-ramp"></i>Exam prep</span><span><i class="t-me"></i>Your blocks</span><em class="jxdraghint">Drag a task onto another task to reorder it, or onto another day to move it</em></div>`;
  }
  function dayView(d){
    const L = load(d), ev = dayEv(d).filter(e => P().cls || e.k === "exam"), goal = P().hours * 60;
    return `<div class="card pcard"><div class="pdhead"><div><h3>${nice(d)}${d === today() ? ` <span class="ptag">Today</span>` : ""}</h3>
        <small>${L.T.length ? `${L.dn} of ${L.T.length} done · ${mins(L.m)} planned` : "Nothing planned"}${L.m > goal + 60 ? ` · <em class="warn">over your ${P().hours} h goal</em>` : ""}</small></div>
        <div class="pdbtns">${L.T.some(t => t.mine && !t.rep) ? `<button class="pbtn ${selMode ? "on" : ""}" data-jxselmode>${selMode ? "Done selecting" : "Select"}</button>` : ""}<button class="pbtn" data-jpadd="${d}">${ic("plus", 14)} Add a block</button></div></div>
      ${selMode ? `<div class="jxbar"><b>${selIds.size} selected</b><span>Move to</span><input type="date" id="jxMoveD" value="${addD(d, 1)}"><button class="pbtn pri" data-jxmove ${selIds.size ? "" : "disabled"}>Move</button><button class="pbtn" data-jxdupsel ${selIds.size ? "" : "disabled"}>Duplicate</button></div>` : ""}
      ${ev.length ? `<div class="pclasses"><div class="plbl">${P().cls ? "Classes" : "Exams"}</div>${ev.map(e => evBlock(e)).join("")}</div>` : ""}
      <div class="plbl">Your plan<span class="jxhint">Drag to reorder</span></div><div class="jxlist" data-jxday="${d}">${L.T.length ? doneLast(ordered(d, L.T)).map(t => taskRow(t, {drag:true, sel:selMode})).join("") : `<div class="pempty">No tasks today.</div>`}</div></div>`;
  }
  function monthView(d){
    const first = parse(d); first.setDate(1); const start = monday(iso(first)), mo = first.getMonth(), td = today();
    let h = `<div class="pmonth">` + ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"].map(x => `<div class="pmh">${x}</div>`).join("");
    for (let i = 0; i < 42; i++) {
      const day = addD(start, i), dt = parse(day); if (i >= 35 && dt.getMonth() !== mo) break;
      const ex = dayEv(day).filter(e => e.k === "exam"), L = load(day), lc = dayEv(day).filter(studied).length;
      h += `<button class="pmd ${dt.getMonth() !== mo ? "out" : ""} ${day === td ? "today" : ""}" data-jpday="${day}"><span class="pmn">${dt.getDate()}</span>
        ${ex.map(e => `<span class="pmx">${esc(e.x)}</span>`).join("")}${lc && P().cls ? `<span class="pml">${lc} lecture${lc > 1 ? "s" : ""}</span>` : ""}
        ${L.T.length ? `<span class="pmb"><i style="width:${Math.round(L.dn * 100 / L.T.length)}%"></i></span>` : ""}</button>`;
    }
    return h + `</div>`;
  }
  function sidePanel(){
    const p = P(), ex = J.nextExams(5);
    const seg = (key, opts) => `<div class="seg sm">${opts.map(([v, l]) => `<button class="${String(p[key]) === String(v) ? "on" : ""}" data-jpset="${key}" data-val="${v}">${l}</button>`).join("")}</div>`;
    return `<div class="card pcard"><h3>Coming up</h3>${ex.length ? ex.map(e => { const n = diff(today(), e.d);
        return `<div class="pexam ${n <= 4 ? "soon" : ""}"><div class="pexn"><b>${n}</b><small>${n === 1 ? "DAY" : "DAYS"}</small></div><div><b>${esc(e.x)}</b><small>${nice(e.d)} · ${t12(e.t)}</small></div></div>`; }).join("") : `<div class="pempty">No exams left on this schedule.</div>`}</div>
      <div class="card pcard"><h3>Make it yours</h3>
        <div class="pset"><div>Plan type<small>${p.type === "flex" ? "Max Flex: your own blocks only" : "JJ Method: built from the class schedule"}</small></div><button class="pbtn" data-jpchange>Change</button></div>
        <div class="pset"><div>Study hours per day<small>Days over this are flagged</small></div><div class="pstep2"><button class="ibtn" data-jphours="-1">−</button><b>${p.hours}</b><button class="ibtn" data-jphours="1">+</button></div></div>
        ${p.type === "flex" ? "" : `<div class="pset"><div>Review spacing<small>Days after a lecture it comes back</small></div>${seg("iv", [["1,3,7,14", "1·3·7·14"], ["1,3,7", "1·3·7"], ["2,7,21", "2·7·21"], ["", "Off"]])}</div>`}
        ${p.type === "flex" ? "" : `<div class="pset"><div>Lecture work<small>Slides, your own cards, Easy + Hard questions</small></div><button class="tog ${p.lec ? "on" : ""}" data-jptog="lec" aria-pressed="${p.lec}"></button></div>
        <div class="pset"><div>USMLE-style questions<small>The day after each lecture</small></div><button class="tog ${p.usmle ? "on" : ""}" data-jptog="usmle" aria-pressed="${p.usmle}"></button></div>`}
        ${p.type === "flex" ? "" : `<div class="pset"><div>Daily Anki block</div><button class="tog ${p.anki ? "on" : ""}" data-jptog="anki" aria-pressed="${p.anki}"></button></div>
        <div class="pset"><div>Skim slides the night before<small>Adds a pre-read for the next day's lectures</small></div><button class="tog ${p.pre ? "on" : ""}" data-jptog="pre" aria-pressed="${p.pre}"></button></div>
        <div class="pset"><div>Exam ramp-up<small>Days of prep before a module exam or NBME</small></div>${seg("ramp", [[7, "7d"], [10, "10d"], [14, "14d"]])}</div>
        <div class="pset"><div>Rest day<small>Only Anki and your own blocks</small></div>${seg("rest", [["none", "None"], ["sat", "Sat"], ["sun", "Sun"]])}</div>
        `}<div class="pset"><div>Bring back missed questions<small>Questions you miss, and your weak points, come back ${MISS_GAP} days later</small></div><button class="tog ${p.mb ? "on" : ""}" data-jptog="mb" aria-pressed="${p.mb}"></button></div>
        <div class="pset col"><div>Subjects in your plan</div><div class="psubj">${SUBJ_PICK.map(([k, n]) => `<button class="pchip ${p.subj[k] ? "on" : ""}" data-jpsubj="${k}">${n}</button>`).join("")}</div></div>
        <button class="lnk" data-jpreset>Reset to the JJ Method defaults</button></div>`;
  }

  // tick-off circle for the week view
  const wchk = t => `<button class="pwchk ${isDone(t) ? "on" : ""}" data-jpdone="${esc(t.id)}" aria-label="${isDone(t) ? "Mark not done" : "Mark done"}" title="${isDone(t) ? "Mark not done" : "Mark done"}">${isDone(t) ? ic("check", 9) : ""}</button>`;
  document.addEventListener("keydown", e => { if ((e.key === "Enter" || e.key === " ") && e.target.matches && e.target.matches('div[role="button"][data-jxpop]')) { e.preventDefault(); e.target.click(); } });
  // ---------- question sets on a block: {k: chapter key, a, b (1-based, inclusive), mode, tids:{day: test id}, auto:{day:1}} ----------
  // "Incorrect questions" is a live set (whatever you have missed right now in a subject): key "<prefix>:rv:inc"
  const isInc = k => /:rv:inc$/.test(k || "");
  const chapOf = k => { if (!k) return null; if (isInc(k)) { const pfx = k.split(":")[0], h = A.chapters().find(c => c.pfx === pfx && c.head); return h ? {key:k, pfx, sec:h.sec, course:h.course, name:"Incorrect questions", ids:A.incorrectIds(pfx), virtual:true} : null; } return A.chapters().find(c => c.key === k) || null; };
  // planner class for a question subject, so each subject gets its own color
  const SEC_SUBJ = [[/physiolog/i, "phys"], [/biochem/i, "bio"], [/anatom/i, "anat"], [/embryo/i, "emb"], [/histolog/i, "his"], [/genetic/i, "gen"], [/cell bio/i, "cb"], [/pbmr/i, "pbmr"], [/ethic/i, "eth"]];
  const secSubj = sec => { const m = SEC_SUBJ.find(([r]) => r.test(sec || "")); return m ? m[1] : ""; };
  const qsSubj = q => { const c = q && chapOf(q.k); return c ? secSubj(c.sec) : ""; };
  const qsName = (ch, a, z) => ch.virtual ? "Go over all incorrect " + ch.sec + " questions" : (ch.head ? ch.sec : ch.name) + (a === 1 && z === ch.ids.length ? " · all " + z + " Qs" : " · Q" + a + "–" + z);
  const qsLabel = c => { const cur = A.S.course; return new RegExp("^" + c.course + "\\b", "i").test(c.sec) || c.course === cur ? c.sec : c.course.toUpperCase() + " · " + c.sec; };
  function qsSubjects(sel){
    const cur = A.S.course, H = A.chapters().filter(c => c.head && !c.nbme).sort((x, y) => (x.course === cur ? 0 : 1) - (y.course === cur ? 0 : 1));
    return H.map(c => `<option value="${esc(c.pfx)}" ${c.pfx === sel ? "selected" : ""}>${esc(qsLabel(c))} (${c.ids.length})</option>`).join("");
  }
  function qsLectures(pfx, sel){
    const cs = A.chapters().filter(c => c.pfx === pfx && !c.nbme), head = cs.find(c => c.head);
    const o = (c, l) => `<option value="${esc(c.key)}" ${c.key === sel ? "selected" : ""}>${esc(l || c.name)} (${c.ids.length})</option>`;
    // lectures: a main "Lecture N · Title" entry, then its sub-topics and its Easy / Hard / professor sets
    const G = [], other = []; let cur = null;
    cs.filter(c => !c.head && /:x:/.test(c.key)).forEach(c => {
      if (/^Lecture \d/.test(c.name) && !c.sub && !/·.*·/.test(c.name)) { cur = {c, k:[]}; G.push(cur); return; }
      if (cur && c.name.startsWith(cur.c.name + " · ")) { cur.k.push([c, c.name.slice(cur.c.name.length + 3) + " questions only"]); return; }
      if (cur) cur.k.push([c, c.name]); else other.push(c);
    });
    const top = cs.filter(c => !c.head && !/:x:/.test(c.key));
    return (head ? `<option value="${esc(head.key)}" ${head.key === sel ? "selected" : ""}>All ${esc(head.sec)} questions (${head.ids.length})</option>` + `<option value="${esc(pfx)}:rv:inc" ${isInc(sel) ? "selected" : ""}>Incorrect questions (${A.incorrectIds(pfx).length})</option>` : "")
      + G.map(g => `<optgroup label="${esc(g.c.name)}">${o(g.c, "Whole lecture")}${g.k.map(([c, l]) => o(c, l)).join("")}</optgroup>`).join("")
      + (other.length ? `<optgroup label="More">${other.map(c => o(c)).join("")}</optgroup>` : "")
      + (top.length ? `<optgroup label="${G.length ? "By topic" : "Topics"}">${top.map(c => o(c)).join("")}</optgroup>` : "");
  }
  function qsOptions(sel){
    const cur = A.S.course, cs = A.chapters().filter(c => !c.nbme).sort((x, y) => (x.course === cur ? 0 : 1) - (y.course === cur ? 0 : 1)), by = {};
    const gl = c => new RegExp("^" + c.course + "\\b", "i").test(c.sec) || c.course === cur ? c.sec : c.course.toUpperCase() + " · " + c.sec;
    cs.forEach(c => (by[gl(c)] ??= []).push(c));
    return Object.keys(by).map(s => `<optgroup label="${esc(s)}">${by[s].map(c => `<option value="${esc(c.key)}" ${c.key === sel ? "selected" : ""}>${esc(c.head ? "All " + c.sec : c.name)} (${c.ids.length})</option>`).join("")}</optgroup>`).join("");
  }
  const testOf = id => id ? (A.S.tests || []).find(t => t.id === id) : null;
  const testDone = t => t && (t.finished || t.ids.every(id => t.ans[id] !== undefined));
  // tutor mode opens the questions themselves (numbered from the first one, with your saved answers and the usual reset);
  // timed mode builds a timed test block
  const rangeDone = q => { if (isInc(q.k)) return {n:0, d:0}; const ids = A.rangeIds(q.k, q.a, q.b); return {n:ids.length, d:ids.filter(A.answered).length}; };
  function qsBtn(t){
    let lab;
    const tt = testOf((t.qs.tids || {})[t.day]), tTimed = tt && tt.mode === "timed";
    if (isInc(t.qs.k)) lab = "Review incorrect (" + A.incorrectIds(t.qs.k.split(":")[0]).length + ")";
    else if (tTimed) lab = testDone(tt) ? "Review" : "Continue " + Object.keys(tt.ans).filter(id => tt.ids.includes(id)).length + "/" + tt.ids.length;
    else if (t.qs.mode === "timed") lab = "Start timed block";
    else { const r = rangeDone(t.qs); lab = !r.d ? "Start questions" : r.d >= r.n ? "Review" : "Continue " + r.d + "/" + r.n; }
    return `<button class="pbtn pri sm jxqbtn" data-jxqs="${esc(t.mine)}|${t.day}">${ic("play", 13)} ${lab}</button>`;
  }
  function launchQs(bid, d){
    const b = P().blocks.find(x => x.id === bid); if (!b || !b.qs) return;
    const ch = chapOf(b.qs.k); b.qs.tids ??= {}; b.qs.auto ??= {}; b.qs.open ??= {};
    // blocks made before tutor mode opened the questions directly had a tutor test; open the questions instead, so all your progress shows
    const old = testOf(b.qs.tids[d]); if (old && old.mode !== "timed") delete b.qs.tids[d];
    if (A.openTest(b.qs.tids[d])) return;
    if (!ch) { A.toast("Those questions aren't on the site anymore"); return; }
    if (ch.virtual) {   // remember how long you had spent on each missed question; the block ticks itself off once you have spent time on every one
      b.qs.snap ??= {}; const ids = A.incorrectIds(ch.pfx);
      if (!ids.length) { A.toast("No incorrect questions left in " + ch.sec); const p = P(), id = "B|" + b.id + "|" + d; b.qs.auto[d] = 1; if (!p.done[id]) { p.done[id] = 1; logHist(findTask(id) || {title:b.x, type:"me", k:b.c}, true, id); } A.save(); A.rerender(); return; }
      b.qs.snap[d] = ids; b.qs.seen ??= {}; b.qs.seen[d] = {}; b.qs.open[d] = 1; A.save(); A.openIncorrect(ch.pfx); return; }
    if (b.qs.mode !== "timed") { b.qs.open[d] = 1; A.save(); A.openRange(b.qs.k, b.qs.a, b.qs.b); return; }
    const ids = ch.ids.slice(b.qs.a - 1, b.qs.b); if (!ids.length) { A.toast("No questions in that range"); return; }
    const before = (A.S.tests || []).length ? A.S.tests[A.S.tests.length - 1].id : 0;
    A.startTest(ids, {mode:"timed", per:90, scr:false, name:"Planner · " + b.x});
    const nt = A.S.tests[A.S.tests.length - 1]; if (nt && nt.id !== before) { b.qs.tids[d] = nt.id; A.save(); }
  }
  // check a block off once its questions are all answered (or the timed block is ended)
  function qsTick(){
    if (!A || !A.S || !A.S.plan) return; const p = P(); let ch = false;
    const tick = (b, d) => { b.qs.auto[d] = 1; const id = "B|" + b.id + "|" + d; if (!p.done[id]) { p.done[id] = 1; logHist(findTask(id) || {title:b.x, type:"me", k:b.c}, true, id); A.toast("Checked off your plan: " + b.x); } ch = true; };
    (p.blocks || []).forEach(b => { if (!b.qs) return; b.qs.auto ??= {};
      Object.entries(b.qs.tids || {}).forEach(([d, tid]) => { const t = testOf(tid); if (t && t.mode !== "timed") { b.qs.open ??= {}; b.qs.open[d] = 1; return; } if (!b.qs.auto[d] && testDone(t)) tick(b, d); });
      if (isInc(b.qs.k)) { Object.entries(b.qs.snap || {}).forEach(([d, s]) => { const sn = (b.qs.seen || {})[d] || {}; if (!b.qs.auto[d] && s.length && s.every(i => sn[i])) tick(b, d); }); return; }
      Object.keys(b.qs.open || {}).forEach(d => { const t0 = testOf((b.qs.tids || {})[d]); if (b.qs.auto[d] || (t0 && t0.mode === "timed")) return; const r = rangeDone(b.qs); if (r.n && r.d >= r.n) tick(b, d); }); });
    if (ch) { A.save(); if (A.view === "planner" || A.view === "home") A.rerender(); else refreshPop(); }
  }
  setInterval(qsTick, 2000);
  // while you go through an incorrect-questions set, note each question you have looked at
  setInterval(() => { if (!A || !A.S || !A.S.plan) return; const id = A.reviewingId && A.reviewingId(); if (!id) return; let ch = false;
    (P().blocks || []).forEach(b => { if (!b.qs || !isInc(b.qs.k)) return; Object.entries(b.qs.snap || {}).forEach(([d, s]) => { if (b.qs.auto && b.qs.auto[d] || !s.includes(id)) return; b.qs.seen ??= {}; const sn = (b.qs.seen[d] ??= {}); if (!sn[id]) { sn[id] = 1; ch = true; } }); });
    if (ch) A.save(); }, 700);
  document.addEventListener("click", ev => { const t = ev.target.closest("[data-jxqs]"); if (!t || !A) return; const [bid, d] = t.dataset.jxqs.split("|"); const w = $("jxPop"); if (w) { w.remove(); popId = null; } launchQs(bid, d); });

  // ---------- week view: open a task in a popup instead of jumping to the day ----------
  let popId = null;
  function refreshPop(){
    const w = $("jxPop"); if (!w) return; const t = findTask(popId);
    if (!t) { w.remove(); popId = null; return; }
    const d = t.id.startsWith("B|") ? t.id.split("|")[2] : t.id.split("|")[0];
    w.querySelector(".jxpbody").innerHTML = taskRow(t);
    w.querySelector(".jxpday").textContent = nice(d);
  }
  function openPop(id){
    popId = id; const old = $("jxPop"); if (old) old.remove();
    const w = document.createElement("div"); w.className = "pmodal"; w.id = "jxPop";
    w.innerHTML = `<div class="pmbox jxpop" role="dialog" aria-modal="true" aria-label="Task"><div class="jxphead"><span class="jxpday"></span><button class="pdel" data-jxpclose aria-label="Close">${ic("x", 16)}</button></div><div class="jxpbody"></div></div>`;
    document.body.appendChild(w); refreshPop();
    w.addEventListener("click", ev => { if (ev.target === w || ev.target.closest("[data-jxpclose]")) { w.remove(); popId = null; return; }
      if (ev.target.closest("[data-jpday],[data-jpact],a,[data-lk],[data-ak],[data-uw]")) { w.remove(); popId = null; return; }
      setTimeout(refreshPop, 0); });
  }
  document.addEventListener("keydown", ev => { const w = $("jxPop"); if (ev.key === "Escape" && w && !document.querySelector(".jxbox")) { w.remove(); popId = null; } });
  document.addEventListener("click", ev => { const t = ev.target.closest("[data-jxpop]"); if (!t || ev.target.closest(".pwchk,.pwplay")) return; openPop(t.dataset.jxpop); });

  // ---------- add / edit a block ----------
  // A block: {id, d, x, t, m, rep, c (subject), n (Anki cards), u (link), col, rem (minutes before, -1 none), vid (video id)}
  const COLS = ["", "#3b82f6", "#14b8a6", "#22c55e", "#f59e0b", "#ef4444", "#ec4899", "#8b5cf6", "#64748b"];
  function blockDialog(pre){
    const ed = pre.id ? P().blocks.find(b => b.id === pre.id) : null, b = Object.assign({d:today(), x:"", t:"", m:0, rep:0, c:"", n:"", pg:"", note:"", col:"", rem:-1}, ed || pre);
    let col = b.col || "", links = (ed ? blinks(ed) : (pre.u ? [{u:pre.u, n:""}] : [])).map(l => Object.assign({}, l));
    const hm = +b.m || 0, CHIPS = [[15, "15m"], [30, "30m"], [45, "45m"], [60, "1h"], [90, "1h 30m"]];
    const w = document.createElement("div"); w.className = "pmodal"; w.innerHTML = `<div class="pmbox jxbox" role="dialog" aria-modal="true" aria-label="${ed ? "Edit block" : "Add a block"}">
      <h3>${ed ? "Edit block" : "Add a block"}</h3>
      ${ed ? "" : `<div class="jxf jxquick">Quick add<div class="jxchips"><button type="button" class="pchip" data-quick="new">${ic("plus", 12)}Anki New</button><button type="button" class="pchip" data-quick="rev">${ic("plus", 12)}Anki Review</button></div><span class="jxhelp" id="jxQst"></span><div class="jxor"><span>or write your own</span></div></div>`}
      <label class="jxf">What<input id="jpbX" maxlength="120" placeholder="e.g. JJ QBank Embryo, Go over notes, Gym" value="${esc(b.x)}"></label>
      <div class="prow2"><label class="jxf">Date<input id="jpbD" type="date" value="${esc(b.d)}"></label><label class="jxf">Class <i>optional</i><span class="jxcdot" id="jxCdot"></span><select id="jpbC"><option value="">None</option>${SUBJ_PICK.map(([k, n]) => `<option value="${k}" ${b.c === k ? "selected" : ""}>${n}</option>`).join("")}</select></label></div>
      <div class="jxf">Questions <i>optional</i><div class="jxqpick"><label>Subject<select id="jpbQs"><option value="">None</option>${qsSubjects(b.qs && chapOf(b.qs.k) && chapOf(b.qs.k).pfx)}</select></label><label id="jxQlL">Lecture or topic<select id="jpbQk"></select></label></div>
        <div class="jxqsrow" id="jxQsRow"><div class="jxunits"><label><input id="jpbQa" type="number" min="1" step="1" value="${b.qs ? b.qs.a : 1}"><span>from Q</span></label><label><input id="jpbQb" type="number" min="1" step="1" value="${b.qs ? b.qs.b : ""}"><span>to Q</span></label></div>
          <div class="jxchips">${[10, 20, 30, 40].map(v => `<button type="button" class="pchip" data-qn="${v}">First ${v}</button>`).join("")}<button type="button" class="pchip" data-qn="all">All</button></div>
          <div class="jxqmode"><label><input type="radio" name="jpbQm" value="tutor" ${!b.qs || b.qs.mode !== "timed" ? "checked" : ""}> Tutor</label><label><input type="radio" name="jpbQm" value="timed" ${b.qs && b.qs.mode === "timed" ? "checked" : ""}> Timed</label><span class="jxhelp" id="jxQsN"></span></div></div>
        <span class="jxhelp">Tap the task on your plan to go straight to these questions. It checks itself off when you finish them.</span></div>
      <label class="jxf">Time <i>optional</i><input id="jpbT" type="time" value="${esc(b.t)}"><span class="jxhelp">Leave blank for an all-day item.</span></label>
      <div class="jxf">Length <i>optional</i><div class="jxunits"><label><input id="jpbH" type="number" min="0" step="1" value="${Math.floor(hm / 60)}"><span>hr</span></label><label><input id="jpbMi" type="number" min="0" step="5" value="${hm % 60}"><span>min</span></label></div>
        <div class="jxchips">${CHIPS.map(([v, l]) => `<button type="button" class="pchip" data-len="${v}">${l}</button>`).join("")}</div></div>
      <div class="jxf">Pages <i>optional</i><div class="jxunits one"><label><input id="jpbP" type="number" min="0" step="1" value="${esc(b.pg || 0)}"><span>pages</span></label></div>
        <div class="jxchips">${[10, 20, 30, 50].map(v => `<button type="button" class="pchip" data-pg="${v}">${v} pages</button>`).join("")}</div></div>
      <div class="jxf">Anki cards <i>optional</i><div class="jxunits one"><label><input id="jpbN" type="number" min="0" step="1" value="${esc(b.n || 0)}"><span>cards</span></label></div><span class="jxhelp">How many AnKing cards go with this.</span></div>
      <div class="jxf">Links <i>optional</i><div id="jxLinks"></div><input id="jpbU" type="url" maxlength="400" placeholder="Paste a link, e.g. https://…">
        <div class="jxlrow"><input id="jpbUn" maxlength="60" placeholder="Name it (optional), e.g. Lecture slides"><button type="button" class="pbtn" data-addlink>Add link</button></div></div>
      <label class="jxf">Notes <i>optional</i><textarea id="jpbNote" rows="3" maxlength="1000" placeholder="What needs to be done, or where to find it (e.g. slides 12 to 30 in the Week 6 folder)">${esc(b.note || "")}</textarea></label>
      <div class="jxf">Color <i>optional</i><div class="jxcols">${COLS.map(c => `<button type="button" class="jxcol ${c === col ? "on" : ""}" data-col="${c}" style="${c ? "--tc:" + c : ""}" title="${c ? "Color" : "No color (uses the class color)"}">${c ? "" : ic("x", 11)}</button>`).join("")}</div></div>
      <div class="prow2"><label class="jxf">Reminder<select id="jpbR2">${[[-1,"None"],[0,"At the start time"],[5,"5 min before"],[15,"15 min before"],[30,"30 min before"],[60,"1 hour before"]].map(([v, l]) => `<option value="${v}" ${+b.rem === v ? "selected" : ""}>${l}</option>`).join("")}</select></label>
        <label class="pchkl jxrep"><input type="checkbox" id="jpbR" ${b.rep ? "checked" : ""}> Repeat every week</label></div>
      <div class="pmfoot jxfoot">${ed ? `<button class="pbtn jxdel" data-bdel>Delete</button><button class="pbtn" data-bdup>Duplicate</button>` : ""}<span class="jxsp"></span><button class="pbtn" data-jpcancel>Cancel</button><button class="pbtn pri" data-jpsave>${ed ? "Save" : "Add to plan"}</button></div></div>`;
    document.body.appendChild(w); setTimeout(() => $("jpbX").focus(), 30);
    const drawLinks = () => { $("jxLinks").innerHTML = links.map((l, i) => `<div class="jxlk">${ic("link", 13)}<span><b>${esc(lname(l))}</b><small>${esc(l.u)}</small></span><button type="button" class="pdel" data-rmlink="${i}" aria-label="Remove link">${ic("x", 14)}</button></div>`).join(""); };
    drawLinks();
    const qsSync = (autoName) => { const k = $("jpbQk").value, ch = chapOf(k); $("jxQsRow").style.display = ch && !ch.virtual ? "" : "none"; if (!ch) return;
      if (ch.virtual) { const xi = $("jpbX"); $("jxQsN").textContent = ch.ids.length + " incorrect right now"; if (autoName && (!xi.value.trim() || xi.dataset.auto === "1")) { xi.value = qsName(ch); xi.dataset.auto = "1"; } return; }
      const n = ch.ids.length; let a = Math.max(1, Math.min(n, parseInt($("jpbQa").value) || 1)), z = parseInt($("jpbQb").value) || n; z = Math.max(a, Math.min(n, z));
      $("jpbQa").value = a; $("jpbQb").value = z; $("jpbQa").max = n; $("jpbQb").max = n;
      $("jxQsN").textContent = (z - a + 1) + " of " + n + " questions";
      const xi = $("jpbX"); if (autoName && (!xi.value.trim() || xi.dataset.auto === "1")) { xi.value = qsName(ch, a, z); xi.dataset.auto = "1"; } };
    const fillLec = sel => { const s = $("jpbQs").value; $("jpbQk").innerHTML = s ? qsLectures(s, sel) : ""; $("jxQlL").style.display = s ? "" : "none"; };
    fillLec(b.qs && b.qs.k);
    $("jpbQs").onchange = () => { fillLec(""); $("jpbQa").value = 1; $("jpbQb").value = ""; qsSync(true);
      const h = A.chapters().find(c => c.pfx === $("jpbQs").value && c.head), k = h ? secSubj(h.sec) : ""; if (k && (!$("jpbC").value || $("jpbC").dataset.auto === "1")) { $("jpbC").value = k; $("jpbC").dataset.auto = "1"; } };
    $("jpbC").addEventListener("change", () => { $("jpbC").dataset.auto = ""; cdot(); });
    const cdot = () => { const k = $("jpbC").value, d = $("jxCdot"); d.style.background = k ? SC[k] : "transparent"; d.title = k ? "This class's color on your plan" : ""; d.style.display = k ? "" : "none"; };
    cdot(); $("jpbQs").addEventListener("change", cdot);
    $("jpbQk").onchange = () => { $("jpbQa").value = 1; $("jpbQb").value = ""; qsSync(true); }; $("jpbQa").onchange = $("jpbQb").onchange = () => qsSync(true);
    $("jpbX").oninput = () => { $("jpbX").dataset.auto = ""; };
    qsSync(false);
    const addLink = () => { let u = $("jpbU").value.trim(); if (!u) return false; if (!/^https?:\/\//i.test(u)) u = "https://" + u; links.push({u, n:$("jpbUn").value.trim()}); $("jpbU").value = ""; $("jpbUn").value = ""; drawLinks(); return true; };
    const read = () => { addLink(); const x = $("jpbX").value.trim(), dd = $("jpbD").value; if (!x || !dd) { $("jpbX").focus(); return null; }
      const t = $("jpbT").value || "", rem = +$("jpbR2").value;
      return {d:dd, x, t, m:Math.max(0, (parseInt($("jpbH").value) || 0) * 60 + (parseInt($("jpbMi").value) || 0)), rep:$("jpbR").checked ? 1 : 0, c:$("jpbC").value,
        n:Math.max(0, parseInt($("jpbN").value) || 0) || "", pg:Math.max(0, parseInt($("jpbP").value) || 0) || "", links, u:"", note:$("jpbNote").value.trim(), col, rem:t ? rem : -1, vid:b.vid || "", qs:readQs()}; };
    const readQs = () => { const k = $("jpbQk").value, ch = chapOf(k); if (!ch) return null; if (ch.virtual) { const o = b.qs || {}, sm = o.k === k; return {k, a:1, b:0, mode:"tutor", tids:sm ? (o.tids || {}) : {}, auto:sm ? (o.auto || {}) : {}, open:sm ? (o.open || {}) : {}, snap:sm ? (o.snap || {}) : {}, seen:sm ? (o.seen || {}) : {}}; } const a = +$("jpbQa").value, z = +$("jpbQb").value, mode = (w.querySelector('[name=jpbQm]:checked') || {}).value || "tutor";
      const old = b.qs || {}; const same = old.k === k && old.a === a && old.b === z && old.mode === mode; return {k, a, b:z, mode, tids:same ? (old.tids || {}) : {}, auto:same ? (old.auto || {}) : {}}; };
    w.addEventListener("click", ev => {
      const T = ev.target;
      const qk = T.closest("[data-quick]"); if (qk) { const nw = qk.dataset.quick === "new";
        $("jpbX").value = nw ? "Anki: new cards" : "Anki: reviews due"; $("jpbX").dataset.auto = "";
        w.querySelectorAll("[data-quick]").forEach(x => x.classList.toggle("on", x === qk)); $("jpbN").focus(); $("jpbN").select();
        const st = $("jxQst"); st.textContent = "Getting today's count from Anki…"; st.className = "jxhelp";
        akToday().then(c => { if (!w.isConnected) return; const n = nw ? c.nw : c.rv; $("jpbN").value = n;
          st.textContent = (nw ? n + " new cards" : n + " reviews due") + " in Anki today" + ($("jpbD").value !== today() ? " (counts are for today)" : ""); st.className = "jxhelp ok"; })
          .catch(() => { if (!w.isConnected) return; st.textContent = "Open Anki on this computer to fill the count in automatically, or type it in."; st.className = "jxhelp"; });
        return; }
      const cb = T.closest(".jxcol"); if (cb) { col = cb.dataset.col; w.querySelectorAll(".jxcol").forEach(x => x.classList.toggle("on", x === cb)); return; }
      const ln = T.closest("[data-len]"); if (ln) { const v = +ln.dataset.len; $("jpbH").value = Math.floor(v / 60); $("jpbMi").value = v % 60; return; }
      const pg = T.closest("[data-pg]"); if (pg) { $("jpbP").value = pg.dataset.pg; return; }
      const qn = T.closest("[data-qn]"); if (qn) { const ch = chapOf($("jpbQk").value); if (ch) { $("jpbQa").value = 1; $("jpbQb").value = qn.dataset.qn === "all" ? ch.ids.length : Math.min(ch.ids.length, +qn.dataset.qn); qsSync(true); } return; }
      if (T.closest("[data-addlink]")) { if (!addLink()) $("jpbU").focus(); return; }
      const rm = T.closest("[data-rmlink]"); if (rm) { links.splice(+rm.dataset.rmlink, 1); drawLinks(); return; }
      if (T === w || T.closest("[data-jpcancel]")) { w.remove(); return; }
      if (T.closest("[data-bdel]")) { const bt = T.closest("[data-bdel]"); if (bt.dataset.armed !== "1") { bt.dataset.armed = "1"; bt.textContent = "Tap to confirm"; bt.classList.add("armed"); return; }
        P().blocks = P().blocks.filter(x => x.id !== ed.id); flush(); w.remove(); A.toast("Block deleted"); return; }
      if (T.closest("[data-bdup]")) { const nb = read(); if (!nb) return; Object.assign(ed, nb); P().blocks.push(copyBlock(ed)); flush(); w.remove(); A.toast("Block duplicated"); return; }
      if (T.closest("[data-jpsave]")) { const nb = read(); if (!nb) return;
        if (ed) Object.assign(ed, nb); else P().blocks.push(Object.assign({id:Date.now().toString(36)}, nb));
        if (nb.rem >= 0 && window.Notification && Notification.permission === "default") { try { Notification.requestPermission(); } catch(e) {} }
        flush(); w.remove(); A.toast(ed ? "Block saved" : (nb.vid ? "Video added to your plan" : "Added to your plan")); }
    });
    w.addEventListener("keydown", ev => { if (ev.key === "Escape") w.remove();
      if (ev.key === "Enter" && ev.target.tagName === "INPUT") { ev.preventDefault(); if (ev.target.id === "jpbU" || ev.target.id === "jpbUn") addLink(); else w.querySelector("[data-jpsave]").click(); } });
  }
  const copyBlock = (b, d) => Object.assign({}, b, {qs:b.qs ? Object.assign({}, b.qs, {tids:{}, auto:{}, open:{}, snap:{}, seen:{}}) : null, links:(b.links || []).map(l => Object.assign({}, l)), id:Date.now().toString(36) + Math.random().toString(36).slice(2, 5), d:d || b.d});

  // ---------- drag to reorder, select and move (day view) ----------
  let selMode = false; const selIds = new Set();
  const doneLast = T => T.filter(t => !isDone(t)).concat(T.filter(isDone));   // checked-off tasks sink to the bottom
  function ordered(d, T){ const o = P().ord[d]; if (!o || !o.length) return T; const ix = t => { const i = o.indexOf(t.id); return i < 0 ? 1e3 + T.indexOf(t) : i; }; return T.slice().sort((a, b) => ix(a) - ix(b)); }
  let dragId = null;
  document.addEventListener("dragstart", e => { const r = e.target.closest && e.target.closest("[data-jxdrag]"); if (!r) return; dragId = r.dataset.jxdrag; r.classList.add("jxdragging"); try { e.dataTransfer.setData("text/plain", dragId); e.dataTransfer.effectAllowed = "move"; } catch(x) {} });
  document.addEventListener("dragend", e => { document.querySelectorAll(".jxdragging,.jxover").forEach(x => x.classList.remove("jxdragging", "jxover")); dragId = null; });
  // where a dragged row lands: above or below the row under the pointer
  const isAfter = (r, e) => { const b = r.getBoundingClientRect(); return e.clientY > b.top + b.height / 2; };
  const clearMarks = () => document.querySelectorAll(".jxover,.jxbefore,.jxafter").forEach(x => x.classList.remove("jxover", "jxbefore", "jxafter"));
  // save a new order for a day: every task id of that day, with tid placed next to target (or at the end)
  function placeIn(d, idsNow, tid, target, after){
    const ids = idsNow.filter(x => x !== tid); let i = target ? ids.indexOf(target) : -1;
    if (i < 0) ids.push(tid); else ids.splice(after ? i + 1 : i, 0, tid);
    const all = tasksFor(d).map(t => t.id); for (const x of all) if (!ids.includes(x)) ids.push(x);   // keep tasks not on screen (e.g. collapsed) after
    P().ord[d] = ids;
  }
  document.addEventListener("dragover", e => { if (!dragId) return; const list = e.target.closest && e.target.closest(".jxlist"); if (!list) return; e.preventDefault();
    const r = e.target.closest("[data-jxdrag]"); clearMarks(); if (r && r.dataset.jxdrag !== dragId) r.classList.add(isAfter(r, e) ? "jxafter" : "jxbefore"); });
  document.addEventListener("drop", e => {
    if (!dragId) return; const list = e.target.closest && e.target.closest(".jxlist"); if (!list) return; e.preventDefault();
    const d = list.dataset.jxday, r = e.target.closest("[data-jxdrag]"), ids = [...list.querySelectorAll("[data-jxdrag]")].map(x => x.dataset.jxdrag);
    if (r && r.dataset.jxdrag === dragId) { clearMarks(); dragId = null; return; }
    placeIn(d, ids, dragId, r ? r.dataset.jxdrag : null, r ? isAfter(r, e) : true); dragId = null; clearMarks(); flush();
  });

  // ---------- week view: drag a task to another day ----------
  let wdrag = null, wtid = null;
  document.addEventListener("dragstart", e => { const r = e.target.closest && e.target.closest("[data-jxwd]"); if (!r) return; wdrag = r.dataset.jxwd; wtid = r.dataset.jxpop; r.classList.add("jxdragging"); try { e.dataTransfer.setData("text/plain", wdrag); e.dataTransfer.effectAllowed = "move"; } catch(x) {} });
  document.addEventListener("dragend", () => { wdrag = null; document.querySelectorAll(".pday.jxdrop").forEach(x => x.classList.remove("jxdrop")); clearMarks(); });
  document.addEventListener("dragover", e => { if (!wdrag) return; const day = e.target.closest && e.target.closest("[data-wday]"); document.querySelectorAll(".pday.jxdrop").forEach(x => x !== day && x.classList.remove("jxdrop")); if (!day) return; e.preventDefault(); day.classList.add("jxdrop");
    const r = e.target.closest(".pwtask[data-jxpop]"); clearMarks(); if (r && r.dataset.jxpop !== wtid) r.classList.add(isAfter(r, e) ? "jxafter" : "jxbefore"); });
  document.addEventListener("drop", e => {
    if (!wdrag) return; const day = e.target.closest && e.target.closest("[data-wday]"); if (!day) return; e.preventDefault();
    const to = day.dataset.wday, p = P(), w = wdrag, tid0 = wtid; wdrag = null; wtid = null;
    const r = e.target.closest(".pwtask[data-jxpop]"), target = r && r.dataset.jxpop !== tid0 ? r.dataset.jxpop : null, after = r ? isAfter(r, e) : true;
    const idsNow = [...day.querySelectorAll(".pwtask[data-jxpop]")].map(x => x.dataset.jxpop);
    let tid = tid0, moved = false;
    if (w.startsWith("B|")) { const b = p.blocks.find(x => x.id === w.slice(2));
      if (b && !b.rep && b.d !== to) { const was = p.done["B|" + b.id + "|" + b.d]; delete p.done["B|" + b.id + "|" + b.d]; b.d = to; if (was) p.done["B|" + b.id + "|" + to] = 1; tid = "B|" + b.id + "|" + to; moved = true; } }
    else { p.mv ??= {}; const from = w.split("|")[0]; if ((p.mv[w] || from) !== to) { if (to === from) delete p.mv[w]; else p.mv[w] = to; moved = true; } }
    clearMarks();
    if (!moved && !target) return;               // dropped back on its own day, not on another task
    for (const k in taskCache) delete taskCache[k];
    placeIn(to, idsNow, tid, target, after);
    flush(); A.toast(moved ? "Moved to " + nice(to) : "Reordered");
  });

  // ---------- history ----------
  // S.plan.hist = [{id, x, ty, k (subject), d (task day), at (ms)}], newest last
  function logHist(task, on, id){
    const p = P(); p.hist = (p.hist || []).filter(h => h.id !== id);
    if (on) { p.hist.push({id, x:task.title, ty:task.type, k:task.k || "", d:id.startsWith("B|") ? id.split("|")[2] : id.split("|")[0], at:Date.now()}); if (p.hist.length > 3000) p.hist = p.hist.slice(-3000); }
  }
  let histQ = "";
  const HTY = Object.assign({weak:["Weak point","t-weak"], vid:["Video","t-vid"]}, null);
  function histHTML(){
    const p = P(), q = histQ.toLowerCase(), H = (p.hist || []).filter(h => !q || h.x.toLowerCase().includes(q)).slice().reverse();
    const byDay = {}; H.forEach(h => { const k = iso(new Date(h.at)); (byDay[k] ??= []).push(h); });
    const ty = h => (TY[h.ty] || HTY[h.ty] || ["Done", "t-pre"]);
    return `<div class="phead"><div><h2>History</h2><p class="sub">Everything you've checked off, newest first.</p></div>
        <div class="pnav"><label class="jtsearch">${ic("search", 15)}<input id="jxHistQ" type="search" placeholder="Search history" value="${esc(histQ)}"></label>${(p.hist || []).length ? `<button class="pbtn" data-jxclearhist>Clear history</button>` : ""}</div></div>
      ${H.length ? Object.keys(byDay).map(k => `<div class="card pcard jxhday"><h3>${nice(k)}${k === today() ? ` <span class="ptag">Today</span>` : ""}<small>${byDay[k].length} done</small></h3>${byDay[k].map(h => `<div class="jxhrow"${h.k && SC[h.k] ? ` style="--tc:${SC[h.k]}"` : ""}>${ic("check", 14)}<b>${esc(h.x)}</b><span class="ptype ${ty(h)[1]}">${ty(h)[0]}</span><small>${new Date(h.at).toLocaleTimeString([], {hour:"numeric", minute:"2-digit"})}${h.d && h.d !== k ? " · planned for " + nice(h.d) : ""}</small></div>`).join("")}</div>`).join("")
        : `<div class="card pcard pempty big">${q ? "Nothing matches." : "Nothing checked off yet. Tasks, videos and weak points you finish show up here."}</div>`}`;
  }

  // ---------- weak points ----------
  // S.plan.weak = [{id, k (subject), x, at}]
  let weakK = "";
  function weakHTML(){
    const p = P(), W = p.weak || [], g = {};
    W.forEach(w => (g[w.k] ??= []).push(w));
    const keys = Object.keys(g).sort((a, b) => g[b].length - g[a].length || (SUBJ_N[a] || a).localeCompare(SUBJ_N[b] || b));
    return `<div class="phead"><div><h2>Weak Points</h2><p class="sub">Topics you keep missing, by class. Tap Got it once a topic sticks.</p></div></div>
      <div class="card pcard jxwadd"><select id="jxWeakK">${SUBJ_PICK.map(([k, n]) => `<option value="${k}" ${weakK === k ? "selected" : ""}>${n}</option>`).join("")}</select>
        <input id="jxWeakX" maxlength="160" placeholder="e.g. Reading pressure-volume loops in aortic stenosis"><button class="pbtn pri" data-jxweakadd>${ic("plus", 14)} Add</button></div>
      ${keys.length ? `<div class="jxwgrid">${keys.map(k => `<div class="card pcard jxwcls" style="--tc:${SC[k] || SC.oth}"><h3><i></i>${esc(SUBJ_N[k] || k)}<span>${g[k].length} topic${g[k].length > 1 ? "s" : ""}</span></h3>
        ${g[k].map(w => `<div class="jxwrow"><span>${esc(w.x)}</span><button class="pbtn sm" data-jxgotit="${esc(w.id)}">${ic("check", 13)} Got it</button></div>`).join("")}</div>`).join("")}</div>`
        : `<div class="card pcard pempty big">No weak points yet. Add a topic when a question or lecture trips you up.</div>`}`;
  }

  // ---------- videos per lecture ----------
  const VSRC = {B:"Bootcamp", P:"Pixorize", G:"Guide", D:"Quiz"};
  const VD = () => (window.JJ_VIDS || {}).MD1 || {V:{}, S:[]};
  function vid(k){ const r = VD().V[k]; if (!r) return null; const a = r.split("|"); const v = {k, src:a[0], name:a[1]};
    if (a[0] === "G") v.url = a[2]; else if (a[0] === "D") v.pages = +a[2]; else { v.len = a[2] || ""; v.tags = a.slice(3).filter(Boolean).map(t => "#AK_Step1_v12::#" + t); } return v; }
  const lenMin = l => { if (!l) return 15; const [m, s] = l.split(":").map(Number); return Math.max(5, Math.ceil((m + (s || 0) / 60) / 5) * 5); };
  const vPlans = k => P().blocks.filter(b => b.vid === k);
  const vDone = k => !!P().vd[k] || vPlans(k).some(b => P().done["B|" + b.id + "|" + b.d]);
  let vSub = "";
  function vRow(k, note){
    const v = vid(k); if (!v) return "";
    const done = vDone(k), pl = vPlans(k), up = pl.filter(b => !P().done["B|" + b.id + "|" + b.d]).map(b => b.d).sort()[0];
    const meta = v.src === "D" ? v.pages + " pages · from your class folder" : v.src === "G" ? "Google Doc" : (v.len || "");
    const ak = v.tags && v.tags.length ? `<button class="lnk sm" data-jxak="un" data-k="${k}" title="Unsuspend this video's AnKing cards">Unsuspend</button><button class="lnk sm" data-jxak="open" data-k="${k}" title="Show the cards in Anki's browser">Browse</button><button class="lnk sm jxreset" data-jxak="reset" data-k="${k}" title="Reset the cards to new">Reset</button>` : "";
    return `<div class="jvrow ${done ? "done" : ""}"><button class="pchk" data-jxvd="${k}" aria-label="${done ? "Mark not done" : "Mark done"}">${done ? ic("check", 13) : ""}</button>
      <div class="jvtt"><b><span class="jvsrc s${v.src}">${VSRC[v.src]}</span>${esc(v.name)}</b>${note ? `<small class="jvnote">${esc(note)}</small>` : ""}<small>${esc(meta)}${up ? ` · <em>Planned for ${nice(up)}</em>` : ""}</small></div>
      <div class="jvbtns">${v.url ? `<a class="lnk sm" href="${esc(v.url)}" target="_blank" rel="noopener">Open guide</a>` : ""}${ak}<button class="pbtn sm" data-jxplan="${k}">${ic("cal", 13)} Plan</button></div></div>`;
  }
  function itemHTML(it){
    if (Array.isArray(it)) return `<div class="jvsame"><div class="jvsl">Same content, watch one</div>${it.slice(1).map(k => vRow(k)).join("")}</div>`;
    const [k, note] = it.split("|"); return vRow(k, note);
  }
  const itemKeys = it => Array.isArray(it) ? [it.slice(1)] : [[it.split("|")[0]]];
  function videosHTML(){
    const D = VD(), subs = D.S; if (!subs.length) return `<div class="card pcard pempty big">No video plan for this module yet.</div>`;
    const s = subs.find(x => x.k === vSub) || subs[0]; vSub = s.k;
    const p = P(), F = p.akf || [];
    let h = `<div class="phead"><div><h2>Videos</h2><p class="sub">The Bootcamp and Pixorize videos for each lecture, and what they don't cover. Plan one to put it on your calendar; it's crossed off when you check it off.</p></div></div>
      <div class="jtchips jvsubs">${subs.map(x => `<button class="pchip ${x.k === s.k ? "on" : ""}" data-jxsub="${x.k}">${esc(x.n)}<small>${esc(x.m)}</small></button>`).join("")}</div>
      <div class="card pcard jvanki"><div class="jvah"><div><b>AnKing cards</b><small>Unsuspend, browse or reset each video's cards in Anki on this computer</small></div><button class="pbtn sm" data-jxaktest>Test connection</button><span class="jvast" id="jxAkSt"></span></div>
        <div class="jvflags"><span>Cards with flag</span><button class="pchip ${F.length ? "" : "on"}" data-jxflag="all">All cards</button><button class="pchip ${F.includes(0) ? "on" : ""}" data-jxflag="0">No flag</button>${AK_FLAGS.map(([n, nm, c]) => `<button class="pchip jvfl ${F.includes(n) ? "on" : ""}" data-jxflag="${n}" style="--fc:${c}"><i></i>${nm}</button>`).join("")}</div>
        <details class="jvhelp"><summary>How to connect Anki</summary><ol><li>In Anki, open Tools, then Add-ons, then Get Add-ons, and paste the code <b>2055492159</b> (AnkiConnect). Restart Anki.</li><li>Keep Anki open while you use these buttons.</li><li>The first time, Anki asks whether to let jjqbank.com connect. Click Yes.</li><li>If it still can't connect, open Tools, Add-ons, AnkiConnect, Config, add <b>"https://jjqbank.com"</b> to webCorsOriginList, and restart Anki.</li></ol><p>Works on a computer with Anki desktop. Reset sets the cards back to new, so it asks you to tap twice.</p></details></div>`;
    if (s.un) h += `<details class="card pcard jvun" open><summary><b>What the videos don't cover</b><small>${s.un.length} lectures to learn from the slides</small>${ic("chev", 16, "hchev")}</summary>
      ${s.guide ? `<a class="pbtn sm" href="${esc(s.guide[1])}" target="_blank" rel="noopener">${ic("book", 14)} ${esc(s.guide[0])}</a>` : ""}
      ${s.un.map(([l, x]) => `<div class="jvunr"><b>${esc(l)}</b><span>${esc(x)}</span></div>`).join("")}${s.unNote ? `<p class="jvsmall">${esc(s.unNote)}</p>` : ""}</details>`;
    h += s.L.map(L => {
      const groups = L.i.flatMap(itemKeys), dn = groups.filter(g => g.some(vDone)).length;
      return `<div class="card pcard jvlec" style="--tc:${SC[s.k] || SC.oth}"><div class="jvlh"><h3>${esc(L.t)}</h3>${groups.length ? `<span class="jvprog ${dn === groups.length ? "all" : ""}">${dn}/${groups.length} done</span>` : ""}</div>
        ${L.also ? `<div class="jvalso">Also: ${L.also.map(esc).join(" · ")}</div>` : ""}${L.note ? `<div class="jvinfo">${esc(L.note)}</div>` : ""}
        ${L.i.length ? L.i.map(itemHTML).join("") : `<div class="pempty">No video covers this lecture. Learn it from the slides.</div>`}
        ${L.sl ? `<div class="jvslides"><b>Only on the slides:</b> ${esc(L.sl)}</div>` : ""}</div>`;
    }).join("");
    return h;
  }

  // ---------- missed questions: remember the day each miss was first seen ----------
  const MISS_GAP = 3;
  let missVer = 0, qLec = null;
  function lecOfQ(){
    if (qLec) return qLec; qLec = {};
    A.chapters().filter(c => /:x:Lecture \d/.test(c.key) && !c.sub && !c.head && !/·.*·/.test(c.key.split(":x:")[1] || "")).forEach(c => c.ids.forEach(id => { if (!qLec[id]) qLec[id] = c; }));
    return qLec;
  }
  function scanMisses(){
    if (!A.wrong) return; const p = P(), m = p.miss, Q = lecOfQ(), td = today(); let ch = 0;
    // m[id] = day first missed while still wrong, "+day" once it has been answered right since
    for (const id in Q) { const bad = A.wrong(id), v = m[id];
      if (bad && (!v || v[0] === "+")) { m[id] = td; ch = 1; } else if (!bad && v && v[0] !== "+") { m[id] = "+" + v; ch = 1; } }
    if (ch) { missVer++; for (const k in taskCache) delete taskCache[k]; A.save(); }
  }
  // lectures with questions first missed on day d that are still wrong
  function missFor(d){
    const m = P().miss, Q = lecOfQ(), g = {};
    for (const id in m) { if (m[id] !== d && m[id] !== "+" + d) continue; const c = Q[id]; if (!c) continue; const x = (g[c.key] ??= {key:c.key, nm:c.name.replace(/^Lecture \d+ · /, ""), subj:SUBJ_N[secSubj(c.sec)] || c.sec, n:0, left:0}); x.n++; if (m[id][0] !== "+") x.left++; }
    return Object.values(g).sort((a, b) => b.n - a.n).slice(0, 6);
  }

  // ---------- unfinished tasks from the last few days ----------
  const ROLL_SKIP = new Set(["anki", "pre", "ramp"]);
  function rollList(){
    const p = P(), td = today(), out = [];
    for (let i = 3; i >= 1; i--) { const d = addD(td, -i); if (p.roll && d <= p.roll) continue; if (d < p.since) continue;
      tasksFor(d).forEach(t => { if (ROLL_SKIP.has(t.type) || t.rep || isDone(t)) return; if (t.type === "weak" || t.type === "lec" && !p.lec) return; out.push(t); }); }
    return out;
  }
  function rollBanner(){
    if (cur !== today() && (P().v || "week") === "day") return "";
    const L = rollList(); if (!L.length) return "";
    return `<div class="card pcard jxroll">${ic("clock", 16)}<div><b>${L.length} unfinished task${L.length > 1 ? "s" : ""} from the last few days</b><small>${esc(L.slice(0, 3).map(t => t.title).join(" · "))}${L.length > 3 ? " and " + (L.length - 3) + " more" : ""}</small></div>
      <button class="pbtn pri" data-jxroll>Move to today</button><button class="pbtn" data-jxrollno>Leave them</button></div>`;
  }
  function doRoll(){
    const p = P(), td = today(), L = rollList();
    L.forEach(t => { if (t.mine) { const b = p.blocks.find(x => x.id === t.mine); if (b) b.d = td; } else (p.mv ??= {})[t.id] = td; });
    p.roll = addD(td, -1); return L.length;
  }

  // ---------- exam countdown at the top of My Plan ----------
  function examStrip(){
    const p = P(), ex = J.nextExams(3); if (!ex.length) return "";
    return `<div class="jxexs">${ex.map(e => { const n = diff(today(), e.d), span = BIG.test(e.x) ? p.ramp : Math.min(3, p.ramp);
      let tot = 0, dn = 0;
      if (p.type !== "flex") for (let k = span; k >= 1; k--) { const d = addD(e.d, -k); if (d < p.since) continue; const t = tasksFor(d).find(x => x.id === d + "|X|" + e.d + "|" + e.x); if (t) { tot++; if (isDone(t)) dn++; } }
      return `<div class="card jxex ${n <= 4 ? "soon" : ""}"><div class="jxexn"><b>${n}</b><small>${n === 1 ? "day" : "days"}</small></div><div class="jxext"><b title="${esc(e.x)}">${esc(e.x)}</b><small>${nice(e.d)}</small>
        ${tot ? `<div class="jxexp"><span><i style="width:${Math.round(dn * 100 / tot)}%"></i></span><em>Prep ${dn}/${tot} days done</em></div>` : n > span && p.type !== "flex" ? `<em class="jxexw">Prep starts ${nice(addD(e.d, -span))}</em>` : ""}</div></div>`; }).join("")}</div>`;
  }

  // ---------- day templates ----------
  const TPL_KEYS = ["x", "t", "m", "c", "n", "pg", "note", "col", "rem", "links"];
  function tplDialog(){
    const p = P(), w = document.createElement("div"); w.className = "pmodal";
    const draw = () => { const src = $("jxTplSrc") ? $("jxTplSrc").value : cur, own = p.blocks.filter(b => b.d === src && !b.rep);
      w.innerHTML = `<div class="pmbox jxbox" role="dialog" aria-modal="true" aria-label="Day templates"><h3>Day templates</h3>
      <p class="jxhelp">Save the blocks you added on a day, then drop the same day onto any date in one tap.</p>
      ${p.tpl.length ? p.tpl.map(t => `<div class="jxtpl"><div><b>${esc(t.name)}</b><small>${esc(t.b.map(b => b.x).join(" · "))}</small></div><input type="date" value="${esc(cur)}" data-tpld="${esc(t.id)}"><button class="pbtn pri sm" data-tplgo="${esc(t.id)}">Add to day</button><button class="pdel" data-tplrm="${esc(t.id)}" title="Delete template">${ic("trash", 15)}</button></div>`).join("") : `<div class="pempty">No templates yet.</div>`}
      <div class="jxf">Save a day as a template<div class="jxtplnew"><input type="date" id="jxTplSrc" value="${esc(src)}"><input id="jxTplN" maxlength="40" placeholder="Name, e.g. Lecture day"><button class="pbtn" data-tplsave ${own.length ? "" : "disabled"}>Save</button></div>
        <span class="jxhelp">${own.length ? own.length + " block" + (own.length > 1 ? "s" : "") + " on " + nice(src) + ": " + esc(own.map(b => b.x).join(", ")) : "No blocks you added on " + nice(src) + ". Weekly repeating blocks are left out."}</span></div>
      <div class="pmfoot jxfoot"><span class="jxsp"></span><button class="pbtn" data-jpcancel>Close</button></div></div>`;
      $("jxTplSrc").onchange = draw; };
    document.body.appendChild(w); draw();
    w.addEventListener("click", ev => { const T = ev.target;
      if (T === w || T.closest("[data-jpcancel]")) { w.remove(); return; }
      const sv = T.closest("[data-tplsave]"); if (sv) { const src = $("jxTplSrc").value, own = p.blocks.filter(b => b.d === src && !b.rep); if (!own.length) return;
        const name = $("jxTplN").value.trim() || nice(src);
        p.tpl.push({id:Date.now().toString(36), name, b:own.map(b => { const o = {}; TPL_KEYS.forEach(k => { if (b[k] !== undefined) o[k] = JSON.parse(JSON.stringify(b[k])); }); return o; })});
        A.save(); draw(); A.toast("Template saved"); return; }
      const go = T.closest("[data-tplgo]"); if (go) { const t = p.tpl.find(x => x.id === go.dataset.tplgo), d = w.querySelector(`[data-tpld="${go.dataset.tplgo}"]`).value; if (!t || !d) return;
        t.b.forEach((b, i) => p.blocks.push(Object.assign(JSON.parse(JSON.stringify(b)), {id:Date.now().toString(36) + i + Math.random().toString(36).slice(2, 5), d, rep:0, qs:null, vid:""})));
        w.remove(); flush(); A.toast(t.b.length + " block" + (t.b.length > 1 ? "s" : "") + " added to " + nice(d)); return; }
      const rm = T.closest("[data-tplrm]"); if (rm) { if (rm.dataset.armed !== "1") { rm.dataset.armed = "1"; rm.classList.add("armed"); rm.title = "Tap again to delete"; return; }
        p.tpl = p.tpl.filter(x => x.id !== rm.dataset.tplrm); A.save(); draw(); return; }
    });
    w.addEventListener("keydown", ev => { if (ev.key === "Escape") w.remove(); });
  }

  // clicks for the countdown, roll-over and templates
  document.addEventListener("click", ev => {
    if (!A) return; const t = ev.target.closest("[data-jxroll],[data-jxrollno],[data-jxtpls],[data-jxmiss]"); if (!t) return;
    const p = P();
    if (t.dataset.jxroll !== undefined) { const n = doRoll(); flush(); A.toast("Moved " + n + " task" + (n > 1 ? "s" : "") + " to today"); return; }
    if (t.dataset.jxrollno !== undefined) { p.roll = addD(today(), -1); A.save(); J.page(); return; }
    if (t.dataset.jxtpls !== undefined) { tplDialog(); return; }
    if (t.dataset.jxmiss) { A.openMissed(t.dataset.jxmiss); return; }
  });

  // today's new and review counts across your top-level decks
  async function akToday(){
    await akReady(); const names = (await akCall("deckNames")).filter(n => !n.includes("::"));
    const st = await akCall("getDeckStats", {decks:names}); let nw = 0, rv = 0;
    Object.values(st).forEach(x => { nw += x.new_count || 0; rv += (x.review_count || 0) + (x.learn_count || 0); });
    return {nw, rv};
  }

  // ---------- AnkiConnect (Anki desktop on this computer) ----------
  const AK_URL = "http://127.0.0.1:8765";
  const AK_FLAGS = [[1, "Red", "#e5534b"], [2, "Orange", "#f0883e"], [3, "Green", "#3fb950"], [4, "Blue", "#4c8dff"], [5, "Pink", "#f778ba"], [6, "Turquoise", "#2dd4bf"], [7, "Purple", "#a371f7"]];
  async function akCall(action, params){
    const r = await fetch(AK_URL, {method:"POST", body:JSON.stringify({action, version:6, params:params || {}})});
    const j = await r.json(); if (j.error) throw new Error(j.error); return j.result;
  }
  let akOK = false;
  async function akReady(){ if (akOK) return; const r = await akCall("requestPermission"); if (r && r.permission === "granted") { akOK = true; return; } throw new Error("denied"); }
  const akFlagQ = () => { const f = P().akf || []; return f.length ? "(" + f.map(n => "flag:" + n).join(" OR ") + ") " : ""; };
  const akFlagWord = () => { const f = P().akf || []; return f.length ? f.map(n => n === 0 ? "unflagged" : AK_FLAGS.find(x => x[0] === n)[1].toLowerCase()).join(" + ") + " " : ""; };
  const akQuery = v => akFlagQ() + "(" + v.tags.map(t => '"tag:' + t + '"').join(" OR ") + ")";
  const akCards = n => n + " " + akFlagWord() + "card" + (n === 1 ? "" : "s");
  function akFail(e){
    const m = String(e && e.message || e);
    A.toast(m === "denied" ? "Anki didn't allow jjqbank.com. Click Yes when Anki asks, or add it in AnkiConnect's config." : /fetch|network|load/i.test(m) ? "Can't reach Anki. Open Anki desktop with AnkiConnect installed (see How to connect Anki)." : "Anki: " + m);
  }
  async function akDo(kind, k, btn){
    const v = vid(k); if (!v || !v.tags || !v.tags.length) return;
    try {
      await akReady(); const ids = await akCall("findCards", {query:akQuery(v)});
      if (kind === "open") { await akCall("guiBrowse", {query:akQuery(v)}); A.toast("Opened " + akCards(ids.length) + " in Anki's browser"); return; }
      if (!ids.length) { A.toast("No " + akFlagWord() + "cards for " + v.name); return; }
      if (kind === "un") { const sus = await akCall("areSuspended", {cards:ids}); const n = sus.filter(Boolean).length; if (n) await akCall("unsuspend", {cards:ids});
        A.toast(n ? "Unsuspended " + akCards(n) + " · " + v.name : "All " + akCards(ids.length) + " for " + v.name + " are already unsuspended"); return; }
      if (kind === "reset") { await akCall("forgetCards", {cards:ids}); A.toast("Reset " + akCards(ids.length) + " to new · " + v.name); }
    } catch(e) { akFail(e); }
  }
  async function akTest(){
    const st = $("jxAkSt"); if (st) { st.textContent = "Checking…"; st.className = "jvast"; }
    try { const ver = await akCall("version"); await akReady(); if (st) { st.textContent = "Connected to Anki (AnkiConnect " + ver + ")"; st.className = "jvast ok"; } }
    catch(e) { if (st) { st.textContent = "Not connected"; st.className = "jvast bad"; } akFail(e); }
  }

  // ---------- reminders (while the site is open) ----------
  const remFired = (() => { try { return JSON.parse(localStorage.getItem("jj-rem") || "{}"); } catch(e) { return {}; } })();
  function remTick(){
    if (!A || !A.S || !A.S.plan) return;
    const d = today(), now = new Date(), nowM = now.getHours() * 60 + now.getMinutes();
    tasksFor(d).forEach(t => { if (!t.mine) return; const b = P().blocks.find(x => x.id === t.mine); if (!b || !b.t || !(b.rem >= 0) || isDone(t)) return;
      const [hh, mm] = b.t.split(":").map(Number), at = hh * 60 + mm - b.rem, key = t.id;
      if (remFired[key] || nowM < at || nowM > at + 30) return; remFired[key] = 1; try { localStorage.setItem("jj-rem", JSON.stringify(remFired)); } catch(e) {}
      const msg = b.x + (b.rem ? " starts in " + mins(b.rem) : " starts now") + " (" + t12(b.t) + ")";
      A.toast(msg); if (window.Notification && Notification.permission === "granted") { try { new Notification("JJ QBank Study Planner", {body:msg}); } catch(e) {} } });
  }
  setInterval(remTick, 30000); setTimeout(remTick, 4000);

  // ---------- clicks for the new planner tools ----------
  document.addEventListener("click", ev => {
    if (!A) return;
    const t = ev.target.closest("[data-jxedit],[data-jxdup],[data-jxselmode],[data-jxsel],[data-jxmove],[data-jxdupsel],[data-jxclearhist],[data-jxweakadd],[data-jxgotit],[data-jxsub],[data-jxvd],[data-jxplan],[data-jxak],[data-jxaktest],[data-jxflag]");
    if (!t) return;
    const p = P(), ds = t.dataset;
    if (ds.jxedit) { blockDialog({id:ds.jxedit}); return; }
    if (ds.jxdup) { const b = p.blocks.find(x => x.id === ds.jxdup); if (b) { p.blocks.push(copyBlock(b)); flush(); A.toast("Block duplicated"); } return; }
    if (ds.jxselmode !== undefined) { selMode = !selMode; selIds.clear(); J.page(); return; }
    if (ds.jxsel) { if (selIds.has(ds.jxsel)) selIds.delete(ds.jxsel); else selIds.add(ds.jxsel); J.page(); return; }
    if (ds.jxmove !== undefined || ds.jxdupsel !== undefined) { const to = ($("jxMoveD") || {}).value; if (!to || !selIds.size) return; const n = selIds.size;
      if (ds.jxmove !== undefined) p.blocks.forEach(b => { if (selIds.has(b.id)) b.d = to; }); else p.blocks.filter(b => selIds.has(b.id)).forEach(b => p.blocks.push(copyBlock(b, to)));
      selIds.clear(); selMode = false; flush(); A.toast((ds.jxmove !== undefined ? "Moved " : "Copied ") + n + " block" + (n > 1 ? "s" : "") + " to " + nice(to)); return; }
    if (ds.jxclearhist !== undefined) { if (t.dataset.armed !== "1") { t.dataset.armed = "1"; t.textContent = "Tap again to clear"; t.classList.add("armed"); setTimeout(() => { if (t.isConnected) { t.dataset.armed = ""; t.textContent = "Clear history"; t.classList.remove("armed"); } }, 4000); return; }
      p.hist = []; A.save(); J.page(); A.toast("History cleared"); return; }
    if (ds.jxweakadd !== undefined) { const x = $("jxWeakX").value.trim(), k = $("jxWeakK").value; weakK = k; if (!x) { $("jxWeakX").focus(); return; }
      p.weak.push({id:Date.now().toString(36), k, x, at:Date.now()}); A.save(); J.page(); setTimeout(() => $("jxWeakX") && $("jxWeakX").focus(), 20); return; }
    if (ds.jxgotit) { const w = p.weak.find(x => x.id === ds.jxgotit); if (!w) return; p.weak = p.weak.filter(x => x !== w);
      p.hist.push({id:"W|" + w.id, x:"Weak point: " + w.x, ty:"weak", k:w.k, d:today(), at:Date.now()}); A.save(); J.page(); A.toast("Nice. Moved to History."); return; }
    if (ds.jxsub) { vSub = ds.jxsub; J.page(); return; }
    if (ds.jxvd) { const k = ds.jxvd, v = vid(k), on = !vDone(k);
      if (on) { p.vd[k] = 1; p.hist.push({id:"V|" + k, x:"Watched: " + (v ? v.name : k), ty:"vid", k:vSub, d:today(), at:Date.now()}); }
      else { delete p.vd[k]; vPlans(k).forEach(b => { delete p.done["B|" + b.id + "|" + b.d]; }); p.hist = p.hist.filter(h => h.id !== "V|" + k); }
      flush(); return; }
    if (ds.jxplan) { const v = vid(ds.jxplan); if (!v) return;
      blockDialog({d:today(), x:(VSRC[v.src] === "Guide" || VSRC[v.src] === "Quiz" ? "" : VSRC[v.src] + ": ") + v.name, m:v.src === "D" ? Math.max(20, Math.round(v.pages * 1.5)) : v.src === "G" ? 45 : lenMin(v.len), c:vSub, vid:v.k, u:v.url || ""}); return; }
    if (ds.jxaktest !== undefined) { akTest(); return; }
    if (ds.jxflag) { const f = ds.jxflag; if (f === "all") p.akf = []; else { const n = +f; p.akf = p.akf.includes(n) ? p.akf.filter(x => x !== n) : p.akf.concat(n).sort(); } A.save(); J.page(); return; }
    if (ds.jxak) { if (ds.jxak === "reset" && t.dataset.armed !== "1") { t.dataset.armed = "1"; t.textContent = "Tap to confirm"; t.classList.add("armed"); setTimeout(() => { if (t.isConnected) { t.dataset.armed = ""; t.textContent = "Reset"; t.classList.remove("armed"); } }, 4000); return; }
      if (ds.jxak === "reset") { t.dataset.armed = ""; t.textContent = "Reset"; t.classList.remove("armed"); }
      akDo(ds.jxak, ds.k, t); return; }
  });
  function flush(){ setTimeout(refreshPop, 0); for (const k in taskCache) delete taskCache[k]; A.save(); A.rerender(); }

  // changes sent by the person's own Claude (see claude-planner.js)
  J.claudeApply = ops => { if (!A) return; if (window.JJOps.apply(P(), ops)) { flush(); A.toast("Planner updated from your Claude"); } };
  J.claudeNote = m => { if (A) A.toast(m); };

  // ---------- clicks ----------
  document.addEventListener("click", ev => {
    if (!A) return;
    const t = ev.target.closest("[data-jpptab],[data-jppick],[data-jpstart],[data-jpchange],[data-jpinc],[data-jpdone],[data-jpstep],[data-jpact],[data-jpv],[data-jpgo],[data-jpday],[data-jpadd],[data-jpset],[data-jptog],[data-jphours],[data-jpsubj],[data-jpdel],[data-jpreset],[data-jptab],[data-jpview],[data-jptool],[data-jpkind]");
    if (!t) return;
    const p = P(), ds = t.dataset;
    if (ds.jpptab) { ptab = ds.jpptab; if (A.view !== "planner") A.setView("planner"); else J.page(); window.scrollTo(0, 0); return; }
    if (ds.jpinc) { ev.stopPropagation(); const k = ds.jpinc; if (k === "iv") p.iv = p.iv.length ? [] : [1,3,7,14]; else p[k] = !p[k]; pick = "jj"; for (const x in taskCache) delete taskCache[x]; A.save(); chooser(); return; }
    if (ds.jppick) { pick = ds.jppick; chooser(); return; }
    if (ds.jpstart !== undefined) { if (!pick) return; p.type = pick; p.since = today(); flush(); A.toast(pick === "flex" ? "Max Flex plan ready. Add your first block." : "Your JJ Method plan is ready"); return; }
    if (ds.jpchange !== undefined) { pick = p.type; p.type = ""; A.save(); J.page(); return; }
    if (ds.jpdone !== undefined) { const id = ds.jpdone, task = findTask(id);
      if (task && task.steps) { const all = isDone(task); task.steps.forEach((_, i) => { if (all) delete p.done[id + ":" + i]; else p.done[id + ":" + i] = 1; }); }
      else if (p.done[id]) delete p.done[id]; else p.done[id] = 1;
      if (task) logHist(task, isDone(task), id); A.save(); A.rerender(); return; }
    if (ds.jpstep !== undefined) { const k = ds.jpstep + ":" + ds.i; if (p.done[k]) delete p.done[k]; else p.done[k] = 1; const task = findTask(ds.jpstep); if (task) logHist(task, isDone(task), ds.jpstep); A.save(); A.rerender(); return; }
    if (ds.jpact !== undefined) { let a = null; try { a = JSON.parse(ds.jpact); } catch(e) {} if (!a) return;
      if (a.chap) A.openChapter(a.chap, 0); else if (a.course) A.setCourse(a.course); else if (a.view) A.setView(a.view); return; }
    if (ds.jpview !== undefined) { A.setView(ds.jpview); return; }
    if (ds.jptool !== undefined) { A.setView(ds.jptool); return; }
    if (ds.jpv) { p.v = ds.jpv; A.save(); J.page(); return; }
    if (ds.jpgo !== undefined) { const n = +ds.jpgo, v = p.v || "week";
      if (!n) cur = today(); else if (v === "day") cur = addD(cur, n); else if (v === "week") cur = addD(cur, 7 * n);
      else { const d = parse(cur); d.setDate(1); d.setMonth(d.getMonth() + n); cur = iso(d); }
      J.page(); return; }
    if (ds.jpday) { if (A.view !== "planner") { cur = ds.jpday; p.v = "day"; A.setView("planner"); return; } cur = ds.jpday; p.v = "day"; A.save(); J.page(); return; }
    if (ds.jpadd) { blockDialog({d:ds.jpadd}); return; }
    if (ds.jpset) { let v = ds.val; if (ds.jpset === "iv") v = v ? v.split(",").map(Number) : []; else if (ds.jpset === "ramp") v = +v; p[ds.jpset] = v; flush(); return; }
    if (ds.jptog) { p[ds.jptog] = !p[ds.jptog]; flush(); return; }
    if (ds.jphours) { p.hours = Math.max(1, Math.min(14, p.hours + +ds.jphours)); flush(); return; }
    if (ds.jpsubj) { p.subj[ds.jpsubj] = p.subj[ds.jpsubj] ? 0 : 1; flush(); return; }
    if (ds.jpdel) { p.blocks = p.blocks.filter(b => b.id !== ds.jpdel); if (window.JJ_TOMBSTONE) JJ_TOMBSTONE(p, ds.jpdel); flush(); return; }
    if (ds.jpreset !== undefined) { ["hours","iv","anki","pre","ramp","rest","subj"].forEach(k => p[k] = JSON.parse(JSON.stringify(DEF[k]))); flush(); A.toast("Planner reset to the JJ Method defaults"); return; }
    if (ds.jptab) { dashTab = ds.jptab; A.rerender(); return; }
    if (ds.jpkind !== undefined) { toolKind = ds.jpkind; J.toolsPage(); return; }
  });
  function findTask(id){ if (id.startsWith("B|")) return tasksFor(id.split("|")[2]).find(t => t.id === id);
    const mv = (P().mv || {})[id]; return tasksFor(mv || id.split("|")[0]).find(t => t.id === id) || baseTasks(id.split("|")[0]).find(t => t.id === id); }

  // ---------- dashboard widgets ----------
  let dashTab = "up";
  function overdue(){
    const out = [], td = today(), since = P().since;
    for (let i = 1; i <= 7; i++) { const d = addD(td, -i); if (d < since) break; tasksFor(d).forEach(t => { if (!isDone(t) && t.type !== "anki" && t.type !== "pre") out.push(Object.assign({}, t, {sub:nice(d) + " · " + t.sub})); }); }
    return out;
  }
  J.dashPlanner = function(){
    if (!P().type) return `<div class="card dcard dplan"><div class="dch"><h3>Study Planner</h3></div><div class="pempty">Set up your plan once and it fills in every day from the class schedule.</div><button class="pbtn pri" data-jpview="planner">Choose your plan</button></div>`;
    const td = today(), T = tasksFor(td), O = overdue(), list = dashTab === "over" ? O : T;
    return `<div class="card dcard dplan"><div class="dch"><h3>Study Planner</h3><span class="dmeta">Today, ${longDate(td)} · <button class="lnk" data-jpview="planner">View plan</button></span></div>
      <div class="dtabs"><button class="${dashTab === "up" ? "on" : ""}" data-jptab="up">Today</button><button class="${dashTab === "over" ? "on" : ""}" data-jptab="over">Overdue${O.length ? `<span class="dcnt">${O.length}</span>` : ""}</button></div>
      ${list.length ? (dashTab === "up" ? `<div class="jxlist" data-jxday="${td}">` : "<div>") + doneLast(dashTab === "up" ? ordered(td, list) : list).slice(0, 8).map(t => taskRow(t, {steps:false, noDel:true, drag:dashTab === "up"})).join("") + "</div>" + (list.length > 8 ? `<button class="lnk dmore" data-jpview="planner">${list.length - 8} more in the planner</button>` : "")
        : `<div class="pempty">${dashTab === "over" ? "Nothing overdue. Nice." : "Nothing planned today."}</div>`}</div>`;
  };
  J.dashProgress = function(){
    if (!P().type) return "";
    const td = today(), p = P(); let n = 0, dn = 0;
    for (let d = p.since; d <= td; d = addD(d, 1)) { const T = tasksFor(d); n += T.length; dn += T.filter(isDone).length; if (diff(p.since, d) > 400) break; }
    const pct = n ? Math.round(dn * 100 / n) : 0, C = 2 * Math.PI * 70, ex = J.nextExams(9).find(e => BIG.test(e.x));
    return `<div class="card dcard"><h3>Plan Progress</h3><div class="dmeta">${dn} of ${n} tasks done since you started${ex ? ` · ${diff(td, ex.d)} days to ${esc(ex.x.replace(/ End Module Exam/, " exam"))}` : ""}</div>
      <div class="dring"><svg width="168" height="168" viewBox="0 0 168 168"><circle cx="84" cy="84" r="70" fill="none" class="rbg" stroke-width="14"/><circle cx="84" cy="84" r="70" fill="none" class="rfg" stroke-width="14" stroke-linecap="round" stroke-dasharray="${C.toFixed(1)}" stroke-dashoffset="${(C * (1 - pct / 100)).toFixed(1)}" transform="rotate(-90 84 84)"/></svg><div><b>${pct}%</b><small>of planned tasks</small></div></div></div>`;
  };
  J.dashExams = function(){
    const ex = J.nextExams(4);
    return `<div class="card dcard"><div class="dch"><h3>Upcoming Exams</h3></div>${ex.length ? ex.map(e => { const n = diff(today(), e.d);
      return `<div class="pexam ${n <= 4 ? "soon" : ""}"><div class="pexn"><b>${n}</b><small>${n === 1 ? "DAY" : "DAYS"}</small></div><div><b>${esc(e.x)}</b><small>${nice(e.d)} · ${t12(e.t)}</small></div></div>`; }).join("")
      : `<div class="pempty">No exams on the schedule yet.</div>`}</div>`;
  };

  // ---------- Study Tools page ----------
  const TOOL_INFO = {
    limb3d:["Muscles, nerves and vessels of the arm", "arm"], leg3d:["Muscles, nerves and vessels of the leg", "leg"], plexus:["Roots, trunks, divisions, cords and branches", "map"],
    limbmov:["Every movement with its muscles, nerves and roots", "map"], heart3d:["Chambers, valves, vessels and surface anatomy", "heart"], heartinj:["Stab wounds and the structures they hit", "heart"],
    ribcage:["Ribs, sternum and thoracic vertebrae", "cube"], viva:["Practice the spotter and the viva", "lab"], cap:["Phases, channels and drugs, animated", "wave"],
    pvl:["Wiggers diagram and pressure-volume loop, live", "wave"], fcurve:["Cardiac and vascular function curves", "wave"], starling:["Capillary fluid exchange and edema", "wave"],
    tca:["All eight enzymes, carbons, NADH and FADH₂, regulation and poisons", "cube"],
    etc:["Complexes I to IV, ATP synthase, inhibitors and uncouplers", "cube"],
    lipo:["Exogenous and endogenous lipoprotein pathways", "cube"], hb3d:["T and R states and the O2 curve", "cube"], heartemb:["Heart tube, arches and fetal circulation", "heart"], micro:["Load the CRS slides, focus, and spot the tissue and stain", "micro"], spiro:["Spirograms, flow-volume loops and lung volumes", "spiro"], murmur:["Listen at each valve area, with maneuvers", "osce"], nephron:["Every segment's transporters, diuretics and channelopathies", "map"], gfr:["Afferent and efferent arterioles, Starling forces, GFR, RPF and FF", "wave"],
    thorax:["Thorax study guide", "book"], osce:["Practice OSCE stations with a talking patient and a checklist", "lab"]
  };
  // Screenshots of each tool (img/tools/<view>-light.jpg and -dark.jpg) shown on its card
  const SHOTS = new Set("limb3d leg3d plexus limbmov heart3d heartinj ribcage viva cap pvl fcurve starling lipo etc tca hb3d heartemb osce micro spiro murmur nephron gfr".split(" "));
  const KINDS = [["", "All"], ["3D", "3D models"], ["Sim", "Simulators"], ["Map", "Maps"], ["Ref", "References"], ["Lab", "Lab"]];
  let toolKind = "", toolQ = "";
  J.toolsPage = function(){
    const groups = A.toolGroups(), nm = esc(A.course().name);
    const all = groups.flatMap(([g, cls, rows]) => rows.map(r => ({g, cls, v:r[0], label:r[2], kind:r[3], full:r[4]})));
    const kinds = KINDS.filter(([k]) => !k || all.some(t => t.kind === k));
    const ql = toolQ.toLowerCase();
    const show = t => (!toolKind || t.kind === toolKind) && (!ql || (t.label + " " + t.full + " " + t.g + " " + ((TOOL_INFO[t.v] || [])[0] || "")).toLowerCase().includes(ql));
    let h = `<div class="page jpage jp-tools"><div class="phead"><div><h2>Study Tools</h2><p class="sub">Every 3D model, simulator and reference for ${nm}</p></div></div>`;
    if (!all.length) { A.showPage(h + `<div class="card pcard pempty big">No study tools for ${nm} yet. They're added as the module's lectures come in.</div></div>`); return; }
    h += `<div class="jttbar"><label class="jtsearch">${ic("search", 16)}<input id="jpToolQ" type="search" placeholder="Search tools" value="${esc(toolQ)}"></label>
      <div class="jtchips">${kinds.map(([k, l]) => `<button class="pchip ${toolKind === k ? "on" : ""}" data-jpkind="${k}">${l}</button>`).join("")}</div></div>`;
    let any = false;
    groups.forEach(([g, cls, rows]) => {
      const ts = rows.map(r => ({g, cls, v:r[0], label:r[2], kind:r[3], full:r[4]})).filter(show); if (!ts.length) return; any = true;
      h += `<div class="jtsec"><i class="jtdot ${cls}"></i>${esc(g)}<span>${ts.length}</span></div><div class="jtgrid">` + ts.map(t => { const inf = TOOL_INFO[t.v] || ["", "cube"];
        return `<button class="jtcard" data-jptool="${t.v}"><div class="jtthumb ${cls} ${SHOTS.has(t.v) ? "img" : ""}">${SHOTS.has(t.v) ? `<img class="jtl" src="img/tools/${t.v}-light.jpg?v=1" alt="" loading="lazy"><img class="jtd" src="img/tools/${t.v}-dark.jpg?v=1" alt="" loading="lazy">` : ic(inf[1], 30)}<span class="jtkind">${esc(t.kind === "Sim" ? "Simulator" : t.kind)}</span></div>
          <div class="jtbody"><b>${esc(t.full || t.label)}</b><small>${esc(inf[0])}</small></div></button>`; }).join("") + `</div>`;
    });
    if (!any) h += `<div class="pempty big">No tools match.</div>`;
    A.showPage(h + `</div>`);
    const inp = $("jpToolQ"); if (inp) { inp.oninput = () => { toolQ = inp.value; const pos = inp.selectionStart; J.toolsPage(); const i2 = $("jpToolQ"); i2.focus(); i2.setSelectionRange(pos, pos); }; }
  };
  IC.arm = '<path d="M7 21l2-7 4-3 3-6 2 1-2 7-4 4-1 4"/>'; IC.leg = '<path d="M10 3l1 8-2 6 1 4h4l-1-4 1-6-1-8"/>';

  // ---------- JJ Method page ----------
  function methodHTML(){
    const STEPS = [
      ["Star it in class", "During lecture", ["Take your own notes", "<b>Star</b> anything the professor makes a big deal of, repeats or calls high yield", "Starred points are likely exam material"], "c1"],
      ["Go through the slides", "Same day, at home", ["Go through the lecture slides start to finish", "Slow down on everything you starred", "This is the full pass, so don't skip anything yet"], "c2"],
      ["Make your own Anki cards", "While you go through the slides", ["Write each card <b>from memory</b>, without looking at the slides", "If you can't type it out, you don't know it yet", "Stuck or confused? Ask AI to help you word it"], "c3"],
      ["Test it: Easy and Hard", "After your cards", ["Do the lecture's <b>JJ QBank questions</b>, Easy and Hard", "Read every explanation and slide figure, even when you're right", "Do the <b>related questions</b> on anything you miss"], "c4"],
      ["Turn misses into cards", "Right after the questions", ["Make a card for every question you got wrong", "Add cards for anything that clicked and will help later", "Use <b>Make a card</b> on the question page"], "c5"],
      ["Add USMLE-style questions", "Same topic, same week", ["Use the lecture's <b>Mehlman</b> pages and <b>UWorld</b> IDs", "Unsuspend the lecture's <b>AnKing</b> cards", "Board-style questions show how it really gets tested"], "c6"]];
    return `<div class="jp-method">
      <div class="mhero"><div><span class="mkick">How JJ studies every lecture</span><h2>The JJ Method</h2><p>Catch what the professor stresses, rebuild the lecture yourself, then test it until it sticks. Every step has a tool on this site, and the Study Planner puts each one on the right day for you.</p>
        <div class="mcta"><button class="pbtn pri" data-jpptab="plan">Go to my plan</button></div></div>
        <div class="mloop">${["Star it", "Slides", "Own cards", "Easy + Hard", "Fix misses", "USMLE Qs"].map((s, i) => `<span class="ml c${i + 1}"><i>${i + 1}</i>${s}</span>`).join("")}</div></div>
      <div class="msteps">${STEPS.map(([t, w, li, c], i) => `<div class="card mstep"><div class="mn ${c}">${i + 1}</div><h3>${t}</h3><div class="mwhen">${ic("clock", 13)}${w}</div><ul>${li.map(x => `<li>${x}</li>`).join("")}</ul></div>`).join("")}</div>
      <div class="mtips">
        <div class="card mtip"><div class="mti">${ic("cards", 20)}</div><h3>Anki all day</h3><p>Do your reviews in small chunks through the day, between classes and at lunch, instead of one long session at night.</p></div>
        <div class="card mtip"><div class="mti">${ic("draw", 20)}</div><h3>Draw it out</h3><p>If something won't make sense, sketch it or open a visual. The 3D models and simulators are built for exactly this.</p><button class="lnk" data-jpview="toolshub">Open Study Tools</button></div>
        <div class="card mtip"><div class="mti">${ic("cal", 20)}</div><h3>Let the planner run it</h3><p>Every lecture on the class schedule gets these steps on the right day, then comes back for spaced review and a ramp-up before each exam.</p><button class="lnk" data-jpptab="plan">Go to my plan</button></div></div></div>`;
  }
  J.methodPage = () => J.page("method");

  // ---------- What's New (tools and features only, newest first; lecture updates never go here) ----------
  const FEATURES = [
    {d:"Nov 2026", tag:"NEW", t:"Questions on Your Plan", lead:"Plan the exact questions you want to do.", p:"When you add a block, pick a subject, then a lecture or topic, and how many questions, like the first 30. Tap the block on your plan to go straight to them, and it checks itself off when you finish.", go:"planner", btn:"Open the Study Planner", shot:"planq"},
    {d:"Nov 2026", tag:"NEW", t:"More Planner Tools", lead:"Videos, weak points and a history of everything you finish.", p:"Videos lists the Bootcamp and Pixorize videos for each lecture, what they don't cover, and buttons to unsuspend their AnKing cards in Anki. Weak Points keeps the topics you keep missing, by class. Blocks now have length, pages, Anki cards, links, notes and colors, and you can edit and tick them off right in the week view.", go:"planner", btn:"Open the Study Planner", shot:"ptools"},
    {d:"Dec 2026", tag:"NEW", t:"My Notebook", lead:"Build your own high-yield notes.", p:"Make pages and sub-pages, format with headings, lists and tables, tag them and search everything. Paste straight from a question explanation. It all saves to your account.", go:"notebook", btn:"Open My Notebook", shot:"nb"},
    {d:"Dec 2026", tag:"NEW", t:"Performance and Previous Tests", lead:"See where you stand, subject by subject.", p:"Performance shows your score in each subject, your weakest lectures and how often changing an answer helped. Previous Tests keeps every test you've built with its score.", go:"perf", btn:"See my performance", shot:"perf"},
    {d:"Dec 2026", tag:"NEW", t:"Personal Study Planner", lead:"Your class schedule, turned into a day-by-day plan.", p:"Every lecture gets its JJ Method steps on the right day, spaced reviews bring it back before you forget it, and each exam gets a ramp-up. Set your study hours, rest day and review spacing, and add your own blocks.", go:"planner", btn:"Open the planner", shot:"plan"},
    {d:"Dec 2026", tag:"NEW", t:"The JJ Method", lead:"How to study a lecture, step by step.", p:"Star it in class, go through the slides, write your own cards from memory, test with Easy and Hard questions, turn misses into cards, then add USMLE-style questions.", go:"jjm", btn:"Read the method", shot:"method"},
    {d:"Dec 2026", tag:"IMPROVED", t:"A Cleaner QBank", lead:"Pick a subject, and every lecture is one row.", p:"See your progress, jump into Easy or Hard questions, redo what you got wrong, and open the lecture's AnKing and UWorld lists, all from one page instead of a long menu.", go:"qbank", btn:"Open the QBank", shot:"qbank"},
    {d:"Dec 2026", tag:"IMPROVED", t:"A New Look and Dashboard", lead:"Everything is one click away in the menu on the left.", p:"The dashboard shows your score, what to study next for your upcoming exam, today's plan and a countdown to every exam.", go:"home", btn:"Go to the dashboard", shot:"dash"},
    {d:"Dec 2026", tag:"IMPROVED", t:"Study Tools Page", lead:"Every 3D model, simulator and reference for your module on one page.", p:"Search by name and filter by type. Tools stay with the module they belong to.", go:"toolshub", btn:"Browse tools", shot:"tools"},
    {d:"Nov 2026", tag:"NEW", t:"Related Questions", lead:"Missed a question? Practice the same idea again.", p:"Each lecture question comes with an Easy and a Hard related question, so you can check you really fixed what you missed.", shot:"related"},
    {d:"Nov 2026", tag:"NEW", t:"Full Screen 3D Models", lead:"Open any 3D diagram full screen.", p:"Play, step and position controls stay on screen while you explore.", shot:"full"},
    {d:"Nov 2026", tag:"NEW", t:"Bluetooth Remote Controls", lead:"Answer questions with an 8BitDo or any Bluetooth remote.", p:"Pick answers, strike out choices, mark questions and move between them without the keyboard. Set it up in Settings, under your name at the top of the menu.", go:"settings", btn:"Set up a remote", shot:"remote"}
  ];
  function shot(k){
    const bar = t => `<div class="wsbar"><i></i>${t}</div>`;
    if (k === "plan") return bar("Study Planner") + [["t-lec","Lecture","Physiology: Gas Exchange","1 h 30 min"],["t-anki","Anki","Anki reviews","45 min"],["t-rev","Review","Review: Lung Volumes","20 min"],["t-ramp","Exam prep","Prep: CRS102 End Module Exam","2 h"]].map(r => `<div class="wsrow"><span class="ptype ${r[0]}">${r[1]}</span><b>${r[2]}</b><span>${r[3]}</span></div>`).join("");
    if (k === "method") return bar("JJ Method") + `<div class="wsgrid">${["Star it", "Slides", "Own cards", "Easy + Hard", "Fix misses", "USMLE Qs"].map((s, i) => `<div><span class="mn c${i + 1}">${i + 1}</span>${s}</div>`).join("")}</div>`;
    if (k === "dash") return bar("Dashboard") + `<div class="wsstats"><div><small>Question Score</small><b>76%</b></div><div><small>QBank Usage</small><b>57%</b></div><div><small>Tests</small><b>4 / 5</b></div></div>` + [["Anatomy",61],["Biochemistry",68],["Physiology",74]].map(([n, v], i) => `<div class="wsrow"><b>${n}</b><span class="wsbarv"><i style="width:${v}%"></i></span><span>${v}%</span><span class="wsrk">${i + 1}</span></div>`).join("");
    if (k === "tools") return bar("Study Tools") + `<div class="wsgrid">${[["heart","Heart atlas"],["wave","PV loop"],["lab","Spotter & viva"],["cube","Lipoproteins"],["heart","Heart development"],["wave","Starling forces"]].map(([i, n]) => `<div>${ic(i, 22)}${n}</div>`).join("")}</div>`;
    if (k === "qbank") return bar("QBank · Physiology") + [["Lecture 13 · Heart Sounds & Murmurs","12 / 30"],["Lecture 14 · Hemostasis","30 / 30"],["Lecture 15 · Blood Groups","8 / 21"]].map(r => `<div class="wsrow"><b>${r[0]}</b><span class="ptype t-rev">Easy</span><span class="ptype t-ramp">Hard</span><span>${r[1]}</span></div>`).join("");
    if (k === "nb") return bar("My Notebook") + `<div class="wsrow"><b>Cardiac cycle</b><span>Physiology</span></div><div class="wsrow"><b>Murmurs cheat sheet</b><span>Physiology</span></div><div class="wsrow"><b>Blood groups</b><span>Hematology</span></div>`;
    if (k === "perf") return bar("Performance") + [["Physiology",78],["Biochemistry",71],["Anatomy",64]].map(([n, v]) => `<div class="wsrow"><b>${n}</b><span class="wsbarv"><i style="width:${v}%"></i></span><span>${v}%</span></div>`).join("");
    if (k === "related") return bar("Related questions") + `<div class="wsrow"><span class="ptype t-rev">Easy</span><b>Same concept, one step</b><span>${ic("check", 14)}</span></div><div class="wsrow"><span class="ptype t-ramp">Hard</span><b>Same concept, clinical vignette</b><span></span></div>`;
    if (k === "planq") return bar("Add a block · Questions") + `<div class="wsrow"><b>Subject</b><span>CRS Physiology</span></div><div class="wsrow"><b>Lecture</b><span>Lecture 13 · Heart Sounds</span></div><div class="wsrow"><b>Questions</b><span>First 30 · Tutor</span></div><div class="wsrow"><span class="ptype t-lec">Plan</span><b>Lecture 13 · Q1–30</b><span>${ic("check", 14)}</span></div>`;
    if (k === "ptools") return bar("Study Planner") + `<div class="wsrow"><span class="ptype t-vid">Video</span><b>Bootcamp: Carnitine Shuttle</b><span>6:28</span></div><div class="wsrow"><span class="ptype t-weak">Weak point</span><b>LCAT deficiency</b><span>Biochemistry</span></div><div class="wsrow"><span class="ptype t-rev">Done</span><b>Go over Embryo notes</b><span>${ic("check", 14)}</span></div>`;
    if (k === "full") return bar("Heart development · full screen") + `<div class="wsbig">${ic("heart", 56)}</div>`;
    if (k === "remote") return bar("Remote controls") + [["Submit, then next","Bottom button"],["Next answer choice","D-pad down"],["Strike out choice","Right button"],["Mark question","Left button"]].map(r => `<div class="wsrow"><b>${r[0]}</b><span class="ptype t-lec">${r[1]}</span></div>`).join("");
    return bar(k);
  }
  J.newsPage = function(){
    A.showPage(`<div class="page jpage jp-news"><div class="wnhero"><h2>Discover What's New and Improved</h2><p>New tools and features on JJ QBank, newest first. New lecture questions aren't listed here; they show up in the QBank as soon as they're added.</p></div>
      ${FEATURES.map((f, i) => `<div class="card wnfeat ${i % 2 ? "rev" : ""}"><div class="wntxt"><span class="wntag ${f.tag === "NEW" ? "" : "imp"}">${f.tag}</span><h3>${esc(f.t)}</h3><p><b>${esc(f.lead)}</b> ${esc(f.p)}</p>
        ${f.go ? `<button class="pbtn pri" data-jpview="${f.go}">${esc(f.btn)}</button>` : ""}<div class="wndate">${f.d}</div></div><div class="wnshot">${shot(f.shot)}</div></div>`).join("")}</div>`);
  };
  J.newsCount = () => FEATURES.length;
  J.newsLatest = () => FEATURES[0].t;


  // ---------- My Notebook: your own pages, nested one level, with formatting, tags and search ----------
  // S.nb = {pages:[{id, t, h (html), p (parent id or ""), tags:[], u (updated ms)}], cur}
  const NB_TIPS = `<p>Your notebook is a place to build your own high-yield notes and come back to them any time.</p><ul><li><b>Create a page:</b> click Create New Note. Use the button on a page to add a sub-page under it.</li><li><b>Format:</b> headings, bold, lists and tables from the toolbar, or paste straight from a question explanation.</li><li><b>Find it later:</b> add tags at the bottom and search all your pages from the box on the left.</li></ul><p>Everything saves to your account automatically.</p>`;
  function NB(){ const S = A.S; S.nb ??= {pages:[], cur:""}; if (!S.nb.pages.length) S.nb.pages.push({id:"start", t:"Getting Started", h:NB_TIPS, p:"", tags:[], u:Date.now()}); if (!S.nb.pages.some(x => x.id === S.nb.cur)) S.nb.cur = S.nb.pages[0].id; return S.nb; }
  const clean = h => String(h).replace(/<(script|style|iframe|object|embed)[\s\S]*?<\/\1>/gi, "").replace(/\son\w+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, "").replace(/javascript:/gi, "");
  const plain = h => String(h).replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();
  let nbQ = "", nbT = null;
  J.notebookPage = function(){
    const nb = NB(), pg = nb.pages.find(x => x.id === nb.cur), q = nbQ.toLowerCase();
    const hit = x => !q || (x.t + " " + plain(x.h) + " " + (x.tags || []).join(" ")).toLowerCase().includes(q);
    const tops = nb.pages.filter(x => !x.p);
    const row = (x, kid) => `<div class="nbrow ${x.id === nb.cur ? "on" : ""} ${kid ? "kid" : ""}"><button class="nbt" data-nbopen="${x.id}">${esc(x.t || "Untitled")}</button>${kid ? "" : `<button class="nbadd" data-nbsub="${x.id}" title="Add a sub-page">${ic("plus", 14)}</button>`}</div>`;
    const tree = tops.map(x => { const kids = nb.pages.filter(k => k.p === x.id); if (!hit(x) && !kids.some(hit)) return ""; return row(x) + kids.filter(hit).map(k => row(k, 1)).join(""); }).join("");
    const T = (cmd, icon, title, val) => `<button class="nbtb" data-nbcmd="${cmd}"${val ? ` data-val="${val}"` : ""} title="${title}">${icon}</button>`;
    const svg = d => `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
    A.showPage(`<div class="page jpage jp-nb"><div class="nbwrap">
      <div class="nbside"><label class="jtsearch nbsearch">${ic("search", 15)}<input id="nbQ" type="search" placeholder="Search notes" value="${esc(nbQ)}"></label>
        <button class="nbnew" data-nbnew>Create New Note<span>${ic("plus", 20)}</span></button>
        <div class="nbtree">${tree || `<div class="pempty">No notes match.</div>`}</div></div>
      <div class="nbmain card">${pg ? `<div class="nbhead"><input id="nbTitle" class="nbtitle" value="${esc(pg.t)}" placeholder="Untitled" maxlength="120"><button class="pdel" data-nbdel title="Delete this page">${ic("trash", 18)}</button></div>
        <div class="nbbar"><select id="nbFmt" title="Text style"><option value="p">Normal</option><option value="h2">Heading</option><option value="h3">Subheading</option></select>
          ${T("bold", "<b>B</b>", "Bold")}${T("italic", "<i>I</i>", "Italic")}${T("underline", "<u>U</u>", "Underline")}${T("strikeThrough", "<s>S</s>", "Strikethrough")}
          ${T("hiliteColor", `<span class="nbhl">A</span>`, "Highlight", "#fff2a8")}${T("removeFormat", svg('<path d="M4 7V4h16v3M9 20h6M12 4v16M4 20L20 4"/>'), "Clear formatting")}
          <span class="nbsep"></span>${T("insertOrderedList", svg('<path d="M10 6h11M10 12h11M10 18h11M4 6h1v4M4 10h2"/>'), "Numbered list")}${T("insertUnorderedList", svg('<path d="M9 6h12M9 12h12M9 18h12"/><circle cx="4" cy="6" r="1"/><circle cx="4" cy="12" r="1"/><circle cx="4" cy="18" r="1"/>'), "Bulleted list")}
          ${T("outdent", svg('<path d="M21 6H11M21 12H11M21 18H11M7 9l-3 3 3 3"/>'), "Outdent")}${T("indent", svg('<path d="M21 6H11M21 12H11M21 18H11M3 9l3 3-3 3"/>'), "Indent")}${T("table", svg('<rect x="3" y="4" width="18" height="16" rx="1"/><path d="M3 10h18M3 15h18M9 4v16M15 4v16"/>'), "Insert table")}
          <span class="nbsep"></span>${T("undo", svg('<path d="M9 14L4 9l5-5"/><path d="M4 9h11a5 5 0 0 1 0 10h-3"/>'), "Undo")}${T("redo", svg('<path d="M15 14l5-5-5-5"/><path d="M20 9H9a5 5 0 0 0 0 10h3"/>'), "Redo")}
          ${T("justifyLeft", svg('<path d="M4 6h16M4 10h10M4 14h16M4 18h10"/>'), "Align left")}${T("justifyCenter", svg('<path d="M4 6h16M7 10h10M4 14h16M7 18h10"/>'), "Center")}</div>
        <div id="nbEd" class="nbed" contenteditable="true" spellcheck="true">${clean(pg.h)}</div>
        <div class="nbfoot"><span class="nbtags">${ic("pen", 14)}${(pg.tags || []).map((t, i) => `<span class="nbtag">${esc(t)}<button data-nbuntag="${i}" title="Remove tag">${ic("x", 11)}</button></span>`).join("")}<input id="nbTag" placeholder="${(pg.tags || []).length ? "Add tag" : "Click to add tags"}" maxlength="30"></span><span class="nbsaved" id="nbSaved">Saved</span></div>` : ""}</div></div></div>`);
    const ed = $("nbEd"), ti = $("nbTitle"), qi = $("nbQ");
    if (qi) qi.oninput = () => { nbQ = qi.value; const pos = qi.selectionStart; J.notebookPage(); const q2 = $("nbQ"); q2.focus(); q2.setSelectionRange(pos, pos); };
    if (!pg) return;
    const mark = () => { const s = $("nbSaved"); if (s) s.textContent = "Saving…"; clearTimeout(nbT); nbT = setTimeout(() => { pg.h = clean(ed.innerHTML); pg.t = ti.value.trim() || "Untitled"; pg.u = Date.now(); A.save(); const s2 = $("nbSaved"); if (s2) s2.textContent = "Saved"; const b = document.querySelector(`[data-nbopen="${pg.id}"]`); if (b) b.textContent = pg.t; }, 600); };
    ed.oninput = mark; ti.oninput = mark;
    ed.addEventListener("paste", e => { const html = e.clipboardData && e.clipboardData.getData("text/html"); if (html) { e.preventDefault(); document.execCommand("insertHTML", false, clean(html).replace(/<img[^>]*>/gi, "")); } });
    $("nbFmt").onchange = e => { ed.focus(); document.execCommand("formatBlock", false, e.target.value); mark(); };
    const tg = $("nbTag"); tg.onkeydown = e => { if (e.key === "Enter" && tg.value.trim()) { (pg.tags ??= []).push(tg.value.trim()); A.save(); J.notebookPage(); setTimeout(() => $("nbTag") && $("nbTag").focus(), 20); } };
  };
  document.addEventListener("mousedown", e => { if (e.target.closest && e.target.closest("[data-nbcmd]")) e.preventDefault(); });
  document.addEventListener("click", ev => {
    if (!A) return;
    const t = ev.target.closest("[data-nbcmd],[data-nbopen],[data-nbnew],[data-nbsub],[data-nbdel],[data-nbuntag]"); if (!t) return;
    const nb = NB(), ds = t.dataset, flushEd = () => { const ed = $("nbEd"), ti = $("nbTitle"), pg = nb.pages.find(x => x.id === nb.cur); if (ed && pg) { clearTimeout(nbT); pg.h = clean(ed.innerHTML); pg.t = (ti && ti.value.trim()) || "Untitled"; } };
    if (ds.nbcmd) { const ed = $("nbEd"); ed.focus();
      if (ds.nbcmd === "table") document.execCommand("insertHTML", false, `<table class="nbtbl"><tbody>${"<tr>" + "<td><br></td>".repeat(3) + "</tr>"}${"<tr>" + "<td><br></td>".repeat(3) + "</tr>"}</tbody></table><p><br></p>`);
      else document.execCommand(ds.nbcmd, false, ds.val || null);
      ed.dispatchEvent(new Event("input")); return; }
    if (ds.nbopen) { flushEd(); nb.cur = ds.nbopen; A.save(); J.notebookPage(); return; }
    if (ds.nbnew !== undefined || ds.nbsub) { flushEd(); const id = Date.now().toString(36); nb.pages.push({id, t:"Untitled", h:"<p><br></p>", p:ds.nbsub || "", tags:[], u:Date.now()}); nb.cur = id; A.save(); J.notebookPage(); setTimeout(() => { const ti = $("nbTitle"); if (ti) { ti.focus(); ti.select(); } }, 30); return; }
    if (ds.nbdel !== undefined) { const pg = nb.pages.find(x => x.id === nb.cur); if (!pg) return; const kids = nb.pages.filter(x => x.p === pg.id);
      if (!confirm(`Delete "${pg.t}"${kids.length ? ` and its ${kids.length} sub-page${kids.length > 1 ? "s" : ""}` : ""}? This can't be undone.`)) return;
      nb.pages = nb.pages.filter(x => x.id !== pg.id && x.p !== pg.id); nb.cur = ""; A.save(); J.notebookPage(); return; }
    if (ds.nbuntag !== undefined) { const pg = nb.pages.find(x => x.id === nb.cur); flushEd(); pg.tags.splice(+ds.nbuntag, 1); A.save(); J.notebookPage(); return; }
  });

  // ---------- Settings and Help ----------
  J.settingsPage = function(){
    const S = A.S, th = document.documentElement.getAttribute("data-theme")==="light" ? "light" : "dark", ui = S.ui || "usmle";
    A.showPage(`<div class="page jpage jp-settings"><div class="phead"><div><h2>Settings</h2><p class="sub">Saved to your account</p></div></div>
      <div class="card pcard sset">
        <div class="pset"><div>${ic("sun", 18)}<span>Theme<small>Light or dark</small></span></div><div class="seg sm"><button class="${th === "light" ? "on" : ""}" data-jptheme="light">Light</button><button class="${th === "dark" ? "on" : ""}" data-jptheme="dark">Dark</button></div></div>
        <div class="pset"><div>${ic("screen", 18)}<span>Question screen<small>The exam-style layout or the classic one</small></span></div><div class="seg sm"><button class="${ui === "usmle" ? "on" : ""}" data-jpui="usmle">Exam style</button><button class="${ui === "normal" ? "on" : ""}" data-jpui="normal">Classic</button></div></div>
        <div class="pset"><div>${ic("gamepad", 18)}<span>Remote or game controller<small>Answer questions with an 8BitDo or any Bluetooth remote</small></span></div><button class="pbtn" data-jprm>Set up</button></div>
        <div class="pset"><div>${ic("cal", 18)}<span>Study Planner<small>Hours, review spacing, rest day and subjects</small></span></div><button class="pbtn" data-jpview="planner">Open</button></div>
      </div></div>`);
  };
  document.addEventListener("click", ev => {
    if (!A) return;
    const t = ev.target.closest("[data-jptheme],[data-jpui],[data-jprm]"); if (!t) return;
    if (t.dataset.jptheme) { const cur = document.documentElement.getAttribute("data-theme")==="light" ? "light" : "dark"; if (cur !== t.dataset.jptheme) { const b = $("themeBtn"); if (b) b.click(); } setTimeout(() => J.settingsPage(), 30); return; }
    if (t.dataset.jpui) { A.S.ui = t.dataset.jpui; A.save(); J.settingsPage(); A.toast(t.dataset.jpui === "usmle" ? "Questions open in the exam-style layout" : "Questions open in the classic layout"); return; }
    if (t.dataset.jprm !== undefined) { const b = $("rmBtn"); if (b) b.click(); }
  });
  J.helpPage = function(){
    const QA = [
      ["How do I start?", "Pick your module from the button next to the page title, then open QBank to work through lecture questions, or the Study Planner to see what to do today."],
      ["What is the JJ Method?", "The study routine behind this site: star it in class, go through the slides, make your own cards from memory, do Easy and Hard questions, turn misses into cards, then add USMLE-style questions. The planner schedules it for you."],
      ["How does the Study Planner work?", "It reads the class schedule. Each lecture gets its JJ Method steps on the day you have it, comes back for spaced review, and every exam gets a ramp-up. Change the hours, spacing, rest day and subjects under Make it yours, and add your own blocks. The JJ Method tab explains each step."],
      ["Where are the 3D models and simulators?", "Under Study Tools in the menu, grouped by subject for the module you're in. The OSCE Room is there too."],
      ["How do I get questions into Anki?", "Use Make a card on any question, then download your cards under Flashcards. Each lecture also has AnKing and UWorld chips with the matching cards and question IDs."],
      ["Is my progress saved?", "Yes. Answers, notes, tests and your planner are saved to your account and sync across your devices."]];
    A.showPage(`<div class="page jpage jp-help"><div class="phead"><div><h2>Help</h2><p class="sub">Quick answers about JJ QBank</p></div></div>
      <div class="card pcard">${QA.map(([q, a]) => `<details class="hq"><summary>${esc(q)}${ic("chev", 16, "hchev")}</summary><p>${esc(a)}</p></details>`).join("")}</div></div>`);
  };
})();
