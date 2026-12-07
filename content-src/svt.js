// SVT — section Sciences expérimentales. Programme tunisien de 4e année.
const r = String.raw;
module.exports = [
{
id: "repro-homme", title: "Fonction reproductrice chez l'homme", topic: "reproduction", figure: "axe", part: "Reproduction humaine",
tounsi: r`le testicule عندو deux rôles: **exocrine** (يصنع les spermatozoïdes في les tubes séminifères) و**endocrine** (يفرز la testostérone من les cellules de Leydig). الكل متحكّم فيه بـ l'axe hypothalamo-hypophysaire: GnRH → FSH و LH → testicule، و la testostérone تعمل rétrocontrôle négatif. في الباك ديما يعطيوك expériences (castration، greffe، injection) ولازم تستنتج.`,
resume: [
 {h: "Spermatogenèse", pts: [
  r`Dans les tubes séminifères, de la périphérie vers la lumière : spermatogonies ($2n$) → spermatocytes I ($2n$) → spermatocytes II ($n$) → spermatides ($n$) → spermatozoïdes.`,
  r`Phases : multiplication (mitoses), accroissement, maturation (méiose), différenciation (spermiogenèse).`,
  r`Les cellules de Sertoli nourrissent les cellules germinales et sont la cible de la FSH.`]},
 {h: "Testostérone", pts: [
  r`Sécrétée de façon pulsatile par les cellules de Leydig (tissu interstitiel), cible de la LH.`,
  r`Rôles : caractères sexuels secondaires, maintien des voies génitales, nécessaire à la spermatogenèse.`]},
 {h: "Régulation", pts: [
  r`Hypothalamus : GnRH (pulsatile) → hypophyse : FSH et LH.`,
  r`La testostérone exerce un **rétrocontrôle négatif** sur l'hypothalamus et l'hypophyse : taux constant.`,
  r`L'inhibine (Sertoli) freine la sécrétion de FSH.`]}
],
astuces: [
 r`Castration ⇒ FSH و LH يطلعو: هاذا دليل على rétrocontrôle négatif.`,
 r`Analyse d'expérience: "on constate … donc …". ديما قارن مع le témoin.`,
 r`Schéma fonctionnel: flèches + (stimulation) و − (inhibition)، تجيب برشا points.`
],
erreurs: [r`تقول LH تأثّر على Sertoli (هي على Leydig).`, r`تنسى أن la sécrétion pulsatile.`],
mindmap: {c: "Reproduction masculine", b: [
 {t: "Testicule exocrine", k: ["Tubes séminifères", "Spermatogenèse", "Sertoli"]},
 {t: "Testicule endocrine", k: ["Leydig", "Testostérone"]},
 {t: "Commande", k: ["GnRH pulsatile", "FSH → Sertoli", "LH → Leydig"]},
 {t: "Régulation", k: ["Rétrocontrôle négatif", "Inhibine → FSH"]}
]},
videos: [],
ex: [
 {n: 1, lvl: 1, t: "Restitution", e: r`Légender les étapes de la spermatogenèse et indiquer la ploïdie de chaque cellule.`,
  h: r`la méiose تقسم la ploïdie.`,
  s: r`Spermatogonie ($2n$) → spermatocyte I ($2n$) → [méiose I] → spermatocyte II ($n$) → [méiose II] → spermatide ($n$) → [spermiogenèse] → spermatozoïde ($n$).`},
 {n: 2, lvl: 2, t: "Castration", e: r`Chez un rat castré, le taux de LH augmente fortement. L'injection de testostérone le ramène à la normale. Interpréter.`,
  h: r`Rétrocontrôle.`,
  s: r`Sans testicule, plus de testostérone, donc plus de frein sur l'axe : LH augmente. L'injection rétablit le frein : la testostérone exerce un **rétrocontrôle négatif** sur le complexe hypothalamo-hypophysaire.`},
 {n: 3, lvl: 2, t: "Lésion hypothalamique", e: r`Une lésion de l'hypothalamus entraîne une atrophie testiculaire. Des injections pulsatiles de GnRH rétablissent la fonction ; des injections continues non. Conclure.`,
  h: r`la GnRH لازم pulsatile.`,
  s: r`L'hypothalamus commande l'hypophyse par la GnRH, qui contrôle elle-même le testicule. Seule une sécrétion **pulsatile** de GnRH est efficace (une sécrétion continue désensibilise l'hypophyse).`},
 {n: 4, lvl: 3, t: "Synthèse", e: r`Réaliser un schéma fonctionnel de la régulation de la fonction reproductrice masculine.`,
  h: r`Hypothalamus → hypophyse → testicule، و les flèches −.`,
  s: r`Hypothalamus —(GnRH +)→ hypophyse ; hypophyse —(FSH +)→ Sertoli (spermatogenèse, inhibine) ; —(LH +)→ Leydig (testostérone). Testostérone —(−)→ hypothalamus et hypophyse ; inhibine —(−)→ FSH. Testostérone —(+)→ caractères sexuels et spermatogenèse.`}
]
},
{
id: "repro-femme", title: "Fonction reproductrice chez la femme et sa régulation", topic: "reproduction", figure: "cycle", part: "Reproduction humaine",
tounsi: r`عند la femme كل شي **cyclique** (28 jours): cycle ovarien (phase folliculaire، ovulation في J14، phase lutéale) و cycle utérin (menstruation، prolifération، phase sécrétoire). l'ovulation تصير بفضل **pic de LH** اللي يجي من **rétrocontrôle positif** متاع l'œstradiol بكثرة. هاذا أهم point في الباك.`,
resume: [
 {h: "Cycle ovarien", pts: [
  r`Phase folliculaire : follicule primordial → primaire → secondaire → cavitaire → follicule de De Graaf ; sécrétion d'**œstrogènes** (thèque interne, granulosa).`,
  r`Ovulation (≈ J14) : expulsion de l'ovocyte II bloqué en métaphase II.`,
  r`Phase lutéale : corps jaune sécrète **progestérone** et œstrogènes ; il régresse en l'absence de fécondation.`]},
 {h: "Cycle utérin", pts: [
  r`Menstruation (chute des hormones) → prolifération de l'endomètre (œstrogènes) → dentelle utérine (progestérone + œstrogènes).`,
  r`Glaire cervicale filante autour de l'ovulation.`]},
 {h: "Régulation", pts: [
  r`FSH : croissance folliculaire ; LH : ovulation et corps jaune.`,
  r`Taux faible d'œstradiol : rétrocontrôle **négatif**. Taux élevé et durable (fin de phase folliculaire) : rétrocontrôle **positif** → pic de LH → ovulation.`,
  r`Phase lutéale : progestérone + œstrogènes → rétrocontrôle négatif.`]}
],
astuces: [
 r`Courbes hormonales: لوّج على le pic de LH = J13-J14، وبعدو montée de la progestérone.`,
 r`Ovariectomie ⇒ FSH/LH يطلعو (négatif). Injection forte d'œstradiol ⇒ pic de LH (positif).`,
 r`Température: تطلع ب 0,3-0,5 °C après l'ovulation (progestérone).`
],
erreurs: [r`تقول l'ovule libéré هو ovocyte I.`, r`تقول la progestérone تسبّب l'ovulation.`],
mindmap: {c: "Reproduction féminine", b: [
 {t: "Cycle ovarien", k: ["Folliculaire : œstrogènes", "Ovulation J14", "Lutéale : progestérone"]},
 {t: "Cycle utérin", k: ["Menstruation", "Prolifération", "Dentelle utérine"]},
 {t: "Hypophyse", k: ["FSH : follicules", "LH : ovulation, corps jaune"]},
 {t: "Rétrocontrôles", k: ["Négatif : taux faible", "Positif : pic d'œstradiol", "Pic de LH"]}
]},
videos: [],
ex: [
 {n: 1, lvl: 1, t: "Chronologie", e: r`Classer : corps jaune, follicule de De Graaf, follicule primaire, ovulation, follicule cavitaire.`,
  h: r`من الأصغر.`,
  s: r`Follicule primaire → follicule cavitaire → follicule de De Graaf → ovulation → corps jaune.`},
 {n: 2, lvl: 2, t: "Ovariectomie", e: r`Chez une guenon ovariectomisée, FSH et LH augmentent. Une injection d'œstradiol à faible dose les fait baisser. Une injection forte provoque un pic de LH. Interpréter.`,
  h: r`Deux types de rétrocontrôle.`,
  s: r`L'ovaire freine normalement l'axe : à faible dose, l'œstradiol exerce un **rétrocontrôle négatif**. À forte dose (comme en fin de phase folliculaire), il exerce un **rétrocontrôle positif** à l'origine du pic de LH, donc de l'ovulation.`},
 {n: 3, lvl: 2, t: "Lecture de courbes", e: r`Sur un cycle de 28 jours, la progestérone est faible de J1 à J14, augmente de J15 à J22 puis chute. Expliquer cette évolution et la conséquence de la chute.`,
  h: r`Corps jaune.`,
  s: r`Après l'ovulation, le corps jaune se forme et sécrète la progestérone. Sans fécondation, il régresse vers J22–J28 : la chute des hormones provoque la destruction de l'endomètre (menstruation) et un nouveau cycle.`},
 {n: 4, lvl: 3, t: "Pilule", e: r`Une pilule combinée apporte en continu œstrogènes et progestérone de synthèse. Expliquer son effet contraceptif.`,
  h: r`pas de pic.`,
  s: r`Les hormones de synthèse exercent un rétrocontrôle **négatif** permanent : FSH et LH restent faibles, pas de pic de LH, donc pas d'ovulation. De plus, la glaire reste épaisse et l'endomètre impropre à la nidation.`}
]
},
{
id: "procreation", title: "Procréation", topic: "procreation", figure: null, part: "Reproduction humaine",
tounsi: r`la procréation فيها: fécondation (ovocyte II + spermatozoïde في la trompe)، segmentation، nidation، grossesse (HCG تحافظ على le corps jaune). وفيها maîtrise: contraception و PMA (FIVETE، ICSI، insémination). سؤال المشاكل (infertilité) ديما يجي.`,
resume: [
 {h: "Fécondation", pts: [
  r`Dans le tiers supérieur de la trompe : réaction acrosomique, fusion des membranes, blocage de la polyspermie, achèvement de la méiose II, caryogamie → cellule-œuf ($2n$).`]},
 {h: "Début de grossesse", pts: [
  r`Segmentation et migration vers l'utérus ; nidation vers le 7e jour.`,
  r`L'embryon (trophoblaste) sécrète l'**HCG** qui maintient le corps jaune → progestérone maintenue ; plus tard, le placenta prend le relais.`,
  r`Test de grossesse : détection de l'HCG.`]},
 {h: "Maîtrise", pts: [
  r`Contraception : pilule, stérilet, préservatif ; contragestion (pilule du lendemain).`,
  r`PMA : insémination artificielle, **FIVETE**, ICSI (injection d'un spermatozoïde).`]}
],
astuces: [
 r`Infertilité: حدّد وين المشكل (trompe bouchée ⇒ FIVETE، spermatozoïdes قليلين ⇒ ICSI، pas d'ovulation ⇒ traitement hormonal).`,
 r`HCG = "LH-like": تخدم كيف LH على le corps jaune.`
],
erreurs: [r`تقول la fécondation في l'utérus.`, r`تقول le spermatozoïde يدخل لـ ovocyte I.`],
mindmap: {c: "Procréation", b: [
 {t: "Fécondation", k: ["Trompe", "Réaction acrosomique", "Fin de méiose II", "Cellule-œuf"]},
 {t: "Grossesse", k: ["Nidation J7", "HCG → corps jaune", "Placenta"]},
 {t: "Contraception", k: ["Pilule", "Stérilet", "Préservatif"]},
 {t: "PMA", k: ["Insémination", "FIVETE", "ICSI"]}
]},
videos: [],
ex: [
 {n: 1, lvl: 1, t: "Test de grossesse", e: r`Quelle hormone détecte un test de grossesse ? Qui la sécrète et quel est son rôle ?`,
  h: r`HCG.`,
  s: r`L'HCG, sécrétée par le trophoblaste de l'embryon ; elle maintient le corps jaune, qui continue à sécréter la progestérone nécessaire à la grossesse.`},
 {n: 2, lvl: 2, t: "Choix d'une PMA", e: r`Un couple consulte : la femme a des trompes obstruées, l'homme un spermogramme normal. Quelle technique proposer ? Justifier.`,
  h: r`Fécondation hors trompe.`,
  s: r`La **FIVETE** : la fécondation se fait in vitro puis l'embryon est transféré dans l'utérus, ce qui contourne l'obstacle des trompes.`},
 {n: 3, lvl: 3, t: "Oligospermie", e: r`L'homme produit très peu de spermatozoïdes, peu mobiles. Quelle technique ? Pourquoi la FIVETE classique risque d'échouer ?`,
  h: r`ICSI.`,
  s: r`L'**ICSI** : on injecte directement un spermatozoïde dans l'ovocyte. En FIVETE classique, les spermatozoïdes doivent traverser eux-mêmes les enveloppes, ce qu'ils ne peuvent pas faire s'ils sont trop peu nombreux et peu mobiles.`}
]
},
{
id: "genetique", title: "Brassage et génétique des diploïdes", topic: "genetique", figure: "cross", part: "Génétique",
tounsi: r`la méiose تعمل **brassage interchromosomique** (anaphase I: les chromosomes يتوزّعو عشوائيا) و**brassage intrachromosomique** (crossing-over في prophase I). في les croisements: monohybridisme (3/4 – 1/4 ولا 1/2 – 1/2) و dihybridisme (gènes indépendants ولا liés). le **test-cross** هو اللي يكشف كل شي.`,
resume: [
 {h: "Monohybridisme", pts: [
  r`Dominance complète : F2 = 3/4 [dominant] + 1/4 [récessif]. Codominance : 1/4, 1/2, 1/4.`,
  r`Test-cross (× homozygote récessif) : 1/2 – 1/2 si l'individu testé est hétérozygote.`,
  r`Gène létal : F2 = 2/3 – 1/3.`]},
 {h: "Dihybridisme", pts: [
  r`Gènes **indépendants** : test-cross → 4 phénotypes équiprobables (25 % chacun) ; F2 → 9/16, 3/16, 3/16, 1/16.`,
  r`Gènes **liés** : test-cross → 2 phénotypes parentaux majoritaires et 2 recombinés minoritaires (crossing-over).`,
  r`Distance : $d=\frac{\text{recombinés}}{\text{total}}\times100$ cM.`]},
 {h: "Hérédité liée au sexe", pts: [
  r`Gène porté par X : résultats différents selon le sens du croisement (réciproque).`]}
],
astuces: [
 r`Démarche: 1) dominance (F1 homogène) 2) nombre de gènes 3) indépendants ولا liés (test-cross) 4) échiquier.`,
 r`Test-cross 4 classes égales ⇒ indépendants. 2 كبار + 2 صغار ⇒ liés، والصغار هوما les recombinés.`,
 r`Croisement réciproque يعطي résultats مختلفين ⇒ chromosome X.`
],
erreurs: [r`تنسى تكتب les phénotypes بين crochets و les génotypes بالـ allèles.`, r`تحسب la distance من F2 عوض test-cross.`],
mindmap: {c: "Génétique des diploïdes", b: [
 {t: "Méiose", k: ["Brassage inter : anaphase I", "Brassage intra : crossing-over"]},
 {t: "Monohybridisme", k: ["3/4 – 1/4", "Codominance 1/4, 1/2, 1/4", "Létal 2/3 – 1/3"]},
 {t: "Dihybridisme", k: ["Indépendants : 4 × 25 %", "Liés : parentaux > recombinés", "d en cM"]},
 {t: "Liés au sexe", k: ["Gène sur X", "Croisements réciproques"]}
]},
videos: [],
ex: [
 {n: 1, lvl: 1, t: "Monohybridisme", e: r`Drosophiles : [ailes longues] × [ailes vestigiales] donne une F1 100 % [longues]. Le croisement F1 × F1 donne 302 [longues] et 98 [vestigiales]. Interpréter.`,
  h: r`3/4 – 1/4.`,
  s: r`F1 homogène : allèle « long » (L) dominant, « vestigial » (v) récessif. En F2, $\frac{302}{400}\approx\frac34$ et $\frac{98}{400}\approx\frac14$ : un seul gène, F1 hétérozygote $L//v$.`},
 {n: 2, lvl: 2, t: "Test-cross, gènes indépendants", e: r`Un test-cross d'une F1 dihybride donne : 251, 249, 248, 252 pour les 4 phénotypes. Conclure.`,
  h: r`Proportions égales.`,
  s: r`4 phénotypes équiprobables (≈ 25 % chacun) : la F1 produit 4 types de gamètes en proportions égales, les deux gènes sont **indépendants** (brassage interchromosomique).`},
 {n: 3, lvl: 2, t: "Gènes liés, distance", e: r`Test-cross : 410 [parental 1], 390 [parental 2], 105 [recombiné 1], 95 [recombiné 2]. Conclure et calculer la distance.`,
  h: r`Recombinés / total.`,
  s: r`Deux phénotypes majoritaires (parentaux) et deux minoritaires (recombinés) : gènes **liés**, recombinés dus au crossing-over.
$d=\frac{105+95}{1000}\times100=20$ cM.`},
 {n: 4, lvl: 3, t: "Gène létal", e: r`Souris [jaunes] × [jaunes] donne 2/3 [jaunes] et 1/3 [grises]. Expliquer.`,
  h: r`l'homozygote يموت.`,
  s: r`Les jaunes sont hétérozygotes $J//g$. L'échiquier donne 1/4 $J//J$, 1/2 $J//g$, 1/4 $g//g$. Les $J//J$ meurent (allèle létal à l'état homozygote) : il reste 2/3 jaunes et 1/3 grises.`}
]
},
{
id: "genhumaine", title: "Génétique humaine", topic: "genetique", figure: "pedigree", part: "Génétique",
tounsi: r`عند l'homme ما نعملوش croisements: نخدمو على **arbre généalogique** (pedigree). لازم تحدّد: allèle dominant ولا récessif، gène autosomal ولا lié à X. ونستعملو l'électrophorèse ولا le caryotype باش نثبّتو. جات في باك 2015 و برشا sessions.`,
resume: [
 {h: "Lire un arbre", pts: [
  r`Deux parents sains ont un enfant malade → allèle **récessif**.`,
  r`Un enfant malade a toujours au moins un parent malade, sur plusieurs générations → plutôt **dominant**.`]},
 {h: "Autosomal ou lié à X", pts: [
  r`Récessif lié à X : une fille malade a forcément un père malade ; touche surtout les garçons.`,
  r`Lié à Y : transmission de père en fils uniquement.`,
  r`On élimine les hypothèses une par une par contradiction avec un individu précis.`]},
 {h: "Outils", pts: [
  r`**Électrophorèse** : nombre de bandes → homozygote (1 bande) ou hétérozygote (2 bandes) ; permet de trancher autosomal / X (un garçon n'a qu'un allèle d'un gène de X).`,
  r`**Caryotype** : anomalies chromosomiques (trisomie 21 : non-disjonction lors de la méiose).`,
  r`Calcul de risque : produit des probabilités (ex. $\frac23$ d'être hétérozygote pour un enfant sain de deux hétérozygotes).`]}
],
astuces: [
 r`Écris toujours: "soit l'hypothèse … ; l'individu II-3 … donc l'hypothèse est rejetée".`,
 r`Électrophorèse: père sain بـ deux bandes ⇒ gène autosomal (garçon/homme عندو X وحدة).`,
 r`Risque: $\frac23\times\frac14$ … ما تنساش $\frac23$ متاع l'enfant sain.`
],
erreurs: [r`تقول "dominant" لأنّو برشا مرضى برك.`, r`تنسى le cas: mère conductrice.`],
mindmap: {c: "Génétique humaine", b: [
 {t: "Dominance", k: ["Parents sains, enfant malade ⇒ récessif"]},
 {t: "Localisation", k: ["Autosomal", "Lié à X", "Lié à Y"]},
 {t: "Outils", k: ["Électrophorèse", "Caryotype"]},
 {t: "Risque", k: ["2/3 hétérozygote", "Produit des probabilités"]}
]},
videos: [],
ex: [
 {n: 1, lvl: 1, t: "Dominance", e: r`Un couple sain a un enfant atteint d'une maladie héréditaire. L'allèle de la maladie est-il dominant ou récessif ?`,
  h: r`Parents sains.`,
  s: r`Récessif : les parents sont porteurs sains (hétérozygotes) et l'enfant a reçu l'allèle morbide de chacun d'eux.`},
 {n: 2, lvl: 2, t: "Autosomal ou X", e: r`Maladie récessive : une fille malade a un père sain. Le gène peut-il être porté par X ?`,
  h: r`Fille $X^mX^m$.`,
  s: r`Non. Si le gène était sur X, la fille malade $X^mX^m$ aurait reçu $X^m$ de son père, qui serait alors malade ($X^mY$). Or il est sain : le gène est **autosomal**.`},
 {n: 3, lvl: 2, t: "Électrophorèse", e: r`Maladie récessive. L'électrophorèse montre deux bandes (allèle normal et allèle morbide) chez le père, sain. Conclure.`,
  h: r`l'homme عندو X وحدة.`,
  s: r`Le père possède deux allèles du gène, donc le gène n'est pas sur X (un homme n'a qu'un X) : il est **autosomal**, et le père est hétérozygote.`},
 {n: 4, lvl: 3, t: "Calcul de risque", e: r`Une femme saine, sœur d'un malade (parents sains), épouse un homme hétérozygote. Maladie autosomale récessive. Risque d'avoir un enfant malade ?`,
  h: r`$\frac23\times1\times\frac14$.`,
  s: r`Probabilité que la femme soit hétérozygote : $\frac23$. Père hétérozygote certain. Risque : $\frac23\times\frac14=\frac16$.`}
]
},
{
id: "immunite", title: "Immunité", topic: "immunite", figure: null, part: "Immunologie",
tounsi: r`le système immunitaire يفرّق بين le **soi** (CMH) و le **non-soi**. فمّا réponse **non spécifique** (inflammation، phagocytose) و réponse **spécifique**: humorale (LB → plasmocytes → anticorps) و cellulaire (LT8 → LTc تقتل les cellules infectées). الـ LT4 هوما chefs d'orchestre (interleukines). الـ VIH يضرب الـ LT4 ⇒ SIDA.`,
resume: [
 {h: "Soi et non-soi", pts: [
  r`Soi : marqueurs CMH (HLA chez l'homme) ; non-soi : antigènes. Système ABO et rhésus pour les transfusions.`]},
 {h: "Immunité non spécifique", pts: [
  r`Barrières naturelles ; réaction inflammatoire (rougeur, chaleur, gonflement, douleur) ; phagocytose (adhésion, ingestion, digestion, rejet).`]},
 {h: "Immunité spécifique", pts: [
  r`Sélection clonale : un antigène active les lymphocytes porteurs du récepteur complémentaire.`,
  r`Humorale : LB → plasmocytes → **anticorps** (complexes immuns neutralisés puis phagocytés). Anticorps : 2 chaînes lourdes, 2 légères, sites de fixation variables.`,
  r`Cellulaire : LT8 → **LTc** qui lysent les cellules infectées (perforine).`,
  r`Coopération : la CPA présente l'antigène aux LT4 → interleukines (IL2) → activation des LB et LT8.`,
  r`Mémoire immunitaire : réponse secondaire plus rapide et plus intense (base de la vaccination).`]},
 {h: "Dysfonctionnements", pts: [
  r`VIH : infecte les LT4 (récepteur CD4) → effondrement des défenses → SIDA (maladies opportunistes).`,
  r`Allergie : hypersensibilité (IgE, mastocytes, histamine).`]}
],
astuces: [
 r`Expérience de transfert: sérum يحمي ⇒ humorale (anticorps). Lymphocytes T يحميو ⇒ cellulaire.`,
 r`Thymectomie ⇒ pas de LT ⇒ لا réponse cellulaire ولا (presque) humorale (pas de LT4).`,
 r`Vaccin = mémoire، sérum = anticorps tout prêts (immédiat mais temporaire).`
],
erreurs: [r`تقول les anticorps يقتلو l'antigène (هوما يكوّنو complexe immun، la phagocytose تكمّل).`, r`تخلّط vaccination و sérothérapie.`],
mindmap: {c: "Immunité", b: [
 {t: "Soi / non-soi", k: ["CMH (HLA)", "Antigène", "ABO, rhésus"]},
 {t: "Non spécifique", k: ["Inflammation", "Phagocytose"]},
 {t: "Spécifique", k: ["Humorale : LB → anticorps", "Cellulaire : LTc", "LT4 : interleukines"]},
 {t: "Mémoire", k: ["Réponse secondaire", "Vaccination"]},
 {t: "Troubles", k: ["VIH → LT4", "Allergie"]}
]},
videos: [],
ex: [
 {n: 1, lvl: 1, t: "Phagocytose", e: r`Citer dans l'ordre les étapes de la phagocytose.`,
  h: r`4 étapes.`,
  s: r`Adhésion, ingestion (phagosome), digestion (enzymes des lysosomes), rejet des déchets.`},
 {n: 2, lvl: 2, t: "Transfert de sérum", e: r`Le sérum d'une souris immunisée contre la toxine tétanique protège une souris neuve. Le transfert de ses LT seuls ne la protège pas. Conclure.`,
  h: r`Anticorps dans le sérum.`,
  s: r`La protection est due à des molécules du sérum : les **anticorps**. La réponse contre la toxine est de type **humoral**.`},
 {n: 3, lvl: 2, t: "Réponse secondaire", e: r`Comparer les courbes d'anticorps après un premier et un second contact avec un même antigène. Application ?`,
  h: r`Mémoire.`,
  s: r`Au second contact, la réponse est plus rapide, plus intense et plus durable, grâce aux **lymphocytes mémoire** formés lors du premier contact. C'est le principe de la vaccination.`},
 {n: 4, lvl: 3, t: "VIH", e: r`Chez un patient infecté par le VIH, le nombre de LT4 chute de 1000 à 150 par mm³. Expliquer pourquoi il devient sensible à des infections banales.`,
  h: r`LT4 = coopération.`,
  s: r`Le VIH détruit les LT4. Sans LT4, plus d'interleukines : les LB et les LT8 ne sont plus activés. Les réponses humorale et cellulaire s'effondrent, d'où les maladies opportunistes (SIDA).`}
]
},
{
id: "neuro", title: "Neurophysiologie", topic: "neuro", figure: "pa", part: "Neurophysiologie",
tounsi: r`le neurone يخدم بـ **message nerveux**: potentiel de repos (−70 mV) و potentiel d'action (dépolarisation par Na⁺، repolarisation par K⁺). l'intensité تتكتب بـ **fréquence** des PA. في la synapse: neurotransmetteur → PPSE (excitateur) ولا PPSI (inhibiteur)، و le neurone يعمل **sommation**. جات في 2015 (synapse) و برشا sessions.`,
resume: [
 {h: "Potentiels", pts: [
  r`Potentiel de repos ≈ −70 mV (pompe Na⁺/K⁺, perméabilité au K⁺).`,
  r`Potentiel d'action : dépolarisation (entrée de Na⁺), repolarisation (sortie de K⁺), hyperpolarisation ; amplitude constante (loi du « tout ou rien »).`,
  r`Codage : l'intensité du stimulus est codée par la **fréquence** des PA (fibre) et le nombre de fibres recrutées (nerf).`]},
 {h: "Propagation", pts: [
  r`Fibre amyélinisée : de proche en proche ; fibre myélinisée : saltatoire (nœuds de Ranvier), plus rapide.`,
  r`Vitesse : $v=\frac{d}{\Delta t}$.`]},
 {h: "Synapse", pts: [
  r`Arrivée des PA → entrée de $Ca^{2+}$ → exocytose du neurotransmetteur → fixation sur récepteurs → PPSE (ouverture de canaux $Na^+$) ou PPSI ($Cl^-$).`,
  r`Codage chimique : concentration du neurotransmetteur.`,
  r`Sommation **spatiale** (plusieurs synapses) et **temporelle** (stimulations rapprochées) ; PA si le seuil est atteint au cône axonique.`,
  r`Drogues et médicaments : agonistes, antagonistes, inhibiteurs de l'enzyme ou de la recapture.`]},
 {h: "Réflexe myotatique", pts: [
  r`Fuseau neuromusculaire → neurone sensitif → motoneurone (synapse excitatrice) du muscle étiré ; interneurone inhibiteur → relâchement de l'antagoniste.`]}
],
astuces: [
 r`Intensité أكبر ⇒ fréquence أكبر، موش amplitude (fibre).`,
 r`Nerf: amplitude تزيد مع l'intensité (recrutement) حتى maximum.`,
 r`Substance تشبّه le neurotransmetteur ⇒ agoniste؛ تسدّ le récepteur ⇒ antagoniste.`,
 r`$v=\frac{d_2-d_1}{t_2-t_1}$ بين deux électrodes.`
],
erreurs: [r`تقول amplitude du PA تتبدّل مع l'intensité.`, r`تنسى le rôle متاع $Ca^{2+}$.`],
mindmap: {c: "Neurophysiologie", b: [
 {t: "Potentiels", k: ["Repos −70 mV", "PA : Na⁺ puis K⁺", "Tout ou rien"]},
 {t: "Codage", k: ["Fréquence des PA", "Recrutement des fibres"]},
 {t: "Propagation", k: ["Proche en proche", "Saltatoire"]},
 {t: "Synapse", k: ["Ca²⁺, exocytose", "PPSE / PPSI", "Sommation"]},
 {t: "Réflexe", k: ["Monosynaptique", "Inhibition de l'antagoniste"]}
]},
videos: [],
ex: [
 {n: 1, lvl: 1, t: "Vitesse de propagation", e: r`Deux électrodes réceptrices sont séparées de 30 mm. Le PA arrive à la seconde 1,5 ms après la première. Calculer la vitesse.`,
  h: r`$\frac dt$.`,
  s: r`$v=\frac{0{,}03}{1{,}5\times10^{-3}}=20$ m/s.`},
 {n: 2, lvl: 2, t: "Fibre et nerf", e: r`On augmente l'intensité de stimulation. Sur une fibre isolée, l'amplitude du PA reste constante ; sur un nerf, elle augmente jusqu'à un maximum. Expliquer.`,
  h: r`Tout ou rien / recrutement.`,
  s: r`La fibre obéit à la loi du tout ou rien. Le nerf contient de nombreuses fibres de seuils différents : en augmentant l'intensité, on recrute de plus en plus de fibres, jusqu'à les recruter toutes.`},
 {n: 3, lvl: 2, t: "Sommation", e: r`Deux stimulations isolées d'un neurone présynaptique donnent chacune un PPSE de 5 mV sans PA. Deux stimulations très rapprochées déclenchent un PA. Interpréter.`,
  h: r`Temporelle.`,
  s: r`Les PPSE rapprochés s'additionnent (**sommation temporelle**) ; la dépolarisation atteint le seuil au cône axonique et un PA naît.`},
 {n: 4, lvl: 3, t: "Curare", e: r`Le curare se fixe sur les récepteurs à acétylcholine de la plaque motrice sans les ouvrir. Prévoir l'effet sur le muscle.`,
  h: r`Antagoniste.`,
  s: r`Le curare est un **antagoniste** : l'acétylcholine ne peut plus se fixer, pas de dépolarisation de la fibre musculaire : paralysie (relâchement) du muscle.`}
]
}
];
