const r = String.raw;
// "Sujet probable 2027" — written by Bac M3ak in the style of recent papers (not an official paper).
module.exports = {
title: "Sujet type bac 2027 — Sciences expérimentales",
duree: "3 heures",
intro: r`Sujet d'entraînement écrit d'après la structure des sessions 2022–2026 : probabilités, complexes, espace, puis un grand exercice d'analyse. Ce n'est pas un sujet officiel.`,
ex: [
 {n: 1, p: 3.5, t: "Probabilités", ch: "probas", e: r`Une usine fabrique des pièces sur deux machines : 60 % sur la machine A et 40 % sur la machine B. 3 % des pièces de A et 5 % des pièces de B sont défectueuses. On choisit une pièce au hasard.
1) Construire un arbre pondéré.
2) Montrer que la probabilité que la pièce soit défectueuse est $0{,}038$.
3) La pièce est défectueuse. Quelle est la probabilité qu'elle vienne de A ? (arrondir à $10^{-3}$)
4) On prélève 20 pièces (tirages assimilés à des tirages indépendants). $X$ = nombre de pièces défectueuses.
 a) Justifier que $X$ suit une loi binomiale et donner ses paramètres.
 b) Calculer $p(X\le1)$ (arrondir à $10^{-3}$).`,
  s: r`2) $p(D)=0{,}6\times0{,}03+0{,}4\times0{,}05=0{,}018+0{,}02=0{,}038$.
3) $p(A/D)=\frac{0{,}018}{0{,}038}=\frac{9}{19}\approx0{,}474$.
4) a) 20 épreuves identiques et indépendantes à deux issues, succès « défectueuse » de probabilité $0{,}038$ : $X\sim\mathcal B(20\,;\,0{,}038)$.
b) $p(X\le1)=0{,}962^{20}+20\times0{,}038\times0{,}962^{19}\approx0{,}461+0{,}364=0{,}825$.`},
 {n: 2, p: 4.5, t: "Nombres complexes", ch: "complexes", e: r`1) Résoudre dans $\mathbb C$ l'équation $(E)$ : $z^2-(1+3i)z-2+2i=0$.
2) Dans le plan complexe, on note $A$ et $B$ les points d'affixes $a=1+i$ et $b=2i$.
 a) Écrire $a$ et $b$ sous forme exponentielle.
 b) Montrer que le triangle $OAB$ est rectangle isocèle en $A$.
3) Déterminer les entiers naturels $n$ pour lesquels $a^n$ est un réel.`,
  s: r`1) $\Delta=(1+3i)^2-4(-2+2i)=-8+6i+8-8i=-2i=(1-i)^2$.
$z_1=\frac{1+3i+1-i}{2}=1+i$, $z_2=\frac{1+3i-1+i}{2}=2i$. (Produit : $(1+i)(2i)=-2+2i$ ✓)
2) a) $a=\sqrt2\,e^{i\pi/4}$, $b=2e^{i\pi/2}$.
b) $\frac{z_O-z_A}{z_B-z_A}=\frac{-1-i}{-1+i}=\frac{(-1-i)(-1-i)}{2}=\frac{2i}{2}=i$ : $AO=AB$ et $(AB)\perp(AO)$. Rectangle isocèle en $A$.
3) $a^n=2^{n/2}e^{in\pi/4}$ est réel $\iff\frac{n\pi}4\equiv0\ [\pi]\iff n$ multiple de 4.`},
 {n: 3, p: 5, t: "Géométrie dans l'espace", ch: "espace", e: r`L'espace est muni d'un repère orthonormé direct. $A(1,1,0)$, $B(2,0,1)$, $C(0,1,2)$, $\Omega(1,2,3)$.
1) Calculer $\overrightarrow{AB}\wedge\overrightarrow{AC}$. En déduire que $A$, $B$, $C$ définissent un plan $P$ et que $P$ : $2x+3y+z-5=0$.
2) Calculer l'aire du triangle $ABC$.
3) Calculer la distance de $\Omega$ à $P$ et le volume du tétraèdre $\Omega ABC$.
4) Écrire une équation de la sphère $(S)$ de centre $\Omega$ tangente à $P$.`,
  s: r`1) $\overrightarrow{AB}(1,-1,1)$, $\overrightarrow{AC}(-1,0,2)$ : $\overrightarrow{AB}\wedge\overrightarrow{AC}=(-2,-3,-1)\ne\vec0$, donc $A,B,C$ non alignés. Vecteur normal $(2,3,1)$ et $A\in P$ : $2x+3y+z-5=0$.
2) Aire $=\frac12\sqrt{4+9+1}=\frac{\sqrt{14}}{2}$.
3) $d=\frac{|2+6+3-5|}{\sqrt{14}}=\frac{6}{\sqrt{14}}$ ; $V=\frac13\times\frac{\sqrt{14}}2\times\frac6{\sqrt{14}}=1$.
4) $R=d=\frac6{\sqrt{14}}$, $R^2=\frac{36}{14}=\frac{18}{7}$ : $(x-1)^2+(y-2)^2+(z-3)^2=\frac{18}7$.`},
 {n: 4, p: 7, t: "Analyse", ch: "ln", e: r`**Partie A.** $f(x)=\dfrac{1+\ln x}{x}$ pour $x>0$.
1) Calculer $\lim_{0^+}f$ et $\lim_{+\infty}f$. Interpréter.
2) Montrer que $f'(x)=\dfrac{-\ln x}{x^2}$ et dresser le tableau de variation.
3) Résoudre $f(x)=0$ et calculer l'aire $\mathcal A$ du domaine limité par $\mathcal C_f$, l'axe des abscisses et les droites $x=\frac1e$ et $x=1$.
**Partie B.** Pour $n\in\mathbb N$, $I_n=\int_1^e(\ln x)^n\,dx$.
1) Calculer $I_0$ et $I_1$.
2) À l'aide d'une IPP, montrer que $I_{n+1}=e-(n+1)I_n$.
3) Montrer que $I_n\ge0$ et que $(I_n)$ est décroissante.
4) Déduire de 2) que $I_n\le\frac{e}{n+1}$ et donner $\lim I_n$.`,
  s: r`**A.** 1) En $0^+$ : $1+\ln x\to-\infty$ et $\frac1x\to+\infty$, donc $f\to-\infty$ (asymptote $x=0$). En $+\infty$ : $\frac1x+\frac{\ln x}{x}\to0$ (asymptote $y=0$).
2) $f'(x)=\frac{\frac1x\cdot x-(1+\ln x)}{x^2}=\frac{-\ln x}{x^2}$ : $f$ croissante sur $]0,1]$, décroissante sur $[1,+\infty[$, maximum $f(1)=1$.
3) $f(x)=0\iff\ln x=-1\iff x=\frac1e$. Sur $\left[\frac1e,1\right]$, $f\ge0$ : $\mathcal A=\left[\frac{(1+\ln x)^2}{2}\right]_{1/e}^{1}=\frac12-0=\frac12$ u.a.
**B.** 1) $I_0=e-1$ ; $I_1=\int_1^e\ln x\,dx=[x\ln x-x]_1^e=1$.
2) $u=(\ln x)^{n+1}$, $u'=\frac{(n+1)(\ln x)^n}{x}$, $v'=1$, $v=x$ : $I_{n+1}=\big[x(\ln x)^{n+1}\big]_1^e-(n+1)\int_1^e(\ln x)^ndx=e-(n+1)I_n$.
3) Sur $[1,e]$, $0\le\ln x\le1$, donc $0\le(\ln x)^{n+1}\le(\ln x)^n$ : $0\le I_{n+1}\le I_n$.
4) $I_{n+1}\ge0$ donne $e-(n+1)I_n\ge0$, soit $I_n\le\frac e{n+1}$. Par les gendarmes, $\lim I_n=0$.`}
]
};
