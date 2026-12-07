const r = String.raw;
// Bac Sciences expérimentales — Mathématiques — session principale.
// Topics per exercise, read from the official papers and corrections (sources per year).
const E = "https://www.ecoles.com.tn/sites/default/files/devoirs/files/bac-";
const R = "https://www.reviserbac.tn/sujets/sciences-experimentales/mathematiques/";
const years = [
 {y: 2010, src: E + "2010-bac-sciences-epreuve-math-session-principale-correction-pdf.pdf", ex: [
  {t: "Limites (ln, exp), équation différentielle", k: ["analyse", "eqdiff"]},
  {t: "Nombres complexes : équation, nature d'un triangle", k: ["complexes"]},
  {t: "Étude de fonction, IPP et aire, réciproque, TVI", k: ["analyse", "aire", "reciproque"]},
  {t: "Espace : produit vectoriel, plan, sphère, tétraèdre", k: ["espace"]},
  {t: "Statistique double, régression", k: ["stats"]}]},
 {y: 2011, src: E + "2011-bac-sciences-epreuve-math-session-principale-correction-pdf.pdf", ex: [
  {p: 4, t: "Espace : plans, sphère et plan", k: ["espace"]},
  {p: 5, t: "Complexes : forme exponentielle, équation", k: ["complexes"]},
  {p: 6, t: "Étude de fonction, position, aire", k: ["analyse", "aire"]},
  {p: 5, t: "Fonction et suite : IAF, convergence", k: ["suites"]}]},
 {y: 2012, src: E + "2012-bac-sciences-epreuve-math-session-principale-correction-pdf.pdf", ex: [
  {p: 3, t: "Espace (QCM)", k: ["espace"]},
  {p: 4, t: "Complexes : forme exponentielle, géométrie", k: ["complexes"]},
  {p: 4, t: "Probabilités : Bayes, loi binomiale", k: ["probas"]},
  {p: 3, t: "Équation différentielle y' = ay", k: ["eqdiff"]},
  {p: 6, t: "Étude de fonction, aire", k: ["analyse", "aire"]}]},
 {y: 2013, src: E + "2013-bac-sciences-epreuve-math-session-principale-correction-pdf.pdf", ex: [
  {t: "Espace : coplanarité, sphère et plan", k: ["espace"]},
  {t: "Fonction x³ − 6x + 2 et complexes", k: ["complexes", "reciproque"]},
  {t: "Statistiques et modèle exponentiel", k: ["stats"]},
  {t: "Fonction ln, réciproque, aires", k: ["analyse", "ln", "reciproque", "aire"]}]},
 {y: 2014, src: E + "2014-bac-sciences-epreuve-math-session-principale-correction-pdf.pdf", ex: [
  {t: "Fonction exponentielle, tangente, aire", k: ["analyse", "exp", "aire"]},
  {t: "Statistiques, modèle exponentiel", k: ["stats"]},
  {t: "Espace : sphère, plans", k: ["espace"]},
  {t: "Complexes : équations, cercle", k: ["complexes"]}]},
 {y: 2015, src: E + "2015-bac-sciences-epreuve-math-session-principale-correction-pdf.pdf", ex: [
  {t: "Espace : produit vectoriel, droite, sphère", k: ["espace"]},
  {t: "Nombres complexes", k: ["complexes"]},
  {t: "Statistique à deux variables", k: ["stats"]},
  {t: "Fonction, bijection, aire", k: ["analyse", "reciproque", "aire"]}]},
 {y: 2016, src: E + "2016-bac-sciences-epreuve-math-session-principale-correction-pdf.pdf", ex: [
  {t: "Espace : sphère, plans, tétraèdre", k: ["espace"]},
  {t: "Complexes : équation, parallélogramme", k: ["complexes"]},
  {t: "Fonction ln, aire, suite", k: ["analyse", "ln", "aire", "suites"]},
  {t: "Statistiques : régression, ajustement exponentiel", k: ["stats"]}]},
 {y: 2017, src: E + "2017-bac-sciences-epreuve-math-session-principale-correction-pdf.pdf", ex: [
  {t: "Espace : sphère, plans tangents", k: ["espace"]},
  {t: "Complexes : équation, géométrie", k: ["complexes"]},
  {t: "Fonction exponentielle, aire, valeur moyenne", k: ["analyse", "exp", "aire"]},
  {t: "Probabilités, loi binomiale", k: ["probas"]}]},
 {y: 2018, src: E + "2018-bac-sciences-epreuve-math-session-principale-correction-pdf.pdf", ex: [
  {t: "Espace : plan tangent, tétraèdre", k: ["espace"]},
  {t: "Probabilités, loi binomiale, espérance", k: ["probas"]},
  {t: "Complexes : équation, géométrie", k: ["complexes"]},
  {t: "Fonctions exp et ln, aire", k: ["analyse", "exp", "ln", "aire"]}]},
 {y: 2019, src: E + "2019-bac-sciences-epreuve-math-session-principale-correction-pdf.pdf", ex: [
  {p: 4, t: "Probabilités conditionnelles, suite de probabilités", k: ["probas"]},
  {p: 4, t: "Complexes : forme exponentielle, équation", k: ["complexes"]},
  {p: 5, t: "Espace : plan, projeté, tétraèdre", k: ["espace"]},
  {p: 7, t: "Fonction, bijection, intégrale, suite récurrente", k: ["analyse", "reciproque", "aire", "suites"]}]},
 {y: 2022, src: R + "2022-principale", ex: [
  {p: 5.5, t: "Complexes avec paramètre θ, losange", k: ["complexes"]},
  {p: 3.5, t: "Probabilités : arbre pondéré", k: ["probas"]},
  {p: 4, t: "Suites d'intégrales", k: ["suites", "aire"]},
  {p: 7, t: "Fonction −x + ln(1 + xeˣ), aire", k: ["analyse", "ln", "aire"]}]},
 {y: 2023, src: R + "2023-principale", ex: [
  {p: 4, t: "Probabilités, indépendance, loi binomiale", k: ["probas"]},
  {p: 5.5, t: "Complexes : équation, formes exponentielles", k: ["complexes"]},
  {p: 3.5, t: "Intégrales et suites", k: ["suites", "aire"]},
  {p: 7, t: "Fonction (x + 1)e⁻ˣ + x, inflexion, aire", k: ["analyse", "exp", "aire"]}]},
 {y: 2024, src: R + "2024-principale", ex: [
  {p: 4, t: "Complexes : équation, carré ABCD", k: ["complexes"]},
  {p: 4, t: "Probabilités : test de dépistage, loi de X", k: ["probas"]},
  {p: 7, t: "Fonction exponentielle, aire, suites d'intégrales", k: ["analyse", "exp", "aire", "suites"]},
  {p: 5, t: "Espace : plan, tétraèdre, sphère tangente", k: ["espace"]}]},
 {y: 2025, src: R + "2025-principale", ex: [
  {p: 4.5, t: "Complexes : équation, cercle, projeté", k: ["complexes"]},
  {p: 5, t: "Espace : plan, sphère, tangence", k: ["espace"]},
  {p: 3, t: "Probabilités : loi d'un coût", k: ["probas"]},
  {p: 7.5, t: "Fonction et eˣ/x, aires, suites d'intégrales", k: ["analyse", "exp", "aire", "suites"]}]},
 {y: 2026, src: R + "2026-principale", ex: [
  {p: 3, t: "Probabilités, loi binomiale", k: ["probas"]},
  {p: 4.5, t: "Espace : plan, aire, sphère, tangence", k: ["espace"]},
  {p: 5, t: "Complexes : équation, cercles, forme exponentielle", k: ["complexes"]},
  {p: 7.5, t: "x − 1/x + e^(x−1), réciproque, intégrale de f⁻¹, suite", k: ["analyse", "exp", "reciproque", "aire", "suites"]}]}
];

