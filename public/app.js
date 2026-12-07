// باك معاك — browser side: courses, exercises, bac analysis and the AI tutor
(() => {
const $ = id => document.getElementById(id);
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
const store = { get(k) { try { return localStorage.getItem(k); } catch { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch {} } };
function toast(t) { const e = $("toast"); e.textContent = t; e.classList.add("on"); setTimeout(() => e.classList.remove("on"), 3800); }

// ---------- rich text (our own content and AI answers): **bold**, lists, headings, $math$ ----------
function inline(parent, text) { String(text).split(/(\*\*[^*]+\*\*)/g).forEach(part => { if (/^\*\*[^*]+\*\*$/.test(part)) parent.append(el("strong", null, part.slice(2, -2))); else if (part) parent.append(part); }); }
function renderMath(node) { if (window.renderMathInElement) { try { renderMathInElement(node, { delimiters: [{ left: "$$", right: "$$", display: true }, { left: "$", right: "$", display: false }, { left: "\\(", right: "\\)", display: false }, { left: "\\[", right: "\\]", display: true }], throwOnError: false }); } catch {} } }
function format(node, text, opts = {}) {
  node.textContent = ""; let list = null, code = null;
  String(text).replace(/\r/g, "").split("\n").forEach(line => { const t = line.trim();
    if (t.startsWith("```")) { if (code) { code = null; } else { list = null; const pre = el("pre", "code"); code = el("code"); pre.append(code); node.append(pre); } return; }
    if (code) { code.textContent += (code.textContent ? "\n" : "") + line; return; }
    if (!t) { list = null; return; }
    const h = t.match(/^#{1,4}\s+(.*)$/), li = t.match(opts.keepNumbers ? /^(?:[-•*])\s+(.*)$/ : /^(?:[-•*]|\d+[.)])\s+(.*)$/);
    if (h) { list = null; const s = el("span", "h"); inline(s, h[1]); node.append(s); return; }
    if (li) { const ord = /^\d/.test(t); if (!list || list.tagName !== (ord ? "OL" : "UL")) { list = el(ord ? "ol" : "ul"); node.append(list); } const l = el("li"); inline(l, li[1]); list.append(l); return; }
    list = null; const p = el("p"); inline(p, t); node.append(p); });
  renderMath(node);
}
const mathText = (tag, cls, text) => { const e = el(tag, cls); inline(e, text); renderMath(e); return e; };

// ---------- state ----------
let C = null;            // current course content
let IDX = null;          // list of courses (content/index.json)
let SERVER = null;       // server config when running on our own server
let me = null;           // logged-in user (server mode)
let sample = null;       // Claude in the artifact preview
let imgOK = false;
const LOCAL_SECTIONS = {
  math: { name: "رياضيات", subjects: ["الرياضيات", "العلوم الفيزيائية", "علوم الحياة والأرض", "الإعلامية", "الفلسفة", "العربية", "الفرنسية", "الأنقليزية"] },
  exp: { name: "علوم تجريبية", subjects: ["الرياضيات", "علوم الحياة والأرض", "العلوم الفيزيائية", "الإعلامية", "الفلسفة", "العربية", "الفرنسية", "الأنقليزية"] },
  tech: { name: "علوم تقنية", subjects: ["التكنولوجيا", "الرياضيات", "العلوم الفيزيائية", "الإعلامية", "الفلسفة", "العربية", "الفرنسية", "الأنقليزية"] },
  info: { name: "علوم الإعلامية", subjects: ["الخوارزميات والبرمجة", "الرياضيات", "العلوم الفيزيائية", "قواعد البيانات", "الفلسفة", "العربية", "الفرنسية", "الأنقليزية"] },
  eco: { name: "اقتصاد وتصرّف", subjects: ["الاقتصاد", "التصرّف", "الرياضيات", "التاريخ والجغرافيا", "الإعلامية", "الفلسفة", "العربية", "الفرنسية", "الأنقليزية"] },
  let: { name: "آداب", subjects: ["العربية", "الفلسفة", "التاريخ والجغرافيا", "الفرنسية", "الأنقليزية", "التفكير الإسلامي"] },
  sport: { name: "رياضة", subjects: ["علوم بيولوجية", "التربية البدنية", "الرياضيات", "العلوم الفيزيائية", "الفلسفة", "العربية", "الفرنسية", "الأنقليزية"] },
};
const MODES = { explain: "فسّرلي درس", correct: "صلّحلي تمرين", drill: "اعطيني تمرين", plan: "اعملّي برنامج مراجعة" };
const ICON = { explain: "؟", correct: "✓", drill: "＋", plan: "⏱" };
const DESC = { explain: "نفهّمك الدرس خطوة بخطوة", correct: "تبعثلي حلّك ونقلّك وين غلطت", drill: "تمارين كيف متاع الباك، ونصلّحهم معاك", plan: "برنامج على قدّ الوقت اللي باقي" };
const EX = {
  explain: ["فسّرلي les limites وكيفاش نحسبهم في ±∞", "شنوّة الفرق بين la mitose و la méiose؟", "فسّرلي la deuxième loi de Newton بمثال"],
  correct: ["حلّيت exercice في les nombres complexes، نحبّ نعرف وين غلطت", "ما فهمتش كيفاش نبدا étude متاع fonction exponentielle", "صلّحلي البرنامج متاعي بالـ Python"],
  drill: ["اعطيني exercice type bac على la fonction ln", "اعطيني 5 أسئلة سريعة على la génétique", "اعطيني exercice على le dipôle RC"],
  plan: ["باقيلي 3 شهور للباك، اعملّي برنامج", "عندي ساعتين في النهار برك، كيفاش نقسّمهم؟", "نخاف برشا من الباك، كيفاش نتنظّم؟"],
};
const sections = () => (SERVER ? SERVER.sections : LOCAL_SECTIONS);
const modes = () => (SERVER ? SERVER.modes : MODES);
const chapById = id => C && C.chapters.find(c => c.id === id);
const bacKey = ch => ({ limites: "analyse", integrales: "aire" }[ch.id] || ch.topic);
function bacCount(key) { if (!C || !C.bac) return 0; return C.bac.years.filter(y => y.ex.some(e => e.k.includes(key))).length; }
function bacLastYear(key) { if (!C.bac) return null; const ys = C.bac.years.filter(y => y.ex.some(e => e.k.includes(key))).map(y => y.y); return ys.length ? Math.max(...ys) : null; }

// ---------- router ----------
const VIEWS = ["cours", "chap", "exos", "bac", "ai"];
function route() {
  const h = (location.hash || "#cours").slice(1);
  let view = h, chap = null;
  if (h.startsWith("c-")) { view = "chap"; chap = h.slice(2); }
  if (!VIEWS.includes(view)) view = "cours";
  VIEWS.forEach(v => { $("v-" + v).hidden = v !== view; });
  document.querySelectorAll(".tabs-main a").forEach(a => a.toggleAttribute("aria-current", a.dataset.v === (view === "chap" ? "cours" : view)));
  if (a11yFirst) a11yFirst = false; else window.scrollTo(0, 0);
  if (!C && view !== "ai") return;
  if (view === "chap" && !chapById(chap) && IDX) { const other = IDX.courses.find(c => c.ids.includes(chap)); if (other) { loadCourse(other.id).then(route); return; } }
  if (view === "cours") renderCours();
  if (view === "chap") renderChap(chap);
  if (view === "exos") renderExos();
  if (view === "bac") renderBac();
  if (view === "ai") { ctxLine(); if (!history.length) hello(); }
}
let a11yFirst = true;
window.addEventListener("hashchange", route);
const go = h => { if (location.hash === h) route(); else location.hash = h; };

// ---------- courses ----------
function renderCours() {
  const g = $("chapGrid"); if (g.dataset.done) return; g.dataset.done = 1; g.textContent = "";
  $("heroSub").textContent = `${C.subject} · ${C.section}`;
  const cn = $("cNote"); cn.textContent = C.note || ""; cn.hidden = !C.note;
  const nEx = C.chapters.reduce((s, c) => s + c.ex.length, 0) + (C.mock ? C.mock.ex.length : 0);
  const st = $("heroStats"); st.textContent = "";
  const stats = [[C.chapters.length, "chapitres"], [nEx, "تمرين مصلّح"]]; if (C.bac) stats.push([C.bac.years.length, "باك محلّل"]);
  stats.forEach(([n, t]) => { const d = el("div", "stat"); d.append(el("b", null, n), el("span", null, t)); st.append(d); });
  C.chapters.forEach(ch => {
    const a = el("a", "chap"); a.href = "#c-" + ch.id;
    a.append(el("span", "num", (ch.part ? ch.part + " · " : "") + "Chapitre " + ch.num), el("h3", null, ch.title));
    const p = el("p"); p.style.direction = "ltr"; p.style.textAlign = "left"; p.textContent = ch.resume.map(r => r.h).join(" · "); a.append(p);
    const meta = el("div", "meta"); const k = bacKey(ch), n = bacCount(k);
    if (C.bac) meta.append(el("span", "badge" + (n >= Math.max(3, C.bac.years.length * 0.8) ? " hot" : ""), `في الباك: ${n}/${C.bac.years.length}`));
    meta.append(el("span", "badge", `${ch.ex.length} تمارين`));
    a.append(meta); g.append(a);
  });
}

function blk(id, ar, fr) { const s = el("section", "blk"); s.id = id; const h = el("h3"); h.append(ar); if (fr) h.append(el("span", "fr", fr)); s.append(h); return s; }
function renderChap(id) {
  const ch = chapById(id), v = $("v-chap"); v.textContent = "";
  if (!ch) { v.append(el("p", null, "ما لقيناش الدرس هذا.")); return; }
  const back = el("a", "back", "→ كل الدروس"); back.href = "#cours"; v.append(back);
  const head = el("div", "ch-head"); head.append(el("span", "num", (ch.part ? ch.part + " · " : "") + "Chapitre " + ch.num + " · " + C.short), el("h2", null, ch.title));
  const k = bacKey(ch), n = bacCount(k), last = bacLastYear(k);
  const meta = el("div", "meta"); if (C.bac) meta.append(el("span", "badge" + (n >= Math.max(3, C.bac.years.length * 0.8) ? " hot" : ""), `جات في ${n} باك من ${C.bac.years.length}` + (last ? ` · آخر مرّة ${last}` : "")));
  head.append(meta); v.append(head);
  const nav = el("nav", "secnav scroll"); [["s-tn", "بالتونسي"], ["s-res", "Résumé"], ["s-mm", "Carte mentale"], ["s-ast", "Astuces"], ["s-vid", "فيديوهات"], ["s-ex", "تمارين"]].forEach(([h, t]) => { const a = el("a", null, t); a.href = "#c-" + ch.id; a.onclick = e => { e.preventDefault(); $(h).scrollIntoView({ behavior: "smooth" }); }; nav.append(a); });
  v.append(nav);

  const s1 = blk("s-tn", "الدرس بالتونسي"); s1.append(mathText("div", "tn", ch.tounsi));
  const f = window.BMFig && BMFig.figure(ch.figure);
  if (f) { const fig = el("figure", "fig"); fig.style.margin = "14px 0 0"; fig.innerHTML = f.svg; fig.append(el("figcaption", null, f.cap)); s1.append(fig); }
  v.append(s1);

  const s2 = blk("s-res", "Résumé", "l'essentiel du cours"); const res = el("div", "res fr-block");
  ch.resume.forEach(part => { const sec = el("section"); sec.append(el("h4", null, part.h)); const ul = el("ul"); part.pts.forEach(p => ul.append(mathText("li", null, p))); sec.append(ul); res.append(sec); });
  s2.append(res); v.append(s2);

  const s3 = blk("s-mm", "Carte mentale", "le chapitre en un coup d'œil"); const mm = el("div", "mm"); mm.innerHTML = BMFig.mindmap(ch.mindmap); s3.append(mm); v.append(s3);

  const s4 = blk("s-ast", "Astuces du bac"); const ul = el("ul", "tips"); ch.astuces.forEach(t => ul.append(mathText("li", null, t))); s4.append(ul);
  if (ch.erreurs && ch.erreurs.length) { s4.append(el("h3", null, "غلطات ياسر يعملوها")); const ue = el("ul", "tips err"); ch.erreurs.forEach(t => ue.append(mathText("li", null, t))); s4.append(ue); s4.lastChild.previousSibling.style.cssText = "font-family:'Noto Kufi Arabic',sans-serif;font-size:17px;margin:16px 0 10px"; }
  v.append(s4);

  const s5 = blk("s-vid", "فيديوهات للشرح"); const vids = el("div", "vids");
  ch.videos.forEach(vd => { if (!/^https:\/\//.test(vd.u)) return; const a = el("a", "vid"); a.href = vd.u; a.target = "_blank"; a.rel = "noopener"; const pl = el("span", "play", "▶"); const tx = el("span"); tx.append(el("b", null, vd.t), el("small", null, vd.src + " · YouTube")); a.append(pl, tx); vids.append(a); });
  const more = el("a", "vid"); more.href = "https://www.youtube.com/results?search_query=" + encodeURIComponent(ch.title + " bac Tunisie " + C.section); more.target = "_blank"; more.rel = "noopener";
  const t2 = el("span"); t2.append(el("b", null, "Plus de vidéos sur « " + ch.title + " »"), el("small", null, "Recherche YouTube"));
  more.append(el("span", "play", "⌕"), t2); vids.append(more);
  s5.append(vids, el("p", "note", "الفيديوهات متاع أساتذة آخرين على YouTube، تتحلّ في صفحة جديدة. شوف الدرس هنا الأوّل وبعد الفيديو كان لزم.")); v.append(s5);

  const s6 = blk("s-ex", "تمارين مصلّحة", "de facile à type bac"); ch.ex.forEach(e => s6.append(exCard(ch, e))); v.append(s6);

  const pg = el("div", "pager"); const i = C.chapters.indexOf(ch);
  if (i > 0) { const a = el("a", null, "→ " + C.chapters[i - 1].title); a.href = "#c-" + C.chapters[i - 1].id; pg.append(a); } else pg.append(el("span"));
  if (i < C.chapters.length - 1) { const a = el("a", null, C.chapters[i + 1].title + " ←"); a.href = "#c-" + C.chapters[i + 1].id; pg.append(a); }
  v.append(pg);
}

function exCard(ch, e, opts = {}) {
  const box = el("article", "ex");
  const h = el("div", "ex-h"); h.append(el("b", null, (opts.prefix || "Exercice " + e.n) + " — " + e.t));
  if (e.lvl) { const l = el("span", "lvl"); l.append(["", "سهل", "متوسّط", "نوع الباك"][e.lvl] + " "); for (let i = 1; i <= 3; i++) l.append(el("i", i <= e.lvl ? "on" : "")); h.append(l); }
  if (e.p) h.append(el("span", "badge", e.p + " points"));
  if (opts.showChap) h.append(el("span", "badge", ch.title));
  box.append(h);
  const st = el("div", "fr-block"); format(st, e.e, { keepNumbers: true }); box.append(st);
  const act = el("div", "ex-act"); box.append(act);
  const panes = [];
  function toggle(btn, make) { let pane = null; btn.setAttribute("aria-expanded", "false"); btn.onclick = () => { if (!pane) { pane = make(); box.append(pane); panes.push(pane); } else pane.hidden = !pane.hidden; btn.setAttribute("aria-expanded", String(!pane.hidden)); }; }
  if (e.h) { const b = el("button", null, "إشارة (indice)"); b.type = "button"; toggle(b, () => { const d = el("div", "hint"); d.append(el("h5", null, "إشارة")); d.append(mathText("div", null, e.h)); return d; }); act.append(b); }
  const bs = el("button", null, "الإصلاح (corrigé)"); bs.type = "button"; toggle(bs, () => { const d = el("div", "sol"); d.append(el("h5", null, "Corrigé")); const c = el("div", "fr-block"); format(c, e.s, { keepNumbers: true }); d.append(c); return d; }); act.append(bs);
  const ask = el("button", "ask", "اسأل المعلّم على l'exercice هذا"); ask.type = "button";
  ask.onclick = () => openTutor({ chapter: ch.id, mode: "correct", text: `عاوني في l'exercice «${e.t}» (chapitre ${ch.title}):\n${e.e}\n\nشنوّة الخطوة الأولى؟` });
  act.append(ask);
  return box;
}

// ---------- exercises ----------
let fLvl = 0;
function renderExos() {
  const sel = $("fChap");
  if (!sel.dataset.done) {
    sel.dataset.done = 1; sel.textContent = ""; sel.append(new Option("Tous les chapitres", ""));
    C.chapters.forEach(c => sel.append(new Option(c.num + ". " + c.title, c.id)));
    sel.onchange = drawEx;
    const lv = $("fLvl"); if (lv.childElementCount) { drawEx(); return; } [["الكل", 0], ["سهل", 1], ["متوسّط", 2], ["نوع الباك", 3]].forEach(([t, n]) => { const b = el("button", null, t); b.type = "button"; b.setAttribute("aria-pressed", String(n === fLvl)); b.onclick = () => { fLvl = n; lv.querySelectorAll("button").forEach((x, i) => x.setAttribute("aria-pressed", String(i === n))); drawEx(); }; lv.append(b); });
  }
  drawEx();
}
function drawEx() {
  const list = $("exList"); list.textContent = ""; const want = $("fChap").value; let n = 0;
  C.chapters.forEach(ch => { if (want && ch.id !== want) return; ch.ex.forEach(e => { if (fLvl && e.lvl !== fLvl) return; list.append(exCard(ch, e, { showChap: !want })); n++; }); });
  if (!n) list.append(el("p", "lead", "ما فمّاش تمارين بالـ filtre هذا."));
}

// ---------- bac ----------
function renderBac() {
  const v = $("v-bac"); if (v.dataset.done) return; v.dataset.done = 1; v.textContent = "";
  if (!C.bac) {
    v.append(el("h2", "vh", "تحليل الباك: " + C.short));
    v.append(el("p", "lead", "التحليل متاع الباك للمادّة هاذي مازال ما كملش. توّا متوفّر لـ:"));
    const ch = el("div", "chips"); IDX && IDX.courses.filter(c => c.bacYears).forEach(c => { const b = el("button", "chip", `${c.short} · ${c.bacYears} sessions`); b.type = "button"; b.onclick = () => loadCourse(c.id).then(route); ch.append(b); });
    v.append(ch, el("p", "note", "الدروس والتمارين متاع المادّة هاذي موجودين في «الدروس» و«التمارين». والمواضيع الكل من 1994 على bacweb.tn."));
    return;
  }
  const B = C.bac, yrs = B.years.map(y => y.y), N = yrs.length;
  v.append(el("h2", "vh", "Bac 2027: شنوّة يجي على الأرجح؟"));
  v.append(mathText("p", "lead", `حلّلنا ${N} sessions principales متاع باك ${C.section}، ${C.subject} (${yrs[0]}–${yrs[N - 1]}) وحسبنا قدّاش من مرّة جا كل موضوع. هاذي توقّعات مبنيّة على الإحصائيات، موش ضمان: لازم تراجع البرنامج الكل.`));
  const pr = el("div", "prono");
  B.prono.forEach((p, i) => {
    const c = el("div", "pcard l" + i); c.append(el("h4", null, p.lvl));
    const chips = el("div", "chips"); p.k.forEach(k => { const t = B.topics.find(x => x.k === k); if (!t) return; const a = el("a", "chip", `${t.t} · ${bacCount(k)}/${N}`); a.href = "#c-" + t.ch; chips.append(a); });
    c.append(chips, mathText("p", "why fr-block", p.why), mathText("p", "tnl", p.tn)); pr.append(c);
  });
  v.append(pr);

  const s1 = blk("b-heat", "شنوّة جا كل عام", "session principale, " + C.section); const tw = el("div", "tablewrap"); const tb = el("table", "heat");
  const allYears = []; for (let y = yrs[0]; y <= yrs[N - 1]; y++) allYears.push(y);
  const thead = el("thead"); const hr = el("tr"); hr.append(el("th", null, "Thème")); allYears.forEach(y => hr.append(el("th", null, String(y).slice(2)))); hr.append(el("th", null, "Total")); thead.append(hr); tb.append(thead);
  const tbody = el("tbody");
  B.topics.forEach(t => { const tr = el("tr"); const th = el("td"); const a = el("a", null, t.t); a.href = "#c-" + t.ch; th.append(a); tr.append(th);
    allYears.forEach(y => { const yr = B.years.find(x => x.y === y); const td = el("td"); if (!yr) { td.className = "na"; td.title = "غير محلّل"; } else if (yr.ex.some(e => e.k.includes(t.k))) { td.className = "y"; td.title = y + " : " + yr.ex.filter(e => e.k.includes(t.k)).map(e => e.t).join(" ; "); } tr.append(td); });
    const tc = el("td", "cnt", bacCount(t.k) + "/" + N); tr.append(tc); tbody.append(tr); });
  tb.append(tbody); tw.append(tb); s1.append(tw, el("p", "note", "الخانة الملوّنة = الموضوع جا في الباك متاع العام هذاك. المخطّطة = ما حلّلناهاش.")); v.append(s1);

  const s2 = blk("b-years", "كل باك بالتفصيل"); const yl = el("div", "years");
  B.years.slice().reverse().forEach(y => { const d = el("details"); const sm = el("summary", null, `Bac ${y.y} — session principale`); d.append(sm); const ol = el("ol"); y.ex.forEach(e => ol.append(el("li", null, (e.p ? `(${e.p} pts) ` : "") + e.t))); d.append(ol); const a = el("a", null, "المصدر: sujet / corrigé"); a.href = y.src; a.target = "_blank"; a.rel = "noopener"; d.append(a); yl.append(d); });
  s2.append(yl); v.append(s2);

  if (C.mock) {
    const s3 = blk("b-mock", "Sujet type bac 2027", C.mock.duree); s3.classList.add("mock");
    s3.append(mathText("p", "lead fr-block", C.mock.intro));
    C.mock.ex.forEach(e => s3.append(exCard(chapById(e.ch) || C.chapters[0], { ...e, lvl: 0 }, { prefix: "Exercice " + e.n })));
    v.append(s3);
  }

  const s4 = blk("b-src", "الأرشيف الكامل"); s4.append(mathText("p", "fr-block note", B.note));
  const ul = el("ul"); B.archive.forEach(a => { const li = el("li"); const l = el("a", null, a.t); l.href = a.u; l.target = "_blank"; l.rel = "noopener"; li.append(l); ul.append(li); }); s4.append(ul); v.append(s4);
}

// ---------- AI tutor ----------
const sec = $("sec"), sub = $("sub"), log = $("log"), q = $("q"), send = $("send"), form = $("form");
let mode = store.get("bm-mode") || "explain", history = [], busy = false, img = null, ctrl = null, chatChap = null;
function curSec() { return sections()[sec.value] || Object.values(sections())[0]; }
function fillSections() { sec.textContent = ""; for (const [k, s] of Object.entries(sections())) sec.append(new Option(s.name, k)); sec.value = store.get("bm-sec") || "exp"; if (!sec.value) sec.value = "exp"; fillSubjects(); }
function fillSubjects() { const keep = store.get("bm-sub"); const list = curSec().subjects; sub.textContent = ""; list.forEach(n => sub.append(new Option(n, n))); if (keep && list.includes(keep)) sub.value = keep; ctxLine(); }
function renderModes() { const box = $("modes"); box.textContent = ""; for (const [k, n] of Object.entries(modes())) { const b = el("button", "mode"); b.type = "button"; b.dataset.m = k; b.setAttribute("aria-pressed", String(k === mode)); const s = el("span"); s.append(el("b", null, n), el("small", null, DESC[k] || "")); b.append(el("i", null, ICON[k] || "•"), s); box.append(b); } }
function ctxLine() { const c = $("ctx"); c.textContent = ""; const parts = [["شعبة ", curSec().name], [" · ", sub.value], [" · ", modes()[mode] || ""]]; const ch = chatChap && chapById(chatChap); if (ch) parts.push([" · ", ch.title]); parts.forEach(([a, b]) => { c.append(a); c.append(el("b", null, b)); }); }
sec.onchange = () => { store.set("bm-sec", sec.value); fillSubjects(); };
sub.onchange = () => { store.set("bm-sub", sub.value); ctxLine(); };
$("modes").onclick = e => { const b = e.target.closest(".mode"); if (!b) return; mode = b.dataset.m; store.set("bm-mode", mode); renderModes(); ctxLine(); if (!history.length) hello(); };

function hello() {
  log.textContent = ""; const w = el("div", "hello");
  w.append(el("h2", null, "أهلا بيك! شنوّة نراجعو اليوم؟"), el("p", null, "اختار الشعبة والمادّة، وبعد اكتبلي سؤالك ولا صوّرلي التمرين. نفسّرلك بالتونسي، والمصطلحات بالفرنساوي كيف ما تقراهم في المعهد."));
  const ch = el("div", "chips"); (EX[mode] || []).forEach(t => { const b = el("button", "chip", t); b.type = "button"; b.onclick = () => { q.value = t; grow(); q.focus(); }; ch.append(b); });
  w.append(ch, el("p", "note", "ردّ بالك: الذكاء الاصطناعي ينجم يغلط. ثبّت ديما مع أستاذك.")); log.append(w);
}
function bubble(role, text) {
  const hi = log.querySelector(".hello"); if (hi) hi.remove();
  const d = el("div", "msg " + role);
  if (role === "me") d.textContent = text; else { const b = el("div"); d.append(el("span", "who", "باك معاك"), b); d.body = b; }
  log.append(d); log.scrollTop = log.scrollHeight; return d;
}
function errorIn(a, text) { a.classList.remove("wait"); a.body.textContent = ""; a.body.append(el("p", "err", text)); }
function openTutor(o) {
  chatChap = o.chapter || null; if (o.mode && modes()[o.mode]) { mode = o.mode; renderModes(); }
  sec.value = (C && C.sectionId) || "exp"; if (!sec.value) sec.value = "exp"; fillSubjects();
  const want = (C && C.subjectAr) || "الرياضيات"; if ([...sub.options].some(o => o.value === want)) sub.value = want; ctxLine();
  if (history.length) { history = []; hello(); }
  q.value = o.text || ""; go("#ai"); setTimeout(() => { grow(); q.focus(); }, 50);
}

// Rules used only in the claude.ai preview (the real server keeps its own copy).
const RULES = `You are "باك معاك" (Bac M3ak), an AI study tutor for Tunisian high-school students preparing the Tunisian baccalauréat. Built by MRM.
LANGUAGE: Always write your sentences in Tunisian Arabic dialect (Derja Tounsia), Arabic script, like a friendly smart older classmate. Never Egyptian, Levantine, Gulf or Moroccan dialect; avoid stiff Modern Standard Arabic. Use words like شنوّة، كيفاش، علاش، توّا، برشا، ياسر، زادة، باهي، برك، موش، تنجم، باش، هكّا، فمّا.
Tunisia is francophone in science: maths, physique, SVT, informatique, technologie, économie and gestion are taught in French. Write EVERY technical term directly in French in Latin letters, exactly as in the Tunisian lycée course, never translated into Arabic. Right: "باش تحسب la limite متاع f في +∞، تفاكتوريزي par le terme dominant". Wrong: "النهاية". Theorem names and definitions stay in French. Only subjects taught in Arabic (العربية، الفلسفة، التاريخ والجغرافيا، التفكير الإسلامي) use Arabic terms.
If the student writes in Arabizi, still answer in Arabic-script Tounsi with French terms.
MATH: every formula in LaTeX between $...$; display formulas alone on one line between $$...$$.
TEACHING: follow the official Tunisian 4th-year programme for the student's section. Short paragraphs, small steps, **bold** for key ideas, "- " bullets, "### " short headings. End with one short check question unless they only wanted a plan. Be honest when unsure; never invent past-exam references. Be warm; if a student shows serious distress or thoughts of self-harm, respond with care, encourage talking to a trusted adult, and suggest 190 (SAMU) in an emergency. Do not help cheat during a live exam.`;
const MODE_RULES = {
  explain: "MODE: explain a lesson: start from what they know, explain, one worked example, usual bac pitfalls.",
  correct: "MODE: correct the student's work: say what is right, point to the first mistake with a hint before the corrected step; full solution only if asked or stuck. Read attached images; say so if unreadable.",
  drill: "MODE: give one bac-style exercise with numbered questions and NO solution; ask for their answers, then correct.",
  plan: "MODE: revision plan week by week fitted to time left; state assumptions; weight by bac coefficients and tell them to confirm.",
};
function chapterContext() { const ch = chatChap && chapById(chatChap); if (!ch) return ""; return `\nCOURSE CONTEXT (Bac M3ak course "${ch.title}", use the same notation): ` + ch.resume.map(p => p.h + ": " + p.pts.join(" ")).join(" | ").slice(0, 3500); }

async function ask(text) {
  if (busy || !text.trim()) return;
  if (SERVER && !me) return openAuth("اعمل حساب مجاني (ولا ادخل) باش تبدا تسأل.");
  if (!SERVER && !sample) { bubble("ai", "").body.append(el("p", "err", "المعلّم الذكي يخدم في النسخة الكاملة متاع الموقع، ولا كي تحلّ الصفحة هذي من claude.ai.")); return; }
  busy = true; send.disabled = true;
  bubble("me", text + (img ? "\n📎 صورة تمرين" : ""));
  const a = bubble("ai", ""); a.classList.add("wait"); a.body.textContent = "قاعد نخمّم…";
  history.push({ role: "user", content: text });
  const image = img; clearImg();
  ctrl = new AbortController();
  try {
    let out = "";
    if (SERVER) {
      const body = { section: sec.value, subject: sub.value, mode, chapter: chatChap, messages: history.slice(-14) };
      if (image) body.image = image;
      const r = await fetch("api/chat", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body), signal: ctrl.signal, credentials: "same-origin" });
      if (!r.ok) {
        let j = {}; try { j = await r.json(); } catch {}
        history.pop(); errorIn(a, j.error || "صار مشكل، عاود جرّب.");
        if (r.status === 401) { me = null; renderAcct(); openAuth(j.error); }
        if (r.status === 402 && me && !me.paid) openPlans(j.error);
        return;
      }
      const left = r.headers.get("X-Quota-Left"); if (me && left !== null) { me.quota.left = Number(left); renderAcct(); }
      const reader = r.body.getReader(), dec = new TextDecoder();
      for (;;) { const { value, done } = await reader.read(); if (done) break; out += dec.decode(value, { stream: true }); a.classList.remove("wait"); a.body.textContent = out; log.scrollTop = log.scrollHeight; }
    } else {
      const head = `[الشعبة: ${curSec().name} · المادّة: ${sub.value} · ${modes()[mode]}]`;
      let win = history.slice(-14).map(x => ({ role: x.role, content: x.content }));
      win[win.length - 1].content = head + "\n" + win[win.length - 1].content;
      while (win.length && win[0].role !== "user") win = win.slice(1);
      win[0].content = RULES + "\n\n" + MODE_RULES[mode] + chapterContext() + "\n\n--- Conversation starts ---\n\n" + win[0].content;
      const opts = { modelTier: mode === "correct" ? "complex" : "default", cache: false, signal: ctrl.signal, onText: ({ text: t }) => { if (t && t !== "Thinking...") { a.classList.remove("wait"); a.body.textContent = t; log.scrollTop = log.scrollHeight; } } };
      if (image && imgOK) opts.images = [image.blob];
      const r = await sample(win, opts); out = (r && r.text) || "";
    }
    format(a.body, out || "ما جانيش جواب، عاود جرّب.");
    history.push({ role: "assistant", content: out });
  } catch (e) {
    history.pop();
    if (e && e.name === "AbortError") return;
    const code = e && e.code;
    errorIn(a, code === "rate_limited" ? "برشا أسئلة في وقت قصير. استنّى دقيقة وعاود." : code === "not_granted" ? "لازمك توافق على استعمال Claude في الصفحة باش يخدم المعلّم." : "ما نجّمتش نوصل للمعلّم. ثبّت في الإنترنت وعاود.");
  } finally { busy = false; send.disabled = false; log.scrollTop = log.scrollHeight; }
}
function grow() { q.style.height = "auto"; q.style.height = Math.min(q.scrollHeight, 180) + "px"; }
q.addEventListener("input", grow);
q.addEventListener("keydown", e => { if (e.key === "Enter" && !e.shiftKey && !e.isComposing && matchMedia("(pointer:fine)").matches) { e.preventDefault(); form.requestSubmit(); } });
form.addEventListener("submit", e => { e.preventDefault(); const t = q.value; if (!t.trim() && !img) return; q.value = ""; grow(); ask(t.trim() || "صلّحلي التمرين اللي في الصورة"); });
$("reset").onclick = () => { if (ctrl) ctrl.abort(); history = []; busy = false; send.disabled = false; chatChap = null; clearImg(); ctxLine(); hello(); };
$("att").onclick = () => $("file").click();
$("file").onchange = e => {
  const f = e.target.files && e.target.files[0]; if (!f) return;
  if (!/^image\/(png|jpeg|webp)$/.test(f.type)) { toast("الصورة لازمها PNG ولا JPG."); return; }
  if (f.size > 5e6) { toast("الصورة كبيرة برشا (أكثر من 5 ميغا). قصّها ولا صوّرها من قريب."); return; }
  const rd = new FileReader();
  rd.onload = () => { img = { type: f.type, data: String(rd.result).split(",")[1], blob: f }; $("pvimg").src = rd.result; $("pv").hidden = false; };
  rd.readAsDataURL(f);
};
function clearImg() { img = null; $("pv").hidden = true; $("file").value = ""; }
$("pvx").onclick = clearImg;

// ---------- account (own server only) ----------
async function api(path, body) {
  const r = await fetch(path, { method: body ? "POST" : "GET", headers: body ? { "Content-Type": "application/json" } : {}, body: body ? JSON.stringify(body) : undefined, credentials: "same-origin" });
  let j = {}; try { j = await r.json(); } catch {}
  return { ok: r.ok, status: r.status, ...j };
}
function renderAcct() {
  const a = $("acct"); a.textContent = "";
  if (!SERVER) { a.append(el("span", "pill", "نسخة تجريبية · مشروع MRM")); return; }
  if (!me) { const b = el("button", "btn alt", "ادخل"); b.onclick = () => openAuth(); a.append(b); return; }
  const hi = el("span"); hi.append("أهلا "); hi.append(el("b", null, me.name)); a.append(hi);
  a.append(el("span", "pill" + (me.paid ? " paid" : ""), me.paid ? `مشترك · باقيلك ${me.quota.left} سؤال اليوم` : `مجاني · باقيلك ${me.quota.left} من ${me.quota.limit} اليوم`));
  if (!me.paid) { const up = el("button", "btn", "اشترك"); up.onclick = () => openPlans(); a.append(up); }
  const out = el("button", "ghost", "اخرج"); out.onclick = async () => { await api("api/logout", {}); me = null; renderAcct(); }; a.append(out);
}
let authTab = "signup";
function openAuth(msg) { $("aErr").textContent = msg || ""; setTab(authTab); $("authDlg").showModal(); }
function setTab(t) { authTab = t; document.querySelectorAll("#authDlg [data-t]").forEach(b => b.setAttribute("aria-selected", String(b.dataset.t === t))); $("aName").hidden = t !== "signup"; $("aPass").autocomplete = t === "signup" ? "new-password" : "current-password"; $("aGo").textContent = t === "signup" ? "ابدا" : "ادخل"; }
document.querySelectorAll("#authDlg [data-t]").forEach(b => b.onclick = () => setTab(b.dataset.t));
$("authForm").addEventListener("submit", async e => {
  e.preventDefault(); $("aErr").textContent = ""; $("aGo").disabled = true;
  const r = await api("api/" + authTab, { name: $("aName").value, email: $("aEmail").value, password: $("aPass").value });
  $("aGo").disabled = false;
  if (!r.ok) { $("aErr").textContent = r.error || "صار مشكل."; return; }
  me = r.user; renderAcct(); $("authDlg").close(); toast("مرحبا بيك! توّا تنجم تسأل.");
});
document.querySelectorAll("[data-close]").forEach(b => b.onclick = () => b.closest("dialog").close());
const MONTHS = ["جانفي", "فيفري", "مارس", "أفريل", "ماي", "جوان", "جويلية", "أوت", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"];
function tnDate(iso) { const [y, m, d] = String(iso).split("-").map(Number); return y && m ? `${d || ""} ${MONTHS[m - 1]} ${y}`.trim() : iso; }
function openPlans(why) {
  if (!me) return openAuth("ادخل لحسابك قبل باش تشترك.");
  if (why) $("planWhy").textContent = why;
  const box = $("plans"); box.textContent = ""; $("pErr").textContent = "";
  for (const [k, p] of Object.entries(SERVER.plans)) {
    const row = el("div", "plan"); const t = el("div"); t.append(el("b", null, p.name), el("small", null, p.days ? `${p.days} يوم، أسئلة برشا كل نهار` : `لين ${tnDate(p.until)}، أسئلة برشا كل نهار`));
    const go2 = el("button", "btn", "خلّص");
    go2.onclick = async () => { go2.disabled = true; const r = await api("api/pay/start", { plan: k }); go2.disabled = false; if (r.ok && r.link && /^https:\/\//.test(r.link)) location.href = r.link; else $("pErr").textContent = r.error || "صار مشكل."; };
    row.append(t, el("span", "p", `${p.tnd} د.ت`), go2); box.append(row);
  }
  $("planDlg").showModal();
}

// ---------- subjects ----------
const cache = {};
const GRP = { exp: "Sc. expérimentales", math: "Mathématiques", tech: "Sc. techniques", info: "Sc. informatique", eco: "Éco-Gestion", let: "Lettres", sport: "Sport" };
function renderSubjBar() {
  const bar = $("subjbar"); bar.textContent = "";
  const list = IDX ? IDX.courses : [{ id: "math-exp", short: "Maths · Sc. exp.", grp: "exp", sub: "Maths" }];
  const groups = [];
  list.forEach(c => { const g = c.grp || "exp"; let box = groups.find(x => x.g === g); if (!box) { box = { g, items: [] }; groups.push(box); } box.items.push(c); });
  groups.forEach(({ g, items }) => {
    const row = el("div", "sgrp"); row.append(el("span", "sgl", GRP[g] || g));
    items.forEach(c => { const b = el("button", "subj"); b.type = "button"; b.dataset.c = c.id; b.title = c.short + (c.exercises ? ` · ${c.chapters} chapitres · ${c.exercises} exercices` : "");
      b.append(c.sub || c.short); if (c.exercises) b.append(el("small", null, c.chapters + " ch"));
      b.onclick = () => { if (C && C.id === c.id) return; loadCourse(c.id).then(() => { if ((location.hash || "").startsWith("#c-")) go("#cours"); else route(); }).catch(() => toast("ما نجّمتش نحمّل المادّة هاذي.")); };
      row.append(b); });
    bar.append(row);
  });
  markSubj();
}
function markSubj() { document.querySelectorAll("#subjbar .subj").forEach(b => { const on = C && b.dataset.c === C.id; b.classList.toggle("on", !!on); b.setAttribute("aria-pressed", String(!!on)); }); }
async function loadCourse(id) {
  const meta = IDX && IDX.courses.find(c => c.id === id);
  if (!cache[id]) { const r = await fetch("content/" + (meta ? meta.file : id + ".json")); if (!r.ok) throw new Error("load"); cache[id] = await r.json(); }
  C = cache[id]; if (!C.id) C.id = id; if (!C.short) C.short = "Maths · Sc. exp.";
  store.set("bm-course", id);
  ["chapGrid", "fChap"].forEach(k => { delete $(k).dataset.done; });
  delete $("v-bac").dataset.done; $("v-bac").textContent = "";
  chatChap = null; markSubj();
}

// ---------- start ----------
(async () => {
  renderModes(); fillSections(); hello(); grow();
  try { const r = await fetch("api/config", { credentials: "same-origin" }); if (r.ok) { const j = await r.json(); if (j && j.sections) SERVER = j; } } catch {}
  if (SERVER) {
    fillSections(); renderModes(); $("att").hidden = false;
    const m = await api("api/me"); me = m.user;
    const paid = new URLSearchParams(location.search).get("paid");
    if (paid === "1") toast("يعيشك! الاشتراك تفعّل. راجع على خاطرك.");
    if (paid === "0") toast("الخلاص ما تمّش، وما تقصّلك حتّى فلس. تنجم تعاود.");
    if (paid) window.history.replaceState(null, "", location.pathname + location.hash);
  } else {
    $("privLink").hidden = true;
    (window.claude && window.claude.use ? window.claude.use("sample") : Promise.resolve(null)).then(async s => { sample = s; if (!s) return; try { const l = await s.limits(); imgOK = !!(l && l.images); $("att").hidden = !imgOK; } catch {} }).catch(() => {});
  }
  renderAcct();
  try { const r = await fetch("content/index.json"); IDX = await r.json(); } catch { IDX = null; }
  renderSubjBar();
  const startId = (IDX && IDX.courses.some(c => c.id === store.get("bm-course"))) ? store.get("bm-course") : "math-exp";
  try { await loadCourse(startId); }
  catch { $("v-cours").prepend(el("p", "err", "ما نجّمتش نحمّل الدروس. حلّ الصفحة من جديد.")); }
  route();
})();
})();
