// Extra exercises for the Sciences expérimentales maths chapters (merged by chapter id).
const r = String.raw;
module.exports = {
limites: [
 {n: 6, lvl: 1, t: "Formes 0/0", e: r`Calculer : a) $\lim_{x\to1}\dfrac{x^2-1}{x-1}$  b) $\lim_{x\to2}\dfrac{\sqrt{x+2}-2}{x-2}$.`,
  h: r`a) فاكتوريزي. b) l'expression conjuguée.`,
  s: r`a) $\frac{x^2-1}{x-1}=x+1\to2$.
b) $\frac{\sqrt{x+2}-2}{x-2}=\frac{(x+2)-4}{(x-2)(\sqrt{x+2}+2)}=\frac{1}{\sqrt{x+2}+2}\to\frac14$.`},
 {n: 7, lvl: 2, t: "Prolongement par continuité", e: r`1) $f(x)=\dfrac{\sin x}{x}$ pour $x\ne0$. Peut-on prolonger $f$ par continuité en 0 ?
2) $g(x)=\dfrac{x^2-4}{x-2}$ pour $x\ne2$. Même question en 2.`,
  h: r`احسب la limite: إذا finie، هي القيمة اللي تحطّها.`,
  s: r`1) $\lim_{x\to0}\frac{\sin x}{x}=1$ (finie) : on prolonge par $f(0)=1$.
2) $g(x)=x+2\to4$ : on prolonge par $g(2)=4$.`},
 {n: 8, lvl: 3, t: "Asymptote oblique", e: r`$f(x)=\dfrac{x^2+x+1}{x-1}$ sur $\mathbb R\setminus\{1\}$.
1) Vérifier que $f(x)=x+2+\dfrac{3}{x-1}$. 2) En déduire les asymptotes de $\mathcal C_f$ et la position de $\mathcal C_f$ par rapport à l'asymptote oblique.`,
  h: r`2) $f(x)-(x+2)=\frac{3}{x-1}$.`,
  s: r`1) $(x+2)(x-1)+3=x^2+x-2+3=x^2+x+1$ ✓.
2) $\lim_{x\to1^\pm}f=\pm\infty$ : asymptote verticale $x=1$. $f(x)-(x+2)=\frac3{x-1}\to0$ en $\pm\infty$ : asymptote oblique $\Delta:y=x+2$.
$\frac3{x-1}>0$ pour $x>1$ (courbe au-dessus de $\Delta$), $<0$ pour $x<1$ (au-dessous).`}
],
suites: [
 {n: 6, lvl: 1, t: "Suite arithmétique", e: r`$(u_n)$ arithmétique, $u_0=5$, raison $3$. Calculer $u_{10}$ et $S=u_0+u_1+\dots+u_{10}$.`,
  h: r`11 termes.`,
  s: r`$u_{10}=5+10\times3=35$. $S=\frac{11\,(5+35)}{2}=220$.`},
 {n: 7, lvl: 2, t: "Suite et croissances comparées", e: r`$u_n=\dfrac{n+1}{2^n}$. Montrer que $(u_n)$ est décroissante et calculer sa limite.`,
  h: r`قارن $\frac{u_{n+1}}{u_n}$ مع 1.`,
  s: r`$\frac{u_{n+1}}{u_n}=\frac{n+2}{2(n+1)}\le1\iff n+2\le2n+2\iff n\ge0$ : $(u_n)$ est décroissante.
$u_n=\frac{n}{e^{n\ln2}}+\frac{1}{2^n}\to0$ (croissances comparées).`},
 {n: 8, lvl: 3, t: "Méthode de Héron", e: r`$u_0=2$ et $u_{n+1}=\dfrac{u_n^2+1}{2u_n}$.
1) Montrer que $u_{n+1}-1=\dfrac{(u_n-1)^2}{2u_n}$ et en déduire que $u_n\ge1$. 2) Montrer que $(u_n)$ est décroissante. 3) Calculer sa limite.`,
  h: r`2) $u_{n+1}-u_n=\frac{1-u_n^2}{2u_n}$.`,
  s: r`1) $u_{n+1}-1=\frac{u_n^2-2u_n+1}{2u_n}=\frac{(u_n-1)^2}{2u_n}\ge0$ (récurrence : $u_n\ge1>0$).
2) $u_{n+1}-u_n=\frac{1-u_n^2}{2u_n}\le0$ car $u_n\ge1$.
3) Décroissante et minorée : convergente vers $\ell\ge1$ avec $\ell=\frac{\ell^2+1}{2\ell}$, soit $\ell^2=1$, $\ell=1$.`}
],
reciproque: [
 {n: 6, lvl: 1, t: "Réciproque d'une racine", e: r`$f(x)=\sqrt{x+3}$ sur $[-3,+\infty[$. Montrer que $f$ est une bijection sur $[0,+\infty[$ et donner $f^{-1}$.`,
  h: r`$y=\sqrt{x+3}\iff x=y^2-3$ مع $y\ge0$.`,
  s: r`$f$ continue, strictement croissante, $f(-3)=0$, $\lim_{+\infty}f=+\infty$ : bijection sur $[0,+\infty[$.
$f^{-1}(x)=x^2-3$ pour $x\ge0$.`},
 {n: 7, lvl: 2, t: "Fonction décroissante", e: r`$f(x)=\dfrac{1}{1+x^2}$ sur $[0,+\infty[$. Montrer que $f$ est une bijection sur $]0,1]$ et expliciter $f^{-1}$.`,
  h: r`$f'(x)=\frac{-2x}{(1+x^2)^2}$.`,
  s: r`$f'(x)<0$ sur $]0,+\infty[$, $f(0)=1$, $\lim_{+\infty}f=0$ : bijection de $[0,+\infty[$ sur $]0,1]$.
$y=\frac1{1+x^2}\iff x^2=\frac1y-1\iff x=\sqrt{\frac1y-1}$ ($x\ge0$). Donc $f^{-1}(x)=\sqrt{\frac1x-1}$.`},
 {n: 8, lvl: 3, t: "Tangente à la courbe réciproque", e: r`$f(x)=x^3+3x-4$. 1) Montrer que $f$ est une bijection de $\mathbb R$ sur $\mathbb R$. 2) Calculer $f(1)$, puis une équation de la tangente à $\mathcal C_{f^{-1}}$ au point d'abscisse 0.`,
  h: r`$(f^{-1})'(0)=\frac{1}{f'(1)}$.`,
  s: r`1) $f'(x)=3x^2+3>0$, limites $\mp\infty$ : bijection.
2) $f(1)=0$ donc $f^{-1}(0)=1$ ; $f'(1)=6$ donc $(f^{-1})'(0)=\frac16$. Tangente : $y=\frac16x+1$.`}
],
integrales: [
 {n: 6, lvl: 1, t: "Valeur moyenne", e: r`Calculer la valeur moyenne de $f(x)=x^2$ sur $[0,3]$.`,
  h: r`$\mu=\frac{1}{3}\int_0^3x^2dx$.`,
  s: r`$\mu=\frac13\left[\frac{x^3}{3}\right]_0^3=\frac13\times9=3$.`},
 {n: 7, lvl: 2, t: "Changement de forme u'u^n", e: r`Calculer $I=\int_0^1x\sqrt{x^2+1}\,dx$.`,
  h: r`$x\sqrt{x^2+1}=\frac12u'u^{1/2}$ مع $u=x^2+1$.`,
  s: r`Primitive : $\frac13(x^2+1)^{3/2}$. $I=\frac13\left(2^{3/2}-1\right)=\frac{2\sqrt2-1}{3}$.`},
 {n: 8, lvl: 3, t: "Encadrer ln 2", e: r`1) Montrer que pour $x\in[0,1]$ : $1-x\le\dfrac1{1+x}\le1$. 2) En déduire un encadrement de $\int_0^1\dfrac{dx}{1+x}$ puis de $\ln2$.`,
  h: r`1) $(1-x)(1+x)=1-x^2\le1$.`,
  s: r`1) $1+x\ge1$ donne $\frac1{1+x}\le1$ ; et $(1-x)(1+x)=1-x^2\le1$ donne $1-x\le\frac1{1+x}$.
2) En intégrant sur $[0,1]$ : $\frac12\le\int_0^1\frac{dx}{1+x}\le1$. Or cette intégrale vaut $[\ln(1+x)]_0^1=\ln2$, donc $\frac12\le\ln2\le1$.`}
],
ln: [
 {n: 6, lvl: 1, t: "Inéquations", e: r`Résoudre : a) $\ln(x-2)<0$  b) $\ln(2x+1)\ge\ln(x+3)$.`,
  h: r`Domaine، وبعد ln croissante.`,
  s: r`a) $x>2$ et $x-2<1$ : $S=]2,3[$.
b) Domaine $x>-\frac12$. $2x+1\ge x+3\iff x\ge2$ : $S=[2,+\infty[$.`},
 {n: 7, lvl: 2, t: "Étude de x ln x", e: r`$f(x)=x\ln x$ sur $]0,+\infty[$. Limites, variations et minimum.`,
  h: r`$f'(x)=\ln x+1$.`,
  s: r`$\lim_{0^+}f=0$, $\lim_{+\infty}f=+\infty$.
$f'(x)=\ln x+1$ s'annule en $x=\frac1e$ : $f$ décroissante sur $]0,\frac1e]$, croissante ensuite. Minimum $f\left(\frac1e\right)=-\frac1e$.`},
 {n: 8, lvl: 3, t: "Encadrement de ln(1 + x)", e: r`Montrer que pour tout $x\ge0$ : $x-\dfrac{x^2}2\le\ln(1+x)\le x$.`,
  h: r`ادرس $g(x)=\ln(1+x)-x+\frac{x^2}2$ و$h(x)=x-\ln(1+x)$.`,
  s: r`$g'(x)=\frac1{1+x}-1+x=\frac{x^2}{1+x}\ge0$ et $g(0)=0$ : $g\ge0$ sur $[0,+\infty[$.
$h'(x)=1-\frac1{1+x}=\frac x{1+x}\ge0$ et $h(0)=0$ : $h\ge0$. D'où l'encadrement.`}
],
exp: [
 {n: 6, lvl: 1, t: "Équation et inéquation", e: r`Résoudre : a) $e^{x^2}=e^{3x-2}$  b) $e^{2x-1}>1$.`,
  h: r`exp bijective و croissante.`,
  s: r`a) $x^2=3x-2\iff x^2-3x+2=0\iff x\in\{1,2\}$.
b) $2x-1>0\iff x>\frac12$.`},
 {n: 7, lvl: 2, t: "Étude et primitive", e: r`$f(x)=(x-1)e^x$. 1) Étudier $f$ (limites, variations). 2) Montrer que $f$ est une primitive de $xe^x$ et calculer $\int_0^1xe^x\,dx$.`,
  h: r`$f'(x)=xe^x$.`,
  s: r`1) $\lim_{-\infty}f=0$ ($xe^x\to0$, $e^x\to0$), $\lim_{+\infty}f=+\infty$. $f'(x)=xe^x$ : minimum $f(0)=-1$.
2) $f'=xe^x$ donc $\int_0^1xe^xdx=f(1)-f(0)=0-(-1)=1$.`},
 {n: 8, lvl: 3, t: "Asymptote et position", e: r`$f(x)=x+1+e^{-x}$. 1) Montrer que $\Delta:y=x+1$ est asymptote en $+\infty$ et étudier la position. 2) Variations et minimum.`,
  h: r`$f(x)-(x+1)=e^{-x}>0$.`,
  s: r`1) $f(x)-(x+1)=e^{-x}\to0$ en $+\infty$ : asymptote. $e^{-x}>0$ : $\mathcal C_f$ est au-dessus de $\Delta$.
2) $f'(x)=1-e^{-x}$ : négative pour $x<0$, positive pour $x>0$. Minimum $f(0)=2$.`}
],
eqdiff: [
 {n: 6, lvl: 1, t: "Mettre sous forme standard", e: r`Résoudre $3y'+6y=0$.`,
  h: r`$y'=-2y$.`,
  s: r`$y'=-2y$ : $y(x)=Ce^{-2x}$, $C\in\mathbb R$.`},
 {n: 7, lvl: 2, t: "y'' + 9y = 0 avec conditions", e: r`Trouver la solution de $y''+9y=0$ dont la courbe passe par $(0,2)$ avec une tangente de pente 3 en ce point.`,
  h: r`$y(0)=2$، $y'(0)=3$، $\omega=3$.`,
  s: r`$y=A\cos3x+B\sin3x$ ; $A=2$, $3B=3\Rightarrow B=1$ : $y(x)=2\cos3x+\sin3x$.`},
 {n: 8, lvl: 3, t: "Croissance d'une population", e: r`Une population vérifie $P'=0{,}02P$ ($t$ en années), $P(0)=1000$. Exprimer $P(t)$ et le temps de doublement.`,
  h: r`$P(t)=2000$.`,
  s: r`$P(t)=1000e^{0{,}02t}$. $e^{0{,}02t}=2\iff t=\frac{\ln2}{0{,}02}\approx34{,}7$ ans.`}
],
complexes: [
 {n: 6, lvl: 1, t: "Quotient et puissance", e: r`Écrire $z=\dfrac{1+i}{1-i}$ sous forme algébrique puis calculer $z^{2026}$.`,
  h: r`اضرب في le conjugué.`,
  s: r`$z=\frac{(1+i)^2}{2}=\frac{2i}2=i$. $2026=4\times506+2$ donc $z^{2026}=i^2=-1$.`},
 {n: 7, lvl: 2, t: "Ensemble de points", e: r`Déterminer l'ensemble des points $M(z)$ tels que $|z-2i|=|z+1|$.`,
  h: r`médiatrice متاع $[AB]$ مع $A(2i)$، $B(-1)$.`,
  s: r`C'est la médiatrice de $[AB]$, $A(2i)$, $B(-1)$. Avec $z=x+iy$ : $x^2+(y-2)^2=(x+1)^2+y^2\iff2x+4y-3=0$.`},
 {n: 8, lvl: 3, t: "Formule de Moivre", e: r`En développant $(\cos\theta+i\sin\theta)^3$, exprimer $\cos3\theta$ en fonction de $\cos\theta$.`,
  h: r`Partie réelle.`,
  s: r`$(\cos\theta+i\sin\theta)^3=e^{3i\theta}$. Partie réelle : $\cos3\theta=\cos^3\theta-3\cos\theta\sin^2\theta=4\cos^3\theta-3\cos\theta$.`}
],
espace: [
 {n: 6, lvl: 1, t: "Orthogonalité et norme", e: r`$\vec u(1,2,-1)$, $\vec v(3,-1,1)$. Les vecteurs sont-ils orthogonaux ? Calculer $\|\vec u\|$.`,
  h: r`Produit scalaire.`,
  s: r`$\vec u\cdot\vec v=3-2-1=0$ : orthogonaux. $\|\vec u\|=\sqrt{1+4+1}=\sqrt6$.`},
 {n: 7, lvl: 2, t: "Intersection de deux plans", e: r`$P:x+y-z=1$ et $Q:2x-y+z=2$. Montrer que $P$ et $Q$ sont sécants et donner une représentation paramétrique de leur intersection.`,
  h: r`زيد المعادلتين.`,
  s: r`Normaux $(1,1,-1)$ et $(2,-1,1)$ non colinéaires : sécants.
En additionnant : $3x=3$, $x=1$, puis $y=z$. Droite : $x=1$, $y=t$, $z=t$ ($t\in\mathbb R$), de vecteur directeur $(0,1,1)$.`},
 {n: 8, lvl: 3, t: "Droite et sphère", e: r`$(S):x^2+y^2+z^2=9$ et $D:x=t$, $y=t$, $z=1$. Déterminer $D\cap(S)$.`,
  h: r`عوّض.`,
  s: r`$t^2+t^2+1=9\iff t^2=4\iff t=\pm2$. Points : $(2,2,1)$ et $(-2,-2,1)$.`}
],
probas: [
 {n: 6, lvl: 1, t: "Deux dés", e: r`On lance deux fois un dé équilibré. Calculer la probabilité d'obtenir une somme égale à 7, puis d'obtenir au moins un 6.`,
  h: r`36 issues équiprobables.`,
  s: r`Somme 7 : $(1,6),(2,5),\dots,(6,1)$, 6 issues : $\frac6{36}=\frac16$.
Au moins un 6 : $1-\left(\frac56\right)^2=\frac{11}{36}$.`},
 {n: 7, lvl: 2, t: "Indépendance", e: r`$p(A)=0{,}5$, $p(B)=0{,}4$, $p(A\cap B)=0{,}2$. $A$ et $B$ sont-ils indépendants ? Calculer $p(A\cup B)$.`,
  h: r`قارن $p(A)p(B)$ مع $p(A\cap B)$.`,
  s: r`$p(A)p(B)=0{,}2=p(A\cap B)$ : indépendants. $p(A\cup B)=0{,}5+0{,}4-0{,}2=0{,}7$.`},
 {n: 8, lvl: 3, t: "Jeu équitable ?", e: r`On mise 2 D et on lance un dé : un 6 fait gagner 10 D, un 5 rend la mise, sinon on perd la mise. $G$ = gain algébrique. Loi de $G$, $E(G)$, $V(G)$. Le jeu est-il équitable ?`,
  h: r`$G\in\{8,0,-2\}$.`,
  s: r`$p(G=8)=\frac16$, $p(G=0)=\frac16$, $p(G=-2)=\frac46$.
$E(G)=\frac86-\frac86=0$ : jeu équitable. $V(G)=\frac{64}6+\frac{4\times4}6-0=\frac{80}6\approx13{,}3$.`}
],
stats: [
 {n: 4, lvl: 1, t: "Corrélation parfaite", e: r`$x$ : 2, 4, 6, 8 ; $y$ : 10, 8, 6, 4. Que vaut $r$ ? Donner la droite de régression.`,
  h: r`الـ points على droite.`,
  s: r`$y=-x+12$ pour chaque point : alignement parfait, $r=-1$, droite $y=-x+12$.`},
 {n: 5, lvl: 2, t: "À partir des sommes", e: r`$n=6$, $\sum x_i=21$, $\sum y_i=57$, $\sum x_i^2=91$, $\sum x_iy_i=228$. Donner $D_{y/x}$.`,
  h: r`$V(x)=\frac{91}6-3{,}5^2$.`,
  s: r`$\bar x=3{,}5$, $\bar y=9{,}5$ ; $V(x)=\frac{91}6-12{,}25=\frac{35}{12}$ ; $\mathrm{cov}=38-33{,}25=4{,}75$.
$a=\frac{4{,}75}{35/12}=\frac{57}{35}\approx1{,}63$ ; $b=9{,}5-\frac{57}{35}\times3{,}5=3{,}8$ : $y\approx1{,}63x+3{,}8$.`}
]
};
