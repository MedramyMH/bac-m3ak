// Extra exercises for Sciences physiques and SVT (merged by chapter id).
const r = String.raw;
module.exports = {
// ---------- Sciences physiques ----------
cinetique: [
 {n: 5, lvl: 1, t: "Concentration du diiode", e: r`Dans $V=200$ mL de mélange, on trouve $[I_2]=5\times10^{-3}$ mol/L à $t=8$ min. Calculer l'avancement $x$ à cette date.`,
  h: r`$x=n(I_2)=[I_2]V$.`,
  s: r`Coefficient 1 pour $I_2$ : $x=[I_2]V=5\times10^{-3}\times0{,}2=10^{-3}$ mol $=1$ mmol.`},
 {n: 6, lvl: 2, t: "La trempe", e: r`Pour suivre la réaction par dosage, on prélève régulièrement 10 mL du mélange qu'on verse dans de l'eau glacée avant de doser. Expliquer le rôle de cette opération.`,
  h: r`Facteurs cinétiques.`,
  s: r`C'est une **trempe** : la dilution (concentrations plus faibles) et le refroidissement (température plus basse) ralentissent fortement la réaction. On « bloque » ainsi la composition à la date du prélèvement pendant le dosage.`}
],
equilibre: [
 {n: 5, lvl: 2, t: "Dosage de l'acide restant", e: r`Un mélange initial contient 0,1 mol d'acide et 0,1 mol d'alcool. À l'équilibre, on dose l'acide restant par la soude à 1 mol/L : $V_{bE}=34$ mL. Calculer $x_f$ et $\tau_f$.`,
  h: r`$n_{acide}=C_bV_{bE}$.`,
  s: r`$n_{acide}=1\times0{,}034=0{,}034$ mol, donc $x_f=0{,}1-0{,}034=0{,}066$ mol et $\tau_f=0{,}66$ (proche de $\frac23$ : alcool primaire).`},
 {n: 6, lvl: 3, t: "Hydrolyse d'un ester", e: r`On mélange 1 mol d'ester et 1 mol d'eau. La constante de l'hydrolyse vaut $K'=\frac14$. Calculer la composition finale.`,
  h: r`$\frac{x^2}{(1-x)^2}=\frac14$.`,
  s: r`$\frac{x}{1-x}=\frac12\Rightarrow x=\frac13$ mol : $\frac13$ mol d'acide et d'alcool, $\frac23$ mol d'ester et d'eau. L'hydrolyse est l'inverse de l'estérification : $K'=\frac1K$.`}
],
acidebase: [
 {n: 5, lvl: 2, t: "Mélange tampon", e: r`Une solution contient 0,01 mol d'acide éthanoïque et 0,02 mol d'ions éthanoate ($pK_a=4{,}8$). Calculer son pH.`,
  h: r`$\mathrm{pH}=pK_a+\log\frac{[A^-]}{[AH]}$.`,
  s: r`$\mathrm{pH}=4{,}8+\log2\approx5{,}1$.`},
 {n: 6, lvl: 3, t: "Effet de la dilution", e: r`On dilue 10 fois : a) HCl à $10^{-2}$ mol/L ; b) acide éthanoïque à $0{,}1$ mol/L ($pK_a=4{,}8$). Comparer les variations de pH.`,
  h: r`Fort : +1 ; faible : +0,5.`,
  s: r`a) pH passe de 2 à 3 : augmente de 1.
b) $\mathrm{pH}=\frac12(4{,}8-\log C)$ passe de 2,9 à 3,4 : augmente de 0,5.
Une dilution par 10 qui ne fait monter le pH que de 0,5 montre que l'acide est **faible**.`}
],
piles: [
 {n: 5, lvl: 2, t: "Pile Sn/Pb", e: r`Pile $Sn|Sn^{2+}\,\|\,Pb^{2+}|Pb$ avec $E^0(Sn^{2+}/Sn)=-0{,}14$ V et $E^0(Pb^{2+}/Pb)=-0{,}13$ V, $[Sn^{2+}]=1$ M, $[Pb^{2+}]=0{,}1$ M. Calculer $E$ et préciser la réaction spontanée.`,
  h: r`$E^0=0{,}01$ V ; $\pi=10$.`,
  s: r`$E^0=-0{,}13-(-0{,}14)=0{,}01$ V. $E=0{,}01-0{,}03\log\frac{1}{0{,}1}=0{,}01-0{,}03=-0{,}02$ V.
$E<0$ : la borne de gauche (Sn) est le pôle $+$ ; réaction spontanée **sens inverse** : $Pb+Sn^{2+}\to Pb^{2+}+Sn$.`},
 {n: 6, lvl: 3, t: "Pile usée", e: r`Pour la même pile, calculer $K$. Quelle valeur prend $\frac{[Sn^{2+}]}{[Pb^{2+}]}$ quand la pile est usée ?`,
  h: r`$\log K=\frac{2E^0}{0{,}06}$.`,
  s: r`$\log K=\frac{0{,}02}{0{,}06}\approx0{,}33$, $K\approx2{,}15$. Pile usée : $E=0$, donc $\frac{[Sn^{2+}]}{[Pb^{2+}]}=K\approx2{,}15$.`}
],
amides: [
 {n: 4, lvl: 2, t: "Hydrolyse basique", e: r`Écrire l'équation de l'hydrolyse de l'éthanamide en milieu basique (soude, à chaud).`,
  h: r`On obtient l'ion carboxylate.`,
  s: r`$CH_3CONH_2+OH^-\to CH_3COO^-+NH_3$.`},
 {n: 5, lvl: 3, t: "Identifier un amide", e: r`Un amide saturé non cyclique a pour masse molaire $M=59$ g/mol. Trouver sa formule brute et donner deux isomères possibles. ($C=12$, $H=1$, $N=14$, $O=16$)`,
  h: r`$C_nH_{2n+1}NO$.`,
  s: r`$M=12n+2n+1+14+16=14n+31=59\Rightarrow n=2$ : $C_2H_5NO$. Isomères : $CH_3CONH_2$ (éthanamide) et $HCONHCH_3$ (N-méthylméthanamide).`}
],
rc: [
 {n: 5, lvl: 2, t: "Charge à courant constant", e: r`Un générateur de courant ($I_0=10$ µA) charge un condensateur : $u_C=4$ V au bout de 20 s. Calculer $C$.`,
  h: r`$q=I_0t=Cu_C$.`,
  s: r`$C=\frac{I_0t}{u_C}=\frac{10^{-5}\times20}{4}=5\times10^{-5}$ F $=50$ µF.`},
 {n: 6, lvl: 3, t: "Énergie à t = τ", e: r`Quelle fraction de l'énergie finale est stockée à $t=\tau$ lors de la charge sous la tension $E$ ?`,
  h: r`$E_C\propto u_C^2$.`,
  s: r`$u_C(\tau)=0{,}63E$, donc $\frac{E_C(\tau)}{E_{C,max}}=0{,}63^2\approx0{,}40$ : environ 40 %.`}
],
rl: [
 {n: 5, lvl: 2, t: "Régime permanent", e: r`$E=12$ V, $R=40$ Ω, bobine $L=0{,}24$ H, $r=8$ Ω. Calculer $\tau$, $I_0$ et $u_B$ en régime permanent.`,
  h: r`$R+r=48$ Ω.`,
  s: r`$\tau=\frac{0{,}24}{48}=5$ ms ; $I_0=\frac{12}{48}=0{,}25$ A ; $u_B=rI_0=2$ V.`},
 {n: 6, lvl: 3, t: "Rupture du courant", e: r`À la rupture, $i=I_0e^{-t/\tau}$. Au bout de combien de temps $i$ vaut-il 1 % de $I_0$ ?`,
  h: r`$e^{-t/\tau}=0{,}01$.`,
  s: r`$t=\tau\ln100\approx4{,}6\tau$ (soit 23 ms avec $\tau=5$ ms).`}
],
oscillibres: [
 {n: 5, lvl: 2, t: "Partage de l'énergie", e: r`Dans un circuit LC, quelle fraction de l'énergie totale est dans la bobine quand $q=\frac{Q_m}{2}$ ?`,
  h: r`$E_C=\frac{q^2}{2C}$.`,
  s: r`$E_C=\frac{Q_m^2}{8C}=\frac14E$, donc $E_L=E-E_C=\frac34E$.`},
 {n: 6, lvl: 3, t: "Entretien", e: r`Un circuit RLC a une résistance totale de 20 Ω. On ajoute un dipôle à résistance négative $-R_0$. Que se passe-t-il pour $R_0=20$ Ω ? Pour $R_0=30$ Ω ?`,
  h: r`Résistance totale $R-R_0$.`,
  s: r`$R_0=20$ Ω : résistance totale nulle, oscillations sinusoïdales entretenues de période $T_0$.
$R_0=30$ Ω : résistance totale négative, l'amplitude augmente (jusqu'à saturation de l'amplificateur).`}
],
oscforcees: [
 {n: 5, lvl: 2, t: "Puissance moyenne", e: r`$U=10$ V (efficace), $R_t=100$ Ω. Calculer la puissance moyenne : a) à la résonance ; b) quand $Z=141$ Ω.`,
  h: r`$P=UI\cos\varphi=R_tI^2$.`,
  s: r`a) $I=0{,}1$ A, $\cos\varphi=1$ : $P=1$ W.
b) $I=\frac{10}{141}\approx0{,}071$ A ; $P=R_tI^2\approx0{,}5$ W.`},
 {n: 6, lvl: 3, t: "Retrouver L", e: r`Résonance à $N_0=160$ Hz avec $C=1$ µF. Calculer $L$.`,
  h: r`$L=\frac1{4\pi^2N_0^2C}$.`,
  s: r`$L=\frac{1}{4\pi^2\times160^2\times10^{-6}}\approx0{,}99$ H.`}
],
ondes: [
 {n: 5, lvl: 2, t: "Stroboscope", e: r`Une corde vibre à 50 Hz. Qu'observe-t-on avec un stroboscope réglé à 25 Hz ? À 50 Hz ? À 49 Hz ?`,
  h: r`Immobilité si $N=kN_e$.`,
  s: r`25 Hz et 50 Hz : immobilité apparente ($50=2\times25$ et $50=1\times50$).
49 Hz : mouvement apparent ralenti, de fréquence $50-49=1$ Hz.`},
 {n: 6, lvl: 3, t: "Célérité et longueur d'onde", e: r`Deux points distants de 0,6 m commencent à vibrer à 0,15 s d'intervalle. La source vibre à 20 Hz. Calculer $v$ et $\lambda$.`,
  h: r`$v=\frac{d}{\Delta t}$.`,
  s: r`$v=\frac{0{,}6}{0{,}15}=4$ m/s ; $\lambda=\frac vN=0{,}2$ m.`}
],
nucleaire: [
 {n: 5, lvl: 2, t: "Fission de l'uranium", e: r`Compléter : $^{235}_{92}U+{}^1_0n\to{}^{94}_{38}Sr+{}^{140}_{54}Xe+x\,{}^1_0n$. Pourquoi parle-t-on de réaction en chaîne ?`,
  h: r`Conservation de $A$.`,
  s: r`$236=94+140+x\Rightarrow x=2$ (et $92=38+54$ ✓). Chaque fission libère 2 neutrons qui peuvent provoquer d'autres fissions : réaction en chaîne.`},
 {n: 6, lvl: 3, t: "Datation au carbone 14", e: r`Un bois ancien a une activité égale à 60 % de celle d'un bois récent ($T=5730$ ans). Estimer son âge.`,
  h: r`$t=\frac{T}{\ln2}\ln\frac{A_0}{A}$.`,
  s: r`$t=\frac{5730}{\ln2}\ln\frac1{0{,}6}\approx\frac{5730\times0{,}511}{0{,}693}\approx4\,220$ ans.`}
],
// ---------- SVT ----------
"repro-homme": [
 {n: 5, lvl: 2, t: "Hypophysectomie", e: r`Chez un rat hypophysectomisé, les testicules s'atrophient. Des injections de LH seule rétablissent la sécrétion de testostérone mais pas une spermatogenèse complète. Conclure.`,
  h: r`FSH manque.`,
  s: r`L'hypophyse contrôle le testicule. La LH stimule les cellules de Leydig (testostérone). La spermatogenèse complète nécessite aussi la **FSH**, qui agit sur les cellules de Sertoli.`},
 {n: 6, lvl: 1, t: "Cellules cibles", e: r`Associer chaque hormone à sa cellule cible : GnRH, FSH, LH, inhibine.`,
  h: r`Hypophyse / Sertoli / Leydig.`,
  s: r`GnRH → cellules de l'hypophyse ; FSH → cellules de Sertoli ; LH → cellules de Leydig ; inhibine → hypophyse (freine la FSH).`}
],
"repro-femme": [
 {n: 5, lvl: 2, t: "Destruction de l'hypophyse", e: r`Chez une guenon, la destruction de l'hypophyse arrête les cycles ovarien et utérin. Expliquer.`,
  h: r`Plus de FSH ni de LH.`,
  s: r`Sans FSH ni LH, les follicules ne se développent plus et il n'y a plus d'ovulation : l'ovaire ne sécrète plus d'œstrogènes ni de progestérone, donc l'endomètre ne subit plus de cycle.`},
 {n: 6, lvl: 3, t: "Ovaire et utérus", e: r`Chez une femelle ovariectomisée, l'utérus s'atrophie. Des injections d'œstradiol puis de progestérone provoquent la dentelle utérine. Conclure.`,
  h: r`Ovaire → utérus.`,
  s: r`L'ovaire contrôle l'utérus par voie hormonale : les œstrogènes font proliférer l'endomètre, puis la progestérone (avec les œstrogènes) le transforme en dentelle utérine.`}
],
procreation: [
 {n: 4, lvl: 1, t: "Étapes de la fécondation", e: r`Remettre dans l'ordre : caryogamie, réaction acrosomique, fin de la méiose II, fusion des membranes.`,
  h: r`L'acrosome d'abord.`,
  s: r`Réaction acrosomique → fusion des membranes → fin de la méiose II → caryogamie.`},
 {n: 5, lvl: 2, t: "Pilule du lendemain", e: r`Expliquer pourquoi la pilule du lendemain est dite « contragestive » et non « contraceptive ».`,
  h: r`Nidation.`,
  s: r`Elle agit après un rapport, en empêchant la **nidation** de l'embryon éventuel (ou en retardant l'ovulation) : elle n'empêche pas forcément la fécondation, d'où « contragestive ».`}
],
genetique: [
 {n: 5, lvl: 2, t: "F2 dihybride", e: r`Une F2 dihybride donne 315 [A B], 108 [A b], 101 [a B], 32 [a b]. Interpréter.`,
  h: r`9/16, 3/16, 3/16, 1/16.`,
  s: r`Total 556 : $\frac{315}{556}\approx\frac9{16}$, $\frac{108}{556}\approx\frac{101}{556}\approx\frac3{16}$, $\frac{32}{556}\approx\frac1{16}$. Deux gènes **indépendants** à dominance complète, F1 double hétérozygote.`},
 {n: 6, lvl: 3, t: "Hérédité liée au sexe", e: r`Drosophile : ♀ [yeux rouges] × ♂ [yeux blancs] donne 100 % [rouges]. Le croisement réciproque ♀ [blancs] × ♂ [rouges] donne des ♀ [rouges] et des ♂ [blancs]. Interpréter.`,
  h: r`Résultats différents ⇒ X.`,
  s: r`Résultats différents selon le sens du croisement : le gène est porté par **X**. Allèle rouge $X^R$ dominant, blanc $X^b$ récessif.
Réciproque : $X^bX^b\times X^RY$ → filles $X^RX^b$ [rouges], fils $X^bY$ [blancs].`}
],
genhumaine: [
 {n: 5, lvl: 2, t: "Trisomie 21", e: r`Le caryotype d'un enfant montre 47 chromosomes avec trois chromosomes 21. Expliquer l'origine de cette anomalie.`,
  h: r`Non-disjonction.`,
  s: r`Une **non-disjonction** des chromosomes 21 lors de la méiose (anaphase I ou II) chez un parent a produit un gamète à 24 chromosomes ; la fécondation par un gamète normal donne une cellule-œuf à 47 chromosomes.`},
 {n: 6, lvl: 2, t: "Risque, maladie dominante", e: r`Maladie autosomale dominante. Un homme atteint hétérozygote a des enfants avec une femme saine. Risque pour chaque enfant ?`,
  h: r`$A//a\times a//a$.`,
  s: r`Gamètes du père : $\frac12A$, $\frac12a$ ; de la mère : $a$. Risque d'enfant atteint ($A//a$) : $\frac12$.`}
],
immunite: [
 {n: 5, lvl: 2, t: "Rejet de greffe", e: r`Une greffe de peau entre deux souris de lignées différentes est rejetée en 10 jours ; une seconde greffe du même donneur est rejetée en 4 jours. Interpréter.`,
  h: r`CMH, mémoire.`,
  s: r`Le greffon porte un CMH différent (non-soi) : rejet par une réponse spécifique, surtout cellulaire (LTc). Le rejet plus rapide de la seconde greffe montre une **mémoire immunitaire**.`},
 {n: 6, lvl: 1, t: "Transfusion", e: r`Pourquoi le groupe O est-il dit « donneur universel » et AB « receveur universel » (système ABO) ?`,
  h: r`Antigènes des hématies / anticorps du plasma.`,
  s: r`Les hématies O ne portent ni antigène A ni B : les anticorps du receveur ne les agglutinent pas. Le plasma AB ne contient ni anti-A ni anti-B : il accepte les hématies de tous les groupes.`}
],
neuro: [
 {n: 5, lvl: 2, t: "Synapse inhibitrice", e: r`Le GABA ouvre des canaux à $Cl^-$ sur le neurone postsynaptique. Quel potentiel postsynaptique obtient-on ? Effet d'un PPSI simultané à un PPSE ?`,
  h: r`Entrée de $Cl^-$.`,
  s: r`Entrée de $Cl^-$ : hyperpolarisation, c'est un **PPSI**. Il s'additionne au PPSE (sommation spatiale) et éloigne la membrane du seuil : le PA peut ne pas naître.`},
 {n: 6, lvl: 3, t: "Réflexe myotatique", e: r`Lors du réflexe rotulien, le quadriceps se contracte et le muscle antagoniste se relâche. Expliquer le relâchement.`,
  h: r`Interneurone.`,
  s: r`Le neurone sensitif issu du fuseau neuromusculaire excite directement le motoneurone du quadriceps et, par un **interneurone inhibiteur**, inhibe le motoneurone de l'antagoniste, qui se relâche : innervation réciproque.`}
]
};
