// Builds the course JSON files used by the website: node content-src/build.js [outdir]
// One file per course (subject + section) and content/index.json listing them.
const fs = require("fs");
const path = require("path");

const clone = x => JSON.parse(JSON.stringify(x));
const extra = require("./extra-se");
const seMath = [...require("./ch1-4"), ...require("./ch5-7"), ...require("./ch8-11")].map(c => {
  const c2 = clone(c);
  if (extra[c.id]) c2.ex = [...c2.ex, ...clone(extra[c.id])];
  return c2;
});
for (const k of Object.keys(extra)) if (!seMath.some(c => c.id === k)) throw new Error("extra exercises for unknown chapter " + k);
const mathOnly = require("./math-section");
const extraPS = require("./extra-phys-svt");
const withExtra = list => list.map(c => { const c2 = clone(c); if (extraPS[c.id]) c2.ex = [...c2.ex, ...clone(extraPS[c.id])]; return c2; });
const physCh = withExtra([...require("./phys"), ...require("./phys2")]), svtCh = withExtra(require("./svt"));
const algoCh = require("./algo");
const phys = ids => ids.map(id => { const c = physCh.find(x => x.id === id); if (!c) throw new Error("no physics chapter " + id); return clone(c); });
const PHYS_SE = ["rc", "rl", "oscillibres", "oscforcees", "pendule", "oscmeca", "ondes", "lumiere", "spectre", "nucleaire"];
for (const k of Object.keys(extraPS)) if (![...physCh, ...svtCh].some(c => c.id === k)) throw new Error("extra exercises for unknown chapter " + k);
const byId = id => { const c = [...seMath, ...mathOnly].find(x => x.id === id); if (!c) throw new Error("no chapter " + id); return clone(c); };

const CONFIRM = "ترتيب الدروس في الشعبة هاذي مأخوذ من الكتب الرسمية متاع الوزارة؛ وإذا أستاذك يمشي بترتيب آخر، تبّعو.";
const COURSES = [
  { id: "math-exp", grp: "exp", sub: "Maths", subject: "Mathématiques", section: "Sciences expérimentales", sectionId: "exp", subjectAr: "الرياضيات", short: "Maths · Sc. exp.",
    chapters: seMath.map(clone), bac: require("./bac"), mock: require("./mock") },
  { id: "phys-exp", grp: "exp", sub: "Physique-Chimie", subject: "Sciences physiques", section: "Sciences expérimentales", sectionId: "exp", subjectAr: "العلوم الفيزيائية", short: "Physique-Chimie · Sc. exp.",
    chapters: phys(["cinetique", "equilibre", "acidebase", "piles", "amides", ...PHYS_SE]), bac: require("./bac-phys") },
  { id: "svt-exp", grp: "exp", sub: "SVT", subject: "SVT", section: "Sciences expérimentales", sectionId: "exp", subjectAr: "علوم الحياة والأرض", short: "SVT · Sc. exp.",
    chapters: svtCh },
  { id: "math-math", grp: "math", sub: "Maths", subject: "Mathématiques", section: "Mathématiques", sectionId: "math", subjectAr: "الرياضيات", short: "Maths · Section Maths",
    note: "برنامج section maths فيه زادة دروس sciences expérimentales (بمستوى أعلى) + arithmétique، isométries، similitudes و coniques.",
    chapters: ["limites", "suites", "reciproque", "integrales", "ln", "exp", "eqdiff", "complexes", "arith", "isometries", "deplacements", "similitudes", "coniques", "espace", "probas", "stats"].map(byId) },
  { id: "phys-math", grp: "math", sub: "Physique-Chimie", subject: "Sciences physiques", section: "Mathématiques", sectionId: "math", subjectAr: "العلوم الفيزيائية", short: "Physique-Chimie · Section Maths",
    note: "نفس la physique متاع sciences expérimentales؛ la chimie فيها cinétique، équilibre، acides-bases و piles (بلاش amides). " + CONFIRM,
    chapters: phys(["cinetique", "equilibre", "acidebase", "piles", ...PHYS_SE]) },
  { id: "math-tech", grp: "tech", sub: "Maths", subject: "Mathématiques", section: "Sciences techniques", sectionId: "tech", subjectAr: "الرياضيات", short: "Maths · Sc. techniques",
    note: "الدروس هاذي مشتركة مع sciences expérimentales. ما نجّمناش نثبّتو القائمة الرسمية متاع sciences techniques: اسأل أستاذك على الدروس اللي موش في برنامجك.",
    chapters: ["limites", "suites", "reciproque", "integrales", "ln", "exp", "eqdiff", "complexes", "espace", "probas", "stats"].map(byId) },
  { id: "phys-tech", grp: "tech", sub: "Physique-Chimie", subject: "Sciences physiques", section: "Sciences techniques", sectionId: "tech", subjectAr: "العلوم الفيزيائية", short: "Physique-Chimie · Sc. techniques",
    note: "la chimie في sciences techniques: équilibre، acides-bases، piles و électrolyse (بلاش cinétique). la physique: électricité، filtres، oscillations mécaniques و ondes. " + CONFIRM,
    chapters: phys(["equilibre", "acidebase", "piles", "electrolyse", "rc", "rl", "oscillibres", "oscforcees", "filtres", "pendule", "oscmeca", "ondes"]) },
  { id: "algo-info", grp: "info", sub: "Algorithmique", subject: "Algorithmique et programmation", section: "Sciences de l'informatique", sectionId: "info", subjectAr: "الخوارزميات والبرمجة", short: "Algo · Sc. informatique",
    note: "حسب البرنامج الرسمي 2022-2023: اللغة Python. الحلول هاذي واحدة من برشا حلول صحيحة.",
    chapters: algoCh },
  { id: "math-info", grp: "info", sub: "Maths", subject: "Mathématiques", section: "Sciences de l'informatique", sectionId: "info", subjectAr: "الرياضيات", short: "Maths · Sc. informatique",
    note: "الدروس هاذي مشتركة مع الشعب العلمية الأخرى. ما نجّمناش نثبّتو القائمة الرسمية متاع sciences de l'informatique: اسأل أستاذك على الدروس اللي موش في برنامجك.",
    chapters: ["limites", "suites", "reciproque", "integrales", "ln", "exp", "complexes", "arith", "probas", "stats"].map(byId) },
  { id: "tec-tech", grp: "tech", sub: "Technologie", subject: "Technologie", section: "Sciences techniques", sectionId: "tech", subjectAr: "التكنولوجيا", short: "Technologie · Sc. techniques",
    note: "les chapitres هاذوما مبنيين على devoirs و sujets bac الأخيرين (GRAFCET، compteurs، PIC، transmission، RDM). البرنامج الرسمي فيه أكثر (dossier technique، dessin): كمّل مع أستاذك.",
    chapters: require("./techno") },
  { id: "eco-eco", grp: "eco", sub: "Économie", subject: "Économie", section: "Économie et Gestion", sectionId: "eco", subjectAr: "الاقتصاد", short: "Économie · Éco-Gestion",
    note: "حسب le nouveau régime: consommateur، producteur، croissance و développement durable، و l'intervention de l'État. الترتيب الرسمي ينجم يختلف شويّة.",
    chapters: require("./eco") },
  { id: "ges-eco", grp: "eco", sub: "Gestion", subject: "Gestion", section: "Économie et Gestion", sectionId: "eco", subjectAr: "التصرّف", short: "Gestion · Éco-Gestion",
    note: "les chapitres مبنيين على les dossiers اللي يجيو في sujets الباك (2024–2026). les taux (TVA، CNSS، impôt) خوذهم ديما من l'énoncé.",
    chapters: require("./gestion") },
  { id: "math-eco", grp: "eco", sub: "Maths", subject: "Mathématiques", section: "Économie et Gestion", sectionId: "eco", subjectAr: "الرياضيات", short: "Maths · Éco-Gestion",
    note: "الدروس هاذي مشتركة مع sciences expérimentales: برنامج Éco-Gestion أخفّ، فخلّي التمارين اللي فيها complexes ولا espace، وتثبّت مع أستاذك.",
    chapters: ["limites", "suites", "ln", "exp", "integrales", "matrices", "probas", "stats"].map(byId) },
];

