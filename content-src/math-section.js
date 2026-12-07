// Chapters taught only in the Maths section (plus Matrices for Éco-Gestion).
const r = String.raw;
module.exports = [
{
id: "arith", title: "Arithmétique", topic: "arith", figure: null,
tounsi: r`l'arithmétique هي دراسة الأعداد الصحيحة: divisibilité، congruences، PGCD، Bézout، Gauss، nombres premiers و le petit théorème de Fermat. في باك section maths، ديما تقريبا فمّا exercice d'arithmétique (ولا جزء منو). السرّ: congruences modulo n تخدمهم كيف المعادلات العاديين.`,
resume: [
 {h: "Divisibilité et division euclidienne", pts: [
  r`$a\mid b\iff\exists k\in\mathbb Z,\ b=ka$. Si $a\mid b$ et $a\mid c$ alors $a\mid(bu+cv)$.`,
  r`Division euclidienne : $a=bq+r$ avec $0\le r<b$ ($b>0$).`]},
 {h: "Congruences", pts: [
  r`$a\equiv b\ [n]\iff n\mid(a-b)$.`,
  r`Compatibles avec $+$, $\times$ et les puissances : $a\equiv b\ [n]\Rightarrow a^k\equiv b^k\ [n]$.`,
  r`Méthode : trouver une puissance $a^p\equiv1\ [n]$, puis écrire l'exposant $k=pq+r$.`]},
 {h: "PGCD, Bézout, Gauss", pts: [
  r`Algorithme d'Euclide : $\mathrm{PGCD}(a,b)=\mathrm{PGCD}(b,r)$.`,
  r`**Bézout** : $a$ et $b$ premiers entre eux $\iff\exists(u,v)\in\mathbb Z^2,\ au+bv=1$.`,
  r`**Gauss** : si $a\mid bc$ et $\mathrm{PGCD}(a,b)=1$ alors $a\mid c$.`,
  r`$ax+by=c$ a des solutions $\iff\mathrm{PGCD}(a,b)\mid c$.`]},
 {h: "Nombres premiers", pts: [
  r`Tout entier $n\ge2$ se décompose de façon unique en produit de facteurs premiers.`,
  r`**Petit théorème de Fermat** : $p$ premier et $p\nmid a$ ⇒ $a^{p-1}\equiv1\ [p]$ ; pour tout $a$ : $a^p\equiv a\ [p]$.`]}
],
astuces: [
 r`باش تلقى le reste متاع $a^k$ modulo $n$: لوّج على أصغر $p$ اللي $a^p\equiv1\ [n]$، وبعد قسّم $k$ على $p$.`,
 r`Équation $ax+by=c$: لقى solution particulière (بالـ Euclide ولا بالتجربة)، اطرح، وبعد طبّق **Gauss**.`,
 r`Divisibilité par 6 ولا 24: استعمل le produit de nombres consécutifs، ولا tableau de congruences.`,
 r`Tableau des restes (modulo 3، 4، 5…) يحلّ برشا أسئلة "montrer que… n'a pas de solution".`
],
erreurs: [
 r`تقسم في congruence: $2a\equiv2b\ [4]$ ما يعطيش $a\equiv b\ [4]$.`,
 r`تنسى الشرط $\mathrm{PGCD}=1$ قبل ما تستعمل Gauss.`
],
mindmap: {c: "Arithmétique", b: [
 {t: "Divisibilité", k: ["a | b", "Division euclidienne", "Combinaisons linéaires"]},
 {t: "Congruences", k: ["a ≡ b [n]", "Puissances", "Tableau des restes"]},
 {t: "PGCD", k: ["Euclide", "Bézout", "Gauss"]},
 {t: "Premiers", k: ["Décomposition", "Fermat : a^(p−1) ≡ 1"]},
 {t: "Équations", k: ["ax + by = c", "Solution particulière", "Solution générale"]}
]},
videos: [],
ex: [
 {n: 1, lvl: 1, t: "Reste d'une puissance", e: r`Déterminer le reste de la division euclidienne de $2^{2026}$ par 7.`,
  h: r`$2^3\equiv1\ [7]$.`,
  s: r`$2^3=8\equiv1\ [7]$ et $2026=3\times675+1$. Donc $2^{2026}=(2^3)^{675}\times2\equiv2\ [7]$. Le reste est 2.`},
 {n: 2, lvl: 1, t: "Algorithme d'Euclide", e: r`Calculer $\mathrm{PGCD}(1071,462)$.`,
  h: r`Divisions successives.`,
  s: r`$1071=2\times462+147$ ; $462=3\times147+21$ ; $147=7\times21+0$. $\mathrm{PGCD}=21$.`},
 {n: 3, lvl: 2, t: "Équation diophantienne", e: r`Résoudre dans $\mathbb Z^2$ : $5x+3y=1$.`,
  h: r`Solution particulière $(2,-3)$.`,
  s: r`$5\times2+3\times(-3)=1$. Par différence : $5(x-2)=-3(y+3)$. 3 divise $5(x-2)$ et $\mathrm{PGCD}(3,5)=1$, donc (Gauss) $x-2=3k$, puis $y+3=-5k$.
$S=\{(2+3k,\ -3-5k),\ k\in\mathbb Z\}$.`},
 {n: 4, lvl: 2, t: "Divisibilité par 6", e: r`Montrer que pour tout entier $n$, $n^3-n$ est divisible par 6.`,
  h: r`$n^3-n=(n-1)n(n+1)$.`,
  s: r`$n^3-n=(n-1)n(n+1)$ est le produit de trois entiers consécutifs : l'un est multiple de 3 et au moins un est pair. Comme 2 et 3 sont premiers entre eux, $6\mid n^3-n$.`},
 {n: 5, lvl: 2, t: "Petit théorème de Fermat", e: r`Déterminer le reste de $3^{100}$ modulo 13.`,
  h: r`$3^3\equiv1\ [13]$.`,
  s: r`$3^3=27\equiv1\ [13]$ et $100=3\times33+1$, donc $3^{100}\equiv3\ [13]$. (Fermat donne aussi $3^{12}\equiv1$.)`},
 {n: 6, lvl: 3, t: "Équation sans solution", e: r`1) Donner les restes possibles de $x^2$ modulo 5. 2) En déduire que l'équation $x^2-5y^2=2$ n'a pas de solution dans $\mathbb Z^2$.`,
  h: r`Tableau: $x\equiv0,1,2,3,4$.`,
  s: r`1) $x\equiv0,1,2,3,4\ [5]$ donne $x^2\equiv0,1,4,4,1$ : les restes sont 0, 1, 4.
2) Si $x^2-5y^2=2$ alors $x^2\equiv2\ [5]$, impossible. Pas de solution.`}
]
},
{
id: "isometries", title: "Isométries du plan", topic: "isometries", figure: null,
tounsi: r`isométrie هي application تحافظ على les distances: translation، rotation، symétrie orthogonale. الفكرة الكبيرة: كل isométrie هي composée de symétries orthogonales، وعندك قواعد تعرف بيها nature متاع la composée مباشرة. بالـ complexes، كل شي يولّي écriture $z'=az+b$ ولا $z'=a\bar z+b$.`,
resume: [
 {h: "Définitions", pts: [
  r`Une isométrie conserve les distances : $f(M)f(N)=MN$. Elle conserve alignement, milieu, angles géométriques, parallélisme, orthogonalité.`,
  r`Une isométrie qui fixe trois points non alignés est l'identité ; qui fixe deux points distincts $A$, $B$ : l'identité ou la symétrie d'axe $(AB)$.`]},
 {h: "Composée de deux symétries orthogonales", pts: [
  r`$D\parallel D'$ : $S_{D}\circ S_{D'}$ est la translation de vecteur $2\vec u$, où $\vec u$ va de $D'$ vers $D$ perpendiculairement.`,
  r`$D$ et $D'$ sécantes en $O$ : $S_D\circ S_{D'}$ est la rotation de centre $O$ et d'angle $2(\widehat{D',D})$.`,
  r`Toute translation et toute rotation s'écrivent comme composée de deux symétries orthogonales (une des droites peut être choisie).`]},
 {h: "Écriture complexe", pts: [
  r`Translation de vecteur $\vec w(b)$ : $z'=z+b$.`,
  r`Rotation de centre $\Omega(\omega)$, d'angle $\theta$ : $z'-\omega=e^{i\theta}(z-\omega)$.`,
  r`Symétrie d'axe $(Ox)$ : $z'=\bar z$.`]}
],
astuces: [
 r`Composée de rotations: les angles يتزادو. Somme $\equiv0\ [2\pi]$ ⇒ translation، وإلا rotation.`,
 r`باش تحدّد isométrie: لوّج على les points fixes قبل كل شي.`,
 r`Rotation بالـ complexes: centre = point fixe، حلّ $z=az+b$.`
],
erreurs: [
 r`تنسى اللي l'ordre يهمّ: $S_D\circ S_{D'}\ne S_{D'}\circ S_D$ في الحالة العامة.`,
 r`تكتب l'angle $(\widehat{D,D'})$ عوض $(\widehat{D',D})$.`
],
mindmap: {c: "Isométries du plan", b: [
 {t: "Types", k: ["Translation", "Rotation", "Symétrie orthogonale", "Symétrie glissante"]},
 {t: "Propriétés", k: ["Conserve distances", "Points fixes", "Alignement, milieux"]},
 {t: "Composées", k: ["Axes parallèles : translation", "Axes sécants : rotation 2θ"]},
 {t: "Complexes", k: ["z' = z + b", "z' − ω = e^(iθ)(z − ω)", "z' = z̄"]}
]},
videos: [],
ex: [
 {n: 1, lvl: 1, t: "Rotation en complexes", e: r`Donner l'écriture complexe de la rotation de centre $\Omega(1+i)$ et d'angle $\frac\pi2$.`,
  h: r`$z'-\omega=i(z-\omega)$.`,
  s: r`$z'=i(z-1-i)+1+i=iz+2$. Vérification : $\Omega$ est fixe : $i(1+i)+2=1+i$ ✓.`},
 {n: 2, lvl: 1, t: "Axes parallèles", e: r`$D:x=1$ et $D':x=3$. Déterminer $S_D\circ S_{D'}$.`,
  h: r`Vecteur $2\vec u$ de $D'$ vers $D$.`,
  s: r`De $D'$ vers $D$ : $\vec u(-2,0)$. $S_D\circ S_{D'}$ est la translation de vecteur $(-4,0)$. (Exemple : $(3,0)\mapsto(3,0)\mapsto(-1,0)$.)`},
 {n: 3, lvl: 2, t: "Composées de rotations", e: r`1) Déterminer $R(O,\frac\pi3)\circ R(O,\frac\pi6)$. 2) Nature de $R(A,\frac\pi2)\circ R(B,-\frac\pi2)$ pour $A\ne B$ ?`,
  h: r`Somme des angles.`,
  s: r`1) Rotation de centre $O$, d'angle $\frac\pi2$.
2) Somme des angles $=0$ : c'est une **translation**.`},
 {n: 4, lvl: 2, t: "Identifier une isométrie", e: r`$f$ : $z'=-\bar z+2$. Déterminer la nature de $f$.`,
  h: r`$z=x+iy$.`,
  s: r`$z'=-(x-iy)+2=(2-x)+iy$ : $x'=2-x$, $y'=y$. Les points fixes vérifient $x=1$ : $f$ est la symétrie orthogonale d'axe $x=1$.`},
 {n: 5, lvl: 3, t: "Triangle équilatéral", e: r`$ABC$ équilatéral direct. Déterminer $S_{(AB)}\circ S_{(AC)}$.`,
  h: r`$(\widehat{\overrightarrow{AC},\overrightarrow{AB}})=-\frac\pi3$.`,
  s: r`Axes sécants en $A$ : rotation de centre $A$ et d'angle $2(\widehat{AC,AB})=2\times\left(-\frac\pi3\right)=-\frac{2\pi}3$.`}
]
},
{
id: "deplacements", title: "Déplacements et antidéplacements", topic: "isometries", figure: null,
tounsi: r`déplacement هو isométrie تحافظ على les angles orientés (translation ولا rotation)، و antidéplacement تقلبهم (symétrie orthogonale ولا symétrie glissante). بالـ complexes: déplacement ⇔ $z'=az+b$ مع $|a|=1$؛ antidéplacement ⇔ $z'=a\bar z+b$ مع $|a|=1$. سؤال كلاسيكي: "montrer qu'il existe un unique déplacement f tel que f(A)=A' et f(B)=B'".`,
resume: [
 {h: "Déplacements", pts: [
  r`Isométrie qui conserve les angles orientés : translation ou rotation.`,
  r`Écriture complexe $z'=az+b$, $|a|=1$ : $a=1$ translation ; $a=e^{i\theta}\ne1$ rotation d'angle $\theta$, centre $\omega=\frac{b}{1-a}$.`,
  r`Si $AB=A'B'\ne0$, il existe un **unique** déplacement $f$ tel que $f(A)=A'$ et $f(B)=B'$ ; son angle est $(\widehat{\overrightarrow{AB},\overrightarrow{A'B'}})$.`]},
 {h: "Antidéplacements", pts: [
  r`Isométrie qui change les angles orientés en leurs opposés : symétrie orthogonale ou symétrie glissante.`,
  r`Écriture complexe $z'=a\bar z+b$, $|a|=1$. Si $f$ a des points fixes : symétrie orthogonale ; sinon : symétrie glissante.`,
  r`Composée de deux antidéplacements : un déplacement ; d'un déplacement et d'un antidéplacement : un antidéplacement.`]}
],
astuces: [
 r`Unique déplacement: حلّ système $\{a z_A+b=z_{A'},\ a z_B+b=z_{B'}\}$.`,
 r`Antidéplacement: إذا $f\circ f=\mathrm{id}$ وعندها points fixes، هي symétrie orthogonale. l'axe = ensemble des points fixes.`,
 r`Angle متاع déplacement = $\arg a$. ما تنساش: $|a|$ لازم 1 وإلا هي similitude.`
],
erreurs: [
 r`تعتبر $z'=2iz+1$ déplacement: $|a|=2$، هاذي similitude.`
],
mindmap: {c: "Déplacements et antidéplacements", b: [
 {t: "Déplacement", k: ["Translation, rotation", "z' = az + b, |a| = 1", "Angle = arg a"]},
 {t: "Antidéplacement", k: ["Symétrie orthogonale", "Symétrie glissante", "z' = a z̄ + b"]},
 {t: "Existence", k: ["AB = A'B'", "Unique f(A) = A', f(B) = B'"]},
 {t: "Composées", k: ["Dépl ∘ dépl = dépl", "Anti ∘ anti = dépl", "Dépl ∘ anti = anti"]}
]},
videos: [],
ex: [
 {n: 1, lvl: 1, t: "Reconnaître une rotation", e: r`$f$ : $z'=\dfrac{1+i}{\sqrt2}z+1$. Nature et éléments caractéristiques.`,
  h: r`$a=e^{i\pi/4}$.`,
  s: r`$|a|=1$, $a=e^{i\pi/4}\ne1$ : rotation d'angle $\frac\pi4$ et de centre $\omega=\frac{1}{1-e^{i\pi/4}}$.`},
 {n: 2, lvl: 1, t: "Translation", e: r`Nature de $z'=z+2-i$.`,
  h: r`$a=1$.`,
  s: r`Translation de vecteur $\vec w(2,-1)$.`},
 {n: 3, lvl: 2, t: "Unique déplacement", e: r`$A(0)$, $B(1)$, $A'(i)$, $B'(2i)$. Déterminer le déplacement $f$ tel que $f(A)=A'$, $f(B)=B'$.`,
  h: r`$f(z)=az+b$.`,
  s: r`$AB=A'B'=1$. $b=i$ et $a+b=2i$, donc $a=i$ : $f(z)=iz+i$.
Rotation d'angle $\frac\pi2$, centre $\omega=\frac{i}{1-i}=\frac{-1+i}{2}$.`},
 {n: 4, lvl: 2, t: "Antidéplacement", e: r`$g$ : $z'=i\bar z$. Montrer que $g$ est une symétrie orthogonale et préciser son axe.`,
  h: r`Points fixes.`,
  s: r`$g\circ g(z)=i\,\overline{i\bar z}=i(-i)z=z$. Points fixes : $x+iy=i(x-iy)=y+ix\iff x=y$.
$g$ est la symétrie d'axe $y=x$.`},
 {n: 5, lvl: 3, t: "Composée rotation-symétrie", e: r`$r$ : rotation de centre $O$, d'angle $\frac\pi2$ ; $s$ : symétrie d'axe $(Ox)$. Déterminer $s\circ r$.`,
  h: r`$s\circ r(z)=\overline{iz}$.`,
  s: r`$s\circ r(z)=\overline{iz}=-i\bar z$ : antidéplacement. Points fixes : $x+iy=-y-ix\iff y=-x$. C'est la symétrie d'axe $y=-x$.`}
]
},
{
id: "similitudes", title: "Similitudes", topic: "similitudes", figure: null,
tounsi: r`la similitude تكبّر ولا تصغّر les distances بنفس le rapport $k$. Similitude directe: $z'=az+b$ (rapport $|a|$، angle $\arg a$، centre $\frac b{1-a}$). Indirecte: $z'=a\bar z+b$. ديما تنجم تكتبها composée متاع homothétie و rotation عندهم نفس le centre (forme réduite).`,
resume: [
 {h: "Définition et propriétés", pts: [
  r`$f$ similitude de rapport $k>0$ : $f(M)f(N)=k\,MN$. Elle conserve alignement, angles géométriques, rapports de distances ; multiplie les aires par $k^2$.`,
  r`Directe : conserve les angles orientés. Indirecte : les change en leurs opposés.`]},
 {h: "Similitude directe", pts: [
  r`Écriture $z'=az+b$, $a\ne0$. Rapport $|a|$, angle $\arg a$ ; si $a\ne1$, centre $\omega=\frac{b}{1-a}$.`,
  r`Forme réduite : $s=h(\Omega,k)\circ r(\Omega,\theta)=r\circ h$.`,
  r`Pour $A\ne B$ et $A'\ne B'$, il existe une unique similitude directe $f$ avec $f(A)=A'$, $f(B)=B'$ ; rapport $\frac{A'B'}{AB}$, angle $(\widehat{\overrightarrow{AB},\overrightarrow{A'B'}})$.`]},
 {h: "Similitude indirecte", pts: [
  r`Écriture $z'=a\bar z+b$, $a\ne0$ ; rapport $|a|$. Si $|a|\ne1$ : unique point fixe (centre), et $s=h(\Omega,k)\circ S_\Delta$.`]}
],
astuces: [
 r`Centre: حلّ $z=az+b$. Rapport: $|a|$. Angle: $\arg a$. ثلاثة أسطر وتوفى.`,
 r`Image d'un cercle: centre $\to$ image du centre، rayon $\times k$.`,
 r`$s\circ s$ متاع similitude indirecte de rapport $k$ هي homothétie de rapport $k^2$.`
],
erreurs: [
 r`تنسى اللي homothétie de rapport $-3$ عندها rapport de similitude 3 و angle $\pi$.`
],
mindmap: {c: "Similitudes", b: [
 {t: "Directe", k: ["z' = az + b", "Rapport |a|", "Angle arg a", "Centre b/(1 − a)"]},
 {t: "Indirecte", k: ["z' = a z̄ + b", "h ∘ symétrie"]},
 {t: "Propriétés", k: ["Distances × k", "Aires × k²", "Angles conservés"]},
 {t: "Astuces bac", k: ["Unique f(A) = A', f(B) = B'", "Image d'un cercle", "Forme réduite h ∘ r"]}
]},
videos: [],
ex: [
 {n: 1, lvl: 1, t: "Éléments caractéristiques", e: r`$f$ : $z'=(1+i)z+1$. Rapport, angle et centre.`,
  h: r`$|1+i|=\sqrt2$.`,
  s: r`Rapport $\sqrt2$, angle $\frac\pi4$, centre $\omega=\frac1{1-(1+i)}=\frac1{-i}=i$.`},
 {n: 2, lvl: 1, t: "Homothétie", e: r`Écriture complexe de l'homothétie de centre $\Omega(2)$ et de rapport $-3$.`,
  h: r`$z'-2=-3(z-2)$.`,
  s: r`$z'=-3z+8$.`},
 {n: 3, lvl: 2, t: "Similitude définie par deux points", e: r`Déterminer la similitude directe $f$ telle que $f(0)=1$ et $f(1)=1+2i$.`,
  h: r`$b=1$.`,
  s: r`$b=1$, $a+1=1+2i\Rightarrow a=2i$ : $f(z)=2iz+1$. Rapport 2, angle $\frac\pi2$, centre $\frac1{1-2i}=\frac{1+2i}5$.`},
 {n: 4, lvl: 2, t: "Image d'un cercle", e: r`$\mathcal C$ : cercle de centre $A(1)$ et de rayon 2. Image de $\mathcal C$ par $z'=2iz+3$ ?`,
  h: r`Centre ثم rayon × 2.`,
  s: r`Centre $2i\times1+3=3+2i$, rayon $2\times2=4$.`},
 {n: 5, lvl: 3, t: "Similitude indirecte", e: r`$s$ : $z'=2\bar z$. Nature de $s$ et de $s\circ s$.`,
  h: r`$s\circ s(z)=2\overline{2\bar z}$.`,
  s: r`$s=h(O,2)\circ S_{(Ox)}$ : similitude indirecte de rapport 2, centre $O$, axe $(Ox)$.
$s\circ s(z)=2\times2z=4z$ : homothétie de centre $O$ et de rapport 4.`}
]
},
{
id: "coniques", title: "Coniques", topic: "coniques", figure: "ellipse",
tounsi: r`conique هي ensemble des points $M$ اللي $MF=e\cdot MH$: $F$ foyer، $H$ projeté sur la directrice، $e$ excentricité. $e<1$ ellipse، $e=1$ parabole، $e>1$ hyperbole. في الباك: تعرّف la conique من équation، تلقى les foyers و les directrices، وتكتب tangente.`,
resume: [
 {h: "Définition", pts: [
  r`$\mathcal C=\{M:\ MF=e\cdot d(M,D)\}$. $e<1$ : ellipse ; $e=1$ : parabole ; $e>1$ : hyperbole.`]},
 {h: "Parabole", pts: [
  r`$y^2=2px$ ($p>0$) : foyer $F\left(\frac p2,0\right)$, directrice $x=-\frac p2$, sommet $O$.`,
  r`Tangente en $M_0(x_0,y_0)$ : $yy_0=p(x+x_0)$.`]},
 {h: "Ellipse", pts: [
  r`$\frac{x^2}{a^2}+\frac{y^2}{b^2}=1$ ($a>b>0$) : $c^2=a^2-b^2$, foyers $(\pm c,0)$, $e=\frac ca$, directrices $x=\pm\frac{a^2}c$.`,
  r`$MF+MF'=2a$. Tangente en $M_0$ : $\frac{xx_0}{a^2}+\frac{yy_0}{b^2}=1$.`]},
 {h: "Hyperbole", pts: [
  r`$\frac{x^2}{a^2}-\frac{y^2}{b^2}=1$ : $c^2=a^2+b^2$, foyers $(\pm c,0)$, $e=\frac ca$, asymptotes $y=\pm\frac bax$.`,
  r`$|MF-MF'|=2a$. Tangente en $M_0$ : $\frac{xx_0}{a^2}-\frac{yy_0}{b^2}=1$.`]}
],
astuces: [
 r`Équation مخلّطة ($4x^2+9y^2-8x=\dots$): **forme canonique** لكل variable، وبعد قسّم باش تولّي "$=1$".`,
 r`Ellipse: $c^2=a^2-b^2$. Hyperbole: $c^2=a^2+b^2$. حفظ الزوز مع بعض.`,
 r`إذا le centre موش $O$، les foyers يتزحزحو معاه: $(x_0\pm c,\ y_0)$.`
],
erreurs: [
 r`تخلّط $c^2=a^2-b^2$ (ellipse) مع $c^2=a^2+b^2$ (hyperbole).`,
 r`في parabole $y^2=8x$، $p=4$ موش 8.`
],
mindmap: {c: "Coniques", b: [
 {t: "Définition", k: ["MF = e · MH", "e < 1, = 1, > 1"]},
 {t: "Parabole", k: ["y² = 2px", "F(p/2, 0)", "x = −p/2"]},
 {t: "Ellipse", k: ["x²/a² + y²/b² = 1", "c² = a² − b²", "MF + MF' = 2a"]},
 {t: "Hyperbole", k: ["x²/a² − y²/b² = 1", "c² = a² + b²", "Asymptotes y = ±(b/a)x"]},
 {t: "Tangentes", k: ["Dédoublement", "x x₀/a² ± y y₀/b² = 1"]}
]},
videos: [],
ex: [
 {n: 1, lvl: 1, t: "Parabole", e: r`$\mathcal P$ : $y^2=8x$. Foyer et directrice.`,
  h: r`$2p=8$.`,
  s: r`$p=4$ : foyer $F(2,0)$, directrice $x=-2$.`},
 {n: 2, lvl: 1, t: "Ellipse", e: r`$\mathcal E$ : $\dfrac{x^2}{25}+\dfrac{y^2}9=1$. Sommets, foyers, excentricité.`,
  h: r`$c^2=25-9$.`,
  s: r`$a=5$, $b=3$, $c=4$. Sommets $(\pm5,0)$, $(0,\pm3)$ ; foyers $(\pm4,0)$ ; $e=\frac45$.`},
 {n: 3, lvl: 2, t: "Hyperbole", e: r`$\mathcal H$ : $\dfrac{x^2}{16}-\dfrac{y^2}9=1$. Foyers, excentricité, asymptotes.`,
  h: r`$c^2=16+9$.`,
  s: r`$c=5$ : foyers $(\pm5,0)$, $e=\frac54$, asymptotes $y=\pm\frac34x$.`},
 {n: 4, lvl: 2, t: "Reconnaître une conique", e: r`Nature de la courbe d'équation $4x^2+9y^2-8x-32=0$ ; préciser centre et foyers.`,
  h: r`$4(x-1)^2$.`,
  s: r`$4(x-1)^2-4+9y^2=32\iff\frac{(x-1)^2}9+\frac{y^2}4=1$.
Ellipse de centre $(1,0)$, $a=3$, $b=2$, $c=\sqrt5$ : foyers $(1\pm\sqrt5,0)$.`},
 {n: 5, lvl: 3, t: "Tangente à une ellipse", e: r`$\mathcal E$ : $\dfrac{x^2}4+y^2=1$. Vérifier que $M_0\left(\sqrt2,\frac{\sqrt2}2\right)\in\mathcal E$ et donner la tangente en $M_0$.`,
  h: r`Dédoublement.`,
  s: r`$\frac24+\frac12=1$ ✓. Tangente : $\frac{\sqrt2\,x}4+\frac{\sqrt2}2y=1\iff x+2y=2\sqrt2$.`}
]
},
{
id: "matrices", title: "Matrices et systèmes", topic: "matrices", figure: null,
tounsi: r`في section économie et gestion، les matrices تستعملهم باش تحلّ systèmes d'équations بسرعة. لازم تعرف تحسب produit، déterminant متاع 2×2، l'inverse، وتكتب système على شكل $AX=B$ ⇒ $X=A^{-1}B$. ديما ثبّت الحلّ في les équations.`,
resume: [
 {h: "Opérations", pts: [
  r`Somme terme à terme ; produit $AB$ : ligne de $A$ × colonne de $B$. En général $AB\ne BA$.`,
  r`Matrice identité $I$ : $AI=IA=A$.`]},
 {h: "Inverse", pts: [
  r`$A=\begin{pmatrix}a&b\\c&d\end{pmatrix}$, $\det A=ad-bc$. Si $\det A\ne0$ : $A^{-1}=\frac1{\det A}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$.`,
  r`Si $AB=I$ alors $B=A^{-1}$ (méthode pour les matrices 3×3 données dans l'énoncé).`]},
 {h: "Systèmes", pts: [
  r`Un système linéaire s'écrit $AX=B$. Si $A$ est inversible : $X=A^{-1}B$, solution unique.`,
  r`Méthode du pivot de Gauss : rendre le système triangulaire.`]}
],
astuces: [
 r`كي يعطيوك $B$ ويقولولك "calculer $AB$": غالبا $AB=kI$، إذا $A^{-1}=\frac1kB$.`,
 r`Problème économique (quantités، prix): سمّي les inconnues مليح وكتب système قبل الـ matrices.`,
 r`ديما **vérifie** الحلّ: عوّض في المعادلات الكل.`
],
erreurs: [
 r`تحسب $BA$ عوض $AB$ (l'ordre يهمّ).`,
 r`في $A^{-1}$ متاع 2×2 تنسى تبدّل $a$ و$d$ وتبدّل signes $b$ و$c$.`
],
mindmap: {c: "Matrices et systèmes", b: [
 {t: "Opérations", k: ["Somme", "Produit ligne × colonne", "AB ≠ BA"]},
 {t: "Inverse", k: ["det = ad − bc", "Formule 2×2", "AB = kI"]},
 {t: "Systèmes", k: ["AX = B", "X = A⁻¹B", "Pivot de Gauss"]},
 {t: "Astuces bac", k: ["Vérifier la solution", "Mise en équation"]}
]},
videos: [],
ex: [
 {n: 1, lvl: 1, t: "Produit de matrices", e: r`$A=\begin{pmatrix}1&2\\3&4\end{pmatrix}$, $B=\begin{pmatrix}0&1\\1&0\end{pmatrix}$. Calculer $A+B$, $AB$ et $BA$.`,
  h: r`Ligne × colonne.`,
  s: r`$A+B=\begin{pmatrix}1&3\\4&4\end{pmatrix}$, $AB=\begin{pmatrix}2&1\\4&3\end{pmatrix}$, $BA=\begin{pmatrix}3&4\\1&2\end{pmatrix}$ : $AB\ne BA$.`},
 {n: 2, lvl: 1, t: "Inverse 2×2", e: r`Calculer $\det A$ et $A^{-1}$ pour $A=\begin{pmatrix}1&2\\3&4\end{pmatrix}$.`,
  h: r`$\det A=-2$.`,
  s: r`$\det A=4-6=-2$ ; $A^{-1}=-\frac12\begin{pmatrix}4&-2\\-3&1\end{pmatrix}=\begin{pmatrix}-2&1\\\frac32&-\frac12\end{pmatrix}$.`},
 {n: 3, lvl: 2, t: "Système 2×2", e: r`Résoudre à l'aide d'une matrice : $\begin{cases}2x+y=5\\x-y=1\end{cases}$.`,
  h: r`$\det=-3$.`,
  s: r`$A=\begin{pmatrix}2&1\\1&-1\end{pmatrix}$, $\det A=-3$, $A^{-1}=\frac13\begin{pmatrix}1&1\\1&-2\end{pmatrix}$.
$X=A^{-1}\begin{pmatrix}5\\1\end{pmatrix}=\frac13\begin{pmatrix}6\\3\end{pmatrix}=\begin{pmatrix}2\\1\end{pmatrix}$ : $x=2$, $y=1$.`},
 {n: 4, lvl: 2, t: "Système 3×3", e: r`$A=\begin{pmatrix}1&1&1\\1&2&3\\1&3&6\end{pmatrix}$ et $B=\begin{pmatrix}3&-3&1\\-3&5&-2\\1&-2&1\end{pmatrix}$.
1) Calculer $AB$. 2) Résoudre $\begin{cases}x+y+z=6\\x+2y+3z=14\\x+3y+6z=25\end{cases}$.`,
  h: r`1) $AB=I$.`,
  s: r`1) $AB=I$, donc $A^{-1}=B$.
2) $X=B\begin{pmatrix}6\\14\\25\end{pmatrix}=\begin{pmatrix}18-42+25\\-18+70-50\\6-28+25\end{pmatrix}=\begin{pmatrix}1\\2\\3\end{pmatrix}$. Vérification : $1+2+3=6$ ✓.`},
 {n: 5, lvl: 3, t: "Problème de production", e: r`Une entreprise fabrique $x$ produits P1 et $y$ produits P2. Chaque P1 demande 2 h machine et 1 h de main-d'œuvre ; chaque P2 demande 3 h machine et 1 h de main-d'œuvre. On dispose de 120 h machine et 50 h de main-d'œuvre, toutes utilisées. Déterminer $x$ et $y$.`,
  h: r`$2x+3y=120$، $x+y=50$.`,
  s: r`$\begin{cases}2x+3y=120\\x+y=50\end{cases}$ : de la 2e, $x=50-y$, donc $100+y=120$, $y=20$, $x=30$. Vérification : $60+60=120$ ✓.`}
]
}
];
