// Technologie — 4e Sciences techniques (génie électrique + génie mécanique), based on recent devoirs and bac papers.
const r = String.raw;
module.exports = [
{
id: "tec-grafcet", title: "GRAFCET et équations d'activation", topic: "grafcet", figure: null, part: "Génie électrique",
tounsi: r`le **GRAFCET** يوصف fonctionnement متاع système automatisé: **étapes** (carrés، فيها actions)، **transitions** مع **réceptivités** (conditions). باش نبدّلو GRAFCET لـ câblage ولا programme، نكتبو l'**équation d'activation** متاع كل étape بالـ mémoire: $X_n=(X_{n-1}\cdot R_{n-1}+X_n)\cdot\overline{X_{n+1}}$.`,
resume: [
 {h: "Éléments", pts: [
  r`Étape initiale (double carré), étapes, actions associées, transitions, réceptivités.`,
  r`Point de vue système, partie opérative, partie commande.`]},
 {h: "Règles d'évolution", pts: [
  r`Une transition est franchie si l'étape précédente est active et la réceptivité vraie ; franchir = activer l'étape suivante et désactiver la précédente.`,
  r`Divergences/convergences en OU (choix) et en ET (séquences simultanées).`]},
 {h: "Mise en équation", pts: [
  r`$X_n=(X_{n-1}\cdot R_{n-1}+X_n)\cdot\overline{X_{n+1}}$ ; étape initiale avec l'initialisation.`,
  r`Sorties : action $=$ somme des étapes où elle apparaît.`]}
],
astuces: [
 r`كتب les équations étape par étape، وما تنساش $\overline{X_{n+1}}$ (désactivation).`,
 r`Action موجودة في برشا étapes: $KM=X_1+X_3$.`
],
erreurs: [r`تنسى l'auto-maintien $+X_n$.`],
mindmap: {c: "GRAFCET", b: [
 {t: "Éléments", k: ["Étapes", "Transitions", "Réceptivités", "Actions"]},
 {t: "Règles", k: ["Franchissement", "OU / ET"]},
 {t: "Équations", k: ["Activation", "Désactivation", "Sorties"]}
]},
videos: [],
ex: [
 {n: 1, lvl: 1, t: "Équation d'une étape", e: r`Un GRAFCET linéaire : 0 →(m)→ 1 →(a)→ 2 →(b)→ 0. Écrire l'équation de $X_1$ et de $X_2$.`, h: r`Activation par l'étape précédente.`,
  s: r`$X_1=(X_0\cdot m+X_1)\cdot\overline{X_2}$ ; $X_2=(X_1\cdot a+X_2)\cdot\overline{X_0}$.`},
 {n: 2, lvl: 2, t: "Sorties", e: r`Le moteur KM est commandé aux étapes 1 et 3 ; le vérin V+ à l'étape 2. Écrire les équations des sorties.`, h: r`Somme des étapes.`,
  s: r`$KM=X_1+X_3$ ; $V^+=X_2$.`},
 {n: 3, lvl: 3, t: "Étape initiale", e: r`Écrire l'équation de l'étape initiale 0 du GRAFCET de l'exercice 1, avec une entrée d'initialisation $Init$.`, h: r`Activée par l'étape 2 et b, ou par Init.`,
  s: r`$X_0=(X_2\cdot b+X_0)\cdot\overline{X_1}+Init$.`}
]
},
{
id: "tec-compteurs", title: "Logique séquentielle : bascules et compteurs", topic: "compteurs", figure: null, part: "Génie électrique",
tounsi: r`les **bascules** (D، JK) هي mémoires متاع bit. نركّبوهم باش نعملو **compteurs** (comptage ولا décomptage، binaire ولا BCD). compteur modulo $N$ يلزمو $n$ bascules مع $2^n\ge N$، ونعملو remise à zéro كي يوصل لـ $N$.`,
resume: [
 {h: "Bascules", pts: [
  r`Bascule D : $Q_{n+1}=D$ au front d'horloge. Bascule JK : mémoire (J=K=0), mise à 0, mise à 1, basculement (J=K=1).`]},
 {h: "Compteurs", pts: [
  r`Asynchrone : la sortie d'une bascule sert d'horloge à la suivante. Synchrone : même horloge pour toutes.`,
  r`Modulo $N$ : $n$ bascules avec $2^{n-1}<N\le2^n$ ; remise à zéro quand la sortie atteint $N$.`,
  r`Compteurs intégrés (ex. 74LS90, 74LS193) : comptage/décomptage, BCD.`]}
],
astuces: [
 r`Modulo 10 ⇒ 4 bascules، remise à zéro كي $Q_3Q_2Q_1Q_0=1010$ ⇒ $RAZ=Q_3\cdot Q_1$.`
],
erreurs: [r`تعمل remise à zéro على $N-1$ عوض $N$ في compteur asynchrone.`],
mindmap: {c: "Compteurs", b: [
 {t: "Bascules", k: ["D", "JK", "Front d'horloge"]},
 {t: "Types", k: ["Asynchrone", "Synchrone"]},
 {t: "Modulo N", k: ["2ⁿ ≥ N", "Remise à zéro"]},
 {t: "Intégrés", k: ["BCD", "Comptage / décomptage"]}
]},
videos: [],
ex: [
 {n: 1, lvl: 1, t: "Nombre de bascules", e: r`Combien de bascules faut-il pour un compteur modulo 6 ? modulo 10 ? modulo 16 ?`, h: r`$2^n\ge N$.`,
  s: r`3 ; 4 ; 4.`},
 {n: 2, lvl: 2, t: "Remise à zéro", e: r`Compteur asynchrone 4 bits modulo 10. Écrire l'équation de la remise à zéro.`, h: r`10 = 1010.`,
  s: r`Remise à zéro quand $Q_3Q_2Q_1Q_0=1010$ : $RAZ=Q_3\cdot Q_1$.`},
 {n: 3, lvl: 2, t: "Bascule JK", e: r`$J=K=1$, $Q=0$. Donner Q après 3 fronts d'horloge.`, h: r`Basculement.`,
  s: r`Q bascule à chaque front : 1, 0, 1. Après 3 fronts, $Q=1$.`}
]
},
{
id: "tec-pic", title: "Microcontrôleur PIC", topic: "pic", figure: null, part: "Génie électrique",
tounsi: r`le **microcontrôleur** (PIC 16F84A، 16F876A) فيه CPU، mémoire و ports. نكونفيڨيرو les ports بـ **TRISx** (1 = entrée، 0 = sortie) ونقراو/نكتبو بـ **PORTx**. البرنامج (mikroC ولا autre) يترجم GRAFCET ولا algorithme.`,
resume: [
 {h: "Structure", pts: [
  r`Unité centrale, mémoire programme (Flash), RAM, EEPROM, ports d'entrée/sortie, timer, convertisseur analogique-numérique (16F876A).`]},
 {h: "Registres", pts: [
  r`TRISx : direction (bit à 1 = entrée, à 0 = sortie). PORTx : lecture/écriture des broches.`,
  r`Exemple : TRISB = 0x0F met RB0–RB3 en entrées et RB4–RB7 en sorties.`]},
 {h: "Programmation", pts: [
  r`Structure : configuration des ports, boucle infinie, tests des entrées, commandes des sorties, temporisations (Delay_ms).`]}
],
astuces: [
 r`حوّل TRIS لـ binaire: كل bit = broche، من RB7 (يسار) لـ RB0 (يمين).`
],
erreurs: [r`تقلب 1 و 0 في TRIS (1 = Input).`],
mindmap: {c: "Microcontrôleur PIC", b: [
 {t: "Structure", k: ["CPU", "Mémoires", "Ports", "Timer, CAN"]},
 {t: "Registres", k: ["TRISx : 1 = entrée", "PORTx"]},
 {t: "Programme", k: ["Configuration", "Boucle", "Delay_ms"]}
]},
videos: [],
ex: [
 {n: 1, lvl: 1, t: "Configurer un port", e: r`Donner la valeur de TRISB pour : RB0 à RB2 en entrées, le reste en sorties.`, h: r`0000 0111.`,
  s: r`TRISB = 0b00000111 = 0x07.`},
 {n: 2, lvl: 2, t: "Lire TRISA", e: r`TRISA = 0x1C sur un port de 5 bits (RA0–RA4). Quelles broches sont des entrées ?`, h: r`0x1C = 11100.`,
  s: r`$1C_{16}=11100_2$ : RA2, RA3, RA4 en entrées ; RA0, RA1 en sorties.`},
 {n: 3, lvl: 3, t: "Programme simple", e: r`Un bouton sur RB0 ; une lampe sur RB4. Écrire (mikroC) la boucle qui allume la lampe tant que le bouton est appuyé.`, h: r`if (PORTB.F0 == 1).`,
  s: r`
` + "```" + r`
void main() {
  TRISB = 0x01;      // RB0 entree, autres sorties
  PORTB = 0;
  while (1) {
    if (PORTB.F0 == 1) PORTB.F4 = 1;
    else PORTB.F4 = 0;
  }
}
` + "```"}
]
},
{
id: "tec-transmission", title: "Transmission de puissance et moteurs", topic: "transmission", figure: null, part: "Génie mécanique",
tounsi: r`باش نختارو moteur ولا نحسبو système de transmission (engrenages، poulies-courroie): $P=C\cdot\omega$، $\omega=\frac{2\pi N}{60}$، rapport de transmission $k=\frac{N_s}{N_e}$ (engrenages: $k=\frac{Z_{menant}}{Z_{mené}}$)، و rendement $\eta=\frac{P_s}{P_e}$.`,
resume: [
 {h: "Puissance", pts: [
  r`$P=C\omega$ ; $\omega=\frac{2\pi N}{60}$ ($N$ en tr/min).`,
  r`Rendement $\eta=\frac{P_{sortie}}{P_{entrée}}$ ; rendements en série : produit.`]},
 {h: "Transmissions", pts: [
  r`Engrenages : $k=\frac{N_s}{N_e}=\frac{Z_{menantes}}{Z_{menées}}$ (produit pour un train) ; poulies : $k=\frac{d_{menante}}{d_{menée}}$.`,
  r`Un réducteur diminue la vitesse et augmente le couple.`]}
],
astuces: [
 r`$C_s=\frac{P_s}{\omega_s}$ مع $P_s=\eta P_e$.`,
 r`Choix moteur: $P_{moteur}\ge\frac{P_{utile}}{\eta}$.`
],
erreurs: [r`تنسى تحوّل tr/min لـ rad/s.`],
mindmap: {c: "Transmission", b: [
 {t: "Puissance", k: ["P = C·ω", "ω = 2πN/60"]},
 {t: "Rendement", k: ["η = Ps/Pe", "Produit en série"]},
 {t: "Engrenages", k: ["k = Z menant / Z mené"]},
 {t: "Poulies", k: ["k = d menante / d menée"]}
]},
videos: [],
ex: [
 {n: 1, lvl: 1, t: "Couple moteur", e: r`Moteur 1,5 kW à 1 500 tr/min. Calculer $\omega$ et le couple.`, h: r`$\omega=157$ rad/s.`,
  s: r`$\omega=\frac{2\pi\times1500}{60}\approx157{,}1$ rad/s ; $C=\frac{1500}{157{,}1}\approx9{,}55$ N·m.`},
 {n: 2, lvl: 2, t: "Réducteur", e: r`Le moteur entraîne un engrenage $Z_1=20$ (menant), $Z_2=60$ (mené), rendement 0,9. Vitesse et couple de sortie ?`, h: r`$k=\frac13$.`,
  s: r`$N_s=500$ tr/min, $\omega_s\approx52{,}4$ rad/s ; $P_s=1\,350$ W ; $C_s\approx25{,}8$ N·m.`},
 {n: 3, lvl: 3, t: "Choix d'un moteur", e: r`Un tapis demande 2 kW à la sortie d'un réducteur de rendement 0,8. Quelle puissance minimale pour le moteur ?`, h: r`$P_e=\frac{P_s}\eta$.`,
  s: r`$P_e=\frac{2}{0{,}8}=2{,}5$ kW.`}
]
},
{
id: "tec-rdm", title: "Résistance des matériaux : flexion et torsion", topic: "rdm", figure: null, part: "Génie mécanique",
tounsi: r`باش نتأكّدو أن arbre ولا poutre ما يتكسّرش: **flexion simple**: $\sigma_{max}=\frac{M_{f\,max}}{I/v}\le R_{pe}$؛ **torsion**: $\tau_{max}=\frac{M_t}{I_0/v}\le R_{pg}$. لـ section circulaire: $\frac Iv=\frac{\pi d^3}{32}$ و $\frac{I_0}v=\frac{\pi d^3}{16}$.`,
resume: [
 {h: "Flexion simple", pts: [
  r`Diagrammes de l'effort tranchant et du moment fléchissant ; poutre sur deux appuis, charge F au milieu : $M_{f\,max}=\frac{FL}4$.`,
  r`Condition de résistance : $\sigma_{max}=\frac{M_{f\,max}}{I/v}\le R_{pe}=\frac{R_e}{s}$.`]},
 {h: "Torsion simple", pts: [
  r`$\tau_{max}=\frac{M_t}{I_0/v}\le R_{pg}$ ; section pleine : $\frac{I_0}v=\frac{\pi d^3}{16}$.`,
  r`Condition de rigidité : angle unitaire $\theta=\frac{M_t}{GI_0}\le\theta_{lim}$.`]}
],
astuces: [
 r`كل الحسابات بالـ N و m، والنتيجة بالـ Pa (ولا حوّل لـ MPa).`,
 r`Diamètre minimal: $d\ge\sqrt[3]{\frac{32M_f}{\pi R_{pe}}}$.`
],
erreurs: [r`تستعمل $\frac{\pi d^3}{32}$ في la torsion (هي $/16$).`],
mindmap: {c: "RDM", b: [
 {t: "Flexion", k: ["Mf max = FL/4", "σ = Mf/(I/v)", "I/v = πd³/32"]},
 {t: "Torsion", k: ["τ = Mt/(I₀/v)", "I₀/v = πd³/16"]},
 {t: "Conditions", k: ["σ ≤ Rpe", "τ ≤ Rpg", "Rigidité"]}
]},
videos: [],
ex: [
 {n: 1, lvl: 1, t: "Moment fléchissant", e: r`Poutre de 1 m sur deux appuis, charge 2 000 N au milieu. $M_{f\,max}$ ?`, h: r`$\frac{FL}4$.`,
  s: r`$M_{f\,max}=500$ N·m.`},
 {n: 2, lvl: 2, t: "Vérifier une poutre", e: r`Même poutre, section circulaire $d=40$ mm, $R_e=240$ MPa, coefficient de sécurité 2. Vérifier la résistance.`, h: r`$\frac Iv=\frac{\pi d^3}{32}$.`,
  s: r`$\frac Iv=\frac{\pi\times0{,}04^3}{32}\approx6{,}28\times10^{-6}$ m³ ; $\sigma\approx79{,}6$ MPa $\le R_{pe}=120$ MPa : la poutre résiste.`},
 {n: 3, lvl: 2, t: "Diamètre minimal", e: r`Même cas : diamètre minimal ?`, h: r`$d^3=\frac{32M_f}{\pi R_{pe}}$.`,
  s: r`$d^3=\frac{32\times500}{\pi\times1{,}2\times10^8}\approx4{,}24\times10^{-5}$ m³, $d\approx34{,}9$ mm.`},
 {n: 4, lvl: 3, t: "Torsion d'un arbre", e: r`Arbre plein $d=20$ mm soumis à $M_t=100$ N·m, $R_{pg}=80$ MPa. Vérifier.`, h: r`$\frac{I_0}v=\frac{\pi d^3}{16}$.`,
  s: r`$\frac{I_0}v\approx1{,}571\times10^{-6}$ m³ ; $\tau\approx63{,}7$ MPa $\le80$ MPa : l'arbre résiste.`}
]
}
];
