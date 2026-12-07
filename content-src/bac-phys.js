const r = String.raw;
// Bac Sciences expérimentales — Sciences physiques — sessions principales récentes.
const S = "http://www.bacweb.tn/";
const years = [
 {y: 2024, src: S, ex: [
  {t: "Chimie : cinétique de l'oxydation des ions iodure par H₂O₂", k: ["cinetique"]},
  {t: "Chimie : document scientifique sur les amides", k: ["amides"]},
  {t: "Physique : dipôle RL (bobine)", k: ["rl"]},
  {t: "Physique : ondes progressives le long d'une corde", k: ["ondes"]},
  {t: "Physique : fission et énergie de liaison", k: ["nucleaire"]}]},
 {y: 2025, src: S, ex: [
  {t: "Chimie : estérification (K = 4)", k: ["equilibre"]},
  {t: "Chimie : pile Sn/Pb, loi de Nernst", k: ["piles"]},
  {t: "Physique : dipôle RL", k: ["rl"]},
  {t: "Physique : ondes à la surface de l'eau", k: ["ondes"]},
  {t: "Physique : fusion nucléaire (document)", k: ["nucleaire"]}]},
 {y: 2026, src: S, ex: [
  {t: "Chimie : dosage pH-métrique de l'aspirine", k: ["acidebase"]},
  {t: "Chimie : pile Zn/X", k: ["piles"]},
  {t: "Physique : condensateur, RC en créneaux, résonance d'un RLC (160 Hz)", k: ["rc", "oscillations"]},
  {t: "Physique : radioactivité du bismuth 209 (document)", k: ["nucleaire"]}]}
];
const topics = [
 {k: "nucleaire", t: "Physique nucléaire", ch: "nucleaire"},
 {k: "piles", t: "Piles électrochimiques", ch: "piles"},
 {k: "rl", t: "Dipôle RL", ch: "rl"},
 {k: "ondes", t: "Ondes mécaniques", ch: "ondes"},
 {k: "cinetique", t: "Cinétique chimique", ch: "cinetique"},
 {k: "equilibre", t: "Équilibre, estérification", ch: "equilibre"},
 {k: "acidebase", t: "Acides et bases, dosage", ch: "acidebase"},
 {k: "amides", t: "Amides", ch: "amides"},
 {k: "rc", t: "Dipôle RC", ch: "rc"},
 {k: "oscillations", t: "Oscillations électriques", ch: "oscforcees"}
];
const prono = [
 {lvl: "Très probable", k: ["nucleaire", "piles"], why: r`Physique nucléaire en 2024, 2025 et 2026 (souvent sous forme de document scientifique). Piles en 2025 et 2026.`,
  tn: r`le nucléaire جا 3 سنين متتاليين: حضّر $E_l$، الـ demi-vie، و fission/fusion. les piles زادة.`},
 {lvl: "Probable", k: ["rl", "ondes", "oscillations", "rc"], why: r`Électricité : chaque année un exercice (RL en 2024 et 2025, RC + RLC en 2026). Ondes en 2024 et 2025.`,
  tn: r`l'électricité ديما فمّا: RC، RL، RLC. راجعهم الكل.`},
 {lvl: "À préparer", k: ["cinetique", "equilibre", "acidebase", "amides"], why: r`En chimie, le premier exercice change chaque année (cinétique, estérification, dosage) : tous peuvent revenir.`,
  tn: r`la chimie تدور: كل عام موضوع. ما تخلّي حتّى واحد.`}
];
module.exports = {years, topics, prono,
 note: r`Analyse limitée aux sessions principales 2024, 2025 et 2026 de la section Sciences expérimentales, d'après les sujets publiés. Les sujets depuis 1994 sont sur bacweb.tn. Trois sessions ne suffisent pas pour une statistique solide : ce sont des indices, pas des certitudes.`,
 archive: [{t: "bacweb.tn — tous les sujets du bac tunisien", u: S}]
};
