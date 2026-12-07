const r = String.raw;
module.exports = [
{
id: "ln", num: 5, title: "Logarithme népérien", topic: "ln",
figure: "lnexp",
tounsi: r`$\ln$ هي la primitive متاع $\frac1x$ على $]0,+\infty[$ اللي تتنحّى في 1. تحوّل le produit لـ somme: $\ln(ab)=\ln a+\ln b$. في الباك، ياسر مرات l'exercice d'analyse الكبير (7 points) فيه $\ln$: étude de fonction، limites، aire. أهم حاجة: les limites usuelles و le domaine.`,
resume: [
 {h: "Définition et propriétés", pts: [
  r`$\ln$ est définie, continue, dérivable et strictement croissante sur $]0,+\infty[$, $(\ln x)'=\frac1x$, $\ln1=0$, $\ln e=1$.`,
  r`$\ln(ab)=\ln a+\ln b$ ; $\ln\frac ab=\ln a-\ln b$ ; $\ln a^n=n\ln a$ ; $\ln\sqrt a=\frac12\ln a$.`,
  r`$\ln a=\ln b\iff a=b$ ; $\ln a<\ln b\iff a<b$ (avec $a,b>0$).`,
  r`$\ln x<0$ sur $]0,1[$ et $\ln x>0$ sur $]1,+\infty[$.`]},
 {h: "Limites usuelles", pts: [
  r`$\lim_{+\infty}\ln x=+\infty$ ; $\lim_{0^+}\ln x=-\infty$.`,
  r`$\lim_{+\infty}\frac{\ln x}{x}=0$ ; $\lim_{0^+}x\ln x=0$ ; $\lim_{x\to0}\frac{\ln(1+x)}{x}=1$ ; $\lim_{x\to1}\frac{\ln x}{x-1}=1$.`,
  r`Plus généralement $\lim_{+\infty}\frac{\ln x}{x^n}=0$ et $\lim_{0^+}x^n\ln x=0$ ($n\ge1$).`]},
 {h: "Dérivées et primitives", pts: [
  r`$(\ln u)'=\frac{u'}{u}$ pour $u>0$ ; $(\ln|u|)'=\frac{u'}u$.`,
  r`Primitive de $\frac{u'}{u}$ : $\ln|u|$. Primitive de $\ln x$ : $x\ln x-x$ (par IPP).`,
  r`Primitive de $\frac{\ln x}{x}$ : $\frac{(\ln x)^2}{2}$ (forme $u'u$ avec $u=\ln x$).`]}
],
astuces: [
 r`**Domaine قبل كل شي**: $\ln(u)$ لازم $u>0$. في les équations، حلّ وبعد ثبّت اللي الحلول في le domaine.`,
 r`Limite فيها $\ln x$ و$x$ في $+\infty$: فاكتوريزي $x$ واستعمل $\frac{\ln x}{x}\to0$. مثال: $x-\ln x=x\left(1-\frac{\ln x}{x}\right)\to+\infty$.`,
 r`Inégalité $\ln x\le x-1$: تجي من étude متاع $x-1-\ln x$ (minimum 0 في 1). تنجم تستعملها في برشا exercices.`,
 r`Signe متاع $f'$ فيها $\ln$: كتب $f'(x)=\frac{\text{quelque chose}}{x}$ وادرس signe الفوق برك.`,
 r`كي تلقى $\frac{\ln x}{x}$ في intégrale: هي $u'u$ مع $u=\ln x$، primitive $\frac{(\ln x)^2}2$.`
],
erreurs: [
 r`$\ln(a+b)=\ln a+\ln b$ ❌ — الصحيح $\ln(ab)$.`,
 r`تنسى تثبت اللي الحلّ في le domaine.`,
 r`$\lim_{0^+}\frac{\ln x}{x}$ موش forme indéterminée: $-\infty\times(+\infty)=-\infty$.`
],
mindmap: {c: "Logarithme népérien", b: [
 {t: "Définition", k: ["]0,+∞[", "(ln x)' = 1/x", "ln 1 = 0, ln e = 1"]},
 {t: "Algèbre", k: ["ln(ab) = ln a + ln b", "ln(aⁿ) = n ln a", "Signe de ln x"]},
 {t: "Limites", k: ["ln x / x → 0", "x ln x → 0", "ln(1+x)/x → 1"]},
 {t: "Dérivées / primitives", k: ["(ln u)' = u'/u", "∫ u'/u = ln|u|", "∫ ln x = x ln x − x"]},
 {t: "Astuces bac", k: ["Domaine d'abord", "Factoriser par x", "ln x ≤ x − 1"]}
]},
videos: [
 {t: "Fonction ln — étude détaillée (Bac Sc, Technique, Info, Éco)", u: "https://www.youtube.com/watch?v=sIzgM0N1_lY", src: "Programme tunisien"},
 {t: "Logarithme népérien — cours bac", u: "https://www.youtube.com/watch?v=srM-rbb-0mw", src: "Cours en français"}
],
ex: [
 {n: 1, lvl: 1, t: "Équations", e: r`Résoudre dans $\mathbb R$ : a) $\ln(2x-1)=0$  b) $\ln x+\ln(x-1)=\ln2$.`,
  h: r`Domaine الأوّل، بعد $\ln A=\ln B\iff A=B$.`,
  s: r`a) Domaine : $x>\frac12$. $\ln(2x-1)=0\iff2x-1=1\iff x=1$. $S=\{1\}$.
b) Domaine : $x>1$. $\ln(x(x-1))=\ln2\iff x^2-x-2=0\iff x=2$ ou $x=-1$. Seul $2$ est dans le domaine : $S=\{2\}$.`},
 {n: 2, lvl: 1, t: "Limites", e: r`Calculer : $\lim_{x\to+\infty}(x-\ln x)$, $\lim_{x\to0^+}x\ln x$, $\lim_{x\to0^+}\dfrac{\ln x}{x}$.`,
  h: r`الأولى: فاكتوريزي $x$.`,
  s: r`$x-\ln x=x\left(1-\frac{\ln x}{x}\right)$ et $\frac{\ln x}x\to0$ : limite $+\infty$.
$\lim_{0^+}x\ln x=0$ (limite usuelle).
$\frac{\ln x}{x}=\ln x\times\frac1x$ : $(-\infty)\times(+\infty)=-\infty$.`},
 {n: 3, lvl: 2, t: "Inégalité fondamentale", e: r`Soit $g(x)=x-1-\ln x$ sur $]0,+\infty[$. Étudier les variations de $g$ et en déduire que $\ln x\le x-1$ pour tout $x>0$.`,
  h: r`$g'(x)=1-\frac1x=\frac{x-1}{x}$.`,
  s: r`$g'(x)=\frac{x-1}{x}$ : négative sur $]0,1]$, positive sur $[1,+\infty[$. $g$ admet un minimum en 1 : $g(1)=0$.
Donc $g(x)\ge0$, c'est-à-dire $\ln x\le x-1$, avec égalité seulement en $x=1$.`},
 {n: 4, lvl: 2, t: "Dérivées et intégrale de ln", e: r`1) Dériver $f(x)=\ln(x^2+1)$ et $g(x)=(\ln x)^2$. 2) Par IPP, calculer $\int_1^e\ln x\,dx$.`,
  h: r`2) $u=\ln x$، $v'=1$.`,
  s: r`1) $f'(x)=\frac{2x}{x^2+1}$ ; $g'(x)=\frac{2\ln x}{x}$.
2) $u=\ln x$, $u'=\frac1x$, $v'=1$, $v=x$ : $\int_1^e\ln x\,dx=[x\ln x]_1^e-\int_1^e1\,dx=e-(e-1)=1$.`},
 {n: 5, lvl: 3, t: "Étude de ln x / x et aire", e: r`$f(x)=\dfrac{\ln x}{x}$ sur $]0,+\infty[$.
1) Calculer les limites en $0^+$ et $+\infty$. 2) Étudier les variations de $f$. 3) Calculer l'aire du domaine limité par $\mathcal C_f$, l'axe des abscisses et les droites $x=1$, $x=e$.`,
  h: r`$f'(x)=\frac{1-\ln x}{x^2}$. 3) primitive $\frac{(\ln x)^2}{2}$.`,
  s: r`1) $\lim_{0^+}f=-\infty$ ; $\lim_{+\infty}f=0$ : asymptote $y=0$.
2) $f'(x)=\frac{1-\ln x}{x^2}$ : positive sur $]0,e]$, négative sur $[e,+\infty[$. Maximum $f(e)=\frac1e$.
3) Sur $[1,e]$, $f\ge0$ : $\mathcal A=\int_1^e\frac{\ln x}{x}dx=\left[\frac{(\ln x)^2}{2}\right]_1^e=\frac12$ u.a.`}
]
},
{
id: "exp", num: 6, title: "Fonctions exponentielles et puissances", topic: "exp",
figure: "lnexp",
tounsi: r`$e^x$ هي la réciproque متاع $\ln$: $e^{\ln x}=x$. ديما موجبة، ديما croissante، و$(e^x)'=e^x$. من 2023 لـ 2026، l'exercice d'analyse الكبير في باك sciences كان فيه $e^x$ تقريبا كل عام. لازم تعرف les croissances comparées بالحرف.`,
resume: [
 {h: "Définition et propriétés", pts: [
  r`$\exp$ est la réciproque de $\ln$ : $y=e^x\iff x=\ln y$ ($y>0$). $e^0=1$, $e^1=e\approx2{,}718$.`,
  r`$e^x>0$ pour tout $x$ ; $(e^x)'=e^x$ ; $\exp$ strictement croissante sur $\mathbb R$.`,
  r`$e^{a+b}=e^ae^b$ ; $e^{-a}=\frac1{e^a}$ ; $e^{a-b}=\frac{e^a}{e^b}$ ; $(e^a)^n=e^{na}$.`,
  r`$e^{\ln x}=x$ ($x>0$) ; $\ln(e^x)=x$.`]},
 {h: "Limites usuelles (croissances comparées)", pts: [
  r`$\lim_{+\infty}e^x=+\infty$ ; $\lim_{-\infty}e^x=0$.`,
  r`$\lim_{+\infty}\frac{e^x}{x}=+\infty$ ; $\lim_{-\infty}xe^x=0$ ; $\lim_{x\to0}\frac{e^x-1}{x}=1$.`,
  r`Plus généralement $\lim_{+\infty}\frac{e^x}{x^n}=+\infty$ et $\lim_{-\infty}x^ne^x=0$.`]},
 {h: "Dérivées, primitives, puissances", pts: [
  r`$(e^u)'=u'e^u$ ; primitive de $u'e^u$ : $e^u$.`,
  r`Pour $a>0$ : $a^x=e^{x\ln a}$, $(a^x)'=\ln a\cdot a^x$.`,
  r`Pour $\alpha\in\mathbb R$ et $x>0$ : $x^\alpha=e^{\alpha\ln x}$, $(x^\alpha)'=\alpha x^{\alpha-1}$.`]}
],
astuces: [
 r`Équation فيها $e^{2x}$ و$e^x$: حطّ $X=e^x>0$ تولّي second degré. ما تنساش ترفض $X\le0$.`,
 r`Limite فيها $e^x$ و polynôme: **l'exponentielle تغلب** ديما. فاكتوريزي $e^x$ في $+\infty$.`,
 r`Signe متاع $f'(x)=(\dots)e^{-x}$: $e^{-x}>0$ ديما، ادرس signe الـ facteur الآخر برك.`,
 r`Asymptote oblique $y=ax+b$: ورّي اللي $f(x)-(ax+b)\to0$ (عادة جزء فيه $e^{-x}$ يمشي لـ 0).`,
 r`Position relative: ادرس signe $f(x)-(ax+b)$؛ كي يكون $ke^{-x}$ مع $k>0$ الـ courbe فوق.`
],
erreurs: [
 r`$e^{a+b}=e^a+e^b$ ❌ — الصحيح $e^ae^b$.`,
 r`تنسى $u'$ في $(e^{u})'$: $(e^{-x})'=-e^{-x}$.`,
 r`تحلّ $e^x=-2$ وتلقى حلّ: ما فمّاش حلّ لأن $e^x>0$.`
],
mindmap: {c: "Exponentielle et puissances", b: [
 {t: "Définition", k: ["Réciproque de ln", "eˣ > 0", "(eˣ)' = eˣ"]},
 {t: "Algèbre", k: ["e^(a+b) = eᵃ·eᵇ", "e^(−a) = 1/eᵃ", "e^(ln x) = x"]},
 {t: "Limites", k: ["eˣ/x → +∞", "x·eˣ → 0 en −∞", "(eˣ − 1)/x → 1"]},
 {t: "Puissances", k: ["aˣ = e^(x ln a)", "x^α = e^(α ln x)"]},
 {t: "Astuces bac", k: ["X = eˣ", "Exp gagne toujours", "Asymptote oblique"]}
]},
videos: [
 {t: "Fonctions exponentielles — cours bac", u: "https://www.youtube.com/watch?v=SpTuUTTdjFk", src: "Cours en français"},
 {t: "Étude d'une fonction exponentielle — préparation bac sciences", u: "https://www.youtube.com/watch?v=2mbZtc5AVL0", src: "Exercice type bac"}
],
ex: [
 {n: 1, lvl: 1, t: "Équation en eˣ", e: r`Résoudre dans $\mathbb R$ : $e^{2x}-3e^x+2=0$.`,
  h: r`$X=e^x$.`,
  s: r`Avec $X=e^x>0$ : $X^2-3X+2=0\iff X=1$ ou $X=2$.
$e^x=1\iff x=0$ ; $e^x=2\iff x=\ln2$. $S=\{0,\ln2\}$.`},
 {n: 2, lvl: 1, t: "Limites usuelles", e: r`Calculer : $\lim_{x\to+\infty}(e^x-x)$, $\lim_{x\to-\infty}(x+1)e^x$, $\lim_{x\to0}\dfrac{e^{2x}-1}{x}$.`,
  h: r`الثالثة: $2\times\frac{e^{2x}-1}{2x}$.`,
  s: r`$e^x-x=e^x\left(1-\frac{x}{e^x}\right)$ et $\frac x{e^x}\to0$ : limite $+\infty$.
$(x+1)e^x=xe^x+e^x\to0+0=0$.
$\frac{e^{2x}-1}{x}=2\cdot\frac{e^{2x}-1}{2x}\to2$.`},
 {n: 3, lvl: 2, t: "Étude de x·e^(−x)", e: r`$f(x)=xe^{-x}$. Calculer les limites en $\pm\infty$, étudier les variations et donner l'extremum.`,
  h: r`$f'(x)=(1-x)e^{-x}$.`,
  s: r`$\lim_{+\infty}xe^{-x}=\lim\frac{x}{e^x}=0$ ; $\lim_{-\infty}xe^{-x}=-\infty$ ($x\to-\infty$, $e^{-x}\to+\infty$).
$f'(x)=e^{-x}-xe^{-x}=(1-x)e^{-x}$ : positive sur $]-\infty,1]$, négative après.
Maximum $f(1)=\frac1e$.`},
 {n: 4, lvl: 2, t: "Puissances réelles", e: r`1) Résoudre $3^x=5$. 2) Dériver $f(x)=2^x$ et $g(x)=x^{\sqrt2}$ ($x>0$).`,
  h: r`$a^x=e^{x\ln a}$.`,
  s: r`1) $3^x=5\iff x\ln3=\ln5\iff x=\frac{\ln5}{\ln3}$.
2) $f'(x)=\ln2\cdot2^x$ ; $g'(x)=\sqrt2\,x^{\sqrt2-1}$.`},
 {n: 5, lvl: 3, t: "Inégalité et aire", e: r`$h(x)=e^x-x-1$.
1) Étudier les variations de $h$ et montrer que $e^x\ge1+x$ pour tout réel $x$.
2) Calculer $\int_0^1h(x)\,dx$ et interpréter.`,
  h: r`$h'(x)=e^x-1$، minimum في 0.`,
  s: r`1) $h'(x)=e^x-1$ : négative sur $]-\infty,0]$, positive sur $[0,+\infty[$. Minimum $h(0)=0$, donc $h\ge0$ : $e^x\ge1+x$.
2) $\int_0^1(e^x-x-1)dx=\left[e^x-\frac{x^2}2-x\right]_0^1=\left(e-\frac32\right)-1=e-\frac52\approx0{,}218$.
C'est l'aire (en u.a.) entre la courbe de $\exp$ et sa tangente $y=x+1$ en 0, entre $x=0$ et $x=1$.`}
]
},
{
id: "eqdiff", num: 7, title: "Équations différentielles", topic: "eqdiff",
figure: "eqdiff",
tounsi: r`équation différentielle معناها نلوّجو على fonction $y$ اللي فيها relation مع la dérivée متاعها. في البرنامج: $y'=ay$، $y'=ay+b$، و$y''+\omega^2y=0$. ما جاتش في الباك من 2012، أما تنجم ترجع وهي ساهلة: les formules بالحرف.`,
resume: [
 {h: "y' = ay", pts: [
  r`Les solutions sont $y(x)=Ce^{ax}$, $C\in\mathbb R$.`,
  r`Avec une condition $y(x_0)=y_0$ : une **unique** solution $y(x)=y_0e^{a(x-x_0)}$.`]},
 {h: "y' = ay + b (a ≠ 0)", pts: [
  r`Solution constante : $y_p=-\frac ba$.`,
  r`Solutions : $y(x)=Ce^{ax}-\frac ba$, $C\in\mathbb R$.`]},
 {h: "y'' + ω²y = 0 (ω > 0)", pts: [
  r`Solutions : $y(x)=A\cos\omega x+B\sin\omega x$, $A,B\in\mathbb R$.`,
  r`Avec $y(0)$ et $y'(0)$ : $A=y(0)$, $B=\frac{y'(0)}{\omega}$.`,
  r`Forme $y(x)=R\cos(\omega x-\varphi)$ si demandé.`]}
],
astuces: [
 r`Ramène l'équation للشكل $y'=ay+b$ قبل: مثلا $2y'+y=4$ تولّي $y'=-\frac12y+2$.`,
 r`Problème concret (refroidissement، population): الـ condition initiale هي $t=0$، والـ unité متاع $t$ اقراها مليح.`,
 r`"Vérifier qu'une fonction est solution": احسب $f'$ وعوّض. ما تحلّش l'équation من جديد.`
],
erreurs: [
 r`تنسى الـ constante $-\frac ba$ في $y'=ay+b$.`,
 r`تخلّط $y''+\omega^2y=0$ مع $\omega$ و$\omega^2$: في $y''+4y=0$، $\omega=2$.`
],
mindmap: {c: "Équations différentielles", b: [
 {t: "y' = ay", k: ["y = Ce^(ax)", "Condition initiale"]},
 {t: "y' = ay + b", k: ["Constante −b/a", "y = Ce^(ax) − b/a"]},
 {t: "y'' + ω²y = 0", k: ["A cos ωx + B sin ωx", "A = y(0), B = y'(0)/ω"]},
 {t: "Astuces bac", k: ["Mettre sous forme standard", "Vérifier = remplacer", "Lire l'unité de t"]}
]},
videos: [
 {t: "Équations différentielles — cours complet (Bac sc exp et Bac math)", u: "https://www.youtube.com/watch?v=6jpi6r9O3BI", src: "Programme tunisien"},
 {t: "Résoudre y' = ay + b", u: "https://www.youtube.com/watch?v=ZSjzg-bnfOg", src: "Cours en français"}
],
ex: [
 {n: 1, lvl: 1, t: "y' = 2y", e: r`Résoudre $y'=2y$ puis trouver la solution vérifiant $y(0)=3$.`,
  h: r`$y=Ce^{2x}$.`,
  s: r`Solutions : $y(x)=Ce^{2x}$. $y(0)=C=3$, donc $y(x)=3e^{2x}$.`},
 {n: 2, lvl: 1, t: "y' = −y + 4", e: r`Résoudre $y'=-y+4$ et donner la solution telle que $y(0)=1$.`,
  h: r`$-\frac ba=4$.`,
  s: r`$a=-1$, $b=4$ : $y(x)=Ce^{-x}+4$. $y(0)=C+4=1\Rightarrow C=-3$ : $y(x)=4-3e^{-x}$.`},
 {n: 3, lvl: 2, t: "Refroidissement", e: r`La température $\theta(t)$ (°C) d'un café vérifie $\theta'=-0{,}1(\theta-20)$, $t$ en minutes, $\theta(0)=90$.
1) Exprimer $\theta(t)$. 2) Au bout de combien de temps le café est-il à 40 °C ?`,
  h: r`$\theta'=-0{,}1\theta+2$.`,
  s: r`1) $\theta'=-0{,}1\theta+2$ : $\theta(t)=Ce^{-0{,}1t}+20$ ; $\theta(0)=90\Rightarrow C=70$ : $\theta(t)=20+70e^{-0{,}1t}$.
2) $20+70e^{-0{,}1t}=40\iff e^{-0{,}1t}=\frac27\iff t=10\ln\frac72\approx12{,}5$ min.`},
 {n: 4, lvl: 2, t: "y'' + 4y = 0", e: r`Résoudre $y''+4y=0$ puis déterminer la solution telle que $y(0)=1$ et $y'(0)=2$.`,
  h: r`$\omega=2$.`,
  s: r`$y(x)=A\cos2x+B\sin2x$. $y(0)=A=1$ ; $y'(x)=-2A\sin2x+2B\cos2x$, $y'(0)=2B=2\Rightarrow B=1$.
$y(x)=\cos2x+\sin2x=\sqrt2\cos\left(2x-\frac\pi4\right)$.`},
 {n: 5, lvl: 3, t: "Solution et étude", e: r`(E) : $y'=2y+3$.
1) Vérifier que la fonction constante $-\frac32$ est solution. 2) Résoudre (E). 3) Déterminer la solution $f$ telle que $f(0)=0$ et calculer $\lim_{-\infty}f$.`,
  h: r`3) $C=\frac32$.`,
  s: r`1) $y=-\frac32$ : $y'=0$ et $2\left(-\frac32\right)+3=0$. ✓
2) $y(x)=Ce^{2x}-\frac32$.
3) $f(0)=C-\frac32=0\Rightarrow C=\frac32$ : $f(x)=\frac32\left(e^{2x}-1\right)$, et $\lim_{-\infty}f=-\frac32$.`}
]
}
];
