// Builds the course JSON used by the website: node content-src/build.js <outdir>
const fs = require("fs");
const path = require("path");
const chapters = [...require("./ch1-4"), ...require("./ch5-7"), ...require("./ch8-11")];
const bac = require("./bac");
const mock = require("./mock");

// Basic checks so a typo never ships.
const ids = new Set();
for (const c of chapters) {
  if (ids.has(c.id)) throw new Error("duplicate chapter " + c.id);
  ids.add(c.id);
  for (const f of ["title", "tounsi", "resume", "astuces", "mindmap", "ex", "videos"]) if (!c[f]) throw new Error(c.id + " missing " + f);
  for (const v of c.videos) if (!/^https:\/\/(www\.|m\.)?youtube\.com\//.test(v.u)) throw new Error("bad video url " + v.u);
  const all = JSON.stringify(c);
  const dollars = (all.match(/(?<!\\)\$/g) || []).length;
  if (dollars % 2) throw new Error(c.id + ": odd number of $ signs");
}
for (const t of bac.topics) if (!ids.has(t.ch)) throw new Error("bac topic points to missing chapter " + t.ch);

const out = {
  subject: "Mathématiques", section: "Sciences expérimentales", sectionId: "exp",
  updated: "2026-12-06",
  chapters, bac, mock,
};
const dir = process.argv[2] || path.join(__dirname, "..", "public", "content");
fs.mkdirSync(dir, { recursive: true });
fs.writeFileSync(path.join(dir, "math-exp.json"), JSON.stringify(out));
const nEx = chapters.reduce((s, c) => s + c.ex.length, 0);
console.log(`chapters ${chapters.length}, exercises ${nEx} + mock ${mock.ex.length}, bac years ${bac.years.length}, size ${(JSON.stringify(out).length / 1024).toFixed(0)} KB`);
