// Gestion — 4e Économie et Gestion — examined in French (approvisionnement, commercial, RH, trésorerie, analyse financière, financement).
const r = String.raw;
module.exports = [
{
id: "ges-appro", title: "Approvisionnement et gestion des stocks", topic: "appro", figure: null, part: "Fonctions de l'entreprise",
tounsi: r`l'approvisionnement: نشريو الكمية الصحيحة في الوقت الصحيح بأقلّ coût. كل commande عندها **coût de passation**، والـ stock عندو **coût de possession**. modèle de **Wilson** يلقى le nombre de commandes $N^*$ اللي فيه الزوز coûts متساويين وle coût global الأصغر.`,
resume: [
 {h: "Coûts", pts: [
  r`Coût de passation $=N\times f$ ($f$ : coût d'une commande).`,
  r`Coût de possession $=\frac{C}{2N}\times t$ ($C$ : valeur des achats annuels, $t$ : taux de possession).`,
  r`Coût global = passation + possession.`]},
 {h: "Modèle de Wilson", pts: [
  r`$N^*=\sqrt{\frac{C\cdot t}{2f}}$ ; quantité optimale $q^*=\frac{Q_{annuelle}}{N^*}$.`,
  r`À l'optimum, coût de passation = coût de possession.`]},
 {h: "Stocks", pts: [
  r`Stock de sécurité, stock d'alerte = consommation pendant le délai de livraison + stock de sécurité.`,
  r`Comparer les offres des fournisseurs : remises, quantités gratuites → coût d'achat moyen unitaire et coût global.`]}
],
astuces: [
 r`$N^*$ مش entier؟ قارن le coût global للعددين الصحاح القريبين.`,
 r`Offre fournisseur: احسب coût d'achat + passation + possession لكل offre، وخوذ الأصغر.`
],
erreurs: [r`تنسى تقسم على 2 في le stock moyen.`],
mindmap: {c: "Approvisionnement", b: [
 {t: "Coûts", k: ["Passation N·f", "Possession (C/2N)·t"]},
 {t: "Wilson", k: ["N* = √(Ct/2f)", "q*", "Coûts égaux"]},
 {t: "Stocks", k: ["Sécurité", "Alerte"]},
 {t: "Fournisseurs", k: ["Remises", "Quantités gratuites"]}
]},
videos: [],
ex: [
 {n: 1, lvl: 1, t: "Wilson", e: r`Achats annuels $C=80\,000$ D, coût de passation 40 D par commande, taux de possession 10 %. Calculer $N^*$ et le coût global.`, h: r`$\sqrt{\frac{8\,000}{80}}$.`,
  s: r`$N^*=\sqrt{\frac{80\,000\times0{,}1}{80}}=10$ commandes. Passation $=400$ D ; possession $=\frac{80\,000}{20}\times0{,}1=400$ D ; coût global $=800$ D.`},
 {n: 2, lvl: 2, t: "Quantité optimale", e: r`Le produit coûte 8 D l'unité (même $C$). Calculer $q^*$ et la périodicité des commandes (année de 360 jours).`, h: r`Quantité annuelle = 10 000.`,
  s: r`Quantité annuelle $=10\,000$ unités ; $q^*=1\,000$ unités ; une commande tous les 36 jours.`},
 {n: 3, lvl: 2, t: "Stock d'alerte", e: r`Consommation : 50 unités/jour, délai de livraison 6 jours, stock de sécurité 100 unités. Calculer le stock d'alerte.`, h: r`Consommation pendant le délai + sécurité.`,
  s: r`$50\times6+100=400$ unités.`},
 {n: 4, lvl: 3, t: "Remise fournisseur", e: r`Avec les données de l'exercice 1, le fournisseur propose 2 % de remise pour 4 commandes par an seulement. Coût global de l'offre (achats compris) et décision.`, h: r`Achats 78 400 D.`,
  s: r`Sans remise : $80\,000+800=80\,800$ D.
Avec remise : achats $78\,400$ ; passation $160$ ; possession $\frac{78\,400}{8}\times0{,}1=980$ ; total $79\,540$ D. L'offre est avantageuse (économie de 1 260 D).`}
]
},
{
id: "ges-commercial", title: "Politique commerciale et seuil de rentabilité", topic: "commercial", figure: null, part: "Fonctions de l'entreprise",
tounsi: r`باش تختار بين جوز politiques commerciales (publicité ولا baisse des prix)، تحسب le **résultat** بالـ tableau de résultat différentiel: CA − charges variables = **marge sur coût variable**، ومنها تنقّص les charges fixes. le **seuil de rentabilité** هو le CA اللي فيه الربح صفر.`,
resume: [
 {h: "Résultat différentiel", pts: [
  r`$MCV=CA-CV$ ; taux de MCV $=\frac{MCV}{CA}$.`,
  r`Résultat $=MCV-CF$.`]},
 {h: "Seuil de rentabilité", pts: [
  r`$SR=\frac{CF}{\text{taux de MCV}}$ ; point mort (en jours) $=\frac{SR}{CA}\times360$.`,
  r`Marge de sécurité $=CA-SR$ ; indice de sécurité $=\frac{CA-SR}{CA}$.`]},
 {h: "Marketing", pts: [
  r`Mix marketing : produit, prix, distribution, communication.`,
  r`Indicateurs : part de marché, évolution du CA, taux de marque.`]}
],
astuces: [
 r`Baisse des prix: CA الجديد $=P(1-b)\times Q(1+h)$، و les CV تتبدّل مع الكمية برك.`,
 r`Publicité: زيد le coût de la campagne للـ charges fixes.`
],
erreurs: [r`تنقّص les charges fixes قبل ما تحسب la MCV.`],
mindmap: {c: "Politique commerciale", b: [
 {t: "MCV", k: ["CA − CV", "Taux de MCV"]},
 {t: "Résultat", k: ["MCV − CF"]},
 {t: "Seuil", k: ["SR = CF / taux", "Point mort", "Marge de sécurité"]},
 {t: "Mix", k: ["Produit", "Prix", "Distribution", "Communication"]}
]},
videos: [],
ex: [
 {n: 1, lvl: 1, t: "Seuil de rentabilité", e: r`$CA=500\,000$ D, $CV=300\,000$ D, $CF=120\,000$ D. Calculer la MCV, le résultat, le SR et le point mort.`, h: r`Taux de MCV = 40 %.`,
  s: r`$MCV=200\,000$ D ; résultat $=80\,000$ D ; $SR=\frac{120\,000}{0{,}4}=300\,000$ D ; point mort $=\frac{300\,000}{500\,000}\times360=216$ jours.`},
 {n: 2, lvl: 2, t: "Marge de sécurité", e: r`Même entreprise : marge et indice de sécurité. Interpréter.`, h: r`$CA-SR$.`,
  s: r`Marge de sécurité $=200\,000$ D, indice $=40\,\%$ : le CA peut baisser de 40 % avant que l'entreprise ne fasse des pertes.`},
 {n: 3, lvl: 3, t: "Choisir une politique", e: r`Même entreprise. A : campagne publicitaire de 30 000 D, CA +15 %. B : prix −5 % et quantités +10 %. Quelle alternative choisir ?`, h: r`Dans B, les CV augmentent de 10 %.`,
  s: r`A : $CA=575\,000$, $CV=345\,000$, $MCV=230\,000$, $CF=150\,000$, résultat $=80\,000$ D.
B : $CA=500\,000\times0{,}95\times1{,}1=522\,500$, $CV=330\,000$, $MCV=192\,500$, résultat $=72\,500$ D.
A rapporte plus : on choisit la campagne publicitaire.`}
]
},
{
id: "ges-rh", title: "Gestion des ressources humaines", topic: "rh", figure: null, part: "Fonctions de l'entreprise",
tounsi: r`la fonction RH: **recrutement**، **formation**، **rémunération**، و évaluation. في الباك تجي calculs: coût d'un plan de formation (مع ristourne de l'État)، salaire brut و net، coût du recrutement، و indicateurs (taux d'absentéisme، turnover).`,
resume: [
 {h: "Recrutement et formation", pts: [
  r`Étapes du recrutement : définition du poste, recherche, sélection, intégration.`,
  r`Coût de la formation : formateurs, hébergement, salaires pendant la formation ; ristourne de la TFP (taux donné, par exemple 40 %).`]},
 {h: "Rémunération", pts: [
  r`Salaire brut = salaire de base + heures supplémentaires + primes.`,
  r`Salaire net = brut − retenues (CNSS salariale, impôt), aux taux donnés par l'énoncé.`]},
 {h: "Indicateurs", pts: [
  r`Taux d'absentéisme $=\frac{\text{heures d'absence}}{\text{heures théoriques}}\times100$.`,
  r`Turnover $=\frac{\text{départs}}{\text{effectif moyen}}\times100$.`]}
],
astuces: [
 r`Plan de formation: اعمل tableau (cabinet A / cabinet B) بالسطور: théorie، pratique، hébergement، total.`,
 r`استعمل ديما les taux اللي في l'énoncé، ما تحفظش chiffres من راسك.`
],
erreurs: [r`تحسب la ristourne على مبلغ غالط (اقرا l'énoncé: على أي partie).`],
mindmap: {c: "Ressources humaines", b: [
 {t: "Recrutement", k: ["Poste", "Sélection", "Intégration"]},
 {t: "Formation", k: ["Coût du plan", "Ristourne TFP"]},
 {t: "Rémunération", k: ["Brut", "Retenues", "Net"]},
 {t: "Indicateurs", k: ["Absentéisme", "Turnover"]}
]},
videos: [],
ex: [
 {n: 1, lvl: 1, t: "Salaire brut", e: r`Salaire de base 1 200 D, 10 heures supplémentaires à 9 D, prime de rendement 150 D. Salaire brut ?`, h: r`Somme.`,
  s: r`$1\,200+90+150=1\,440$ D.`},
 {n: 2, lvl: 2, t: "Plan de formation", e: r`Cabinet A : 450 D par technicien et 300 D par ouvrier. Cabinet B : forfait 5 400 D. On forme 6 techniciens et 12 ouvriers. Quel cabinet choisir ? Coût réel après ristourne de 40 % ?`, h: r`A : $6\times450+12\times300$.`,
  s: r`A : $2\,700+3\,600=6\,300$ D ; B : 5 400 D. On choisit B. Coût réel : $5\,400\times0{,}6=3\,240$ D.`},
 {n: 3, lvl: 2, t: "Absentéisme", e: r`40 salariés, 160 heures théoriques par mois chacun, 320 heures d'absence. Taux d'absentéisme ?`, h: r`6 400 heures théoriques.`,
  s: r`$\frac{320}{6\,400}\times100=5\,\%$.`}
]
},
{
id: "ges-treso", title: "Budget de trésorerie et financement à court terme", topic: "tresorerie", figure: null, part: "Gestion financière",
tounsi: r`le **budget de trésorerie** يبيّن كل شهر les **encaissements** (ventes TTC حسب délais de règlement) و les **décaissements**، باش نعرفو la trésorerie finale. إذا تطلع négative، نختارو financement à court terme: **escompte d'effets** ولا **découvert bancaire**، ونقارنو le coût.`,
resume: [
 {h: "Budgets", pts: [
  r`Budget des encaissements : ventes TTC réparties selon les conditions (comptant, 30 jours, 60 jours), escompte de règlement éventuel.`,
  r`Budget des décaissements : achats TTC, salaires, charges, TVA à payer, remboursements.`,
  r`Trésorerie finale = trésorerie initiale + encaissements − décaissements.`]},
 {h: "Financement à court terme", pts: [
  r`Découvert : coût $=$ montant $\times$ taux $\times\frac{\text{jours}}{360}$.`,
  r`Escompte d'effets : agios $=$ valeur nominale $\times$ taux $\times\frac{\text{jours}}{360}$ + commissions.`]}
],
astuces: [
 r`Ventes TTC $=$ HT $\times1{,}19$ (taux TVA معطى في l'énoncé).`,
 r`حطّ tableau بالأشهر: يسهّل الحساب وما يضيّعش points.`
],
erreurs: [r`تحط les ventes HT في budget des encaissements.`],
mindmap: {c: "Trésorerie", b: [
 {t: "Encaissements", k: ["Ventes TTC", "Délais de règlement"]},
 {t: "Décaissements", k: ["Achats", "Salaires", "TVA"]},
 {t: "Trésorerie", k: ["Initiale + E − D"]},
 {t: "Court terme", k: ["Découvert", "Escompte d'effets"]}
]},
videos: [],
ex: [
 {n: 1, lvl: 1, t: "Encaissements", e: r`Ventes TTC : janvier 60 000 D, février 80 000 D. Conditions : 40 % au comptant, 60 % à 30 jours. Encaissements de février ?`, h: r`60 % de janvier + 40 % de février.`,
  s: r`$0{,}6\times60\,000+0{,}4\times80\,000=36\,000+32\,000=68\,000$ D.`},
 {n: 2, lvl: 2, t: "Trésorerie finale", e: r`Trésorerie initiale 20 000 D. Mars : encaissements 70 000 D, décaissements 98 000 D. Trésorerie finale et conséquence ?`, h: r`$20+70-98$.`,
  s: r`$20\,000+70\,000-98\,000=-8\,000$ D : besoin de financement à court terme de 8 000 D en mars.`},
 {n: 3, lvl: 3, t: "Découvert ou escompte", e: r`Pour couvrir 8 000 D pendant 30 jours : découvert à 12 % l'an, ou escompte d'un effet de 8 000 D à 10 % l'an + commission 20 D. Comparer.`, h: r`Année de 360 jours.`,
  s: r`Découvert : $8\,000\times0{,}12\times\frac{30}{360}=80$ D.
Escompte : $8\,000\times0{,}10\times\frac{30}{360}+20\approx66{,}67+20=86{,}67$ D.
Le découvert est moins coûteux.`}
]
},
{
id: "ges-bilan", title: "Analyse financière : bilan fonctionnel, FDR, BFR", topic: "analyse", figure: null, part: "Gestion financière",
tounsi: r`le **bilan fonctionnel** يرتّب: emplois stables / ressources stables، و actif / passif circulant. **FDR** = ressources stables − emplois stables؛ **BFR** = besoins d'exploitation − dettes d'exploitation؛ **trésorerie nette** = FDR − BFR. TN positive ⇒ équilibre financier.`,
resume: [
 {h: "Grandeurs", pts: [
  r`$FDR=$ ressources stables $-$ emplois stables.`,
  r`$BFR=$ (stocks + créances d'exploitation) $-$ dettes d'exploitation.`,
  r`$TN=FDR-BFR=$ trésorerie actif $-$ trésorerie passif.`]},
 {h: "Interprétation", pts: [
  r`FDR > 0 : les ressources stables financent les emplois stables et une partie du BFR.`,
  r`BFR en hausse : stocks plus élevés, clients payant plus tard, fournisseurs payés plus tôt.`,
  r`Améliorer : réduire les stocks, raccourcir les délais clients, négocier les délais fournisseurs, augmenter les capitaux.`]}
],
astuces: [
 r`ثبّت $TN$ بالطريقتين: FDR − BFR و trésorerie actif − passif.`,
 r`Tableau de variation du FDR: ressources durables − emplois durables متاع l'année.`
],
erreurs: [r`تحط les concours bancaires courants في les dettes d'exploitation (هوما trésorerie passif).`],
mindmap: {c: "Analyse financière", b: [
 {t: "Bilan fonctionnel", k: ["Stables", "Circulants", "Trésorerie"]},
 {t: "FDR", k: ["Ressources − emplois stables"]},
 {t: "BFR", k: ["Stocks + créances − dettes"]},
 {t: "TN", k: ["FDR − BFR", "Équilibre"]}
]},
videos: [],
ex: [
 {n: 1, lvl: 1, t: "FDR, BFR, TN", e: r`Ressources stables 500 000 D ; emplois stables 420 000 D ; stocks 90 000 ; créances clients 60 000 ; dettes fournisseurs 90 000. Calculer FDR, BFR, TN.`, h: r`$TN=FDR-BFR$.`,
  s: r`$FDR=80\,000$ ; $BFR=150\,000-90\,000=60\,000$ ; $TN=20\,000$ D : équilibre financier.`},
 {n: 2, lvl: 2, t: "Hausse du BFR", e: r`L'année suivante, les clients paient à 60 jours au lieu de 30 : créances 120 000 D (le reste inchangé). Nouvelle TN ? Proposer deux solutions.`, h: r`BFR + 60 000.`,
  s: r`$BFR=120\,000$, $TN=80\,000-120\,000=-40\,000$ D : déséquilibre. Solutions : raccourcir les délais clients (escompte pour paiement rapide), négocier des délais fournisseurs plus longs, ou augmenter les ressources stables.`},
 {n: 3, lvl: 3, t: "Vérification", e: r`Trésorerie actif 35 000 D, concours bancaires 15 000 D. Vérifier la TN de l'exercice 1.`, h: r`Actif − passif.`,
  s: r`$35\,000-15\,000=20\,000$ D ✓.`}
]
},
{
id: "ges-financ", title: "Investissement et financement par emprunt", topic: "financement", figure: null, part: "Gestion financière",
tounsi: r`باش تختار investissement: تحسب la **VAN** (flux actualisés − investissement). باش تختار emprunt: **amortissements constants** ولا **annuités constantes**، تعمل tableau d'amortissement وتقارن les décaissements actualisés (مع économie d'impôt على les intérêts).`,
resume: [
 {h: "Actualisation", pts: [
  r`Valeur actuelle : $V_0=\frac{F_n}{(1+i)^n}$ ; suite de flux constants : $a\frac{1-(1+i)^{-n}}{i}$.`,
  r`VAN $=\sum\frac{CAF_k}{(1+i)^k}-I_0$ ; projet rentable si VAN > 0.`]},
 {h: "Emprunt", pts: [
  r`Amortissements constants : $A=\frac{E}{n}$ ; intérêts $=$ capital restant dû $\times i$ ; annuité $=A+$ intérêts (décroissante).`,
  r`Annuités constantes : $a=E\frac{i}{1-(1+i)^{-n}}$ ; amortissement $=a-$ intérêts.`,
  r`Coût réel : intérêts diminués de l'économie d'impôt.`]}
],
astuces: [
 r`Tableau d'amortissement: capital début، intérêts، amortissement، annuité، capital fin. آخر capital fin لازم 0.`,
 r`$\frac{1-(1+i)^{-n}}{i}$ احسبها مرّة وحدة وعاود استعملها.`
],
erreurs: [r`تحسب les intérêts على le capital initial كل عام.`],
mindmap: {c: "Investissement et emprunt", b: [
 {t: "Actualisation", k: ["V₀ = Fn/(1+i)ⁿ", "Flux constants"]},
 {t: "VAN", k: ["Σ CAF actualisées − I₀", "VAN > 0"]},
 {t: "Amort. constants", k: ["A = E/n", "Annuité décroissante"]},
 {t: "Annuités constantes", k: ["a = E·i/(1−(1+i)^−n)"]}
]},
videos: [],
ex: [
 {n: 1, lvl: 1, t: "Amortissements constants", e: r`Emprunt 100 000 D sur 5 ans à 10 %, amortissements constants. Première et deuxième annuités ?`, h: r`$A=20\,000$.`,
  s: r`Année 1 : intérêts 10 000, annuité 30 000 D. Année 2 : capital 80 000, intérêts 8 000, annuité 28 000 D.`},
 {n: 2, lvl: 2, t: "Annuités constantes", e: r`Même emprunt en annuités constantes. Calculer $a$ et le premier amortissement.`, h: r`$1{,}1^{-5}\approx0{,}6209$.`,
  s: r`$a=100\,000\times\frac{0{,}1}{1-0{,}6209}\approx26\,380$ D. Intérêts 1 : 10 000 ; amortissement 1 $\approx16\,380$ D.`},
 {n: 3, lvl: 3, t: "VAN", e: r`Investissement 100 000 D, CAF de 30 000 D par an pendant 5 ans, taux 10 %. Calculer la VAN et conclure.`, h: r`$\frac{1-1{,}1^{-5}}{0{,}1}\approx3{,}7908$.`,
  s: r`VAN $=30\,000\times3{,}7908-100\,000\approx13\,724$ D $>0$ : projet rentable.`}
]
}
];