function check(course) {
  const ids = new Set();
  for (const c of course.chapters) {
    if (ids.has(c.id)) throw new Error(course.id + ": duplicate chapter " + c.id);
    ids.add(c.id);
    for (const f of ["title", "tounsi", "resume", "astuces", "mindmap", "ex", "videos"]) if (!c[f]) throw new Error(c.id + " missing " + f);
    for (const v of c.videos) if (!/^https:\/\/(www\.|m\.)?youtube\.com\//.test(v.u)) throw new Error("bad video url " + v.u);
    const nums = c.ex.map(e => e.n);
    if (new Set(nums).size !== nums.length) throw new Error(c.id + ": duplicate exercise numbers");
    for (const e of c.ex) for (const f of ["t", "e", "s"]) if (!e[f]) throw new Error(c.id + " ex " + e.n + " missing " + f);
    const all = JSON.stringify(c);
    const dollars = (all.match(/(?<!\\)\$/g) || []).length;
    if (dollars % 2) throw new Error(c.id + ": odd number of $ signs");
  }
  if (course.bac) for (const t of course.bac.topics) if (!ids.has(t.ch)) throw new Error(course.id + ": bac topic points to missing chapter " + t.ch);
  if (course.mock) for (const e of course.mock.ex) if (!ids.has(e.ch)) throw new Error(course.id + ": mock exercise points to missing chapter " + e.ch);
}

const dir = process.argv[2] || path.join(__dirname, "..", "public", "content");
fs.mkdirSync(dir, { recursive: true });
const index = [];
for (const c of COURSES) {
  c.chapters.forEach((ch, i) => { ch.num = i + 1; });
  check(c);
  const out = { id: c.id, grp: c.grp, sub: c.sub, subject: c.subject, section: c.section, sectionId: c.sectionId, subjectAr: c.subjectAr, short: c.short, note: c.note || "",
    updated: "2026-12-07", chapters: c.chapters, bac: c.bac || null, mock: c.mock || null };
  fs.writeFileSync(path.join(dir, c.id + ".json"), JSON.stringify(out));
  const nEx = c.chapters.reduce((s, ch) => s + ch.ex.length, 0) + (c.mock ? c.mock.ex.length : 0);
  index.push({ id: c.id, grp: c.grp, sub: c.sub, file: c.id + ".json", subject: c.subject, section: c.section, sectionId: c.sectionId, subjectAr: c.subjectAr, short: c.short,
    chapters: c.chapters.length, exercises: nEx, bacYears: c.bac ? c.bac.years.length : 0, ids: c.chapters.map(ch => ch.id) });
  console.log(`${c.id}: chapters ${c.chapters.length}, exercises ${nEx}, bac years ${c.bac ? c.bac.years.length : 0}, ${(JSON.stringify(out).length / 1024).toFixed(0)} KB`);
}
fs.writeFileSync(path.join(dir, "index.json"), JSON.stringify({ updated: "2026-12-07", courses: index }));
