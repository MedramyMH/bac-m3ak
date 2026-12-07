// Algorithmique et programmation — 4e Sciences de l'informatique (Python, programme 2022-2023).
const r = String.raw;
module.exports = [
{
id: "algo-struct", title: "Structures de données : matrices, enregistrements, fichiers", topic: "structures", figure: null, part: "Structures",
tounsi: r`في 4ème، زيادة على les tableaux، تخدم بـ **matrices** (tableaux à deux dimensions)، **enregistrements** (مجموعة champs على نفس l'objet، كيف élève: nom، moyenne)، و**fichiers** (texte ولا typés) باش تحفظ les données بعد ما يتسكّر البرنامج. في Python: matrice = liste de listes، enregistrement = dictionnaire، fichier = open().`,
resume: [
 {h: "Matrices", pts: [
  r`Déclaration (Python, avec numpy ou listes) : M = [[0]*c for i in range(l)] ; accès M[i][j].`,
  r`Parcours avec deux boucles imbriquées (lignes puis colonnes).`]},
 {h: "Enregistrements", pts: [
  r`Type enregistrement : regroupe des champs de types différents. En Python : dictionnaire e = {"nom": "Ali", "moy": 14.5}, accès e["moy"].`,
  r`Tableau d'enregistrements : liste de dictionnaires.`]},
 {h: "Fichiers", pts: [
  r`Fichier texte : f = open("notes.txt", "w") / "r" / "a" ; f.write(ch + "\n") ; f.readline() ; f.close().`,
  r`Fichier typé (binaire) : module pickle, dump / load.`,
  r`Toujours fermer le fichier ; tester la fin de fichier (ligne vide).`]}
],
astuces: [
 r`في l'algorithme، كتب le tableau de déclaration (TDO / TDNT) كامل: يجيب points.`,
 r`Fichier: ديما ouvrir → traiter → fermer. وما تنساش "\n" في l'écriture.`,
 r`Matrice carrée: diagonale = M[i][i]، symétrique ⇔ M[i][j] == M[j][i].`
],
erreurs: [r`تخلّط l'indice ligne و colonne.`, r`تفتح بـ "w" وانت تحبّ تزيد (تمسح الفيشي): استعمل "a".`],
mindmap: {c: "Structures de données", b: [
 {t: "Matrice", k: ["M[i][j]", "Deux boucles"]},
 {t: "Enregistrement", k: ["Champs", "Dictionnaire en Python"]},
 {t: "Fichier texte", k: ["open / write / readline", "close"]},
 {t: "Fichier typé", k: ["pickle", "dump / load"]}
]},
videos: [],
ex: [
 {n: 1, lvl: 1, t: "Somme d'une matrice", e: r`Écrire une fonction somme(M, l, c) qui renvoie la somme des éléments d'une matrice d'entiers.`, h: r`Deux boucles for.`,
  s: r`
` + "```" + r`
def somme(M, l, c):
    s = 0
    for i in range(l):
        for j in range(c):
            s = s + M[i][j]
    return s
` + "```"},
 {n: 2, lvl: 2, t: "Matrice symétrique", e: r`Écrire une fonction symetrique(M, n) qui renvoie True si la matrice carrée M est symétrique.`, h: r`Comparer M[i][j] et M[j][i] pour j > i.`,
  s: r`
` + "```" + r`
def symetrique(M, n):
    for i in range(n):
        for j in range(i + 1, n):
            if M[i][j] != M[j][i]:
                return False
    return True
` + "```"},
 {n: 3, lvl: 2, t: "Meilleur élève", e: r`Un tableau T de n enregistrements contient des élèves (champs nom et moy). Écrire une fonction meilleur(T, n) qui renvoie le nom de l'élève ayant la plus grande moyenne.`, h: r`Garder l'indice du maximum.`,
  s: r`
` + "```" + r`
def meilleur(T, n):
    im = 0
    for i in range(1, n):
        if T[i]["moy"] > T[im]["moy"]:
            im = i
    return T[im]["nom"]
` + "```"},
 {n: 4, lvl: 3, t: "Fichier de notes", e: r`Le fichier texte "notes.txt" contient une note réelle par ligne. Écrire une fonction moyenne_fichier() qui renvoie la moyenne des notes.`, h: r`Lire ligne par ligne jusqu'à la ligne vide.`,
  s: r`
` + "```" + r`
def moyenne_fichier():
    f = open("notes.txt", "r")
    s, nb = 0, 0
    ligne = f.readline()
    while ligne != "":
        s = s + float(ligne)
        nb = nb + 1
        ligne = f.readline()
    f.close()
    return s / nb
` + "```"}
]
},
{
id: "algo-tri", title: "Algorithmes de tri", topic: "tri", figure: null, part: "Algorithmes",
tounsi: r`le tri يرتّب un tableau. راجع **tri par sélection** (تلقى le minimum وتحطّو في بلاصتو) و**tri à bulles** (تبدّل les voisins كي ما همش مرتّبين)، وتعلّم **tri par insertion** (كيف ترتّب les cartes في يدك) و**tri Shell** (insertion مع pas يصغر).`,
resume: [
 {h: "Sélection et bulles", pts: [
  r`Sélection : pour i de 0 à n−2, chercher l'indice du minimum de T[i..n−1] et le permuter avec T[i].`,
  r`Bulles : parcourir et permuter les voisins mal placés ; recommencer tant qu'il y a eu une permutation.`]},
 {h: "Insertion", pts: [
  r`Pour i de 1 à n−1 : v = T[i] ; décaler vers la droite les éléments de T[0..i−1] plus grands que v, puis placer v.`,
  r`Efficace sur un tableau presque trié.`]},
 {h: "Shell", pts: [
  r`Tri par insertion avec un pas p qui diminue (suite p = 3p + 1 : 1, 4, 13, 40…) jusqu'à p = 1.`,
  r`Déplace rapidement les éléments éloignés de leur place.`]}
],
astuces: [
 r`Insertion: ردّ بالك من la condition j >= 0 قبل T[j] > v.`,
 r`Shell: نفس code insertion، بدّل 1 بـ p.`,
 r`Trace: اعمل tableau بالقيم بعد كل étape: يجي برشا في الباك.`
],
erreurs: [r`تنسى تحفظ T[i] في v قبل le décalage.`, r`حلقة الـ bulles ما تتوقّفش: لازم booléen "permut".`],
mindmap: {c: "Tris", b: [
 {t: "Sélection", k: ["Minimum", "Permutation"]},
 {t: "Bulles", k: ["Voisins", "Booléen permut"]},
 {t: "Insertion", k: ["Décalage", "Placer v"]},
 {t: "Shell", k: ["Pas p = 3p + 1", "Insertion avec pas"]}
]},
videos: [],
ex: [
 {n: 1, lvl: 1, t: "Trace du tri par insertion", e: r`Donner l'état du tableau T = [5, 2, 4, 1] après chaque étape du tri par insertion.`, h: r`i = 1, 2, 3.`,
  s: r`i = 1 : [2, 5, 4, 1] ; i = 2 : [2, 4, 5, 1] ; i = 3 : [1, 2, 4, 5].`},
 {n: 2, lvl: 2, t: "Tri par insertion", e: r`Écrire la procédure tri_insertion(T, n).`, h: r`Décaler tant que T[j] > v.`,
  s: r`
` + "```" + r`
def tri_insertion(T, n):
    for i in range(1, n):
        v = T[i]
        j = i - 1
        while j >= 0 and T[j] > v:
            T[j + 1] = T[j]
            j = j - 1
        T[j + 1] = v
` + "```"},
 {n: 3, lvl: 2, t: "Tri à bulles", e: r`Écrire la procédure tri_bulles(T, n) avec un booléen qui arrête le tri quand le tableau est trié.`, h: r`Recommencer tant qu'il y a eu une permutation.`,
  s: r`
` + "```" + r`
def tri_bulles(T, n):
    permut = True
    while permut:
        permut = False
        for i in range(n - 1):
            if T[i] > T[i + 1]:
                T[i], T[i + 1] = T[i + 1], T[i]
                permut = True
` + "```"},
 {n: 4, lvl: 3, t: "Tri Shell", e: r`Écrire la procédure tri_shell(T, n) avec la suite de pas p = 3p + 1.`, h: r`Chercher le plus grand pas < n, puis p = p // 3.`,
  s: r`
` + "```" + r`
def tri_shell(T, n):
    p = 1
    while p < n:
        p = 3 * p + 1
    while p > 1:
        p = p // 3
        for i in range(p, n):
            v = T[i]
            j = i
            while j - p >= 0 and T[j - p] > v:
                T[j] = T[j - p]
                j = j - p
            T[j] = v
` + "```"}
]
},
{
id: "algo-rec", title: "Récursivité", topic: "recursivite", figure: null, part: "Algorithmes",
tounsi: r`fonction **récursive** هي fonction تعيّط لروحها. لازمها **condition d'arrêt** (cas de base) وappel récursif على مشكل أصغر. البرنامج يطلب غير récursivité simple: factorielle، PGCD، palindrome، somme، puissance.`,
resume: [
 {h: "Principe", pts: [
  r`Une fonction récursive contient un cas de base (sans appel) et un appel à elle-même sur une donnée plus petite.`,
  r`Sans cas de base : appels infinis (erreur de dépassement de pile).`]},
 {h: "Du itératif au récursif", pts: [
  r`n! = n × (n−1)! avec 0! = 1 ; PGCD(a, b) = PGCD(b, a mod b) avec PGCD(a, 0) = a.`,
  r`Palindrome : ch est palindrome si ch[0] = ch[−1] et ch[1:−1] est palindrome ; cas de base : longueur ≤ 1.`]}
],
astuces: [
 r`ابدا ديما بالـ cas de base في l'écriture.`,
 r`Trace: اكتب les appels بالشجرة: fact(3) → 3 × fact(2) → …`
],
erreurs: [r`تنسى return قدّام l'appel récursif.`],
mindmap: {c: "Récursivité", b: [
 {t: "Principe", k: ["Cas de base", "Appel plus petit"]},
 {t: "Exemples", k: ["Factorielle", "PGCD", "Palindrome", "Puissance"]},
 {t: "Danger", k: ["Pas de cas de base", "Appels infinis"]}
]},
videos: [],
ex: [
 {n: 1, lvl: 1, t: "Factorielle", e: r`Écrire une fonction récursive fact(n).`, h: r`fact(0) = 1.`,
  s: r`
` + "```" + r`
def fact(n):
    if n == 0:
        return 1
    return n * fact(n - 1)
` + "```"},
 {n: 2, lvl: 2, t: "PGCD", e: r`Écrire une fonction récursive pgcd(a, b) (algorithme d'Euclide). Donner la suite des appels pour pgcd(48, 18).`, h: r`pgcd(a, 0) = a.`,
  s: r`
` + "```" + r`
def pgcd(a, b):
    if b == 0:
        return a
    return pgcd(b, a % b)
` + "```" + r`
pgcd(48, 18) → pgcd(18, 12) → pgcd(12, 6) → pgcd(6, 0) → 6.`},
 {n: 3, lvl: 2, t: "Palindrome", e: r`Écrire une fonction récursive palindrome(ch).`, h: r`Comparer le premier et le dernier caractère.`,
  s: r`
` + "```" + r`
def palindrome(ch):
    if len(ch) <= 1:
        return True
    if ch[0] != ch[-1]:
        return False
    return palindrome(ch[1:-1])
` + "```"},
 {n: 4, lvl: 3, t: "Somme des chiffres", e: r`Écrire une fonction récursive som_chiffres(n) qui renvoie la somme des chiffres d'un entier positif.`, h: r`n % 10 et n // 10.`,
  s: r`
` + "```" + r`
def som_chiffres(n):
    if n < 10:
        return n
    return n % 10 + som_chiffres(n // 10)
` + "```"}
]
},
{
id: "algo-arith", title: "Algorithmes récurrents et arithmétiques", topic: "arithmetique", figure: null, part: "Algorithmes",
tounsi: r`هنا تبرمج des suites (Fibonacci، nombre d'or)، le triangle de Pascal، $C_n^p$ و $A_n^p$، PGCD/PPCM، nombres premiers، décomposition en facteurs premiers، و conversion entre bases (binaire، hexadécimal). فكرة: كل terme يتحسب من اللي قبلو.`,
resume: [
 {h: "Suites", pts: [
  r`Fibonacci : $F_0=F_1=1$, $F_n=F_{n-1}+F_{n-2}$ ; $\frac{F_{n+1}}{F_n}\to\varphi=\frac{1+\sqrt5}2$ (nombre d'or).`,
  r`Triangle de Pascal : $C_n^p=C_{n-1}^{p-1}+C_{n-1}^p$ ; $A_n^p=\frac{n!}{(n-p)!}$.`]},
 {h: "Arithmétique", pts: [
  r`Premier : aucun diviseur entre 2 et $\sqrt n$. PPCM $(a,b)=\frac{ab}{\text{PGCD}(a,b)}$.`,
  r`Décomposition : diviser par $d=2,3,\dots$ tant que possible.`]},
 {h: "Conversions", pts: [
  r`Décimal → base b : divisions successives par b, restes lus à l'envers.`,
  r`Base b → décimal : schéma de Horner $n=n\times b+\text{chiffre}$.`]}
],
astuces: [
 r`Premier: boucle while حتى $d\cdot d\le n$ أسرع.`,
 r`Conversion: chiffres hexa "0123456789ABCDEF"[reste].`
],
erreurs: [r`تقول 1 premier.`],
mindmap: {c: "Récurrence et arithmétique", b: [
 {t: "Suites", k: ["Fibonacci", "Nombre d'or"]},
 {t: "Combinatoire", k: ["Pascal", "Cnp, Anp"]},
 {t: "Nombres", k: ["Premier", "PGCD, PPCM", "Facteurs premiers"]},
 {t: "Bases", k: ["Divisions successives", "Horner"]}
]},
videos: [],
ex: [
 {n: 1, lvl: 1, t: "Nombre premier", e: r`Écrire une fonction premier(n) qui renvoie True si n ≥ 2 est premier.`, h: r`Diviseurs jusqu'à √n.`,
  s: r`
` + "```" + r`
def premier(n):
    if n < 2:
        return False
    d = 2
    while d * d <= n:
        if n % d == 0:
            return False
        d = d + 1
    return True
` + "```"},
 {n: 2, lvl: 2, t: "Conversion en binaire", e: r`Écrire une fonction binaire(n) qui renvoie la chaîne binaire d'un entier n > 0. Donner binaire(13).`, h: r`Restes de la division par 2.`,
  s: r`
` + "```" + r`
def binaire(n):
    ch = ""
    while n > 0:
        ch = str(n % 2) + ch
        n = n // 2
    return ch
` + "```" + r`
binaire(13) = "1101".`},
 {n: 3, lvl: 2, t: "Décomposition", e: r`Écrire une fonction facteurs(n) qui renvoie la décomposition en facteurs premiers sous forme de chaîne (ex. 60 → "2*2*3*5").`, h: r`Diviser par d tant que possible.`,
  s: r`
` + "```" + r`
def facteurs(n):
    ch = ""
    d = 2
    while n > 1:
        if n % d == 0:
            ch = ch + str(d) + "*"
            n = n // d
        else:
            d = d + 1
    return ch[:-1]
` + "```"},
 {n: 4, lvl: 3, t: "Nombre d'or", e: r`Écrire une fonction nombre_or(eps) qui calcule $\frac{F_{n+1}}{F_n}$ jusqu'à ce que deux valeurs consécutives diffèrent de moins de eps.`, h: r`Garder deux termes et le rapport précédent.`,
  s: r`
` + "```" + r`
def nombre_or(eps):
    a, b = 1, 1
    r1 = b / a
    a, b = b, a + b
    r2 = b / a
    while abs(r2 - r1) >= eps:
        r1 = r2
        a, b = b, a + b
        r2 = b / a
    return r2
` + "```" + r`
Pour eps = 0,0001, on obtient ≈ 1,618.`}
]
},
{
id: "algo-approx", title: "Optimisation et approximation", topic: "approximation", figure: null, part: "Algorithmes",
tounsi: r`باش تلقى valeur approchée: **dichotomie** (تقسم l'intervalle على 2 وين la fonction تبدّل signe)، **point fixe** ($x_{n+1}=g(x_n)$)، valeurs approchées de $\pi$ و $e$ (sommes)، و**calcul d'aire** بالـ rectangles ولا les trapèzes.`,
resume: [
 {h: "Zéro d'une fonction", pts: [
  r`Dichotomie : si $f(a)f(b)<0$, prendre $m=\frac{a+b}2$, garder la moitié où $f$ change de signe, jusqu'à $b-a<\varepsilon$.`,
  r`Point fixe : $x_{n+1}=g(x_n)$ jusqu'à $|x_{n+1}-x_n|<\varepsilon$.`]},
 {h: "Constantes", pts: [
  r`$e=\sum\frac1{k!}$ ; $\pi$ par exemple avec $\frac\pi4=1-\frac13+\frac15-\dots$`]},
 {h: "Aires", pts: [
  r`Rectangles : $h\sum_{i=0}^{n-1}f(a+ih)$, $h=\frac{b-a}n$.`,
  r`Trapèzes : $h\left(\frac{f(a)+f(b)}2+\sum_{i=1}^{n-1}f(a+ih)\right)$, plus précis.`]}
],
astuces: [
 r`Dichotomie: الشرط $f(a)\cdot f(m)<0$ ⇒ b = m، وإلا a = m.`,
 r`$e$: احسب $\frac1{k!}$ من اللي قبلو (تقسم على k) عوض ما تعاود factorielle.`
],
erreurs: [r`تنسى $\frac{f(a)+f(b)}2$ في les trapèzes.`],
mindmap: {c: "Approximation", b: [
 {t: "Zéro", k: ["Dichotomie", "Point fixe"]},
 {t: "Constantes", k: ["e = Σ 1/k!", "π par séries"]},
 {t: "Aires", k: ["Rectangles", "Trapèzes"]},
 {t: "Arrêt", k: ["Précision ε"]}
]},
videos: [],
ex: [
 {n: 1, lvl: 2, t: "Dichotomie", e: r`Écrire une fonction dicho(a, b, eps) qui renvoie une valeur approchée du zéro de $f(x)=x^3+x-1$ sur $[0,1]$.`, h: r`$f(0)<0<f(1)$.`,
  s: r`
` + "```" + r`
def f(x):
    return x ** 3 + x - 1

def dicho(a, b, eps):
    while b - a >= eps:
        m = (a + b) / 2
        if f(a) * f(m) <= 0:
            b = m
        else:
            a = m
    return (a + b) / 2
` + "```" + r`
On trouve ≈ 0,682.`},
 {n: 2, lvl: 2, t: "Valeur approchée de e", e: r`Écrire une fonction approx_e(eps) qui somme les $\frac1{k!}$ tant que le terme est ≥ eps.`, h: r`terme = terme / k.`,
  s: r`
` + "```" + r`
def approx_e(eps):
    s, terme, k = 1, 1, 1
    while terme >= eps:
        terme = terme / k
        s = s + terme
        k = k + 1
    return s
` + "```"},
 {n: 3, lvl: 3, t: "Méthode des trapèzes", e: r`Écrire une fonction trapezes(a, b, n) qui approche $\int_a^bf(x)\,dx$. Tester avec $f(x)=x^2$ sur $[0,1]$.`, h: r`Somme des valeurs intérieures.`,
  s: r`
` + "```" + r`
def trapezes(a, b, n):
    h = (b - a) / n
    s = (f(a) + f(b)) / 2
    for i in range(1, n):
        s = s + f(a + i * h)
    return h * s
` + "```" + r`
Avec $f(x)=x^2$ et n = 100 on obtient ≈ 0,33335 (valeur exacte $\frac13$).`}
]
},
{
id: "algo-ihm", title: "Interfaces graphiques (Qt Designer et Python)", topic: "interfaces", figure: null, part: "Applications",
tounsi: r`في الباك تصمّم interface بـ **Qt Designer** (glisser-déposer: Label، LineEdit، PushButton، RadioButton، CheckBox، ListWidget، TableWidget) وتربطها بـ code Python: تقرا من LineEdit، تحسب، وتكتب النتيجة في Label. ولازم **contrôle de saisie** (message d'erreur كي l'utilisateur يكتب حاجة غالطة).`,
resume: [
 {h: "Composants", pts: [
  r`QLabel (texte), QLineEdit (saisie), QPushButton (action), QRadioButton / QCheckBox (choix), QComboBox (liste déroulante), QListWidget, QTableWidget.`]},
 {h: "Lier l'interface et le code", pts: [
  r`Charger le fichier .ui (uic.loadUi), relier un bouton à une fonction : w.bouton.clicked.connect(calculer).`,
  r`Lire : w.saisie.text() ; écrire : w.resultat.setText(ch) ; effacer : clear().`]},
 {h: "Contrôle de saisie", pts: [
  r`Vérifier avant de calculer (ch.isdigit(), plage de valeurs) et afficher un message d'erreur (QMessageBox ou Label).`,
  r`Utiliser des fichiers pour enregistrer et relire les données saisies.`]}
],
astuces: [
 r`سمّي les objets بأسماء واضحة (nom_edit، calcul_btn): يسهّل le code.`,
 r`text() ترجّع chaîne: حوّل بـ int() ولا float() بعد le contrôle.`
],
erreurs: [r`تحوّل لـ int قبل ما تتأكّد أن la saisie رقم ⇒ erreur.`],
mindmap: {c: "Interfaces graphiques", b: [
 {t: "Composants", k: ["Label", "LineEdit", "PushButton", "TableWidget"]},
 {t: "Liaison", k: ["loadUi", "clicked.connect"]},
 {t: "Lecture / écriture", k: ["text()", "setText()"]},
 {t: "Contrôle", k: ["isdigit()", "Message d'erreur"]}
]},
videos: [],
ex: [
 {n: 1, lvl: 1, t: "Composants", e: r`Quel composant choisir pour : saisir un nom ; lancer un calcul ; choisir un seul sexe parmi deux ; afficher un tableau de notes ?`, h: r`LineEdit, PushButton…`,
  s: r`QLineEdit ; QPushButton ; deux QRadioButton ; QTableWidget.`},
 {n: 2, lvl: 2, t: "Calcul d'un carré", e: r`Une interface contient une zone de saisie n_edit, un bouton calc_btn et un label res_lbl. Écrire la fonction calculer() qui affiche le carré de l'entier saisi, ou un message d'erreur.`, h: r`isdigit().`,
  s: r`
` + "```" + r`
def calculer():
    ch = w.n_edit.text()
    if ch.isdigit():
        n = int(ch)
        w.res_lbl.setText("Le carré est " + str(n * n))
    else:
        w.res_lbl.setText("Erreur : saisir un entier positif")

w.calc_btn.clicked.connect(calculer)
` + "```"},
 {n: 3, lvl: 3, t: "Enregistrer dans un fichier", e: r`Compléter : un bouton ajout_btn ajoute le nom saisi (nom_edit) à la fin du fichier "inscrits.txt", si le nom n'est pas vide et ne contient que des lettres.`, h: r`Mode "a" et isalpha().`,
  s: r`
` + "```" + r`
def ajouter():
    nom = w.nom_edit.text()
    if nom != "" and nom.isalpha():
        f = open("inscrits.txt", "a")
        f.write(nom + "\n")
        f.close()
        w.nom_edit.clear()
    else:
        w.msg_lbl.setText("Nom invalide")

w.ajout_btn.clicked.connect(ajouter)
` + "```"}
]
}
];