const topics = [
 {k: "complexes", t: "Nombres complexes", ch: "complexes"},
 {k: "analyse", t: "Étude de fonction (grand exercice)", ch: "limites"},
 {k: "aire", t: "Intégrale / calcul d'aire", ch: "integrales"},
 {k: "espace", t: "Géométrie dans l'espace", ch: "espace"},
 {k: "probas", t: "Probabilités", ch: "probas"},
 {k: "suites", t: "Suites (récurrentes ou d'intégrales)", ch: "suites"},
 {k: "exp", t: "Fonction exponentielle", ch: "exp"},
 {k: "reciproque", t: "Bijection / réciproque", ch: "reciproque"},
 {k: "ln", t: "Fonction logarithme", ch: "ln"},
 {k: "stats", t: "Statistiques à deux variables", ch: "stats"},
 {k: "eqdiff", t: "Équations différentielles", ch: "eqdiff"}
];

const prono = [
 {lvl: "Presque sûr", k: ["complexes", "analyse", "aire"], why: r`Tombés dans les 15 sessions analysées. Le grand exercice d'analyse (7 à 7,5 points depuis 2022) contient toujours un calcul d'intégrale ou d'aire.`,
  tn: r`هاذوما ما تخرجش للباك من غيرهم: complexes + étude de fonction + aire. ركّز عليهم الأوّل.`},
 {lvl: "Très probable", k: ["probas", "espace"], why: r`Probabilités : chaque session depuis 2017 parmi celles analysées. Espace : 13 sessions sur 15, dont 2024, 2025 et 2026.`,
  tn: r`Probabilités ولّات كل عام. l'espace غابت في 2022 و2023 برك.`},
 {lvl: "Probable (dans l'analyse)", k: ["suites", "exp", "reciproque"], why: r`Une suite (souvent définie par une intégrale) termine l'analyse chaque année depuis 2022. La fonction étudiée contient $e^x$ en 2023, 2024, 2025 et 2026 ; $\ln$ en 2022. La réciproque est revenue en 2026.`,
  tn: r`حضّر les suites d'intégrales (encadrement، limite). $e^x$ جات 4 سنين متتالية، أما $\ln$ تنجم ترجع: حضّر الزوز.`},
 {lvl: "Peu probable mais à connaître", k: ["stats", "eqdiff"], why: r`Statistiques : pas tombées depuis 2016. Équations différentielles : pas depuis 2012. Elles restent au programme : une question peut apparaître dans un autre exercice.`,
  tn: r`راجعهم بالخفيف (les formules برك)، ما تضيّعش فيهم برشا وقت.`}
];

module.exports = {years, topics, prono,
 note: r`Analyse des sessions principales, section Sciences expérimentales : 2010 à 2019 et 2022 à 2026 (15 sessions). Les sujets de 2000 à 2009, 2020 et 2021 n'ont pas pu être lus de façon fiable ici ; ils sont disponibles sur bacweb.tn. Ces pronostics sont des tendances, pas des certitudes : réviser tout le programme reste indispensable.`,
 archive: [
  {t: "bacweb.tn — tous les sujets officiels depuis 1994", u: "http://www.bacweb.tn"},
  {t: "ReviserBac — sujets Sciences expérimentales 2009–2026", u: "https://www.reviserbac.tn/section/sciences-experimentales"}
 ]
};
