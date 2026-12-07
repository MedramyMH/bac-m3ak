const r = String.raw;
module.exports = [
{
id: "limites", num: 1, title: "Limites, continuité et dérivabilité", topic: "analyse",
figure: "limits",
tounsi: r`الدرس هذا هو الأساس متاع l'analyse الكل. la limite تقلّك وين تمشي f(x) كي x تقرب لعدد ولا لـ ±∞. la continuité معناها الـ courbe ما تتقطعش. la dérivabilité معناها الـ courbe عندها tangente في النقطة. في الباك، ما فمّاش exercice d'analyse بلاش الثلاثة هاذوما.`,
resume: [
 {h: "Limites usuelles", pts: [
  r`$\lim_{x\to\pm\infty} \frac{1}{x^n}=0$ ; $\lim_{x\to+\infty}\sqrt{x}=+\infty$`,
  r`$\lim_{x\to0}\frac{\sin x}{x}=1$ ; $\lim_{x\to0}\frac{1-\cos x}{x^2}=\frac12$`,
  r`En $\pm\infty$, un polynôme ou une fraction rationnelle a la même limite que le quotient de ses **termes de plus haut degré**.`,
  r`Formes indéterminées : $\infty-\infty$, $0\times\infty$, $\frac{\infty}{\infty}$, $\frac00$.`]},
 {h: "Théorèmes de comparaison", pts: [
  r`Si $f(x)\le g(x)$ et $\lim f=+\infty$ alors $\lim g=+\infty$.`,
  r`**Gendarmes** : si $g\le f\le h$ et $\lim g=\lim h=\ell$ alors $\lim f=\ell$.`,
  r`Si $|f(x)-\ell|\le g(x)$ et $\lim g=0$ alors $\lim f=\ell$.`]},
 {h: "Continuité", pts: [
  r`$f$ continue en $a$ $\iff \lim_{x\to a} f(x)=f(a)$.`,
  r`Polynômes, fractions rationnelles, $\sqrt{\ }$, $\sin$, $\cos$ sont continues sur leur domaine.`,
  r`L'image d'un intervalle par une fonction continue est un **intervalle**.`,
  r`**TVI** : $f$ continue sur $[a,b]$ et $f(a)\,f(b)<0$ ⇒ l'équation $f(x)=0$ admet au moins une solution dans $]a,b[$ ; unique si $f$ est strictement monotone.`]},
 {h: "Dérivabilité", pts: [
  r`$f$ dérivable en $a$ si $\lim_{x\to a}\frac{f(x)-f(a)}{x-a}=f'(a)$ est **finie**.`,
  r`Tangente en $a$ : $y=f'(a)(x-a)+f(a)$.`,
  r`Si la limite du taux est $\pm\infty$ : **demi-tangente verticale**.`,
  r`$(u^n)'=n\,u'u^{n-1}$ ; $(\sqrt u)'=\frac{u'}{2\sqrt u}$ ; $\left(\frac uv\right)'=\frac{u'v-uv'}{v^2}$ ; $(u\circ v)'=v'\times u'\circ v$.`]},
 {h: "Inégalité des accroissements finis", pts: [
  r`Si $f$ est dérivable sur $I$ et $m\le f'(x)\le M$, alors pour $a<b$ dans $I$ : $m(b-a)\le f(b)-f(a)\le M(b-a)$.`,
  r`Forme utile : si $|f'(x)|\le k$ alors $|f(b)-f(a)|\le k\,|b-a|$.`]}
],
astuces: [
 r`كي تلقى $\infty-\infty$ مع racine carrée، اضرب وقسّم على **l'expression conjuguée**.`,
 r`Polynôme ولا fraction rationnelle في $\pm\infty$: خوذ **le terme de plus haut degré** برك، توفى في سطر.`,
 r`باش تثبت l'unicité متاع $\alpha$: قول **continue + strictement monotone + changement de signe** ⇒ TVI. الثلاثة لازم يتكتبوا في الكوبي.`,
 r`Encadrement متاع $\alpha$ (مثلا $0.6<\alpha<0.7$): احسب $f(0.6)$ و$f(0.7)$ وورّي اللي signe تبدّل.`,
 r`Dérivabilité en un point "spécial" (racine، valeur absolue، fonction par morceaux): ديما ارجع للـ **taux d'accroissement**، ما تستعملش les formules.`
],
erreurs: [
 r`تكتب "$f(a)\times f(b)<0$ donc solution unique" وتنسى la stricte monotonie.`,
 r`تحسب $f'(a)$ بالـ formule في نقطة وين $f$ موش dérivable (exemple $\sqrt x$ في 0).`,
 r`تخلّط بين la limite متاع الـ taux ($f'(a)$) والـ limite متاع $f$.`
],
mindmap: {c: "Limites, continuité, dérivabilité", b: [
 {t: "Limites", k: ["Limites usuelles", "Terme de plus haut degré", "Conjuguée", "Gendarmes"]},
 {t: "Continuité", k: ["lim f = f(a)", "Image d'un intervalle", "TVI", "Unicité : monotonie"]},
 {t: "Dérivabilité", k: ["Taux d'accroissement", "Tangente", "Demi-tangente verticale", "Formules de dérivation"]},
 {t: "IAF", k: ["m ≤ f' ≤ M", "|f'| ≤ k", "Encadrer f(b) − f(a)"]},
 {t: "Astuces bac", k: ["Continue + monotone + signe", "Encadrer α", "Taux en point spécial"]}
]},
videos: [
 {t: "Limites et continuité — cours (partie 1)", u: "https://www.youtube.com/watch?v=oYw_7pzxd70", src: "Cours en français (programme marocain, très proche)"},
 {t: "Calcul de limites — exercice corrigé", u: "https://www.youtube.com/watch?v=moiAi2XbCzM", src: "Bac sciences expérimentales"}
],
ex: [
 {n: 1, lvl: 1, t: "Limite d'une fraction rationnelle", e: r`Soit $f(x)=\dfrac{2x^2-3x+1}{x^2+1}$. Calculer $\lim_{x\to+\infty}f(x)$ et $\lim_{x\to-\infty}f(x)$. Interpréter graphiquement.`,
  h: r`خوذ le terme de plus haut degré في الفوق وفي اللوطة.`,
  s: r`En $\pm\infty$ : $f(x)$ a la même limite que $\frac{2x^2}{x^2}=2$.
Donc $\lim_{x\to\pm\infty}f(x)=2$.
La droite $y=2$ est **asymptote horizontale** à la courbe en $+\infty$ et en $-\infty$.`},
 {n: 2, lvl: 1, t: "Deux formes indéterminées", e: r`Calculer : a) $\lim_{x\to0}\dfrac{\sin 3x}{x}$  b) $\lim_{x\to+\infty}\left(\sqrt{x^2+x}-x\right)$.`,
  h: r`a) اكتبها $3\times\frac{\sin 3x}{3x}$. b) l'expression conjuguée.`,
  s: r`a) $\frac{\sin 3x}{x}=3\cdot\frac{\sin 3x}{3x}$ et $\lim_{X\to0}\frac{\sin X}{X}=1$, donc la limite vaut $3$.
b) $\sqrt{x^2+x}-x=\frac{(x^2+x)-x^2}{\sqrt{x^2+x}+x}=\frac{x}{x\left(\sqrt{1+\frac1x}+1\right)}=\frac{1}{\sqrt{1+\frac1x}+1}$.
Donc la limite vaut $\frac12$.`},
 {n: 3, lvl: 2, t: "TVI et encadrement", e: r`Soit $f(x)=x^3+x-1$ sur $\mathbb R$.
1) Étudier le sens de variation de $f$.
2) Montrer que l'équation $f(x)=0$ admet une unique solution $\alpha$ dans $]0,1[$.
3) Vérifier que $0.6<\alpha<0.7$.`,
  h: r`$f'(x)=3x^2+1$. بعد continue + strictement croissante + $f(0)$ و$f(1)$.`,
  s: r`1) $f'(x)=3x^2+1>0$ donc $f$ est strictement croissante sur $\mathbb R$.
2) $f$ est continue et strictement croissante sur $[0,1]$, $f(0)=-1<0$ et $f(1)=1>0$. D'après le TVI, $f(x)=0$ admet une **unique** solution $\alpha\in]0,1[$.
3) $f(0.6)=0.216+0.6-1=-0.184<0$ et $f(0.7)=0.343+0.7-1=0.043>0$, donc $0.6<\alpha<0.7$.`},
 {n: 4, lvl: 2, t: "Dérivabilité en 0", e: r`Étudier la dérivabilité en $0$ (à droite) de $g(x)=x\sqrt x$ et de $h(x)=\sqrt x$. Interpréter graphiquement.`,
  h: r`احسب $\frac{g(x)-g(0)}{x}$ و$\frac{h(x)-h(0)}{x}$ كي $x\to0^+$.`,
  s: r`$\frac{g(x)-g(0)}{x-0}=\sqrt x\to0$ : $g$ est dérivable à droite en 0, $g'_d(0)=0$, **demi-tangente horizontale**.
$\frac{h(x)-h(0)}{x-0}=\frac{1}{\sqrt x}\to+\infty$ : $h$ n'est pas dérivable en 0, **demi-tangente verticale**.`},
 {n: 5, lvl: 3, t: "Inégalité des accroissements finis", e: r`Soit $f(x)=\sqrt{1+x}$ sur $[0,+\infty[$. Montrer que pour tout $x\ge0$ :
$$\frac{x}{2\sqrt{1+x}}\le\sqrt{1+x}-1\le\frac x2.$$`,
  h: r`طبّق l'IAF على $[0,x]$ مع $f'(t)=\frac{1}{2\sqrt{1+t}}$.`,
  s: r`$f$ est dérivable sur $[0,+\infty[$ et $f'(t)=\frac{1}{2\sqrt{1+t}}$.
Pour $0\le t\le x$ : $\sqrt{1+t}\le\sqrt{1+x}$ donc $\frac{1}{2\sqrt{1+x}}\le f'(t)\le\frac12$.
L'IAF sur $[0,x]$ donne $\frac{x}{2\sqrt{1+x}}\le f(x)-f(0)\le\frac x2$, avec $f(0)=1$. CQFD.`}
]
},
{
id: "suites", num: 2, title: "Suites réelles", topic: "suites",
figure: "cobweb",
tounsi: r`la suite هي list متاع أعداد $u_0, u_1, u_2…$ وكل واحد يجي من اللي قبلو ولا من n. في الباك، les suites ديما تجي في آخر l'exercice d'analyse: suite récurrente $u_{n+1}=f(u_n)$ ولا suite définie par une intégrale. الخطوات ديما هي هي: récurrence، monotonie، convergence، limite.`,
resume: [
 {h: "Suites usuelles", pts: [
  r`**Arithmétique** : $u_{n+1}=u_n+r$, $u_n=u_0+nr$, $S=\frac{(\text{nb termes})(\text{premier}+\text{dernier})}{2}$.`,
  r`**Géométrique** : $u_{n+1}=q\,u_n$, $u_n=u_0q^n$, $1+q+\dots+q^n=\frac{1-q^{n+1}}{1-q}$ ($q\ne1$).`,
  r`$\lim q^n=0$ si $|q|<1$ ; $+\infty$ si $q>1$ ; pas de limite si $q\le-1$.`]},
 {h: "Monotonie et bornes", pts: [
  r`Étudier le signe de $u_{n+1}-u_n$ (ou comparer $\frac{u_{n+1}}{u_n}$ à 1 si $u_n>0$).`,
  r`Raisonnement par **récurrence** : initialisation, hérédité, conclusion.`]},
 {h: "Convergence", pts: [
  r`Toute suite **croissante et majorée** (ou décroissante et minorée) converge.`,
  r`Si $u_{n+1}=f(u_n)$, $u_n\to\ell$ et $f$ continue en $\ell$, alors $f(\ell)=\ell$.`,
  r`Si $|u_n-\ell|\le v_n$ et $v_n\to0$, alors $u_n\to\ell$.`,
  r`Comparaison : $u_n\ge v_n$ et $v_n\to+\infty$ ⇒ $u_n\to+\infty$.`]}
],
astuces: [
 r`Suite $u_{n+1}=au_n+b$: ديما يعطوك $v_n=u_n-\ell$ مع $\ell=\frac{b}{1-a}$، وهي **géométrique** de raison $a$.`,
 r`Récurrence: في l'hérédité، ابدا من l'hypothèse وطبّق $f$ (كي $f$ croissante تحافظ على l'ordre).`,
 r`باش تلقى la limite: ما تقولش "$\ell=f(\ell)$" إلا بعد ما تثبت اللي la suite converge.`,
 r`Majoration $|u_{n+1}-\ell|\le k|u_n-\ell|$ مع $0<k<1$ ⇒ $|u_n-\ell|\le k^n|u_0-\ell|$ ⇒ convergence. هاذي تجي برشا.`
],
erreurs: [
 r`تكتب $\ell=f(\ell)$ قبل ما تثبت la convergence.`,
 r`تنسى l'initialisation في la récurrence.`,
 r`تغلط في عدد الـ termes متاع somme géométrique ($n+1$ termes من 0 لـ $n$).`
],
mindmap: {c: "Suites réelles", b: [
 {t: "Arithmétique", k: ["u(n+1) = u(n) + r", "u(n) = u(0) + nr", "Somme des termes"]},
 {t: "Géométrique", k: ["u(n+1) = q·u(n)", "u(n) = u(0)·qⁿ", "lim qⁿ selon q", "Somme 1+q+…+qⁿ"]},
 {t: "Étude", k: ["Récurrence", "Signe de u(n+1) − u(n)", "Majorée / minorée"]},
 {t: "Convergence", k: ["Monotone + bornée", "ℓ = f(ℓ)", "|u(n) − ℓ| ≤ v(n) → 0"]},
 {t: "Astuces bac", k: ["v(n) = u(n) − ℓ", "Majoration en kⁿ", "Suites d'intégrales"]}
]},
videos: [
 {t: "Suites réelles — cours pour 4ème Maths, Sc. Exp, Technique", u: "https://www.youtube.com/watch?v=tXmz5QgRID8", src: "Programme tunisien"},
 {t: "Suites numériques — résumé et exercices", u: "https://www.youtube.com/watch?v=u4HXVfcqAr4", src: "Cours en français"}
],
ex: [
 {n: 1, lvl: 1, t: "Suite arithmético-géométrique", e: r`$u_0=2$ et $u_{n+1}=2u_n-3$. On pose $v_n=u_n-3$.
1) Montrer que $(v_n)$ est géométrique. 2) Exprimer $u_n$ en fonction de $n$ et donner sa limite.`,
  h: r`احسب $v_{n+1}$ وعوّض $u_{n+1}$.`,
  s: r`1) $v_{n+1}=u_{n+1}-3=2u_n-6=2(u_n-3)=2v_n$ : géométrique de raison 2, $v_0=-1$.
2) $v_n=-2^n$ donc $u_n=3-2^n$ et $\lim u_n=-\infty$ (car $2^n\to+\infty$).`},
 {n: 2, lvl: 1, t: "Monotonie et limite", e: r`$u_n=\dfrac{2n+1}{n+3}$. Étudier la monotonie de $(u_n)$ et calculer sa limite.`,
  h: r`احسب $u_{n+1}-u_n$ وحطّهم على نفس الـ dénominateur.`,
  s: r`$u_{n+1}-u_n=\frac{(2n+3)(n+3)-(2n+1)(n+4)}{(n+4)(n+3)}=\frac{5}{(n+4)(n+3)}>0$ : $(u_n)$ est croissante.
$\lim u_n=\lim\frac{2n}{n}=2$.`},
 {n: 3, lvl: 2, t: "Suite récurrente avec racine", e: r`$u_0=1$, $u_{n+1}=\sqrt{u_n+2}$.
1) Montrer par récurrence que $0<u_n<2$. 2) Montrer que $(u_n)$ est croissante. 3) En déduire qu'elle converge et calculer sa limite.`,
  h: r`2) $u_{n+1}^2-u_n^2=-(u_n-2)(u_n+1)$.`,
  s: r`1) $u_0=1\in]0,2[$. Si $0<u_n<2$ alors $2<u_n+2<4$ donc $\sqrt2<u_{n+1}<2$, en particulier $0<u_{n+1}<2$.
2) $u_{n+1}^2-u_n^2=u_n+2-u_n^2=-(u_n-2)(u_n+1)>0$ car $u_n<2$ et $u_n>0$. Comme $u_n,u_{n+1}>0$ : $u_{n+1}>u_n$.
3) Croissante et majorée par 2 : elle converge vers $\ell\in[1,2]$ avec $\ell=\sqrt{\ell+2}$, soit $\ell^2-\ell-2=0$, donc $\ell=2$.`},
 {n: 4, lvl: 2, t: "Somme géométrique", e: r`Calculer $S_n=1+\frac12+\frac14+\dots+\frac{1}{2^n}$ puis $\lim S_n$.`,
  h: r`$n+1$ termes، raison $\frac12$.`,
  s: r`$S_n=\frac{1-\left(\frac12\right)^{n+1}}{1-\frac12}=2\left(1-\frac{1}{2^{n+1}}\right)$, et $\lim S_n=2$.`},
 {n: 5, lvl: 3, t: "Majoration et vitesse de convergence", e: r`$u_0=0$, $u_{n+1}=\sqrt{u_n+6}$ (on admet $u_n\ge0$).
1) Montrer que $|u_{n+1}-3|\le\frac13|u_n-3|$. 2) En déduire $|u_n-3|\le3\left(\frac13\right)^n$ et la limite de $(u_n)$.`,
  h: r`$u_{n+1}-3=\frac{u_n-3}{\sqrt{u_n+6}+3}$.`,
  s: r`1) $u_{n+1}-3=\frac{(u_n+6)-9}{\sqrt{u_n+6}+3}=\frac{u_n-3}{\sqrt{u_n+6}+3}$ et $\sqrt{u_n+6}+3\ge3$, donc $|u_{n+1}-3|\le\frac13|u_n-3|$.
2) Par récurrence : $|u_n-3|\le\left(\frac13\right)^n|u_0-3|=3\left(\frac13\right)^n$. Comme $\left(\frac13\right)^n\to0$, $\lim u_n=3$.`}
]
},
{
id: "reciproque", num: 3, title: "Fonction réciproque", topic: "reciproque",
figure: "inverse",
tounsi: r`كي $f$ continue و strictement monotone على intervalle $I$، كل valeur في $f(I)$ تجيها من x واحدة برك. معناها نجّمو نرجعو للتالي: هاذي هي $f^{-1}$. الـ courbe متاعها هي الـ symétrique متاع courbe $f$ par rapport à la droite $y=x$. جات في باك 2026 مع intégrale de $f^{-1}$.`,
resume: [
 {h: "Théorème de la bijection", pts: [
  r`Si $f$ est **continue et strictement monotone** sur un intervalle $I$, alors $f$ réalise une bijection de $I$ sur $J=f(I)$.`,
  r`$f^{-1}$ est continue sur $J$, de même sens de variation que $f$.`,
  r`$y=f(x)\iff x=f^{-1}(y)$ ; $f\circ f^{-1}(y)=y$ et $f^{-1}\circ f(x)=x$.`]},
 {h: "Courbe et dérivée", pts: [
  r`$\mathcal C_{f^{-1}}$ est symétrique de $\mathcal C_f$ par rapport à la droite $\Delta: y=x$.`,
  r`Si $f$ est dérivable en $a$ et $f'(a)\ne0$, alors $f^{-1}$ est dérivable en $b=f(a)$ et $(f^{-1})'(b)=\dfrac{1}{f'(a)}$.`,
  r`Si $f'(a)=0$ : $\mathcal C_{f^{-1}}$ admet une **tangente verticale** au point d'abscisse $b$.`]},
 {h: "Exemple : racine n-ième", pts: [
  r`$x\mapsto x^n$ est une bijection de $[0,+\infty[$ sur $[0,+\infty[$ ; sa réciproque est $x\mapsto\sqrt[n]{x}=x^{1/n}$.`]}
],
astuces: [
 r`باش تلقى $f^{-1}(x)$: اكتب $y=f(x)$، حلّ على $x$، وبعد بدّل الأسماء. ما تنساش تختار الحلّ اللي في $I$.`,
 r`Image متاع l'intervalle: احسب les limites ولا les valeurs في الأطراف، وحسب الـ sens de variation.`,
 r`$(f^{-1})'(b)$: لوّج على $a$ اللي $f(a)=b$ (غالبا يعطيوهالك ولا تتشاف)، وبعد $\frac{1}{f'(a)}$.`,
 r`Tracé: ارسم $y=x$ وخوذ النقاط الـ symétriques، الـ asymptote horizontale متاع $f$ تولّي verticale لـ $f^{-1}$.`
],
erreurs: [
 r`تخلّط $f^{-1}(x)$ مع $\frac{1}{f(x)}$.`,
 r`تكتب $(f^{-1})'(b)=\frac{1}{f'(b)}$ عوض $\frac{1}{f'(a)}$.`,
 r`تنسى تذكر "continue" في théorème de la bijection.`
],
mindmap: {c: "Fonction réciproque", b: [
 {t: "Bijection", k: ["Continue", "Strictement monotone", "I → J = f(I)"]},
 {t: "Propriétés", k: ["Même sens de variation", "f(f⁻¹(y)) = y", "Continue sur J"]},
 {t: "Courbe", k: ["Symétrie / y = x", "Asymptotes échangées"]},
 {t: "Dérivée", k: ["(f⁻¹)'(b) = 1 / f'(a)", "f'(a) = 0 : tangente verticale"]},
 {t: "Astuces bac", k: ["Résoudre y = f(x)", "Chercher a tel que f(a) = b", "Intégrale de f⁻¹ par aire"]}
]},
videos: [
 {t: "Fonction réciproque — exercices (TakiAcademy)", u: "https://www.youtube.com/watch?v=EPnn8E8jHjw", src: "Chaîne tunisienne"},
 {t: "Révision analyse du bac : bijection, TVI, réciproque", u: "https://www.youtube.com/watch?v=gGIqNJHUq0k", src: "Révision bac"}
],
ex: [
 {n: 1, lvl: 1, t: "Réciproque d'un carré", e: r`Soit $f(x)=x^2+1$ sur $I=[0,+\infty[$. Montrer que $f$ réalise une bijection de $I$ sur un intervalle $J$ à préciser et expliciter $f^{-1}$.`,
  h: r`$f'(x)=2x\ge0$ و$f(0)=1$.`,
  s: r`$f$ est continue et strictement croissante sur $I$ ($f'(x)=2x>0$ pour $x>0$), $f(0)=1$, $\lim_{+\infty}f=+\infty$ : bijection de $I$ sur $J=[1,+\infty[$.
$y=x^2+1\iff x=\sqrt{y-1}$ (car $x\ge0$), donc $f^{-1}(x)=\sqrt{x-1}$ pour $x\ge1$.`},
 {n: 2, lvl: 1, t: "Fonction homographique", e: r`$f(x)=\dfrac{2x}{x+1}$ sur $]-1,+\infty[$. Montrer que $f$ est une bijection sur un intervalle $J$ et calculer $f^{-1}(x)$.`,
  h: r`$f'(x)=\frac{2}{(x+1)^2}$.`,
  s: r`$f'(x)=\frac{2}{(x+1)^2}>0$, $\lim_{x\to-1^+}f=-\infty$, $\lim_{+\infty}f=2$ : bijection de $]-1,+\infty[$ sur $J=]-\infty,2[$.
$y(x+1)=2x\iff x(2-y)=y\iff x=\frac{y}{2-y}$. Donc $f^{-1}(x)=\frac{x}{2-x}$, $x<2$.`},
 {n: 3, lvl: 2, t: "Dérivée de la réciproque", e: r`$f(x)=x^3+x$. Montrer que $f$ est une bijection de $\mathbb R$ sur $\mathbb R$ puis calculer $(f^{-1})'(2)$.`,
  h: r`لوّج على $a$ اللي $f(a)=2$.`,
  s: r`$f'(x)=3x^2+1>0$, $f$ continue, limites $\mp\infty$ en $\mp\infty$ : bijection de $\mathbb R$ sur $\mathbb R$.
$f(1)=2$ et $f'(1)=4$, donc $(f^{-1})'(2)=\frac{1}{f'(1)}=\frac14$.`},
 {n: 4, lvl: 2, t: "Racine cubique", e: r`$f(x)=x^3$ sur $[0,+\infty[$. Donner $f^{-1}$, sa dérivée sur $]0,+\infty[$ et étudier sa dérivabilité en 0.`,
  h: r`$f'(0)=0$ ⇒ tangente verticale لـ $f^{-1}$.`,
  s: r`$f^{-1}(x)=\sqrt[3]{x}=x^{1/3}$. Pour $x>0$ : $(f^{-1})'(x)=\frac{1}{3x^{2/3}}=\frac{1}{3\sqrt[3]{x^2}}$.
$f'(0)=0$ donc $f^{-1}$ n'est pas dérivable en 0 : $\frac{\sqrt[3]{x}}{x}=\frac{1}{x^{2/3}}\to+\infty$, **demi-tangente verticale**.`},
 {n: 5, lvl: 3, t: "Type bac : x − 1/x", e: r`$f(x)=x-\dfrac1x$ sur $]0,+\infty[$.
1) Montrer que $f$ est une bijection de $]0,+\infty[$ sur $\mathbb R$. 2) Calculer $f^{-1}(0)$ et $(f^{-1})'(0)$. 3) Expliciter $f^{-1}(x)$.`,
  h: r`3) $y=x-\frac1x\iff x^2-yx-1=0$، خوذ الـ racine positive.`,
  s: r`1) $f'(x)=1+\frac1{x^2}>0$, $\lim_{0^+}f=-\infty$, $\lim_{+\infty}f=+\infty$, $f$ continue : bijection de $]0,+\infty[$ sur $\mathbb R$.
2) $f(1)=0$ donc $f^{-1}(0)=1$ ; $f'(1)=2$ donc $(f^{-1})'(0)=\frac12$.
3) $x^2-yx-1=0$, $\Delta=y^2+4$, racine positive : $x=\frac{y+\sqrt{y^2+4}}{2}$. Donc $f^{-1}(x)=\frac{x+\sqrt{x^2+4}}{2}$.`}
]
},
{
id: "integrales", num: 4, title: "Primitives et intégrales", topic: "integrales",
figure: "area",
tounsi: r`la primitive هي العكس متاع la dérivée: $F'=f$. l'intégrale $\int_a^b f(x)\,dx=F(b)-F(a)$، وكي $f\ge0$ هي l'aire تحت الـ courbe. كل عام في الباك تجيك "calculer l'aire" في آخر l'exercice d'analyse، وزادة des suites définies par des intégrales.`,
resume: [
 {h: "Primitives usuelles", pts: [
  r`$x^n\to\frac{x^{n+1}}{n+1}$ ; $\frac1{x^2}\to-\frac1x$ ; $\frac1{\sqrt x}\to2\sqrt x$ ; $\cos x\to\sin x$ ; $\sin x\to-\cos x$.`,
  r`$u'u^n\to\frac{u^{n+1}}{n+1}$ ; $\frac{u'}{u^2}\to-\frac1u$ ; $\frac{u'}{\sqrt u}\to2\sqrt u$ ; $\frac{u'}{u}\to\ln|u|$ ; $u'e^u\to e^u$.`]},
 {h: "Intégrale", pts: [
  r`$\int_a^b f(x)\,dx=F(b)-F(a)$ où $F$ est une primitive de $f$.`,
  r`Linéarité, **Chasles** : $\int_a^c=\int_a^b+\int_b^c$.`,
  r`Positivité : $f\ge0$ sur $[a,b]$ ($a<b$) ⇒ $\int_a^b f\ge0$ ; si $f\le g$ alors $\int_a^bf\le\int_a^bg$.`,
  r`**Valeur moyenne** : $\mu=\frac{1}{b-a}\int_a^bf(x)\,dx$.`]},
 {h: "Intégration par parties", pts: [
  r`$\int_a^b u(x)v'(x)\,dx=\big[u(x)v(x)\big]_a^b-\int_a^b u'(x)v(x)\,dx$.`,
  r`Choisir $u$ à dériver : polynôme ($x$, $x^2$) ou $\ln x$.`]},
 {h: "Aires", pts: [
  r`Aire entre $\mathcal C_f$, l'axe des abscisses et $x=a$, $x=b$ : $\int_a^b|f(x)|\,dx$ en **unités d'aire** (u.a.).`,
  r`Entre deux courbes : $\int_a^b\big(f(x)-g(x)\big)dx$ si $f\ge g$ sur $[a,b]$.`,
  r`1 u.a. $=\|\vec i\|\times\|\vec j\|$ (ex. 2 cm × 2 cm = 4 cm²).`]}
],
astuces: [
 r`قبل ما تحسب l'aire: **ادرس signe** متاع $f-g$ على $[a,b]$. إذا تبدّل، قسّم l'intégrale.`,
 r`IPP: اختار $u=x$ (ولا $\ln x$) و$v'$ اللي تعرف primitive متاعها. في $\int x e^x$: $u=x$، $v'=e^x$.`,
 r`Suite d'intégrales $I_n$: باش تثبت décroissante قارن les fonctions تحت l'intégrale ($x^{n+1}\le x^n$ على $[0,1]$).`,
 r`Encadrement $0\le I_n\le\frac{1}{n+1}$ ⇒ $I_n\to0$ par les gendarmes. هاذي تجي ياسر.`,
 r`ما تنساش الوحدة: "$\mathcal A=\dots$ u.a." ووقتها حوّل لـ cm² إذا طلبوها.`
],
erreurs: [
 r`تنسى $|f|$ كي $f$ négative وتلقى aire négative.`,
 r`في IPP تنسى الـ signe moins قدّام l'intégrale الثانية.`,
 r`Primitive متاع $\frac{1}{x}$ تكتبها $\frac{x^0}{0}$: الصحيح $\ln|x|$.`
],
mindmap: {c: "Primitives et intégrales", b: [
 {t: "Primitives", k: ["F' = f", "Tableau usuel", "u'uⁿ, u'/u, u'eᵘ"]},
 {t: "Intégrale", k: ["F(b) − F(a)", "Chasles", "Positivité", "Valeur moyenne"]},
 {t: "IPP", k: ["[uv] − ∫u'v", "u = x ou ln x"]},
 {t: "Aires", k: ["Signe de f − g", "Unité d'aire", "Entre deux courbes"]},
 {t: "Astuces bac", k: ["Suites Iₙ", "Encadrer puis gendarmes", "Aire en cm²"]}
]},
videos: [
 {t: "Intégrales et primitives — cours complet", u: "https://www.youtube.com/watch?v=STus5KL3B_Q", src: "Cours en français"},
 {t: "Primitives et intégrales — playlist cours et exercices", u: "https://www.youtube.com/playlist?list=PLB2JiklA1NHGP1vwis3SbeJZj5IpRuMct", src: "Playlist"}
],
ex: [
 {n: 1, lvl: 1, t: "Primitives", e: r`Déterminer une primitive de : a) $f(x)=3x^2-4x+1$  b) $g(x)=(2x+1)(x^2+x+3)^4$  c) $h(x)=\dfrac{x}{\sqrt{x^2+1}}$.`,
  h: r`b) شكل $u'u^4$. c) شكل $\frac{u'}{2\sqrt u}$ مع $u=x^2+1$.`,
  s: r`a) $F(x)=x^3-2x^2+x$.
b) $u=x^2+x+3$, $u'=2x+1$ : $G(x)=\frac{(x^2+x+3)^5}{5}$.
c) $u=x^2+1$, $\frac{x}{\sqrt{x^2+1}}=\frac{u'}{2\sqrt u}$ : $H(x)=\sqrt{x^2+1}$.`},
 {n: 2, lvl: 1, t: "Calculs directs", e: r`Calculer $\int_0^1(2x+1)\,dx$ et $\int_0^{\pi/2}\cos x\,dx$.`,
  h: r`Primitive وبعد $F(b)-F(a)$.`,
  s: r`$\int_0^1(2x+1)dx=[x^2+x]_0^1=2$.
$\int_0^{\pi/2}\cos x\,dx=[\sin x]_0^{\pi/2}=1$.`},
 {n: 3, lvl: 2, t: "Intégration par parties", e: r`Calculer $I=\int_0^{\pi}x\sin x\,dx$.`,
  h: r`$u=x$, $v'=\sin x$.`,
  s: r`$u=x$, $u'=1$ ; $v'=\sin x$, $v=-\cos x$.
$I=[-x\cos x]_0^{\pi}+\int_0^{\pi}\cos x\,dx=(-\pi\cos\pi)-0+[\sin x]_0^{\pi}=\pi$.`},
 {n: 4, lvl: 2, t: "Aire entre deux courbes", e: r`Calculer l'aire du domaine limité par les courbes de $f(x)=x^2$ et $g(x)=x$ entre $x=0$ et $x=1$.`,
  h: r`على $[0,1]$: $x\ge x^2$.`,
  s: r`Sur $[0,1]$, $x-x^2=x(1-x)\ge0$.
$\mathcal A=\int_0^1(x-x^2)dx=\left[\frac{x^2}2-\frac{x^3}3\right]_0^1=\frac16$ u.a.`},
 {n: 5, lvl: 3, t: "Suite d'intégrales", e: r`Pour $n\in\mathbb N$, $I_n=\int_0^1\dfrac{x^n}{1+x}\,dx$.
1) Calculer $I_n+I_{n+1}$. 2) Montrer que $(I_n)$ est décroissante et positive. 3) Montrer que $I_n\le\frac{1}{n+1}$ et en déduire $\lim I_n$.`,
  h: r`1) $\frac{x^n+x^{n+1}}{1+x}=x^n$.`,
  s: r`1) $I_n+I_{n+1}=\int_0^1\frac{x^n(1+x)}{1+x}dx=\int_0^1x^ndx=\frac{1}{n+1}$.
2) Sur $[0,1]$ : $0\le x^{n+1}\le x^n$ donc $0\le\frac{x^{n+1}}{1+x}\le\frac{x^n}{1+x}$, d'où $0\le I_{n+1}\le I_n$.
3) $\frac{1}{1+x}\le1$ donc $I_n\le\int_0^1x^ndx=\frac1{n+1}$. Par les gendarmes, $\lim I_n=0$.`}
]
}
];
