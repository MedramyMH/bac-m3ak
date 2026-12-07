// More Sciences physiques chapters: mechanical oscillations, light, atomic spectrum, filters, electrolysis.
const r = String.raw;
module.exports = [
{
id: "pendule", title: "Oscillations libres d'un pendule élastique", topic: "mecanique", figure: "spring", part: "Physique",
tounsi: r`le pendule élastique (solide + ressort) هو l'équivalent mécanique متاع le circuit LC. بلاش frottement يعاود نفس الحركة: $x=X_m\sin(\omega_0t+\varphi)$ مع $T_0=2\pi\sqrt{\frac mk}$. مع frottement: amortissement. l'énergie mécanique تتبادل بين cinétique و potentielle élastique.`,
resume: [
 {h: "Équation du mouvement", pts: [
  r`Système {solide}, référentiel terrestre, forces : poids, réaction, tension $\vec T=-kx\vec i$.`,
  r`Deuxième loi de Newton : $m\ddot x+kx=0$, soit $\ddot x+\omega_0^2x=0$ avec $\omega_0=\sqrt{\frac km}$.`,
  r`Solution : $x(t)=X_m\sin(\omega_0t+\varphi)$ ; $T_0=2\pi\sqrt{\frac mk}$ (indépendante de $X_m$).`,
  r`$X_m$ et $\varphi$ se trouvent avec $x(0)$ et $v(0)$.`]},
 {h: "Énergie", pts: [
  r`$E=\frac12mv^2+\frac12kx^2=\frac12kX_m^2=\frac12mV_m^2$ : constante sans frottement.`,
  r`$E_c$ et $E_p$ oscillent avec la période $\frac{T_0}2$. $V_m=\omega_0X_m$.`]},
 {h: "Amortissement", pts: [
  r`Frottement visqueux $\vec f=-h\vec v$ : $m\ddot x+h\dot x+kx=0$ ; $\frac{dE}{dt}=-hv^2<0$.`,
  r`Régimes : pseudo-périodique (faible $h$), apériodique (grand $h$).`,
  r`Analogie : $x\leftrightarrow q$, $v\leftrightarrow i$, $m\leftrightarrow L$, $k\leftrightarrow\frac1C$, $h\leftrightarrow R$.`]}
],
astuces: [
 r`$\varphi$: احسب $x(0)=X_m\sin\varphi$ و $v(0)=X_m\omega_0\cos\varphi$. الإشارة متاع $v(0)$ تحسم.`,
 r`Courbe $E_p(x)$ parabole: le maximum متاعها هو $E$ الكلّي.`,
 r`Analogie électrique: كي تعرف LC، تعرف le pendule: بدّل الحروف برك.`
],
erreurs: [r`تقول $T_0$ تتبدّل كي تبدّل l'amplitude.`, r`تنسى تحوّل g لـ kg.`],
mindmap: {c: "Pendule élastique", b: [
 {t: "Équation", k: ["ẍ + ω₀² x = 0", "ω₀ = √(k/m)", "T₀ = 2π√(m/k)"]},
 {t: "Solution", k: ["x = Xm sin(ω₀t + φ)", "Conditions initiales"]},
 {t: "Énergie", k: ["E = ½kXm² = ½mVm²", "Ec ↔ Ep"]},
 {t: "Amortissement", k: ["f = −hv", "dE/dt = −hv²", "Analogie RLC"]}
]},
videos: [],
ex: [
 {n: 1, lvl: 1, t: "Période propre", e: r`$m=200$ g, $k=20$ N/m. Calculer $\omega_0$ et $T_0$.`, h: r`$\omega_0=\sqrt{k/m}$.`,
  s: r`$\omega_0=\sqrt{100}=10$ rad/s ; $T_0=\frac{2\pi}{10}\approx0{,}63$ s.`},
 {n: 2, lvl: 1, t: "Énergie et vitesse maximale", e: r`Même pendule, $X_m=5$ cm. Calculer l'énergie mécanique et $V_m$.`, h: r`$\frac12kX_m^2$.`,
  s: r`$E=\frac12\times20\times0{,}05^2=0{,}025$ J ; $V_m=\omega_0X_m=0{,}5$ m/s.`},
 {n: 3, lvl: 2, t: "Raideur", e: r`Un solide de 100 g oscille avec $T_0=0{,}4$ s. Calculer $k$.`, h: r`$k=\frac{4\pi^2m}{T_0^2}$.`,
  s: r`$k=\frac{4\pi^2\times0{,}1}{0{,}16}\approx24{,}7$ N/m.`},
 {n: 4, lvl: 2, t: "Phase initiale", e: r`À $t=0$, le solide est lâché sans vitesse en $x_0=+2$ cm, $\omega_0=10$ rad/s. Écrire $x(t)$.`, h: r`$v(0)=0\Rightarrow\cos\varphi=0$.`,
  s: r`$v(0)=0\Rightarrow\cos\varphi=0$ et $x(0)>0\Rightarrow\varphi=\frac\pi2$, $X_m=2$ cm : $x(t)=0{,}02\sin\left(10t+\frac\pi2\right)$ (m).`},
 {n: 5, lvl: 3, t: "Établir l'équation", e: r`Établir l'équation différentielle du mouvement sur un plan horizontal sans frottement, puis montrer que $E$ se conserve.`, h: r`Projeter $\sum\vec F=m\vec a$ sur l'axe.`,
  s: r`$\vec P+\vec R+\vec T=m\vec a$ ; sur $x'x$ : $-kx=m\ddot x$, soit $\ddot x+\frac kmx=0$.
$\frac{dE}{dt}=mv\ddot x+kxv=v(m\ddot x+kx)=0$ : $E$ constante.`},
 {n: 6, lvl: 3, t: "Frottement visqueux", e: r`Avec un frottement $\vec f=-h\vec v$, montrer que $\frac{dE}{dt}=-hv^2$. Que devient l'énergie perdue ?`, h: r`$m\ddot x=-kx-hv$.`,
  s: r`$\frac{dE}{dt}=v(m\ddot x+kx)=v(-hv)=-hv^2<0$. L'énergie perdue est dissipée en chaleur par le frottement.`}
]
},
{
id: "oscmeca", title: "Oscillations mécaniques forcées", topic: "mecanique", figure: "resonance", part: "Physique",
tounsi: r`كي excitateur يفرض force sinusoïdale $F=F_m\sin(\omega t)$ على le pendule، يتحرّك بنفس fréquence متاع l'excitateur. فمّا **résonance de vitesse** عند $N=N_0$ (بالضبط كيف RLC)، و**résonance d'élongation** شويّة قبل $N_0$ (كي l'amortissement ضعيف).`,
resume: [
 {h: "Régime forcé", pts: [
  r`$m\ddot x+h\dot x+kx=F_m\sin(\omega t)$ ; en régime permanent $x=X_m\sin(\omega t+\varphi)$ à la fréquence de l'excitateur.`,
  r`Construction de Fresnel ; $V_m=\frac{F_m}{Z}$ avec $Z=\sqrt{h^2+\left(m\omega-\frac k\omega\right)^2}$ (impédance mécanique).`]},
 {h: "Résonances", pts: [
  r`**Vitesse** : à $N=N_0$, $V_m=\frac{F_m}{h}$ maximale, $v$ et $F$ en phase.`,
  r`**Élongation** : à $N_r=\sqrt{N_0^2-\frac{h^2}{8\pi^2m^2}}<N_0$ (si l'amortissement est faible).`,
  r`Plus $h$ est faible, plus la résonance est aiguë.`]},
 {h: "Analogie électrique", pts: [
  r`$F\leftrightarrow u$, $v\leftrightarrow i$, $x\leftrightarrow q$, $m\leftrightarrow L$, $k\leftrightarrow\frac1C$, $h\leftrightarrow R$ : résonance de vitesse ↔ résonance d'intensité ; résonance d'élongation ↔ résonance de charge.`,
  r`Applications : amortisseurs, ponts, haut-parleurs ; dangers (pont de Tacoma).`]}
],
astuces: [
 r`سؤال "résonance de vitesse ولا d'élongation؟": إذا $N=N_0$ و v و F en phase ⇒ vitesse.`,
 r`كل formule متاع RLC تولّي mécanique بالـ analogie: $L\to m$، $\frac1C\to k$، $R\to h$.`
],
erreurs: [r`تقول la résonance d'élongation عند $N_0$ بالضبط.`],
mindmap: {c: "Oscillations mécaniques forcées", b: [
 {t: "Régime forcé", k: ["Fréquence de l'excitateur", "Fresnel"]},
 {t: "Impédance", k: ["Z = √(h² + (mω − k/ω)²)", "Vm = Fm / Z"]},
 {t: "Résonances", k: ["Vitesse : N = N₀", "Élongation : N < N₀"]},
 {t: "Analogie", k: ["m ↔ L", "k ↔ 1/C", "h ↔ R"]}
]},
videos: [],
ex: [
 {n: 1, lvl: 1, t: "Fréquence propre", e: r`$m=0{,}1$ kg, $k=10$ N/m. Calculer $N_0$.`, h: r`$\omega_0=10$ rad/s.`,
  s: r`$\omega_0=\sqrt{100}=10$ rad/s, $N_0=\frac{10}{2\pi}\approx1{,}59$ Hz.`},
 {n: 2, lvl: 2, t: "Résonance de vitesse", e: r`Même oscillateur, $F_m=0{,}5$ N, $h=1$ kg/s. Calculer $V_m$ et $X_m$ à la résonance de vitesse.`, h: r`$V_m=\frac{F_m}h$.`,
  s: r`$V_m=0{,}5$ m/s ; $X_m=\frac{V_m}{\omega_0}=0{,}05$ m.`},
 {n: 3, lvl: 2, t: "Analogie", e: r`Traduire en grandeurs électriques : $m\ddot x+h\dot x+kx=F_m\sin\omega t$.`, h: r`$m\to L$…`,
  s: r`$L\ddot q+R\dot q+\frac1Cq=U_m\sin\omega t$ : circuit RLC série forcé.`},
 {n: 4, lvl: 3, t: "Hors résonance", e: r`$m=0{,}1$ kg, $k=10$ N/m, $h=1$ kg/s, $F_m=0{,}5$ N, $\omega=20$ rad/s. Calculer $Z$ et $V_m$.`, h: r`$m\omega-\frac k\omega=2-0{,}5$.`,
  s: r`$m\omega-\frac k\omega=1{,}5$ ; $Z=\sqrt{1+2{,}25}\approx1{,}80$ kg/s ; $V_m=\frac{0{,}5}{1{,}80}\approx0{,}28$ m/s.`}
]
},
{
id: "lumiere", title: "Nature ondulatoire de la lumière : diffraction et dispersion", topic: "lumiere", figure: null, part: "Physique",
tounsi: r`la lumière onde: كي تتعدّى من fente صغيرة تتفرّق (diffraction). كل ما la fente أصغر، la tache centrale أعرض. وفي le prisme، كل couleur تنحرف بطريقة (dispersion) لأن l'indice $n$ يتبدّل مع $\lambda$. la fréquence ما تتبدّلش كي الضوء يبدّل الوسط.`,
resume: [
 {h: "Diffraction", pts: [
  r`Une onde traversant une ouverture de largeur $a$ comparable à $\lambda$ est diffractée.`,
  r`Écart angulaire : $\theta\approx\frac\lambda a$ ; largeur de la tache centrale sur un écran à $D$ : $L=\frac{2\lambda D}a$.`,
  r`La diffraction prouve la nature ondulatoire de la lumière.`]},
 {h: "Lumière dans un milieu", pts: [
  r`Dans le vide : $c=3\times10^8$ m/s, $\lambda_0=\frac cN$ ; visible : 400 à 800 nm.`,
  r`Dans un milieu d'indice $n$ : $v=\frac cn$, $\lambda=\frac{\lambda_0}n$ ; la fréquence est inchangée.`]},
 {h: "Dispersion", pts: [
  r`L'indice dépend de $\lambda$ : le prisme dévie plus le violet que le rouge ; décomposition de la lumière blanche.`,
  r`Un milieu est dispersif quand la célérité dépend de la fréquence.`]}
],
astuces: [
 r`$L=\frac{2\lambda D}a$: حوّل كل شي لـ mètres ($\mu m=10^{-6}$، $nm=10^{-9}$).`,
 r`$L$ proportionnelle لـ $\frac1a$: courbe $L=f(1/a)$ droite.`,
 r`Couleur = fréquence، موش longueur d'onde (λ تتبدّل في الماء).`
],
erreurs: [r`تقول la fréquence تتبدّل في الزجاج.`, r`تنسى le facteur 2 في $L$.`],
mindmap: {c: "Lumière", b: [
 {t: "Diffraction", k: ["θ = λ/a", "L = 2λD/a", "Onde"]},
 {t: "Milieu", k: ["v = c/n", "λ = λ₀/n", "N inchangée"]},
 {t: "Dispersion", k: ["n dépend de λ", "Prisme", "Spectre de la lumière blanche"]}
]},
videos: [],
ex: [
 {n: 1, lvl: 1, t: "Tache centrale", e: r`Laser $\lambda=633$ nm, fente $a=0{,}1$ mm, écran à $D=2$ m. Calculer $L$.`, h: r`$L=\frac{2\lambda D}a$.`,
  s: r`$L=\frac{2\times633\times10^{-9}\times2}{10^{-4}}\approx2{,}53\times10^{-2}$ m, soit 2,5 cm.`},
 {n: 2, lvl: 2, t: "Largeur d'un fil", e: r`$\lambda=600$ nm, $D=1{,}5$ m, tache centrale $L=3$ cm. Calculer $a$.`, h: r`$a=\frac{2\lambda D}L$.`,
  s: r`$a=\frac{2\times6\times10^{-7}\times1{,}5}{0{,}03}=6\times10^{-5}$ m $=60$ µm.`},
 {n: 3, lvl: 2, t: "Dans le verre", e: r`Une radiation de $\lambda_0=600$ nm entre dans un verre d'indice 1,5. Calculer $N$, $v$ et $\lambda$ dans le verre.`, h: r`$N$ ne change pas.`,
  s: r`$N=\frac{3\times10^8}{6\times10^{-7}}=5\times10^{14}$ Hz ; $v=2\times10^8$ m/s ; $\lambda=400$ nm.`},
 {n: 4, lvl: 3, t: "Prisme", e: r`Pourquoi un prisme décompose-t-il la lumière blanche alors qu'un laser rouge ressort d'une seule couleur ?`, h: r`$n(\lambda)$.`,
  s: r`L'indice du verre dépend de la longueur d'onde : chaque radiation de la lumière blanche est déviée différemment (dispersion). Le laser est monochromatique : une seule radiation, une seule déviation.`}
]
},
{
id: "spectre", title: "Spectre atomique", topic: "spectre", figure: null, part: "Physique",
tounsi: r`l'énergie متاع l'atome **quantifiée**: ما تاخذش أي قيمة. كي l'électron يهبط من niveau لـ niveau أصغر، يطلّع photon عندو $h\nu=E_p-E_n$. لذا le spectre متاع gaz فيه **raies** برك. l'hydrogène: $E_n=-\frac{13{,}6}{n^2}$ eV.`,
resume: [
 {h: "Quantification", pts: [
  r`Niveaux d'énergie discrets ; état fondamental ($n=1$), états excités ($n>1$), ionisation ($E=0$).`,
  r`Hydrogène : $E_n=-\frac{13{,}6}{n^2}$ eV ; énergie d'ionisation 13,6 eV.`]},
 {h: "Émission et absorption", pts: [
  r`Transition $p\to n$ ($p>n$) : émission d'un photon $h\nu=E_p-E_n$, $\lambda=\frac{hc}{E_p-E_n}$.`,
  r`Un photon n'est absorbé que si son énergie correspond exactement à une transition (ou dépasse l'énergie d'ionisation).`,
  r`Spectre de raies d'émission ou d'absorption : identité d'un élément chimique.`,
  r`$h=6{,}62\times10^{-34}$ J·s ; 1 eV $=1{,}6\times10^{-19}$ J ; $\lambda(\text{nm})\approx\frac{1240}{E(\text{eV})}$.`]},
 {h: "Séries de l'hydrogène", pts: [
  r`Lyman (retour à $n=1$, UV) ; Balmer (retour à $n=2$, visible) ; Paschen (retour à $n=3$, IR).`]}
],
astuces: [
 r`$\lambda$ en nm مباشرة: $\frac{1240}{\Delta E(\text{eV})}$.`,
 r`Photon absorbé؟ لوّج على $n$ اللي يعطي $E_1+E_{photon}=E_n$ بالضبط.`,
 r`Raies d'absorption في نفس بلايص raies d'émission متاع نفس l'élément.`
],
erreurs: [r`تنسى تحوّل eV لـ J قبل $\lambda=\frac{hc}{E}$.`, r`تقول photon عندو énergie أكبر من transition يتّمتص ديما.`],
mindmap: {c: "Spectre atomique", b: [
 {t: "Niveaux", k: ["Énergie quantifiée", "Eₙ = −13,6/n² eV", "Ionisation"]},
 {t: "Émission", k: ["hν = Ep − En", "λ = hc/ΔE"]},
 {t: "Absorption", k: ["Énergie exacte", "Raies sombres"]},
 {t: "Séries", k: ["Lyman : UV", "Balmer : visible", "Paschen : IR"]}
]},
videos: [],
ex: [
 {n: 1, lvl: 1, t: "Raie H-alpha", e: r`Calculer la longueur d'onde du photon émis lors de la transition $3\to2$ de l'hydrogène.`, h: r`$\Delta E=13{,}6\left(\frac14-\frac19\right)$.`,
  s: r`$\Delta E\approx1{,}89$ eV ; $\lambda\approx\frac{1240}{1{,}89}\approx656$ nm (rouge, série de Balmer).`},
 {n: 2, lvl: 2, t: "Absorption", e: r`Un atome d'hydrogène dans l'état fondamental reçoit un photon de 10,2 eV, puis un autre de 11 eV. Lesquels sont absorbés ?`, h: r`$E_2-E_1=10{,}2$ eV.`,
  s: r`10,2 eV $=E_2-E_1$ : absorbé (passage à $n=2$). 11 eV ne correspond à aucune transition depuis $n=1$ et est inférieur à 13,6 eV : non absorbé.`},
 {n: 3, lvl: 2, t: "Ionisation", e: r`Quelle énergie faut-il pour ioniser l'atome d'hydrogène depuis $n=2$ ? Longueur d'onde minimale du photon ?`, h: r`$0-E_2$.`,
  s: r`$E=3{,}4$ eV ; $\lambda\le\frac{1240}{3{,}4}\approx365$ nm.`},
 {n: 4, lvl: 3, t: "Identifier un élément", e: r`Le spectre d'absorption de la lumière d'une étoile présente des raies sombres à 589,0 et 589,6 nm, qui coïncident avec le doublet d'émission du sodium. Conclure.`, h: r`Mêmes raies.`,
  s: r`Les raies d'absorption d'un élément sont aux mêmes longueurs d'onde que ses raies d'émission : l'atmosphère de l'étoile contient du sodium.`}
]
},
{
id: "filtres", title: "Filtres électriques", topic: "filtres", figure: null, part: "Physique",
tounsi: r`le filtre يخلّي يتعدّاو des fréquences ويحبس أخرين. **Passe-bas** يخلّي البطيء، **passe-haut** يخلّي السريع، **passe-bande** يخلّي bande حول $N_0$. نحسبو la transmittance $T=\frac{U_{Sm}}{U_{Em}}$ و le gain $G=20\log T$، و la fréquence de coupure هي وين $G=G_0-3$ dB.`,
resume: [
 {h: "Grandeurs", pts: [
  r`Transmittance $T=\frac{U_{Sm}}{U_{Em}}$ ; gain $G=20\log T$ (dB).`,
  r`Fréquence de coupure : $T=\frac{T_0}{\sqrt2}$, soit $G=G_0-3$ dB ; bande passante : là où $G\ge G_0-3$ dB.`]},
 {h: "Filtres RC", pts: [
  r`Passe-bas (sortie aux bornes de C) : $T=\frac1{\sqrt{1+(RC\omega)^2}}$, $N_c=\frac1{2\pi RC}$.`,
  r`Passe-haut (sortie aux bornes de R) : $T=\frac{RC\omega}{\sqrt{1+(RC\omega)^2}}$, même $N_c$.`]},
 {h: "Passe-bande et filtres actifs", pts: [
  r`RLC série, sortie aux bornes de R : passe-bande centré sur $N_0=\frac1{2\pi\sqrt{LC}}$.`,
  r`Filtre actif (avec amplificateur opérationnel) : peut avoir $T_0>1$ (amplification).`]}
],
astuces: [
 r`باش تعرف نوع le filtre: شوف $T$ كي $N\to0$ و $N\to\infty$.`,
 r`$-3$ dB ⇔ $T=\frac{T_0}{\sqrt2}\approx0{,}707\,T_0$.`
],
erreurs: [r`تحسب $G$ بـ $\ln$ عوض $\log$.`],
mindmap: {c: "Filtres", b: [
 {t: "Grandeurs", k: ["T = USm/UEm", "G = 20 log T", "−3 dB"]},
 {t: "Passe-bas", k: ["Sortie sur C", "Nc = 1/(2πRC)"]},
 {t: "Passe-haut", k: ["Sortie sur R"]},
 {t: "Passe-bande", k: ["RLC", "Centré sur N₀"]},
 {t: "Actif", k: ["Amplificateur op.", "T₀ > 1 possible"]}
]},
videos: [],
ex: [
 {n: 1, lvl: 1, t: "Fréquence de coupure", e: r`Filtre RC passe-bas, $R=1$ kΩ, $C=0{,}1$ µF. Calculer $N_c$.`, h: r`$\frac1{2\pi RC}$.`,
  s: r`$N_c=\frac1{2\pi\times10^{-4}}\approx1\,592$ Hz.`},
 {n: 2, lvl: 1, t: "Gain", e: r`Calculer $G$ pour $T=0{,}1$ et pour $T=\frac1{\sqrt2}$.`, h: r`$20\log T$.`,
  s: r`$G=-20$ dB ; $G\approx-3$ dB.`},
 {n: 3, lvl: 2, t: "Nature d'un filtre", e: r`Un filtre a $T\to0$ quand $N\to0$ et $T\to1$ quand $N\to\infty$. Nature ? Avec un circuit RC, où prendre la sortie ?`, h: r`Les basses fréquences sont coupées.`,
  s: r`C'est un passe-haut : sortie aux bornes du résistor.`},
 {n: 4, lvl: 3, t: "Choisir C", e: r`On veut un passe-bas RC de coupure 1 kHz avec $R=10$ kΩ. Calculer $C$.`, h: r`$C=\frac1{2\pi RN_c}$.`,
  s: r`$C=\frac1{2\pi\times10^4\times10^3}\approx1{,}59\times10^{-8}$ F $\approx16$ nF.`}
]
},
{
id: "electrolyse", title: "Électrolyse", topic: "electrolyse", figure: null, part: "Chimie",
tounsi: r`l'électrolyse هي العكس متاع la pile: générateur يفرض réaction **non spontanée**. l'anode (+) فيها oxydation، la cathode (−) فيها réduction. تستعمل في dépôt de métal (galvanoplastie)، affinage du cuivre، production de $Cl_2$ و $H_2$.`,
resume: [
 {h: "Principe", pts: [
  r`Réaction imposée (forcée) par un générateur de tension continue ; inverse de la réaction spontanée de la pile.`,
  r`Anode (reliée au pôle +) : oxydation. Cathode (pôle −) : réduction.`]},
 {h: "Bilan quantitatif", pts: [
  r`$Q=It=n(e^-)F$ ; $F=96\,500$ C/mol.`,
  r`Pour $M^{n+}+ne^-\to M$ : $m=\frac{It}{nF}M$.`,
  r`Gaz : $V=n\times V_m$.`]},
 {h: "Applications", pts: [
  r`Galvanoplastie (dépôt d'argent, de chrome), affinage du cuivre à anode soluble, électrolyse de l'eau, recharge d'un accumulateur.`]}
],
astuces: [
 r`"Anode = oxydation" في الـ pile وفي l'électrolyse زوز. اللي يتبدّل هو le signe.`,
 r`Masse: $n(e^-)$ الأوّل، وبعد قسّم على عدد les électrons.`
],
erreurs: [r`تحط la cathode في le pôle + في l'électrolyse.`],
mindmap: {c: "Électrolyse", b: [
 {t: "Principe", k: ["Réaction forcée", "Générateur"]},
 {t: "Électrodes", k: ["Anode + : oxydation", "Cathode − : réduction"]},
 {t: "Bilan", k: ["Q = It = n(e⁻)F", "m = ItM/(nF)"]},
 {t: "Applications", k: ["Galvanoplastie", "Affinage", "Électrolyse de l'eau"]}
]},
videos: [],
ex: [
 {n: 1, lvl: 1, t: "Dépôt de cuivre", e: r`On électrolyse une solution de $Cu^{2+}$ avec $I=2$ A pendant 965 s. Masse de cuivre déposée ($M=63{,}5$ g/mol) ?`, h: r`$n(e^-)=\frac{It}F$.`,
  s: r`$Q=1930$ C, $n(e^-)=0{,}02$ mol, $n(Cu)=0{,}01$ mol, $m=0{,}635$ g.`},
 {n: 2, lvl: 2, t: "Électrodes", e: r`Pour l'électrolyse d'une solution de $ZnSO_4$ (dépôt de zinc), indiquer la cathode, l'anode et l'équation à la cathode.`, h: r`Le zinc se dépose par réduction.`,
  s: r`Cathode (pôle −) : $Zn^{2+}+2e^-\to Zn$. Anode (pôle +) : siège d'une oxydation (de l'eau ou du métal de l'anode s'il est soluble).`},
 {n: 3, lvl: 2, t: "Durée", e: r`Combien de temps faut-il pour déposer 1,08 g d'argent ($Ag^++e^-\to Ag$, $M=108$ g/mol) avec $I=0{,}5$ A ?`, h: r`$n(Ag)=0{,}01$ mol.`,
  s: r`$n(e^-)=0{,}01$ mol, $Q=965$ C, $t=\frac{965}{0{,}5}=1930$ s ≈ 32 min.`},
 {n: 4, lvl: 3, t: "Pile ou électrolyse", e: r`Expliquer en quoi la recharge d'un accumulateur est une électrolyse.`, h: r`Sens de la réaction.`,
  s: r`En décharge, l'accumulateur fonctionne en pile (réaction spontanée). En recharge, un générateur impose la réaction inverse, non spontanée : c'est une électrolyse.`}
]
}
];
