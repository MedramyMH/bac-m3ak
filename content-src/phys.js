// Sciences physiques — section Sciences expérimentales (chimie + physique).
const r = String.raw;
module.exports = [
{
id: "cinetique", title: "Cinétique chimique", topic: "cinetique", figure: "kinetics", part: "Chimie",
tounsi: r`la cinétique تدرس **السرعة** متاع réaction chimique. نستعملو tableau d'avancement، courbe $x=f(t)$، والسرعة هي la pente متاع la tangente. السرعة تنقص مع الوقت لأن les réactifs يقلّو. جات في باك 2024 (5 points).`,
resume: [
 {h: "Avancement", pts: [
  r`Tableau d'avancement : état initial, en cours ($x$), final ($x_f$). Réactif limitant : celui qui donne le plus petit $x_{max}$.`,
  r`Taux d'avancement final : $\tau_f=\frac{x_f}{x_{max}}$ ; réaction totale si $\tau_f=1$.`]},
 {h: "Vitesse de réaction", pts: [
  r`Vitesse : $v(t)=\frac{dx}{dt}$ ; vitesse volumique : $v_v=\frac1V\frac{dx}{dt}$, pente de la tangente à $x(t)$.`,
  r`Vitesse moyenne entre $t_1$ et $t_2$ : $\frac{x_2-x_1}{t_2-t_1}$.`,
  r`La vitesse diminue au cours du temps (les concentrations des réactifs diminuent).`,
  r`**Temps de demi-réaction** $t_{1/2}$ : date où $x=\frac{x_f}2$.`]},
 {h: "Facteurs cinétiques", pts: [
  r`La vitesse augmente avec la **concentration** des réactifs et la **température**.`,
  r`Un **catalyseur** accélère la réaction sans changer l'état final ; il est retrouvé à la fin.`]}
],
astuces: [
 r`Réactif limitant: احسب $x_{max}$ من كل réactif (قسّم على le coefficient) وخوذ الأصغر.`,
 r`Vitesse من courbe: ارسم la tangente بالـ règle وخوذ deux points بعاد عن بعضهم باش تحسب la pente.`,
 r`$t_{1/2}$: اقرا $x_f/2$ على l'axe وانزل للـ temps.`,
 r`Catalyseur ما يبدّلش $x_f$: يبدّل غير السرعة.`
],
erreurs: [r`تنسى تقسم على $V$ في la vitesse volumique.`, r`تقول catalyseur يزيد $x_f$.`],
mindmap: {c: "Cinétique chimique", b: [
 {t: "Avancement", k: ["Tableau", "x max, réactif limitant", "τf = xf / xmax"]},
 {t: "Vitesse", k: ["v = dx/dt", "Pente de la tangente", "Diminue avec t"]},
 {t: "t½", k: ["x = xf / 2", "Lecture graphique"]},
 {t: "Facteurs", k: ["Concentration", "Température", "Catalyseur"]}
]},
videos: [],
ex: [
 {n: 1, lvl: 1, t: "Réactif limitant", e: r`$H_2O_2+2I^-+2H_3O^+\to I_2+4H_2O$, avec $n_0(H_2O_2)=2$ mmol, $n_0(I^-)=5$ mmol, $H_3O^+$ en excès. Déterminer $x_{max}$ et le réactif limitant.`,
  h: r`$x_{max}$ لكل réactif.`,
  s: r`$H_2O_2$ : $2-x=0\Rightarrow x=2$ mmol ; $I^-$ : $5-2x=0\Rightarrow x=2{,}5$ mmol. $x_{max}=2$ mmol, réactif limitant $H_2O_2$.`},
 {n: 2, lvl: 2, t: "Vitesse et demi-réaction", e: r`L'avancement suit $x(t)=2\left(1-e^{-t/10}\right)$ (mmol, $t$ en min), volume $V=0{,}1$ L.
1) $x_f$ ? 2) Calculer $t_{1/2}$. 3) Calculer la vitesse volumique à $t=0$.`,
  h: r`$x(t_{1/2})=1$.`,
  s: r`1) $x_f=2$ mmol.
2) $1-e^{-t/10}=\frac12\iff t_{1/2}=10\ln2\approx6{,}9$ min.
3) $\frac{dx}{dt}(0)=\frac{2}{10}=0{,}2$ mmol/min ; $v_v(0)=\frac{0{,}2}{0{,}1}=2$ mmol·L⁻¹·min⁻¹.`},
 {n: 3, lvl: 2, t: "Facteurs cinétiques", e: r`On refait la même expérience à une température plus élevée. Comment évoluent $t_{1/2}$ et $x_f$ ? Même question si on ajoute un catalyseur.`,
  h: r`السرعة تزيد، $x_f$ يبقى.`,
  s: r`Température plus élevée : réaction plus rapide, $t_{1/2}$ diminue, $x_f$ inchangé.
Catalyseur : même conclusion, $t_{1/2}$ diminue, $x_f$ inchangé.`},
 {n: 4, lvl: 3, t: "Vitesse moyenne", e: r`On mesure $x=0{,}8$ mmol à $t=4$ min et $x=1{,}4$ mmol à $t=10$ min. Calculer la vitesse moyenne entre ces dates. Pourquoi est-elle plus petite que la vitesse initiale ?`,
  h: r`$\frac{\Delta x}{\Delta t}$.`,
  s: r`$v_{moy}=\frac{1{,}4-0{,}8}{10-4}=0{,}1$ mmol/min. Les réactifs sont consommés, leur concentration diminue, donc la vitesse diminue au cours du temps.`}
]
},
{
id: "equilibre", title: "Équilibre chimique et estérification", topic: "equilibre", figure: null, part: "Chimie",
tounsi: r`برشا réactions ما يكمّلوش للآخر: يوصلو لـ **équilibre dynamique** وين la réaction directe و l'inverse يمشيو بنفس السرعة. $K$ ما تتبدّلش إلا بالـ température. l'estérification (acide + alcool ⇌ ester + eau) هي المثال الكلاسيكي: lente، limitée، و $K=4$. جات في باك 2025.`,
resume: [
 {h: "Réaction limitée", pts: [
  r`$\tau_f=\frac{x_f}{x_{max}}<1$ : l'état final est un équilibre dynamique.`,
  r`Pour $aA+bB\rightleftharpoons cC+dD$ : $\pi=\frac{[C]^c[D]^d}{[A]^a[B]^b}$ et à l'équilibre $\pi_{eq}=K$ (ne dépend que de la température).`]},
 {h: "Sens d'évolution et modération", pts: [
  r`$\pi<K$ : évolution dans le sens direct ; $\pi>K$ : sens inverse ; $\pi=K$ : équilibre.`,
  r`**Loi de modération** : ajouter un réactif (ou retirer un produit) déplace l'équilibre dans le sens direct.`]},
 {h: "Estérification et hydrolyse", pts: [
  r`$RCOOH+R'OH\rightleftharpoons RCOOR'+H_2O$ : lente, limitée, athermique.`,
  r`Alcool primaire : $K=4$, $\tau_f=\frac23$ pour un mélange équimolaire.`,
  r`On accélère avec $H_2SO_4$ (catalyseur) et la chaleur ; on améliore le rendement avec un excès de réactif ou en éliminant l'eau/l'ester.`]}
],
astuces: [
 r`Mélange équimolaire avec $K=4$: $\frac{x^2}{(n-x)^2}=4\Rightarrow\frac{x}{n-x}=2$ ⇒ $x=\frac{2n}3$. حفظها.`,
 r`Sens d'évolution: احسب $\pi$ initial وقارنو مع $K$. ما تنساش: l'eau هنا عندها concentration (موش solvant).`,
 r`Dosage de l'acide restant par la soude: $n_{acide}=C_bV_{bE}$ ⇒ $x=n_0-n_{acide}$.`
],
erreurs: [r`تقول température تبدّل τf في estérification (athermique: ما تبدّلش $K$).`, r`تخلّط catalyseur (vitesse) مع excès de réactif (rendement).`],
mindmap: {c: "Équilibre chimique", b: [
 {t: "Limitée", k: ["τf < 1", "Équilibre dynamique"]},
 {t: "Constante K", k: ["π = produits / réactifs", "π = K à l'équilibre", "Dépend de T"]},
 {t: "Évolution", k: ["π < K : sens direct", "π > K : sens inverse", "Modération"]},
 {t: "Estérification", k: ["Lente, limitée, athermique", "K = 4, τf = 2/3", "Excès ⇒ meilleur rendement"]}
]},
videos: [],
ex: [
 {n: 1, lvl: 1, t: "Caractères de l'estérification", e: r`Citer les trois caractères de l'estérification et le rôle de l'acide sulfurique.`,
  h: r`lente، limitée، athermique.`,
  s: r`Lente, limitée, athermique. $H_2SO_4$ joue le rôle de catalyseur : il accélère la réaction sans modifier l'état final.`},
 {n: 2, lvl: 1, t: "Mélange équimolaire", e: r`On mélange 1 mol d'acide éthanoïque et 1 mol d'éthanol ($K=4$). Calculer $x_f$ et $\tau_f$.`,
  h: r`$\frac{x^2}{(1-x)^2}=4$.`,
  s: r`$\frac{x}{1-x}=2\Rightarrow x_f=\frac23$ mol, $\tau_f=\frac23\approx0{,}67$.`},
 {n: 3, lvl: 2, t: "Excès d'alcool", e: r`On mélange 1 mol d'acide et 2 mol d'alcool ($K=4$). Calculer $x_f$ et comparer $\tau_f$ au cas équimolaire.`,
  h: r`$x^2=4(1-x)(2-x)$.`,
  s: r`$x^2=4(2-3x+x^2)\iff3x^2-12x+8=0\iff x=\frac{12-\sqrt{48}}6\approx0{,}845$ mol (l'autre racine dépasse 1).
$\tau_f\approx0{,}845>0{,}67$ : l'excès d'alcool améliore le rendement (loi de modération).`},
 {n: 4, lvl: 2, t: "Sens d'évolution", e: r`Un mélange contient 1 mol d'acide, 1 mol d'alcool, 1 mol d'ester et 1 mol d'eau ($K=4$). Dans quel sens évolue-t-il ?`,
  h: r`احسب $\pi$.`,
  s: r`$\pi_i=\frac{1\times1}{1\times1}=1<K=4$ : évolution dans le **sens direct** (estérification).`}
]
},
{
id: "acidebase", title: "Acides, bases et dosages", topic: "acidebase", figure: "titration", part: "Chimie",
tounsi: r`pH يقيس l'acidité: $\mathrm{pH}=-\log[H_3O^+]$. Acide fort يتفكّك كامل، acide faible جزء برك (عندو $pK_a$). Dosage: نزيدو la base بالشويّة وتقرا la courbe pH: le point d'équivalence بالـ méthode des tangentes، و في la demi-équivalence $\mathrm{pH}=pK_a$. جات في باك 2025 و 2026.`,
resume: [
 {h: "pH et couples", pts: [
  r`$\mathrm{pH}=-\log[H_3O^+]$ ; à 25 °C, $K_e=[H_3O^+][OH^-]=10^{-14}$.`,
  r`Couple $AH/A^-$ : $K_a=\frac{[H_3O^+][A^-]}{[AH]}$, $pK_a=-\log K_a$ ; $\mathrm{pH}=pK_a+\log\frac{[A^-]}{[AH]}$.`,
  r`Plus $pK_a$ est petit, plus l'acide est fort.`]},
 {h: "Calculs de pH", pts: [
  r`Acide fort : $\mathrm{pH}=-\log C$. Base forte : $\mathrm{pH}=14+\log C$.`,
  r`Acide faible (faiblement ionisé) : $\mathrm{pH}=\frac12(pK_a-\log C)$.`]},
 {h: "Dosage acide-base", pts: [
  r`À l'équivalence : $C_aV_a=C_bV_{bE}$. Point $E$ par la méthode des tangentes parallèles.`,
  r`Acide fort / base forte : $\mathrm{pH}_E=7$. Acide faible / base forte : $\mathrm{pH}_E>7$.`,
  r`À la demi-équivalence ($V_b=\frac{V_{bE}}2$) : $\mathrm{pH}=pK_a$.`,
  r`Indicateur coloré : sa zone de virage doit contenir $\mathrm{pH}_E$.`]}
],
astuces: [
 r`pH à l'équivalence يقلّك نوع l'acide: $7$ ⇒ fort، $>7$ ⇒ faible.`,
 r`$pK_a$ من courbe: اقرا $V_{bE}$، قسّم على 2، واقرا pH.`,
 r`"Aspirine 500" معناها 500 mg متاع acide في كل comprimé: $m=n\times M$.`,
 r`Dilution: $C_1V_1=C_2V_2$ (عدد les moles ما يتبدّلش).`
],
erreurs: [r`تحسب pH متاع acide faible بـ $-\log C$.`, r`تنسى تحوّل les mL لـ L.`],
mindmap: {c: "Acides et bases", b: [
 {t: "pH", k: ["pH = −log[H₃O⁺]", "Ke = 10⁻¹⁴"]},
 {t: "Couples", k: ["Ka, pKa", "pH = pKa + log([A⁻]/[AH])"]},
 {t: "Calculs", k: ["Fort : −log C", "Faible : ½(pKa − log C)", "Base forte : 14 + log C"]},
 {t: "Dosage", k: ["CaVa = CbVbE", "Tangentes", "½ équivalence : pH = pKa", "Indicateur coloré"]}
]},
videos: [],
ex: [
 {n: 1, lvl: 1, t: "pH de solutions fortes", e: r`Calculer le pH d'une solution d'acide chlorhydrique à $10^{-2}$ mol/L et d'une solution de soude à $10^{-3}$ mol/L.`,
  h: r`Fort: $-\log C$ و$14+\log C$.`,
  s: r`HCl : $\mathrm{pH}=2$. NaOH : $\mathrm{pH}=14-3=11$.`},
 {n: 2, lvl: 1, t: "Acide faible", e: r`Acide éthanoïque $C=0{,}1$ mol/L, $pK_a=4{,}8$. Calculer le pH.`,
  h: r`$\frac12(pK_a-\log C)$.`,
  s: r`$\mathrm{pH}=\frac12(4{,}8+1)=2{,}9$.`},
 {n: 3, lvl: 2, t: "Dosage", e: r`On dose $V_a=20$ mL d'un acide faible par la soude $C_b=0{,}1$ mol/L ; $V_{bE}=10$ mL et $\mathrm{pH}=4{,}8$ pour $V_b=5$ mL.
1) Calculer $C_a$. 2) Donner le $pK_a$.`,
  h: r`$5$ mL هي la demi-équivalence.`,
  s: r`1) $C_a=\frac{C_bV_{bE}}{V_a}=\frac{0{,}1\times10}{20}=0{,}05$ mol/L.
2) À la demi-équivalence, $\mathrm{pH}=pK_a=4{,}8$.`},
 {n: 4, lvl: 3, t: "Choix de l'indicateur", e: r`Le pH à l'équivalence d'un dosage vaut 8,4. Choisir entre : hélianthine (3,1–4,4), BBT (6,0–7,6), phénolphtaléine (8,2–10). Justifier.`,
  h: r`la zone لازم فيها 8,4.`,
  s: r`La phénolphtaléine, car sa zone de virage (8,2–10) contient $\mathrm{pH}_E=8{,}4$. Ce $\mathrm{pH}_E>7$ montre que l'acide dosé est faible.`}
]
},
{
id: "piles", title: "Piles électrochimiques", topic: "piles", figure: null, part: "Chimie",
tounsi: r`la pile تحوّل énergie chimique لـ énergie électrique بـ réaction d'oxydoréduction spontanée. Oxydation في l'anode (pôle −)، réduction في la cathode (pôle +). la fém تتحسب بـ $E=E^0-\frac{0{,}06}{n}\log\pi$. جات في باك 2025 و 2026 (4,5 points كل مرّة).`,
resume: [
 {h: "Constitution", pts: [
  r`Deux demi-piles reliées par un **pont salin** (assure la neutralité électrique et ferme le circuit).`,
  r`Symbole : $M_1|M_1^{2+}\,\|\,M_2^{2+}|M_2$ ; fém $E=V_{M_2}-V_{M_1}$ (borne de droite moins borne de gauche).`]},
 {h: "Fonctionnement", pts: [
  r`Pôle $-$ : oxydation ($M_1\to M_1^{2+}+2e^-$), la masse diminue. Pôle $+$ : réduction ($M_2^{2+}+2e^-\to M_2$), dépôt de métal.`,
  r`Les électrons circulent dans le circuit extérieur du pôle $-$ vers le pôle $+$.`]},
 {h: "Loi de Nernst (25 °C)", pts: [
  r`Pour $M_1+M_2^{2+}\to M_1^{2+}+M_2$ : $E=E^0-0{,}03\log\frac{[M_1^{2+}]}{[M_2^{2+}]}$ (car $n=2$).`,
  r`$E^0=E^0(M_2^{2+}/M_2)-E^0(M_1^{2+}/M_1)$ ; $E>0$ : réaction spontanée dans le sens direct.`,
  r`Pile usée : $E=0$, $\pi=K$ avec $\log K=\frac{2E^0}{0{,}06}$.`,
  r`Quantité d'électricité : $Q=n(e^-)\times F$, $F=96\,500$ C/mol.`]}
],
astuces: [
 r`$E>0$ ⇒ la borne de droite هي le pôle +. $E<0$ ⇒ العكس.`,
 r`باش تقلب la polarité: بدّل les concentrations (dilution) حتى $\pi>K$.`,
 r`Masse déposée: $n(e^-)=\frac QF$، $n(M)=\frac{n(e^-)}2$، $m=nM$.`
],
erreurs: [r`تحط l'oxydation في le pôle +.`, r`تنسى le facteur 2 (deux électrons).`],
mindmap: {c: "Piles", b: [
 {t: "Constitution", k: ["Deux demi-piles", "Pont salin", "Symbole M₁|M₁²⁺||M₂²⁺|M₂"]},
 {t: "Électrodes", k: ["Pôle − : oxydation", "Pôle + : réduction", "e⁻ : − vers +"]},
 {t: "fém", k: ["E = E° − 0,03 log π", "E > 0 : sens direct", "Pile usée : E = 0"]},
 {t: "Bilan", k: ["Q = n(e⁻)·F", "Masse déposée"]}
]},
videos: [],
ex: [
 {n: 1, lvl: 1, t: "Pile Daniell", e: r`Pile $Zn|Zn^{2+}(1\text{ M})\,\|\,Cu^{2+}(1\text{ M})|Cu$, $E^0(Zn^{2+}/Zn)=-0{,}76$ V, $E^0(Cu^{2+}/Cu)=0{,}34$ V. Calculer $E^0$ et donner les pôles.`,
  h: r`$E^0=0{,}34-(-0{,}76)$.`,
  s: r`$E^0=1{,}10$ V $>0$ : le cuivre est le pôle $+$, le zinc le pôle $-$. Réaction : $Zn+Cu^{2+}\to Zn^{2+}+Cu$.`},
 {n: 2, lvl: 2, t: "Loi de Nernst", e: r`Même pile avec $[Zn^{2+}]=0{,}1$ M et $[Cu^{2+}]=1$ M. Calculer $E$.`,
  h: r`$\pi=0{,}1$.`,
  s: r`$E=1{,}10-0{,}03\log(0{,}1)=1{,}10+0{,}03=1{,}13$ V.`},
 {n: 3, lvl: 2, t: "Constante d'équilibre", e: r`Calculer $K$ pour la réaction de la pile Daniell. Conclure.`,
  h: r`$\log K=\frac{2\times1{,}10}{0{,}06}$.`,
  s: r`$\log K\approx36{,}7$, $K\approx10^{36{,}7}$ : réaction pratiquement totale.`},
 {n: 4, lvl: 3, t: "Masse déposée", e: r`La pile débite et fait passer $Q=965$ C. Calculer la masse de cuivre déposée ($M(Cu)=63{,}5$ g/mol).`,
  h: r`$n(e^-)=\frac{965}{96500}$.`,
  s: r`$n(e^-)=0{,}01$ mol, $n(Cu)=0{,}005$ mol, $m=0{,}005\times63{,}5\approx0{,}32$ g.`}
]
},
{
id: "amides", title: "Les amides", topic: "amides", figure: null, part: "Chimie",
tounsi: r`les amides عندهم le groupe fonctionnel $-CO-N<$. يجيو من acide carboxylique ولا من ses dérivés (chlorure d'acyle، anhydride) مع ammoniac ولا amine. جات كـ "document scientifique" في باك 2024: لازم تعرف تسمّي وتكتب les équations.`,
resume: [
 {h: "Structure et noms", pts: [
  r`Groupe fonctionnel amide : $-CO-N<$. Non substitué : $R-CO-NH_2$ ; N-substitué : $R-CO-NH-R'$ ; N,N-disubstitué : $R-CO-NR'R''$.`,
  r`Nom : celui de l'acide en remplaçant « acide …oïque » par « …amide » : $CH_3CONH_2$ éthanamide, $CH_3CONHCH_3$ N-méthyléthanamide.`]},
 {h: "Préparation", pts: [
  r`Chlorure d'acyle + ammoniac (ou amine) : réaction **rapide et totale** : $RCOCl+2NH_3\to RCONH_2+NH_4Cl$.`,
  r`Anhydride d'acide + ammoniac/amine : rapide et totale.`,
  r`Acide + ammoniac : sel d'ammonium $RCOO^-NH_4^+$ qui, chauffé, se déshydrate en amide (lent).`]},
 {h: "Propriétés", pts: [
  r`Hydrolyse (lente, en milieu acide ou basique, à chaud) : redonne l'acide (ou sa base conjuguée) et l'ammoniac/amine.`,
  r`Intérêt : polyamides (nylon), médicaments (paracétamol).`]}
],
astuces: [
 r`باش تسمّي: لقى la chaîne الأطول اللي فيها C متاع $-CO-$، وكي فمّا groupe على N حطّ "N-".`,
 r`Chlorure d'acyle ولا anhydride ⇒ rapide et totale. Acide ⇒ lente.`
],
erreurs: [r`تخلّط amide ($-CO-N<$) مع amine ($-N<$ بلاش C=O).`],
mindmap: {c: "Amides", b: [
 {t: "Structure", k: ["−CO−N<", "Substitués ou non"]},
 {t: "Nom", k: ["…amide", "N-alkyl…amide"]},
 {t: "Préparation", k: ["Chlorure d'acyle : totale", "Anhydride : totale", "Acide : lente"]},
 {t: "Propriétés", k: ["Hydrolyse lente", "Nylon, médicaments"]}
]},
videos: [],
ex: [
 {n: 1, lvl: 1, t: "Nommer", e: r`Nommer : $HCONH_2$ ; $CH_3CONH_2$ ; $CH_3CONHCH_3$ ; $CH_3CH_2CONH_2$.`,
  h: r`Acide correspondant.`,
  s: r`Méthanamide ; éthanamide ; N-méthyléthanamide ; propanamide.`},
 {n: 2, lvl: 1, t: "Équation de préparation", e: r`Écrire l'équation de la réaction du chlorure d'éthanoyle avec l'ammoniac.`,
  h: r`2 $NH_3$.`,
  s: r`$CH_3COCl+2NH_3\to CH_3CONH_2+NH_4Cl$ (rapide et totale).`},
 {n: 3, lvl: 2, t: "Comparer deux méthodes", e: r`Pourquoi préfère-t-on le chlorure d'acyle à l'acide pour préparer un amide ?`,
  h: r`Rapide et totale.`,
  s: r`Avec le chlorure d'acyle, la réaction est rapide et totale à froid. Avec l'acide, il faut passer par le sel d'ammonium puis chauffer : c'est lent.`}
]
},
{
id: "rc", title: "Condensateur et dipôle RC", topic: "rc", figure: "rc", part: "Physique",
tounsi: r`le condensateur يخزّن des charges: $q=Cu_C$. كي تشحنو من خلال résistance $R$، la tension ما تطلعش مرّة وحدة: تطلع exponentiellement مع constante de temps $\tau=RC$. في $t=\tau$ نوصلو لـ 63 % من $E$، و بعد $5\tau$ نقولو chargé. جات في باك 2026.`,
resume: [
 {h: "Condensateur", pts: [
  r`$q=Cu_C$ ; $i=\frac{dq}{dt}=C\frac{du_C}{dt}$ ; énergie $E_C=\frac12Cu_C^2$.`]},
 {h: "Charge (échelon de tension E)", pts: [
  r`Équation : $RC\frac{du_C}{dt}+u_C=E$.`,
  r`Solution : $u_C=E\left(1-e^{-t/\tau}\right)$, $\tau=RC$ ; $i=\frac ER e^{-t/\tau}$ ; $u_R=Ee^{-t/\tau}$.`,
  r`$u_C(\tau)=0{,}63E$ ; tangente à l'origine coupe $u_C=E$ en $t=\tau$ ; charge pratiquement complète après $5\tau$.`]},
 {h: "Décharge", pts: [
  r`$u_C=U_0e^{-t/\tau}$ ; $u_C(\tau)=0{,}37U_0$.`,
  r`Charge à courant constant $I_0$ : $q=I_0t$, $u_C=\frac{I_0}{C}t$.`]}
],
astuces: [
 r`$\tau$ من courbe: يا $0{,}63E$، يا tangente à l'origine. استعمل الزوز باش تثبّت.`,
 r`Analyse dimensionnelle: $RC$ عندو dimension temps (s).`,
 r`Générateur de courant: $u_C$ droite تطلع، الـ pente $\frac{I_0}C$.`
],
erreurs: [r`تحسب $\tau$ بـ $R/C$.`, r`تنسى تحوّل µF لـ F.`],
mindmap: {c: "Dipôle RC", b: [
 {t: "Condensateur", k: ["q = C·u", "i = C du/dt", "E = ½ C u²"]},
 {t: "Charge", k: ["RC du/dt + u = E", "u = E(1 − e^(−t/τ))", "τ = RC"]},
 {t: "Décharge", k: ["u = U₀ e^(−t/τ)", "0,37 U₀ à τ"]},
 {t: "Lecture", k: ["0,63E", "Tangente à l'origine", "5τ"]}
]},
videos: [],
ex: [
 {n: 1, lvl: 1, t: "Constante de temps", e: r`$R=1$ kΩ, $C=100$ µF, $E=6$ V. Calculer $\tau$, $u_C(\tau)$ et la durée pratique de charge.`,
  h: r`$\tau=RC$.`,
  s: r`$\tau=10^3\times10^{-4}=0{,}1$ s ; $u_C(\tau)=0{,}63\times6\approx3{,}8$ V ; charge complète après $5\tau=0{,}5$ s.`},
 {n: 2, lvl: 1, t: "Énergie", e: r`Énergie stockée dans $C=2$ µF chargé sous 10 V ?`,
  h: r`$\frac12CU^2$.`,
  s: r`$E_C=\frac12\times2\times10^{-6}\times100=10^{-4}$ J.`},
 {n: 3, lvl: 2, t: "Équation différentielle", e: r`Établir l'équation différentielle de la charge et vérifier que $u_C=E(1-e^{-t/RC})$ en est solution.`,
  h: r`Loi des mailles $u_R+u_C=E$.`,
  s: r`$u_R+u_C=E$ avec $u_R=Ri=RC\frac{du_C}{dt}$ : $RC\frac{du_C}{dt}+u_C=E$.
Vérification : $\frac{du_C}{dt}=\frac{E}{RC}e^{-t/RC}$, donc $RC\frac{du_C}{dt}+u_C=Ee^{-t/RC}+E-Ee^{-t/RC}=E$ ✓.`},
 {n: 4, lvl: 3, t: "Décharge et capacité", e: r`Décharge de $U_0=12$ V dans $R=1$ kΩ : $u_C=4{,}4$ V à $t=2$ ms. Calculer $\tau$ puis $C$.`,
  h: r`$\tau=\frac{t}{\ln(U_0/u)}$.`,
  s: r`$\tau=\frac{2\times10^{-3}}{\ln(12/4{,}4)}\approx\frac{2\times10^{-3}}{1{,}00}=2$ ms ; $C=\frac\tau R=2$ µF.`}
]
},
{
id: "rl", title: "Bobine et dipôle RL", topic: "rl", figure: "rl", part: "Physique",
tounsi: r`la bobine تعارض كل تغيير في le courant (auto-induction). كي تسكّر le circuit، le courant ما يوصلش لـ $I_0$ مرّة وحدة: يطلع avec $\tau=\frac{L}{R+r}$. في régime permanent، la bobine تتصرّف كيف résistance $r$ برك. جات في باك 2024 و 2025.`,
resume: [
 {h: "Bobine", pts: [
  r`Tension : $u_B=L\frac{di}{dt}+ri$ ; fém d'auto-induction $e=-L\frac{di}{dt}$.`,
  r`Énergie magnétique : $E_L=\frac12Li^2$. En régime permanent, $u_B=rI_0$.`]},
 {h: "Établissement du courant", pts: [
  r`$L\frac{di}{dt}+(R+r)i=E$ ; $i=I_0\left(1-e^{-t/\tau}\right)$, $I_0=\frac{E}{R+r}$, $\tau=\frac{L}{R+r}$.`,
  r`À $t=0$ : $i=0$, $u_B=E$ ; $\frac{di}{dt}(0)=\frac EL$.`]},
 {h: "Rupture", pts: [
  r`$i=I_0e^{-t/\tau}$ ; la bobine retarde l'annulation du courant.`]}
],
astuces: [
 r`$r$ متاع la bobine: من régime permanent: $I_0=\frac{E}{R+r}$ ولا $u_B=rI_0$.`,
 r`$\tau$ من courbe $i(t)$ ولا $u_R(t)$: $0{,}63$ من la valeur finale.`,
 r`$L$ ما تتقاسش مباشرة: $L=\tau(R+r)$.`
],
erreurs: [r`تنسى $r$ في $\tau=\frac{L}{R+r}$.`, r`تقول le courant يتقطع فورا في rupture.`],
mindmap: {c: "Dipôle RL", b: [
 {t: "Bobine", k: ["u = L di/dt + r i", "e = −L di/dt", "E = ½ L i²"]},
 {t: "Établissement", k: ["i = I₀(1 − e^(−t/τ))", "τ = L/(R + r)", "I₀ = E/(R + r)"]},
 {t: "Rupture", k: ["i = I₀ e^(−t/τ)"]},
 {t: "Régime permanent", k: ["Bobine = résistance r", "u_B = r I₀"]}
]},
videos: [],
ex: [
 {n: 1, lvl: 1, t: "Grandeurs caractéristiques", e: r`$L=0{,}5$ H, $R+r=50$ Ω, $E=10$ V. Calculer $\tau$, $I_0$ et l'énergie maximale stockée.`,
  h: r`$\tau=\frac{L}{R+r}$.`,
  s: r`$\tau=10$ ms ; $I_0=0{,}2$ A ; $E_L=\frac12\times0{,}5\times0{,}04=0{,}01$ J.`},
 {n: 2, lvl: 2, t: "Conditions initiales", e: r`Avec les valeurs précédentes, donner $u_B(0)$ et $\frac{di}{dt}(0)$.`,
  h: r`$i(0)=0$.`,
  s: r`$i(0)=0$ donc $u_B(0)=E=10$ V et $\frac{di}{dt}(0)=\frac EL=20$ A/s.`},
 {n: 3, lvl: 2, t: "Inductance", e: r`On lit $\tau=4$ ms avec $R+r=100$ Ω. Calculer $L$.`,
  h: r`$L=\tau(R+r)$.`,
  s: r`$L=4\times10^{-3}\times100=0{,}4$ H.`},
 {n: 4, lvl: 3, t: "Résistance interne", e: r`$E=12$ V, $R=100$ Ω ; en régime permanent $u_R=11{,}4$ V. Calculer $I_0$ et $r$.`,
  h: r`$I_0=\frac{u_R}{R}$.`,
  s: r`$I_0=0{,}114$ A ; $u_B=rI_0=12-11{,}4=0{,}6$ V, donc $r\approx5{,}3$ Ω.`}
]
},
{
id: "oscillibres", title: "Oscillations électriques libres", topic: "oscillations", figure: "lc", part: "Physique",
tounsi: r`كي condensateur chargé يتفرّغ في bobine، l'énergie تتنقّل بين $C$ و$L$: هاذي oscillations. بلاش résistance (LC) l'amplitude ثابتة و$T_0=2\pi\sqrt{LC}$. مع résistance (RLC) l'amplitude تنقص (amortissement) بسبب effet Joule.`,
resume: [
 {h: "Circuit LC", pts: [
  r`$\frac{d^2q}{dt^2}+\frac1{LC}q=0$ ; $q=Q_m\cos(\omega_0t+\varphi)$, $\omega_0=\frac1{\sqrt{LC}}$, $T_0=2\pi\sqrt{LC}$.`,
  r`Énergie totale constante : $E=\frac{q^2}{2C}+\frac12Li^2=\frac{Q_m^2}{2C}=\frac12LI_m^2$.`]},
 {h: "Circuit RLC série", pts: [
  r`$L\frac{d^2q}{dt^2}+R\frac{dq}{dt}+\frac qC=0$ ; $\frac{dE}{dt}=-Ri^2<0$.`,
  r`Régimes : pseudo-périodique (faible $R$, pseudo-période $T\approx T_0$), critique, apériodique (grand $R$).`,
  r`Entretien : un dipôle à résistance négative $-R_0$ avec $R_0=R$ compense les pertes.`]}
],
astuces: [
 r`$T_0$ من courbe: اقرا عدة périodes وقسّم.`,
 r`Énergie: $E_C$ و$E_L$ يتبادلو بـ période $\frac{T_0}2$.`,
 r`$I_m=\omega_0Q_m=U_0\sqrt{\frac CL}$.`
],
erreurs: [r`تقول période متاع l'énergie هي $T_0$ (هي $T_0/2$).`],
mindmap: {c: "Oscillations libres", b: [
 {t: "LC", k: ["q'' + q/(LC) = 0", "T₀ = 2π√(LC)", "Énergie constante"]},
 {t: "RLC", k: ["Amorties", "dE/dt = −R i²", "Pseudo-période ≈ T₀"]},
 {t: "Régimes", k: ["Pseudo-périodique", "Critique", "Apériodique"]},
 {t: "Entretien", k: ["Résistance négative", "R₀ = R"]}
]},
videos: [],
ex: [
 {n: 1, lvl: 1, t: "Période propre", e: r`$L=0{,}1$ H, $C=10$ µF. Calculer $T_0$ et $N_0$.`,
  h: r`$\sqrt{LC}=10^{-3}$.`,
  s: r`$T_0=2\pi\times10^{-3}\approx6{,}28$ ms ; $N_0\approx159$ Hz.`},
 {n: 2, lvl: 1, t: "Énergie", e: r`Même circuit, condensateur chargé sous $U_0=5$ V. Énergie totale et intensité maximale.`,
  h: r`$\frac12CU_0^2=\frac12LI_m^2$.`,
  s: r`$E=\frac12\times10^{-5}\times25=1{,}25\times10^{-4}$ J ; $I_m=U_0\sqrt{C/L}=5\times0{,}01=0{,}05$ A.`},
 {n: 3, lvl: 2, t: "Amortissement", e: r`Montrer que dans un circuit RLC série, $\frac{dE}{dt}=-Ri^2$. Conclure.`,
  h: r`اشتق $E=\frac{q^2}{2C}+\frac12Li^2$.`,
  s: r`$\frac{dE}{dt}=\frac qCi+Li\frac{di}{dt}=i\left(\frac qC+L\frac{di}{dt}\right)=i(-Ri)=-Ri^2$ : l'énergie diminue (effet Joule), les oscillations sont amorties.`},
 {n: 4, lvl: 3, t: "Inductance", e: r`On mesure $T_0=4$ ms avec $C=1$ µF. Calculer $L$.`,
  h: r`$L=\frac{T_0^2}{4\pi^2C}$.`,
  s: r`$L=\frac{16\times10^{-6}}{4\pi^2\times10^{-6}}\approx0{,}41$ H.`}
]
},
{
id: "oscforcees", title: "Oscillations forcées (RLC sinusoïdal)", topic: "oscillations", figure: "resonance", part: "Physique",
tounsi: r`كي تفرض tension sinusoïdale على circuit RLC، le courant يتّبع la fréquence متاع le générateur. Quand $N=N_0$: **résonance d'intensité**، l'impédance minimale و $u$ و$i$ en phase. جات في باك 2026 (résonance à 160 Hz).`,
resume: [
 {h: "Impédance et déphasage", pts: [
  r`$Z=\sqrt{R_t^2+\left(L\omega-\frac1{C\omega}\right)^2}$, $R_t=R+r$ ; $I_m=\frac{U_m}Z$.`,
  r`Avec $u=U_m\sin(\omega t+\varphi)$ et $i=I_m\sin\omega t$ : $\tan\varphi=\frac{L\omega-\frac1{C\omega}}{R_t}$. $\varphi>0$ : circuit inductif ; $\varphi<0$ : capacitif.`]},
 {h: "Résonance d'intensité", pts: [
  r`À $N_0=\frac1{2\pi\sqrt{LC}}$ : $Z=R_t$ minimale, $I$ maximale, $u$ et $i$ en phase.`,
  r`Facteur de qualité : $Q=\frac{U_C}{U}=\frac{L\omega_0}{R_t}$ ; surtension si $Q>1$.`,
  r`Bande passante $[N_1,N_2]$ où $I\ge\frac{I_0}{\sqrt2}$ ; $\Delta N=\frac{N_0}Q$.`,
  r`Puissance moyenne : $P=UI\cos\varphi$.`]}
],
astuces: [
 r`Résonance في la courbe: الـ maximum. وفي l'oscilloscope: les deux courbes en phase.`,
 r`$R_t$ من la résonance: $R_t=\frac{U}{I_0}$.`,
 r`كي $L\omega>\frac1{C\omega}$ ⇒ $N>N_0$ ⇒ inductif.`
],
erreurs: [r`تنسى $r$ متاع la bobine في $Z$.`, r`تخلّط valeurs maximales و efficaces ($U=\frac{U_m}{\sqrt2}$).`],
mindmap: {c: "Oscillations forcées", b: [
 {t: "Impédance", k: ["Z = √(R² + (Lω − 1/Cω)²)", "I = U / Z"]},
 {t: "Déphasage", k: ["tan φ", "Inductif / capacitif"]},
 {t: "Résonance", k: ["N₀ = 1/(2π√LC)", "Z = R, en phase", "Q = Lω₀/R"]},
 {t: "Énergie", k: ["P = U I cos φ", "Bande passante"]}
]},
videos: [],
ex: [
 {n: 1, lvl: 1, t: "Fréquence de résonance", e: r`$L=0{,}1$ H, $C=1$ µF. Calculer $N_0$.`,
  h: r`$\sqrt{LC}=\sqrt{10^{-7}}$.`,
  s: r`$N_0=\frac{1}{2\pi\sqrt{10^{-7}}}\approx503$ Hz.`},
 {n: 2, lvl: 1, t: "Intensité à la résonance", e: r`$U_m=10$ V, $R_t=100$ Ω. Intensité maximale à la résonance ?`,
  h: r`$Z=R_t$.`,
  s: r`$I_m=\frac{10}{100}=0{,}1$ A.`},
 {n: 3, lvl: 2, t: "Hors résonance", e: r`À une fréquence $N$ : $L\omega=300$ Ω, $\frac1{C\omega}=200$ Ω, $R_t=100$ Ω. Calculer $Z$ et $\varphi$. Le circuit est-il inductif ?`,
  h: r`$\tan\varphi=1$.`,
  s: r`$Z=\sqrt{100^2+100^2}\approx141$ Ω ; $\tan\varphi=1$, $\varphi=\frac\pi4$ : inductif ($N>N_0$).`},
 {n: 4, lvl: 3, t: "Surtension", e: r`Avec l'exercice 1 et $R_t=100$ Ω, calculer $Q$ et la tension efficace aux bornes du condensateur si $U=10$ V à la résonance.`,
  h: r`$Q=\frac{L\omega_0}{R_t}$.`,
  s: r`$L\omega_0=0{,}1\times2\pi\times503\approx316$ Ω, $Q\approx3{,}16$ ; $U_C=QU\approx31{,}6$ V : **surtension**.`}
]
},
{
id: "ondes", title: "Ondes mécaniques progressives", topic: "ondes", figure: "wave", part: "Physique",
tounsi: r`l'onde تنقل l'énergie بلاش ما تنقل la matière. كل point يعاود le mouvement متاع la source بـ retard $\theta=\frac xv$. $\lambda=vT$ هي la distance اللي تقطعها l'onde في période. جات في 2024 (cordes) و 2025 (surface de l'eau).`,
resume: [
 {h: "Propagation", pts: [
  r`Onde transversale (corde, surface de l'eau) ou longitudinale (ressort, son).`,
  r`Célérité $v$ : dépend du milieu, pas de l'amplitude. Retard : $\theta=\frac xv$ ; $y_M(t)=y_S(t-\theta)$.`]},
 {h: "Onde sinusoïdale", pts: [
  r`Double périodicité : temporelle $T$, spatiale $\lambda=vT=\frac vN$.`,
  r`Points distants de $k\lambda$ : en phase ; de $(2k+1)\frac\lambda2$ : en opposition de phase.`,
  r`Si $y_S=a\sin(\omega t)$ : $y_M=a\sin\left(\omega t-\frac{2\pi x}{\lambda}\right)$ pour $t\ge\theta$.`]},
 {h: "Stroboscopie", pts: [
  r`Immobilité apparente si $N=kN_e$ ($k$ entier).`]}
],
astuces: [
 r`$\frac x\lambda$: entier ⇒ en phase؛ demi-entier ⇒ opposition.`,
 r`Aspect de la corde à un instant $t$: l'onde وصلت لـ $x=vt$، وبعدها la corde في الراحة.`,
 r`Diagramme de mouvement $y(t)$ vs aspect $y(x)$: ما تخلّطش بين $T$ و$\lambda$ على l'axe.`
],
erreurs: [r`تقول la célérité تتبدّل بالـ amplitude.`, r`تنسى le retard $\theta$ قبل ما يبدا le point يتحرّك.`],
mindmap: {c: "Ondes progressives", b: [
 {t: "Propagation", k: ["Transversale / longitudinale", "Énergie sans matière", "Célérité v"]},
 {t: "Retard", k: ["θ = x / v", "y_M(t) = y_S(t − θ)"]},
 {t: "Périodicité", k: ["λ = vT = v/N", "En phase : kλ", "Opposition : (2k + 1)λ/2"]},
 {t: "Observation", k: ["Stroboscope", "Aspect de la corde"]}
]},
videos: [],
ex: [
 {n: 1, lvl: 1, t: "Longueur d'onde", e: r`$N=50$ Hz, $v=10$ m/s. Calculer $\lambda$.`,
  h: r`$\lambda=\frac vN$.`,
  s: r`$\lambda=0{,}2$ m.`},
 {n: 2, lvl: 1, t: "Comparer des points", e: r`$\lambda=0{,}2$ m. Comparer à la source les mouvements des points à $x=0{,}3$ m et $x=0{,}4$ m.`,
  h: r`$\frac x\lambda$.`,
  s: r`$0{,}3=1{,}5\lambda$ : opposition de phase. $0{,}4=2\lambda$ : en phase.`},
 {n: 3, lvl: 2, t: "Retard", e: r`La source commence à vibrer à $t=0$ ; $v=4$ m/s. Quand le point situé à 1,2 m commence-t-il à vibrer ?`,
  h: r`$\theta=\frac xv$.`,
  s: r`$\theta=\frac{1{,}2}4=0{,}3$ s.`},
 {n: 4, lvl: 3, t: "Équation horaire", e: r`$y_S(t)=2\times10^{-3}\sin(100\pi t)$, $v=5$ m/s. Écrire $y_M(t)$ pour $x=0{,}25$ m et comparer avec la source.`,
  h: r`$\lambda=0{,}1$ m.`,
  s: r`$N=50$ Hz, $\lambda=0{,}1$ m, $\theta=0{,}05$ s. Pour $t\ge0{,}05$ s : $y_M=2\times10^{-3}\sin(100\pi t-5\pi)=-2\times10^{-3}\sin(100\pi t)$ : opposition de phase ($x=2{,}5\lambda$).`}
]
},
{
id: "nucleaire", title: "Physique nucléaire", topic: "nucleaire", figure: "decay", part: "Physique",
tounsi: r`le noyau فيه protons و neutrons. la masse متاع le noyau أصغر من مجموع les nucléons: هاذا le défaut de masse، و يقابلو énergie de liaison $E_l=\Delta mc^2$. Radioactivité، fission، fusion: كل مرّة نحسبو l'énergie libérée بـ la perte de masse. جات كل عام من 2024 لـ 2026 (document scientifique).`,
resume: [
 {h: "Noyau et stabilité", pts: [
  r`Noyau $^A_ZX$ : $Z$ protons, $N=A-Z$ neutrons. Isotopes : même $Z$, $A$ différent.`,
  r`Défaut de masse : $\Delta m=Zm_p+(A-Z)m_n-m(X)$ ; énergie de liaison $E_l=\Delta mc^2$.`,
  r`Plus $\frac{E_l}{A}$ est grand, plus le noyau est stable (maximum vers le fer). 1 u $\approx931{,}5$ MeV/$c^2$.`]},
 {h: "Radioactivité", pts: [
  r`$\alpha$ : émission de $^4_2He$ ; $\beta^-$ : $^0_{-1}e$ ; $\beta^+$ : $^0_{1}e$ ; souvent suivie de $\gamma$.`,
  r`Lois de Soddy : conservation de $A$ et de $Z$.`,
  r`Décroissance : $N=N_0e^{-\lambda t}$ ; $T=\frac{\ln2}{\lambda}$ ; activité $A=\lambda N$ (Bq).`]},
 {h: "Réactions provoquées", pts: [
  r`Fission : un noyau lourd se casse sous l'impact d'un neutron ; fusion : deux noyaux légers s'unissent (étoiles).`,
  r`Énergie libérée : $E=\left(\sum m_{avant}-\sum m_{après}\right)c^2$.`]}
],
astuces: [
 r`Équation nucléaire: ابدا بالـ conservation متاع $A$ و$Z$ باش تلقى la particule.`,
 r`Après $n$ demi-vies: $N=\frac{N_0}{2^n}$.`,
 r`Énergie en MeV: $\Delta m$ (en u) × 931,5.`
],
erreurs: [r`تنسى تحوّل الأيام/السنين للـ secondes في $A=\lambda N$.`, r`تخلّط $\beta^-$ ($Z$ يزيد 1) مع $\beta^+$ ($Z$ ينقص 1).`],
mindmap: {c: "Physique nucléaire", b: [
 {t: "Noyau", k: ["A, Z, N", "Isotopes", "Δm, El = Δm c²"]},
 {t: "Radioactivité", k: ["α, β⁻, β⁺, γ", "Soddy : A et Z conservés"]},
 {t: "Décroissance", k: ["N = N₀ e^(−λt)", "T = ln 2 / λ", "A = λN"]},
 {t: "Énergie", k: ["Fission", "Fusion", "E = Δm c²"]}
]},
videos: [],
ex: [
 {n: 1, lvl: 1, t: "Équations de désintégration", e: r`Compléter : $^{14}_6C\to{}^{14}_7N+\ ?$ et $^{238}_{92}U\to\ ?+{}^4_2He$.`,
  h: r`Conservation de $A$ و$Z$.`,
  s: r`$^{14}_6C\to{}^{14}_7N+{}^0_{-1}e$ ($\beta^-$) ; $^{238}_{92}U\to{}^{234}_{90}Th+{}^4_2He$ ($\alpha$).`},
 {n: 2, lvl: 1, t: "Demi-vie", e: r`Carbone 14 : $T=5730$ ans. Quelle fraction reste après 11 460 ans ?`,
  h: r`2 demi-vies.`,
  s: r`$11\,460=2T$ : il reste $\frac{N_0}4$.`},
 {n: 3, lvl: 2, t: "Activité", e: r`Un échantillon contient $10^{20}$ noyaux d'iode 131 ($T=8$ jours). Calculer $\lambda$ et l'activité.`,
  h: r`$T$ en secondes.`,
  s: r`$\lambda=\frac{\ln2}{8\times86\,400}\approx1{,}0\times10^{-6}$ s⁻¹ ; $A=\lambda N\approx1{,}0\times10^{14}$ Bq.`},
 {n: 4, lvl: 3, t: "Énergie de liaison de l'hélium", e: r`$m_p=1{,}00728$ u, $m_n=1{,}00866$ u, $m(^4_2He)=4{,}00151$ u. Calculer $\Delta m$, $E_l$ (MeV) et $\frac{E_l}{A}$.`,
  h: r`$\Delta m=2m_p+2m_n-m$.`,
  s: r`$\Delta m=2{,}01456+2{,}01732-4{,}00151=0{,}03037$ u ; $E_l=0{,}03037\times931{,}5\approx28{,}3$ MeV ; $\frac{E_l}A\approx7{,}1$ MeV/nucléon.`}
]
}
];
