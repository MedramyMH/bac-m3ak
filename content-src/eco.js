// Économie — 4e Économie et Gestion (nouveau régime) — taught and examined in French.
const r = String.raw;
module.exports = [
{
id: "eco-conso", title: "Comportement et équilibre du consommateur", topic: "consommateur", figure: null, part: "Microéconomie",
tounsi: r`le consommateur يحبّ يكبّر l'**utilité** متاعو بالـ budget اللي عندو. عندو **contrainte budgétaire** $R=P_xx+P_yy$، و l'équilibre هو le panier اللي فيه $TMS=\frac{P_x}{P_y}$. مع fonction Cobb-Douglas $U=x^ay^b$ الحساب سريع: يصرف $\frac{a}{a+b}$ من le revenu على $x$.`,
resume: [
 {h: "Utilité et préférences", pts: [
  r`Utilité totale, utilité marginale $Um_x=\frac{\partial U}{\partial x}$ (décroissante).`,
  r`Courbe d'indifférence : paniers de même utilité ; $TMS_{x/y}=\frac{Um_x}{Um_y}$.`]},
 {h: "Contrainte et équilibre", pts: [
  r`Droite de budget : $R=P_xx+P_yy$, pente $-\frac{P_x}{P_y}$.`,
  r`Équilibre : $\frac{Um_x}{Um_y}=\frac{P_x}{P_y}$ et budget saturé.`,
  r`Cobb-Douglas $U=Ax^ay^b$ : $x^*=\frac{a}{a+b}\cdot\frac{R}{P_x}$, $y^*=\frac{b}{a+b}\cdot\frac{R}{P_y}$.`]},
 {h: "Demande", pts: [
  r`Fonction de demande : $x=f(P_x,R)$ ; demande de marché = somme des demandes individuelles.`,
  r`Une variation du prix : déplacement **le long** de la courbe ; une variation du revenu : **déplacement** de la courbe.`]}
],
astuces: [
 r`Cobb-Douglas: ما تعاودش Lagrange، استعمل الـ formule $\frac{a}{a+b}\frac R{P_x}$ وبرّر بـ l'égalité $TMS=\frac{P_x}{P_y}$.`,
 r`ديما ثبّت: $P_xx^*+P_yy^*=R$.`
],
erreurs: [r`تخلّط déplacement le long de la courbe و déplacement de la courbe.`],
mindmap: {c: "Consommateur", b: [
 {t: "Utilité", k: ["Um décroissante", "Courbes d'indifférence", "TMS"]},
 {t: "Budget", k: ["R = Px·x + Py·y", "Pente −Px/Py"]},
 {t: "Équilibre", k: ["TMS = Px/Py", "Cobb-Douglas"]},
 {t: "Demande", k: ["Individuelle", "Marché", "Prix / revenu"]}
]},
videos: [],
ex: [
 {n: 1, lvl: 1, t: "Panier d'équilibre", e: r`$U=x^{3/4}y^{1/4}$, $R=160$ D, $P_x=10$ D, $P_y=5$ D. Déterminer le panier d'équilibre.`, h: r`$x^*=\frac34\cdot\frac{R}{P_x}$.`,
  s: r`$x^*=\frac34\times\frac{160}{10}=12$ ; $y^*=\frac14\times\frac{160}5=8$. Vérification : $10\times12+5\times8=160$ ✓.`},
 {n: 2, lvl: 2, t: "Condition d'équilibre", e: r`Avec $U=xy$, $P_x=4$, $P_y=2$, $R=80$. Écrire la condition d'équilibre et trouver le panier.`, h: r`$\frac{y}{x}=\frac{4}{2}$.`,
  s: r`$TMS=\frac yx=\frac42\Rightarrow y=2x$ ; $4x+2(2x)=80\Rightarrow x=10$, $y=20$.`},
 {n: 3, lvl: 2, t: "Demande de marché", e: r`Chaque consommateur a la demande $x=\frac{120}{P_x}$. Il y a 100 consommateurs identiques. Écrire la demande de marché et la calculer pour $P_x=10$.`, h: r`Somme.`,
  s: r`$X=\frac{12\,000}{P_x}$ ; pour $P_x=10$ : $X=1\,200$ unités.`},
 {n: 4, lvl: 3, t: "Effet d'une hausse du revenu", e: r`Dans l'exercice 1, le revenu passe à 200 D. Nouveau panier ? Comment se déplace la courbe de demande de $x$ ?`, h: r`Même formule.`,
  s: r`$x^*=15$, $y^*=10$. Le revenu augmente : la courbe de demande de $x$ se déplace vers la droite (bien normal).`}
]
},
{
id: "eco-prod", title: "Comportement et équilibre du producteur", topic: "producteur", figure: null, part: "Microéconomie",
tounsi: r`le producteur يستعمل travail $L$ و capital $K$ باش ينتج $Q=f(L,K)$. يحبّ **يقلّل le coût** $CT=wL+rK$ لـ production معيّنة، ولا يكبّر la production بـ budget معيّن. l'optimum: $\frac{Pm_L}{Pm_K}=\frac wr$. ومع Cobb-Douglas نشوفو زادة les **rendements d'échelle**.`,
resume: [
 {h: "Fonction de production", pts: [
  r`Productivité marginale $Pm_L=\frac{\partial Q}{\partial L}$ ; productivité moyenne $\frac QL$.`,
  r`Cobb-Douglas $Q=AL^\alpha K^\beta$ : rendements croissants si $\alpha+\beta>1$, constants si $=1$, décroissants si $<1$.`]},
 {h: "Combinaison optimale", pts: [
  r`Isoquante et droite d'isocoût $CT=wL+rK$.`,
  r`Optimum : $\frac{Pm_L}{Pm_K}=\frac wr$ ; pour Cobb-Douglas : $\frac{\alpha K}{\beta L}=\frac wr$.`]},
 {h: "Coûts et profit", pts: [
  r`Coût total, coût moyen $\frac{CT}{Q}$, coût marginal.`,
  r`Profit = recette totale − coût total.`]}
],
astuces: [
 r`$\alpha=\beta$ ⇒ $\frac KL=\frac wr$: مباشرة.`,
 r`بعد ما تلقى $K$ بدلالة $L$، عوّض في $Q$ ولا في $CT$.`
],
erreurs: [r`تقلب النسبة $\frac wr$.`],
mindmap: {c: "Producteur", b: [
 {t: "Production", k: ["Q = A L^α K^β", "Pm, PM", "Rendements d'échelle"]},
 {t: "Coût", k: ["CT = wL + rK", "Isocoût"]},
 {t: "Optimum", k: ["PmL/PmK = w/r"]},
 {t: "Profit", k: ["RT − CT", "Coût moyen"]}
]},
videos: [],
ex: [
 {n: 1, lvl: 1, t: "Rendements d'échelle", e: r`Préciser la nature des rendements : $Q=5L^{1/4}K^{3/4}$ ; $Q=L^{1/2}K^{1/3}$ ; $Q=2L^{0{,}8}K^{0{,}6}$.`, h: r`Somme des exposants.`,
  s: r`Constants (1) ; décroissants ($\frac56<1$) ; croissants (1,4 > 1).`},
 {n: 2, lvl: 2, t: "Combinaison optimale", e: r`$Q=80L^{1/2}K^{1/2}$, $w=80$ D, $r=20$ D. Trouver la combinaison qui produit 800 unités au moindre coût et le coût.`, h: r`$\frac KL=\frac wr=4$.`,
  s: r`$K=4L$ ; $80\sqrt{4L^2}=160L=800\Rightarrow L=5$, $K=20$. $CT=80\times5+20\times20=800$ D.`},
 {n: 3, lvl: 2, t: "Profit", e: r`Les 800 unités sont vendues 1,5 D l'unité. Calculer le profit et le coût moyen.`, h: r`$RT=PQ$.`,
  s: r`$RT=1\,200$ D ; profit $=1\,200-800=400$ D ; coût moyen $=1$ D.`},
 {n: 4, lvl: 3, t: "Production maximale", e: r`$Q=L^{1/2}K^{1/2}$, budget 1 600 D, $w=20$, $r=80$. Combinaison qui maximise la production ?`, h: r`$K=\frac{w}{r}L$.`,
  s: r`$\frac KL=\frac{20}{80}\Rightarrow L=4K$ ; $20(4K)+80K=1\,600\Rightarrow K=10$, $L=40$, $Q=\sqrt{400}=20$.`}
]
},
{
id: "eco-croiss", title: "La croissance économique et ses facteurs", topic: "croissance", figure: null, part: "Macroéconomie",
tounsi: r`la croissance = زيادة durable متاع le **PIB réel**. نقيسوها بـ taux de croissance. مصادرها: travail (عدد ومؤهلات)، capital (investissement)، و**productivité globale des facteurs** (innovation، organisation). la comptabilité de la croissance تفرّق مساهمة كل facteur.`,
resume: [
 {h: "Mesure", pts: [
  r`PIB = somme des valeurs ajoutées ; $VA=CA-CI$.`,
  r`PIB réel $=\frac{\text{PIB nominal}}{\text{indice des prix}}\times100$.`,
  r`Taux de croissance $=\frac{V_t-V_{t-1}}{V_{t-1}}\times100$ ; coefficient multiplicateur $=\frac{V_t}{V_{t-1}}$.`]},
 {h: "Sources", pts: [
  r`Croissance extensive (plus de facteurs) et intensive (meilleure productivité).`,
  r`Comptabilité de la croissance : croissance = contribution du travail + contribution du capital + PGF.`,
  r`Facteurs : population active, durée du travail, investissement, IDE, innovation, capital humain, infrastructures.`]},
 {h: "Irrégularité", pts: [
  r`Cycle : expansion, crise, récession ou dépression, reprise.`]}
],
astuces: [
 r`PGF = taux de croissance − (contribution travail + capital).`,
 r`Variations successives: نضربو les coefficients multiplicateurs، ما نجمعوش les taux.`
],
erreurs: [r`تجمع des taux successifs.`, r`تقارن PIB nominal بين سنين فيها inflation.`],
mindmap: {c: "Croissance économique", b: [
 {t: "Mesure", k: ["PIB = Σ VA", "PIB réel", "Taux, CM"]},
 {t: "Facteurs", k: ["Travail", "Capital", "PGF"]},
 {t: "Types", k: ["Extensive", "Intensive"]},
 {t: "Cycle", k: ["Expansion", "Crise", "Reprise"]}
]},
videos: [],
ex: [
 {n: 1, lvl: 1, t: "Taux de croissance", e: r`Le PIB réel passe de 120 à 126 milliards de dinars. Calculer le taux de croissance et le coefficient multiplicateur.`, h: r`$\frac{126-120}{120}$.`,
  s: r`Taux $=5\,\%$ ; CM $=1{,}05$.`},
 {n: 2, lvl: 2, t: "PIB réel", e: r`PIB nominal 150 milliards, indice des prix 125 (base 100). Calculer le PIB réel.`, h: r`Diviser par l'indice.`,
  s: r`PIB réel $=\frac{150}{125}\times100=120$ milliards.`},
 {n: 3, lvl: 2, t: "Comptabilité de la croissance", e: r`Croissance de 3,5 % : le travail contribue pour 2,1 points et le capital pour 0,6 point. Calculer la contribution de la PGF et sa part.`, h: r`Le reste.`,
  s: r`PGF $=3{,}5-2{,}7=0{,}8$ point, soit $\frac{0{,}8}{3{,}5}\approx22{,}9\,\%$ de la croissance.`},
 {n: 4, lvl: 3, t: "Variations successives", e: r`Le PIB augmente de 4 % puis de 2 %. Quel est le taux de croissance global ?`, h: r`$1{,}04\times1{,}02$.`,
  s: r`CM global $=1{,}04\times1{,}02=1{,}0608$ : hausse de 6,08 % (et non 6 %).`}
]
},
{
id: "eco-durable", title: "Croissance et développement durable", topic: "durable", figure: null, part: "Macroéconomie",
tounsi: r`la croissance موش ديما **développement**: لازم تحسّن la qualité de vie (IDH). وعندها **coûts**: pollution، épuisement des ressources، inégalités. le **développement durable** يلبّي حاجات اليوم بلاش ما يضرّ الأجيال الجاية، على 3 piliers: économique، social، environnemental.`,
resume: [
 {h: "Croissance et développement", pts: [
  r`Développement : transformations qualitatives (santé, éducation, niveau de vie) ; mesuré par l'IDH (espérance de vie, éducation, revenu).`,
  r`La croissance est une condition nécessaire mais pas suffisante du développement.`]},
 {h: "Coûts de la croissance", pts: [
  r`Socio-économiques : chômage technologique, inégalités, urbanisation.`,
  r`Environnementaux : pollution, réchauffement, épuisement des ressources.`]},
 {h: "Développement durable", pts: [
  r`Trois piliers : efficacité économique, équité sociale, préservation de l'environnement.`,
  r`Moyens : énergies renouvelables, économie circulaire, normes, fiscalité écologique, agriculture biologique.`]}
],
astuces: [
 r`Question d'argumentation: introduction (définitions) + 2 ou 3 idées مع أمثلة من le document + conclusion.`,
 r`استعمل les chiffres متاع le document في كل argument.`
],
erreurs: [r`تقول croissance = développement.`],
mindmap: {c: "Développement durable", b: [
 {t: "Développement", k: ["Qualitatif", "IDH"]},
 {t: "Coûts", k: ["Sociaux", "Environnementaux"]},
 {t: "Piliers", k: ["Économique", "Social", "Environnemental"]},
 {t: "Moyens", k: ["Renouvelables", "Économie circulaire", "Fiscalité verte"]}
]},
videos: [],
ex: [
 {n: 1, lvl: 1, t: "Définitions", e: r`Définir le développement durable et citer ses trois piliers.`, h: r`Générations futures.`,
  s: r`Développement qui répond aux besoins du présent sans compromettre la capacité des générations futures à répondre aux leurs. Piliers : économique, social, environnemental.`},
 {n: 2, lvl: 2, t: "Croissance sans développement", e: r`Un pays a un PIB par habitant élevé mais une espérance de vie faible et un fort analphabétisme. Commenter.`, h: r`IDH.`,
  s: r`La richesse produite n'a pas amélioré la santé et l'éducation : il y a croissance sans développement. L'IDH de ce pays serait faible malgré le revenu, ce qui montre que la croissance ne suffit pas.`},
 {n: 3, lvl: 3, t: "Argumentation", e: r`Montrer que l'agriculture biologique contribue au développement durable (utiliser : 50 % de pesticides en moins, rotation des cultures, fertilité des sols préservée).`, h: r`Les trois piliers.`,
  s: r`Pilier environnemental : moins de pesticides, donc moins de pollution de l'eau et des sols ; la rotation préserve la fertilité et limite l'érosion. Pilier social : santé des consommateurs et des agriculteurs. Pilier économique : produits mieux valorisés, fertilité qui maintient les rendements à long terme.`}
]
},
{
id: "eco-etat", title: "Déséquilibres et intervention de l'État", topic: "etat", figure: null, part: "Macroéconomie",
tounsi: r`l'économie تنجم تعيش **déséquilibres**: chômage، inflation، déficit. الدولة تتدخّل بـ **politique budgétaire** (dépenses publiques، impôts) و**politique monétaire** (taux d'intérêt). chômage conjoncturel ⇒ نحرّكو la demande؛ chômage structurel ⇒ formation، flexibilité، coût du travail.`,
resume: [
 {h: "Chômage", pts: [
  r`Taux de chômage $=\frac{\text{chômeurs}}{\text{population active}}\times100$.`,
  r`Conjoncturel (demande insuffisante) ; structurel (inadéquation des qualifications, rigidités).`,
  r`Coûts : baisse du pouvoir d'achat, dépenses publiques en hausse, recettes fiscales en baisse.`]},
 {h: "Inflation", pts: [
  r`Hausse générale et durable des prix ; taux d'inflation = variation de l'indice des prix.`]},
 {h: "Politiques économiques", pts: [
  r`Budgétaire de relance : hausse des dépenses publiques, baisse des impôts.`,
  r`Monétaire de relance : baisse des taux d'intérêt pour favoriser crédit, consommation et investissement.`,
  r`Structurelles : formation, réformes du marché du travail.`]}
],
astuces: [
 r`ديما اربط نوع le chômage بالـ politique المناسبة.`,
 r`Politique de relance ⇒ risque d'inflation و déficit: اذكرو في la nuance.`
],
erreurs: [r`تقسم les chômeurs على la population totale.`],
mindmap: {c: "Intervention de l'État", b: [
 {t: "Chômage", k: ["Taux", "Conjoncturel", "Structurel"]},
 {t: "Inflation", k: ["Indice des prix", "Pouvoir d'achat"]},
 {t: "Budgétaire", k: ["Dépenses publiques", "Impôts"]},
 {t: "Monétaire", k: ["Taux d'intérêt", "Crédit"]}
]},
videos: [],
ex: [
 {n: 1, lvl: 1, t: "Taux de chômage", e: r`Population active : 4,2 millions ; chômeurs : 0,672 million. Calculer le taux de chômage.`, h: r`Chômeurs / actifs.`,
  s: r`$\frac{0{,}672}{4{,}2}\times100=16\,\%$.`},
 {n: 2, lvl: 2, t: "Inflation", e: r`L'indice des prix passe de 140 à 147. Calculer le taux d'inflation. Un salaire passe de 1 000 à 1 030 D : le pouvoir d'achat augmente-t-il ?`, h: r`Comparer 5 % et 3 %.`,
  s: r`Inflation $=5\,\%$. Le salaire augmente de 3 % seulement : le pouvoir d'achat baisse (environ $\frac{1{,}03}{1{,}05}-1\approx-1{,}9\,\%$).`},
 {n: 3, lvl: 3, t: "Choisir une politique", e: r`Après une crise, les entreprises vendent moins et licencient. Quel type de chômage ? Proposer deux mesures et une limite.`, h: r`Demande insuffisante.`,
  s: r`Chômage conjoncturel. Mesures : hausse des dépenses publiques (grands travaux), baisse des taux d'intérêt. Limite : creusement du déficit public et risque d'inflation.`}
]
}
];
