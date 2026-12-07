const r = String.raw;
module.exports = [
{
id: "complexes", num: 8, title: "Nombres complexes", topic: "complexes",
figure: "complex",
tounsi: r`les nombres complexes جاو في **كل** باك sciences من 2010 لـ 2026. l'exercice تقريبا ديما هو هو: résoudre une équation du second degré dans $\mathbb C$، forme exponentielle، وبعد géométrie (cercle، alignement، triangle). كان تتقن الطريقة، هاذوما 4 لـ 5 points مضمونين.`,
resume: [
 {h: "Forme algébrique", pts: [
  r`$z=a+ib$, $a=\mathrm{Re}(z)$, $b=\mathrm{Im}(z)$, $i^2=-1$ ; conjugué $\bar z=a-ib$.`,
  r`$z\bar z=a^2+b^2=|z|^2$ ; $z$ réel $\iff z=\bar z$ ; $z$ imaginaire pur $\iff z=-\bar z$.`]},
 {h: "Module et argument", pts: [
  r`$|z|=\sqrt{a^2+b^2}$ ; $|zz'|=|z||z'|$ ; $\left|\frac{z}{z'}\right|=\frac{|z|}{|z'|}$.`,
  r`$\arg(zz')\equiv\arg z+\arg z'$ ; $\arg\frac z{z'}\equiv\arg z-\arg z'$ ; $\arg z^n\equiv n\arg z\ [2\pi]$.`,
  r`**Forme exponentielle** : $z=re^{i\theta}$ avec $r=|z|$, $\theta=\arg z$ ; $e^{i\theta}=\cos\theta+i\sin\theta$.`,
  r`Formules d'Euler : $\cos\theta=\frac{e^{i\theta}+e^{-i\theta}}2$, $\sin\theta=\frac{e^{i\theta}-e^{-i\theta}}{2i}$ ; Moivre : $(e^{i\theta})^n=e^{in\theta}$.`]},
 {h: "Équation du second degré", pts: [
  r`$az^2+bz+c=0$, $\Delta=b^2-4ac$. Si $\delta^2=\Delta$ : $z=\frac{-b\pm\delta}{2a}$.`,
  r`Coefficients réels et $\Delta<0$ : $z=\frac{-b\pm i\sqrt{-\Delta}}{2a}$ (solutions conjuguées).`,
  r`Somme $z_1+z_2=-\frac ba$, produit $z_1z_2=\frac ca$.`]},
 {h: "Géométrie", pts: [
  r`$AB=|z_B-z_A|$ ; $(\vec u,\overrightarrow{AB})\equiv\arg(z_B-z_A)$.`,
  r`$\left(\overrightarrow{AB},\overrightarrow{AC}\right)\equiv\arg\frac{z_C-z_A}{z_B-z_A}\ [2\pi]$.`,
  r`$A,B,C$ alignés $\iff\frac{z_C-z_A}{z_B-z_A}\in\mathbb R$ ; $(AB)\perp(AC)\iff\frac{z_C-z_A}{z_B-z_A}\in i\mathbb R$.`,
  r`$|z-z_A|=r$ : cercle de centre $A$, rayon $r$. $|z-z_A|=|z-z_B|$ : médiatrice de $[AB]$.`]}
],
astuces: [
 r`Δ complexe: لوّج على $\delta=x+iy$ مع $\delta^2=\Delta$: $x^2-y^2=\mathrm{Re}\Delta$، $2xy=\mathrm{Im}\Delta$، و$x^2+y^2=|\Delta|$. الثالثة تسهّل برشا.`,
 r`في الباك، كي يقولولك "vérifier que $z_1$ est solution"، عوّض برك، وبعد استعمل le produit $z_1z_2=\frac ca$ باش تلقى الثانية في سطر.`,
 r`Forme exponentielle: احسب $|z|$، وبعد $\cos\theta=\frac a{|z|}$، $\sin\theta=\frac b{|z|}$. حفظ الـ angles: $\frac\pi6,\frac\pi4,\frac\pi3$.`,
 r`Triangle rectangle isocèle: ورّي $\frac{z_C-z_A}{z_B-z_A}=\pm i$. Équilatéral: $=e^{\pm i\pi/3}$.`,
 r`$z^n$ réel ⇔ $n\theta\equiv0\ [\pi]$؛ imaginaire pur ⇔ $n\theta\equiv\frac\pi2\ [\pi]$.`
],
erreurs: [
 r`تكتب $\sqrt{-16}=-4$: الصحيح $\pm4i$.`,
 r`تغلط في le quadrant متاع l'argument: $-1+i$ عندو $\frac{3\pi}4$ موش $-\frac\pi4$.`,
 r`تنسى $[2\pi]$ في الـ arguments.`
],
mindmap: {c: "Nombres complexes", b: [
 {t: "Formes", k: ["Algébrique a + ib", "Exponentielle re^(iθ)", "Conjugué"]},
 {t: "Module / argument", k: ["|z| = √(a² + b²)", "arg(zz') = arg z + arg z'", "Moivre, Euler"]},
 {t: "Équations", k: ["Δ et δ² = Δ", "Somme et produit", "Coeff. réels : conjuguées"]},
 {t: "Géométrie", k: ["AB = |zB − zA|", "Alignement : quotient réel", "Orthogonalité : imaginaire pur", "Cercle, médiatrice"]},
 {t: "Astuces bac", k: ["x² + y² = |Δ|", "Produit des racines", "±i : rect. isocèle"]}
]},
videos: [
 {t: "Nombres complexes — forme exponentielle et équations (cours partie 2)", u: "https://m.youtube.com/watch?v=2QJRogoyziM", src: "Cours en français"},
 {t: "Bac Tunisie Sc. Exp 2025 — exercice 1 complexes corrigé", u: "https://www.youtube.com/watch?v=wXmZU_hYKC8", src: "Bac tunisien"}
],
ex: [
 {n: 1, lvl: 1, t: "Forme exponentielle", e: r`$z=1+i\sqrt3$. Écrire $z$ sous forme exponentielle puis calculer $z^6$.`,
  h: r`$|z|=2$.`,
  s: r`$|z|=\sqrt{1+3}=2$, $\cos\theta=\frac12$, $\sin\theta=\frac{\sqrt3}2$ : $\theta=\frac\pi3$, donc $z=2e^{i\pi/3}$.
$z^6=2^6e^{i2\pi}=64$.`},
 {n: 2, lvl: 1, t: "Coefficients réels", e: r`Résoudre dans $\mathbb C$ : $z^2-2z+5=0$.`,
  h: r`$\Delta<0$.`,
  s: r`$\Delta=4-20=-16=(4i)^2$. $z=\frac{2\pm4i}{2}$ : $S=\{1+2i,\ 1-2i\}$.`},
 {n: 3, lvl: 2, t: "Δ complexe", e: r`Résoudre dans $\mathbb C$ : $z^2-(3+i)z+2+2i=0$.`,
  h: r`$\Delta=-2i$، لوّج $\delta=1-i$.`,
  s: r`$\Delta=(3+i)^2-4(2+2i)=8+6i-8-8i=-2i$. Or $(1-i)^2=-2i$, donc $\delta=1-i$.
$z_1=\frac{3+i+1-i}2=2$, $z_2=\frac{3+i-1+i}2=1+i$. Vérification : $z_1z_2=2+2i$ ✓.`},
 {n: 4, lvl: 2, t: "Nature d'un triangle", e: r`Dans le plan complexe, $O$, $A(2)$ et $B(1+i)$. Calculer $\dfrac{z_O-z_B}{z_A-z_B}$ et en déduire la nature du triangle $OAB$.`,
  h: r`نتيجة $-i$.`,
  s: r`$\frac{-1-i}{1-i}=\frac{(-1-i)(1+i)}{2}=\frac{-1-2i-i^2}{2}=-i$.
Module 1 : $BO=BA$ ; argument $-\frac\pi2$ : $(BA)\perp(BO)$. $OAB$ est **rectangle isocèle en $B$**.`},
 {n: 5, lvl: 3, t: "Équation avec paramètre θ", e: r`$\theta\in[0,\pi[$. 1) Résoudre $z^2-2\cos\theta\,z+1=0$. 2) Montrer que $1+e^{i\theta}=2\cos\frac\theta2\,e^{i\theta/2}$ et en déduire module et argument de $1+e^{i\theta}$.`,
  h: r`1) $\Delta=-4\sin^2\theta$. 2) فاكتوريزي $e^{i\theta/2}$.`,
  s: r`1) $\Delta=4\cos^2\theta-4=-4\sin^2\theta=(2i\sin\theta)^2$ : $z=\cos\theta\pm i\sin\theta$, soit $S=\{e^{i\theta},e^{-i\theta}\}$.
2) $1+e^{i\theta}=e^{i\theta/2}\left(e^{-i\theta/2}+e^{i\theta/2}\right)=2\cos\frac\theta2\,e^{i\theta/2}$.
Pour $\theta\in[0,\pi[$, $\cos\frac\theta2>0$ : module $2\cos\frac\theta2$, argument $\frac\theta2$.`}
]
},
{
id: "espace", num: 9, title: "Géométrie dans l'espace", topic: "espace",
figure: "space",
tounsi: r`l'espace جات في 13 باك من 15 اللي حلّلناهم. ديما نفس الـ outils: produit vectoriel باش تلقى vecteur normal، équation cartésienne متاع plan، distance d'un point à un plan، sphère (centre، rayon، tangence، cercle d'intersection) و volume متاع tétraèdre. exercice "machine": كان تعرف les formules، تاخو العلامة كاملة.`,
resume: [
 {h: "Produits", pts: [
  r`Produit scalaire : $\vec u\cdot\vec v=xx'+yy'+zz'$ ; $\vec u\perp\vec v\iff\vec u\cdot\vec v=0$.`,
  r`Produit vectoriel : $\vec u\wedge\vec v=\begin{pmatrix}yz'-zy'\\zx'-xz'\\xy'-yx'\end{pmatrix}$, orthogonal à $\vec u$ et $\vec v$.`,
  r`$\vec u\wedge\vec v=\vec0\iff\vec u,\vec v$ colinéaires. Aire du triangle $ABC=\frac12\|\overrightarrow{AB}\wedge\overrightarrow{AC}\|$.`,
  r`Volume du tétraèdre $ABCD=\frac16\left|\left(\overrightarrow{AB}\wedge\overrightarrow{AC}\right)\cdot\overrightarrow{AD}\right|$.`]},
 {h: "Plans et droites", pts: [
  r`Plan de vecteur normal $\vec n(a,b,c)$ : $ax+by+cz+d=0$. Normal à $(ABC)$ : $\overrightarrow{AB}\wedge\overrightarrow{AC}$.`,
  r`Distance de $M(x_0,y_0,z_0)$ au plan : $d=\frac{|ax_0+by_0+cz_0+d|}{\sqrt{a^2+b^2+c^2}}$.`,
  r`Droite passant par $A$ de vecteur directeur $\vec u$ : $x=x_A+\alpha t$, $y=y_A+\beta t$, $z=z_A+\gamma t$.`]},
 {h: "Sphère", pts: [
  r`Sphère de centre $\Omega(a,b,c)$, rayon $R$ : $(x-a)^2+(y-b)^2+(z-c)^2=R^2$.`,
  r`Position sphère / plan avec $d=d(\Omega,P)$ : $d>R$ vide ; $d=R$ tangent ; $d<R$ cercle de rayon $\sqrt{R^2-d^2}$ et de centre $H$, projeté orthogonal de $\Omega$ sur $P$.`]}
],
astuces: [
 r`Produit vectoriel: اكتب les coordonnées في colonnes وعاود الأولى والثانية تحت، وبعد "croix". **ثبّت ديما** بالـ produit scalaire مع $\overrightarrow{AB}$ (لازم 0).`,
 r`Équation du plan: بعد ما تلقاها، عوّض $A$، $B$ و$C$ الثلاثة. إذا واحد ما يمشيش، فمّا غلطة في le produit vectoriel.`,
 r`Sphère tangente à un plan: $R=d(\Omega,P)$ مباشرة.`,
 r`Projeté orthogonal $H$ متاع $\Omega$: droite $\Omega+t\vec n$ وعوّض في le plan باش تلقى $t$.`,
 r`Volume: إذا عندك l'aire و la distance، $V=\frac13\times\text{aire de la base}\times\text{hauteur}$ أسهل.`
],
erreurs: [
 r`تغلط في الـ signe متاع الـ composante الثانية في le produit vectoriel.`,
 r`تنسى la valeur absolue في la distance.`,
 r`Rayon du cercle d'intersection: $\sqrt{R^2-d^2}$ موش $R-d$.`
],
mindmap: {c: "Géométrie dans l'espace", b: [
 {t: "Produits", k: ["Scalaire : orthogonalité", "Vectoriel : vecteur normal", "Aire = ½‖AB ∧ AC‖"]},
 {t: "Plan", k: ["ax + by + cz + d = 0", "Vérifier A, B, C", "Distance point-plan"]},
 {t: "Droite", k: ["Représentation paramétrique", "Intersection droite-plan"]},
 {t: "Sphère", k: ["Centre, rayon", "Tangence : d = R", "Cercle : √(R² − d²)"]},
 {t: "Volume", k: ["⅙|(AB ∧ AC)·AD|", "⅓ × base × hauteur"]}
]},
videos: [
 {t: "Produit scalaire, produit vectoriel, déterminant — partie 1", u: "https://www.youtube.com/watch?v=ANKVxXfk8uQ", src: "Cours en français"},
 {t: "Bac Tunisie Sc. Exp 2025 — géométrie dans l'espace corrigé", u: "https://www.youtube.com/watch?v=okfx7V_hyUc", src: "Bac tunisien"}
],
ex: [
 {n: 1, lvl: 1, t: "Plan passant par trois points", e: r`$A(1,0,0)$, $B(0,2,0)$, $C(0,0,3)$. Calculer $\overrightarrow{AB}\wedge\overrightarrow{AC}$, une équation du plan $(ABC)$ et l'aire du triangle $ABC$.`,
  h: r`$\overrightarrow{AB}(-1,2,0)$، $\overrightarrow{AC}(-1,0,3)$.`,
  s: r`$\overrightarrow{AB}\wedge\overrightarrow{AC}=(2\cdot3-0\cdot0,\ 0\cdot(-1)-(-1)\cdot3,\ (-1)\cdot0-2\cdot(-1))=(6,3,2)$.
$(ABC)$ : $6x+3y+2z+d=0$ avec $A$ : $d=-6$. Donc $6x+3y+2z-6=0$ (vérifié pour $B$ et $C$).
Aire $=\frac12\sqrt{36+9+4}=\frac72$.`},
 {n: 2, lvl: 1, t: "Distance et volume", e: r`Avec l'exercice 1 : calculer la distance de $O$ au plan $(ABC)$ et le volume du tétraèdre $OABC$.`,
  h: r`$V=\frac13\times\text{aire}\times d$.`,
  s: r`$d(O,(ABC))=\frac{|-6|}{\sqrt{49}}=\frac67$.
$V=\frac13\times\frac72\times\frac67=1$ (on retrouve $\frac{1\times2\times3}{6}=1$).`},
 {n: 3, lvl: 2, t: "Sphère coupée par un plan", e: r`$(S)$ : $x^2+y^2+z^2-2x+4y-2z-3=0$ et $P$ : $x+2y+2z+4=0$.
1) Centre et rayon de $(S)$. 2) Montrer que $P$ coupe $(S)$ suivant un cercle dont on précisera le centre et le rayon.`,
  h: r`Forme canonique: $(x-1)^2+(y+2)^2+(z-1)^2=\dots$`,
  s: r`1) $(x-1)^2+(y+2)^2+(z-1)^2=3+1+4+1=9$ : centre $\Omega(1,-2,1)$, $R=3$.
2) $d(\Omega,P)=\frac{|1-4+2+4|}{3}=1<3$ : cercle de rayon $\sqrt{9-1}=2\sqrt2$.
Centre $H=\Omega-\frac{3}{9}(1,2,2)=\left(\frac23,-\frac83,\frac13\right)$ (car $1-4+2+4=3$ et $\|\vec n\|^2=9$).`},
 {n: 4, lvl: 2, t: "Intersection droite-plan", e: r`$D$ : $x=1+t$, $y=2t$, $z=-1+t$ ($t\in\mathbb R$) et $P$ : $x+y+z=3$. Déterminer $D\cap P$.`,
  h: r`عوّض في $P$.`,
  s: r`$(1+t)+2t+(-1+t)=3\iff4t=3\iff t=\frac34$. Point d'intersection : $\left(\frac74,\frac32,-\frac14\right)$.`},
 {n: 5, lvl: 3, t: "Sphère tangente", e: r`$\Omega(1,1,1)$ et $P$ : $2x-y+2z+3=0$. Déterminer le rayon de la sphère de centre $\Omega$ tangente à $P$ et le point de contact.`,
  h: r`$R=d(\Omega,P)$؛ point de contact = projeté orthogonal.`,
  s: r`$R=\frac{|2-1+2+3|}{3}=2$.
Contact $H=\Omega-\frac{6}{9}(2,-1,2)=\left(-\frac13,\frac53,-\frac13\right)$. Vérif : $-\frac23-\frac53-\frac23+3=0$ ✓.`}
]
},
{
id: "probas", num: 10, title: "Probabilités", topic: "probas",
figure: "tree",
tounsi: r`les probabilités جات في كل باك sciences من 2017 لـ 2026 (إلا 2020 ما عندناش المعطيات). l'exercice عادة: arbre pondéré، probabilités conditionnelles، formule des probabilités totales، وبعد variable aléatoire ولا loi binomiale. 3 لـ 4 points ساهلين كان تقرا l'énoncé بالشويّة.`,
resume: [
 {h: "Probabilités conditionnelles", pts: [
  r`$p_A(B)=p(B/A)=\frac{p(A\cap B)}{p(A)}$ ; donc $p(A\cap B)=p(A)\,p(B/A)$.`,
  r`**Probabilités totales** : $p(B)=p(A)p(B/A)+p(\bar A)p(B/\bar A)$.`,
  r`$A$, $B$ indépendants $\iff p(A\cap B)=p(A)p(B)$.`,
  r`Bayes : $p(A/B)=\frac{p(A)p(B/A)}{p(B)}$.`]},
 {h: "Variable aléatoire", pts: [
  r`Loi de $X$ : tableau des $x_i$ et $p(X=x_i)$, avec $\sum p_i=1$.`,
  r`$E(X)=\sum x_ip_i$ ; $V(X)=\sum x_i^2p_i-E(X)^2$ ; $\sigma=\sqrt{V(X)}$.`,
  r`Fonction de répartition : $F(x)=p(X\le x)$.`]},
 {h: "Loi binomiale", pts: [
  r`$n$ épreuves de Bernoulli **identiques et indépendantes**, succès de probabilité $p$ : $X\sim\mathcal B(n,p)$.`,
  r`$p(X=k)=C_n^k\,p^k(1-p)^{n-k}$ ; $E(X)=np$ ; $V(X)=np(1-p)$.`,
  r`$p(X\ge1)=1-(1-p)^n$.`]}
],
astuces: [
 r`ابدا ديما بـ **arbre pondéré** حتى كان ما طلبوهش: يوضّح كل شي ويتجنّبك الغلطات.`,
 r`"Au moins un" ⇒ استعمل l'événement contraire: $1-p(\text{aucun})$.`,
 r`Loi binomiale: لازم تكتب الجملة "épreuves identiques et indépendantes, deux issues, succès de probabilité $p$". هاذي فيها نقطة.`,
 r`"Plus petit $n$ tel que $1-q^n\ge a$": $q^n\le1-a$ ⇒ $n\ge\frac{\ln(1-a)}{\ln q}$ (رد بالك: $\ln q<0$ تقلب l'inégalité).`,
 r`Loi de $X$: ثبّت اللي $\sum p_i=1$ قبل ما تحسب $E(X)$.`
],
erreurs: [
 r`تخلّط $p(B/A)$ مع $p(A\cap B)$.`,
 r`تنسى تقلب l'inégalité كي تقسم على $\ln q<0$.`,
 r`تستعمل la loi binomiale في tirages sans remise.`
],
mindmap: {c: "Probabilités", b: [
 {t: "Conditionnelle", k: ["p(B/A) = p(A∩B)/p(A)", "Arbre pondéré", "Bayes"]},
 {t: "Probabilités totales", k: ["Partition A, Ā", "Somme des branches"]},
 {t: "Variable aléatoire", k: ["Loi de X", "E(X), V(X), σ", "Σ pᵢ = 1"]},
 {t: "Loi binomiale", k: ["Identiques, indépendantes", "C(n,k) pᵏ (1 − p)ⁿ⁻ᵏ", "E = np"]},
 {t: "Astuces bac", k: ["Au moins un : contraire", "n minimal avec ln", "Justifier la binomiale"]}
]},
videos: [
 {t: "Révisions bac : probabilités (arbre, loi binomiale)", u: "https://www.youtube.com/watch?v=nRRQL_Lza2g", src: "Cours en français"},
 {t: "Bac Tunisie Sc. Exp 2024 — exercice 2 probabilités corrigé", u: "https://www.youtube.com/watch?v=CbdiFt8t6zE", src: "Bac tunisien"}
],
ex: [
 {n: 1, lvl: 1, t: "Arbre et Bayes", e: r`$p(A)=0{,}4$, $p(B/A)=0{,}7$, $p(B/\bar A)=0{,}2$. Calculer $p(B)$ puis $p(A/B)$.`,
  h: r`Probabilités totales.`,
  s: r`$p(B)=0{,}4\times0{,}7+0{,}6\times0{,}2=0{,}28+0{,}12=0{,}4$.
$p(A/B)=\frac{0{,}28}{0{,}4}=0{,}7$.`},
 {n: 2, lvl: 1, t: "Loi binomiale", e: r`$X\sim\mathcal B(5\,;\,0{,}2)$. Calculer $p(X=2)$, $p(X\ge1)$ et $E(X)$.`,
  h: r`$p(X\ge1)=1-p(X=0)$.`,
  s: r`$p(X=2)=C_5^2(0{,}2)^2(0{,}8)^3=10\times0{,}04\times0{,}512=0{,}2048$.
$p(X\ge1)=1-0{,}8^5=1-0{,}32768=0{,}67232$. $E(X)=5\times0{,}2=1$.`},
 {n: 3, lvl: 2, t: "Tirage simultané", e: r`Une urne contient 3 boules rouges et 2 blanches. On tire simultanément 2 boules. $X$ = nombre de boules rouges. Donner la loi de $X$ et $E(X)$.`,
  h: r`$C_5^2=10$ tirages possibles.`,
  s: r`$p(X=0)=\frac{C_2^2}{10}=\frac1{10}$ ; $p(X=1)=\frac{3\times2}{10}=\frac6{10}$ ; $p(X=2)=\frac{C_3^2}{10}=\frac3{10}$ (somme 1 ✓).
$E(X)=0+\frac6{10}+\frac6{10}=1{,}2$.`},
 {n: 4, lvl: 2, t: "Plus petit n", e: r`Un tireur atteint la cible avec la probabilité $0{,}1$ à chaque tir (tirs indépendants). Combien de tirs faut-il au minimum pour que la probabilité d'atteindre au moins une fois la cible soit $\ge0{,}95$ ?`,
  h: r`$1-0{,}9^n\ge0{,}95$.`,
  s: r`$1-0{,}9^n\ge0{,}95\iff0{,}9^n\le0{,}05\iff n\ln0{,}9\le\ln0{,}05\iff n\ge\frac{\ln0{,}05}{\ln0{,}9}\approx28{,}4$ (on divise par $\ln0{,}9<0$).
Il faut au minimum **29 tirs**.`},
 {n: 5, lvl: 3, t: "Test de dépistage", e: r`Une maladie touche 2 % d'une population. Un test est positif chez 95 % des malades et chez 3 % des non-malades.
1) Calculer la probabilité qu'un test soit positif. 2) Un test est positif : probabilité que la personne soit malade ? 3) On teste 10 personnes indépendamment ; $X$ = nombre de tests positifs. Calculer $p(X=0)$.`,
  h: r`2) Bayes. 3) $X\sim\mathcal B(10\,;\,p(T))$.`,
  s: r`1) $p(T)=0{,}02\times0{,}95+0{,}98\times0{,}03=0{,}019+0{,}0294=0{,}0484$.
2) $p(M/T)=\frac{0{,}019}{0{,}0484}\approx0{,}393$ : moins de 40 % ! Un test positif ne suffit pas.
3) $X\sim\mathcal B(10\,;\,0{,}0484)$ : $p(X=0)=(0{,}9516)^{10}\approx0{,}609$.`}
]
},
{
id: "stats", num: 11, title: "Statistiques à deux variables", topic: "stats",
figure: "scatter",
tounsi: r`les statistiques à deux variables: nuage de points، point moyen، covariance، coefficient de corrélation، droite de régression، وبعد prévision. جات 5 مرّات بين 2010 و2016 وما رجعتش من بعد. راجعها بالخفيف، أما ما تتجاهلهاش.`,
resume: [
 {h: "Paramètres", pts: [
  r`Point moyen $G(\bar x,\bar y)$.`,
  r`$V(x)=\frac1n\sum x_i^2-\bar x^2$ ; $\mathrm{cov}(x,y)=\frac1n\sum x_iy_i-\bar x\bar y$.`,
  r`Coefficient de corrélation : $r=\frac{\mathrm{cov}(x,y)}{\sigma_x\sigma_y}$, $-1\le r\le1$. Si $|r|$ est proche de 1, ajustement affine justifié.`]},
 {h: "Droite de régression (moindres carrés)", pts: [
  r`$D_{y/x}$ : $y=ax+b$ avec $a=\frac{\mathrm{cov}(x,y)}{V(x)}$ et $b=\bar y-a\bar x$ (elle passe par $G$).`,
  r`Prévision : remplacer $x$ par la valeur donnée.`]},
 {h: "Ajustement exponentiel", pts: [
  r`Si $y$ croît « géométriquement », poser $z=\ln y$, ajuster $z=at+b$, puis $y=e^{b}\left(e^{a}\right)^t$.`]}
],
astuces: [
 r`استعمل la calculatrice في mode statistique باش تثبّت $r$، $a$ و$b$، أما اكتب les formules في الكوبي.`,
 r`$a$ و$r$ عندهم نفس الـ signe (signe متاع la covariance).`,
 r`Ajustement exponentiel: ما تنساش ترجع من $z$ لـ $y$ بـ $y=e^z$.`
],
erreurs: [
 r`تنسى $-\bar x\bar y$ في la covariance.`,
 r`تقسم على $\sigma_x$ عوض $V(x)$ في حساب $a$.`
],
mindmap: {c: "Statistiques à deux variables", b: [
 {t: "Nuage", k: ["Points (xᵢ, yᵢ)", "Point moyen G"]},
 {t: "Paramètres", k: ["V(x)", "cov(x, y)", "r = cov / (σx σy)"]},
 {t: "Régression", k: ["a = cov / V(x)", "b = ȳ − a x̄", "Prévision"]},
 {t: "Exponentiel", k: ["z = ln y", "y = e^b (e^a)^t"]}
]},
videos: [
 {t: "Statistique à deux variables — cours + exercice (classe SE)", u: "https://www.youtube.com/watch?v=DCpt6RjlOYc", src: "Cours en anglais/français"},
 {t: "Corrélation et ajustement linéaire", u: "https://www.youtube.com/watch?v=AYNop5CnIkw", src: "Cours en français"}
],
ex: [
 {n: 1, lvl: 1, t: "Droite de régression", e: r`$x$ : 1, 2, 3, 4, 5 ; $y$ : 2, 4, 5, 4, 5. Calculer $G$, $V(x)$, $\mathrm{cov}(x,y)$ et la droite $D_{y/x}$.`,
  h: r`$\sum x_iy_i=66$.`,
  s: r`$\bar x=3$, $\bar y=4$ : $G(3,4)$.
$V(x)=\frac{55}5-9=2$ ; $\mathrm{cov}=\frac{66}5-12=1{,}2$.
$a=\frac{1{,}2}2=0{,}6$, $b=4-0{,}6\times3=2{,}2$ : $y=0{,}6x+2{,}2$.`},
 {n: 2, lvl: 1, t: "Corrélation et prévision", e: r`Avec l'exercice 1, calculer $r$ et estimer $y$ pour $x=7$.`,
  h: r`$V(y)=\frac{86}5-16$.`,
  s: r`$V(y)=17{,}2-16=1{,}2$ ; $r=\frac{1{,}2}{\sqrt{2\times1{,}2}}\approx0{,}775$ (corrélation moyenne).
Pour $x=7$ : $y\approx0{,}6\times7+2{,}2=6{,}4$.`},
 {n: 3, lvl: 2, t: "Ajustement exponentiel", e: r`$t$ : 0, 1, 2, 3 ; $y$ : 2 ; 3 ; 4,5 ; 6,75. On pose $z=\ln y$. Montrer que $z$ est une fonction affine de $t$, en déduire $y$ en fonction de $t$ et estimer $y$ pour $t=5$.`,
  h: r`$\frac{3}{2}=\frac{4{,}5}{3}=\frac{6{,}75}{4{,}5}=1{,}5$.`,
  s: r`Chaque valeur est multipliée par $1{,}5$ : $y=2\times1{,}5^t$, donc $z=\ln2+t\ln1{,}5$ (affine, $r=1$).
Pour $t=5$ : $y=2\times1{,}5^5=15{,}1875$.`}
]
}
];
