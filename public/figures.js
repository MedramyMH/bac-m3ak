// باك معاك — drawings: course figures and mind maps (SVG strings, no libraries)
(() => {
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const n2 = v => Math.round(v * 10) / 10;

function frame(o) {
  const w = o.w || 560, h = o.h || 340, p = 34;
  const X = x => p + (x - o.xmin) / (o.xmax - o.xmin) * (w - 2 * p);
  const Y = y => h - p - (y - o.ymin) / (o.ymax - o.ymin) * (h - 2 * p);
  return { w, h, p, X, Y };
}
function axes(o, F) {
  let s = "";
  const step = o.step || 1;
  for (let x = Math.ceil(o.xmin / step) * step; x <= o.xmax; x += step) if (Math.abs(x) > 1e-9) s += `<line class="fg-grid" x1="${n2(F.X(x))}" x2="${n2(F.X(x))}" y1="${F.p}" y2="${F.h - F.p}"/>`;
  for (let y = Math.ceil(o.ymin / step) * step; y <= o.ymax; y += step) if (Math.abs(y) > 1e-9) s += `<line class="fg-grid" y1="${n2(F.Y(y))}" y2="${n2(F.Y(y))}" x1="${F.p}" x2="${F.w - F.p}"/>`;
  if (o.ymin <= 0 && o.ymax >= 0) s += `<line class="fg-axis" x1="${F.p}" x2="${F.w - F.p}" y1="${n2(F.Y(0))}" y2="${n2(F.Y(0))}" marker-end="url(#fg-arr)"/>`;
  if (o.xmin <= 0 && o.xmax >= 0) s += `<line class="fg-axis" y1="${F.h - F.p}" y2="${F.p}" x1="${n2(F.X(0))}" x2="${n2(F.X(0))}" marker-end="url(#fg-arr)"/>`;
  if (o.xmin <= 0 && o.ymin <= 0) s += `<text class="fg-t" x="${n2(F.X(0) - 6)}" y="${n2(F.Y(0) + 14)}" text-anchor="end">O</text>`;
  if (!o.noUnits && o.xmin < 1 && o.xmax > 1 && o.ymin <= 0) s += `<text class="fg-t" x="${n2(F.X(1))}" y="${n2(F.Y(0) + 14)}" text-anchor="middle">1</text>`;
  if (!o.noUnits && o.ymin < 1 && o.ymax > 1 && o.xmin <= 0) s += `<text class="fg-t" x="${n2(F.X(0) - 6)}" y="${n2(F.Y(1) + 4)}" text-anchor="end">1</text>`;
  return s;
}
function curve(f, a, b, F, o, cls) {
  let d = "", pen = false;
  for (let i = 0; i <= 300; i++) {
    const x = a + (b - a) * i / 300, y = f(x);
    if (!isFinite(y) || y < o.ymin - 0.5 || y > o.ymax + 0.5) { pen = false; continue; }
    d += (pen ? "L" : "M") + n2(F.X(x)) + " " + n2(F.Y(Math.max(o.ymin, Math.min(o.ymax, y))));
    pen = true;
  }
  return `<path class="${cls}" d="${d}"/>`;
}
function shade(f, g, a, b, F) {
  let d = "";
  for (let i = 0; i <= 120; i++) { const x = a + (b - a) * i / 120; d += (i ? "L" : "M") + n2(F.X(x)) + " " + n2(F.Y(f(x))); }
  for (let i = 120; i >= 0; i--) { const x = a + (b - a) * i / 120; d += "L" + n2(F.X(x)) + " " + n2(F.Y(g(x))); }
  return `<path class="fg-shade" d="${d}Z"/>`;
}
const label = (F, x, y, t, cls = "fg-l", anchor = "start") => `<text class="${cls}" x="${n2(F.X(x))}" y="${n2(F.Y(y))}" text-anchor="${anchor}">${esc(t)}</text>`;
const wrap = (F, body, title) => `<svg viewBox="0 0 ${F.w} ${F.h}" role="img" aria-label="${esc(title)}" dir="ltr"><defs><marker id="fg-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="fg-arrh"/></marker></defs>${body}</svg>`;

const FIG = {
  limits() {
    const o = { xmin: -6, xmax: 8, ymin: -1, ymax: 4 }, F = frame(o);
    const f = x => (2 * x * x - 3 * x + 1) / (x * x + 1);
    return { svg: wrap(F, axes(o, F) + `<line class="fg-asym" x1="${F.p}" x2="${F.w - F.p}" y1="${n2(F.Y(2))}" y2="${n2(F.Y(2))}"/>` + curve(f, -6, 8, F, o, "fg-c1") + label(F, 4.2, 2.35, "y = 2  (asymptote horizontale)") + label(F, -5.8, 3.4, "f(x) = (2x² − 3x + 1)/(x² + 1)", "fg-l c1"), "Courbe avec asymptote"), cap: "En ±∞, la courbe se rapproche de la droite y = 2 : c'est l'asymptote horizontale." };
  },
  cobweb() {
    const o = { xmin: 0, xmax: 3, ymin: 0, ymax: 3, step: 0.5 }, F = frame(o);
    const f = x => Math.sqrt(x + 2);
    let u = 0, d = `M${n2(F.X(u))} ${n2(F.Y(0))}`, ticks = "";
    for (let k = 0; k < 5; k++) { const v = f(u); d += `L${n2(F.X(u))} ${n2(F.Y(v))}L${n2(F.X(v))} ${n2(F.Y(v))}`; if (k < 3) ticks += label(F, u, -0.18, "u" + "₀₁₂₃"[k], "fg-t", "middle"); u = v; }
    return { svg: wrap(F, axes(o, F) + curve(x => x, 0, 3, F, o, "fg-c3") + curve(f, 0, 3, F, o, "fg-c1") + `<path class="fg-web" d="${d}"/>` + ticks + label(F, 2.15, 2.85, "y = x") + label(F, 0.1, 2.75, "y = √(x + 2)", "fg-l c1") + label(F, 2.02, 1.55, "ℓ = 2"), "Escalier d'une suite récurrente"), cap: "u(n+1) = √(u(n) + 2) : les termes montent en escalier vers ℓ = 2, l'intersection de la courbe et de y = x." };
  },
  inverse() {
    const o = { xmin: -0.5, xmax: 6, ymin: -0.5, ymax: 6 }, F = frame(o);
    return { svg: wrap(F, axes(o, F) + curve(x => x, -0.5, 6, F, o, "fg-c3") + curve(x => x * x + 1, 0, 2.3, F, o, "fg-c1") + curve(x => Math.sqrt(x - 1), 1, 6, F, o, "fg-c2") + label(F, 1.5, 4.3, "f(x) = x² + 1", "fg-l c1") + label(F, 3.6, 1.2, "f⁻¹(x) = √(x − 1)", "fg-l c2") + label(F, 4.6, 5.1, "y = x"), "Fonction et réciproque"), cap: "Les courbes de f et de f⁻¹ sont symétriques par rapport à la droite y = x." };
  },
  area() {
    const o = { xmin: 0, xmax: 6, ymin: -1, ymax: 0.6, step: 1 }, F = frame(o);
    const f = x => Math.log(x) / x;
    return { svg: wrap(F, shade(f, () => 0, 1, Math.E, F) + axes(o, F) + curve(f, 0.37, 6, F, o, "fg-c1") + `<line class="fg-asym" x1="${n2(F.X(Math.E))}" x2="${n2(F.X(Math.E))}" y1="${n2(F.Y(0))}" y2="${n2(F.Y(1 / Math.E))}"/>` + label(F, Math.E, -0.12, "e", "fg-t", "middle") + label(F, 1.55, 0.12, "𝒜 = ½ u.a.", "fg-l") + label(F, 3.6, 0.45, "y = ln x / x", "fg-l c1"), "Aire sous une courbe"), cap: "L'aire coloriée vaut ∫₁ᵉ (ln x / x) dx = [(ln x)²/2]₁ᵉ = ½ unité d'aire." };
  },
  lnexp() {
    const o = { xmin: -3, xmax: 6, ymin: -3, ymax: 6 }, F = frame(o);
    return { svg: wrap(F, axes(o, F) + curve(x => x, -3, 6, F, o, "fg-c3") + curve(Math.exp, -3, 1.8, F, o, "fg-c1") + curve(Math.log, 0.04, 6, F, o, "fg-c2") + label(F, 0.9, 4.9, "y = eˣ", "fg-l c1") + label(F, 4.2, 1.95, "y = ln x", "fg-l c2") + label(F, 4.4, 5.2, "y = x"), "ln et exp"), cap: "exp et ln sont réciproques : courbes symétriques par rapport à y = x. ln passe par (1, 0), exp par (0, 1)." };
  },
  eqdiff() {
    const o = { xmin: 0, xmax: 5, ymin: -1, ymax: 9 }, F = frame(o);
    let s = axes(o, F) + `<line class="fg-asym" x1="${F.p}" x2="${F.w - F.p}" y1="${n2(F.Y(4))}" y2="${n2(F.Y(4))}"/>`;
    [-4, -2, 2, 4].forEach((C, i) => { s += curve(x => C * Math.exp(-x) + 4, 0, 5, F, o, i % 2 ? "fg-c2" : "fg-c1"); });
    return { svg: wrap(F, s + label(F, 3.2, 4.45, "y = 4 (solution constante)") + label(F, 0.15, 8.4, "y = Ce⁻ˣ + 4", "fg-l c1"), "Solutions d'une équation différentielle"), cap: "Les solutions de y' = −y + 4 sont y = Ce⁻ˣ + 4 : toutes tendent vers 4." };
  },
  complex() {
    const o = { xmin: -2.6, xmax: 2.6, ymin: -2.3, ymax: 2.6 }, F = frame(o);
    const r = F.X(2) - F.X(0), zx = F.X(1), zy = F.Y(Math.sqrt(3));
    const arc = `M${n2(F.X(0.6))} ${n2(F.Y(0))}A${n2(F.X(0.6) - F.X(0))} ${n2(F.X(0.6) - F.X(0))} 0 0 0 ${n2(F.X(0.3))} ${n2(F.Y(0.52))}`;
    return { svg: wrap(F, axes(o, F) + `<circle class="fg-c3" cx="${n2(F.X(0))}" cy="${n2(F.Y(0))}" r="${n2(r)}" fill="none"/><line class="fg-c1" x1="${n2(F.X(0))}" y1="${n2(F.Y(0))}" x2="${n2(zx)}" y2="${n2(zy)}"/><path class="fg-c2" d="${arc}"/><line class="fg-asym" x1="${n2(zx)}" x2="${n2(zx)}" y1="${n2(zy)}" y2="${n2(F.Y(0))}"/><circle class="fg-pt" cx="${n2(zx)}" cy="${n2(zy)}" r="5"/>` + label(F, 1.12, 1.85, "M(z),  z = 1 + i√3 = 2e^(iπ/3)", "fg-l c1") + label(F, 0.68, 0.22, "θ = π/3", "fg-l c2") + label(F, 0.1, 1.05, "|z| = 2", "fg-l") + label(F, 2.35, -0.18, "Re", "fg-t") + label(F, 0.08, 2.45, "Im", "fg-t"), "Plan complexe"), cap: "Le module est la distance OM, l'argument est l'angle entre l'axe des réels et OM." };
  },
  space() {
    const w = 660, h = 340;
    const s = `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Plan, vecteur normal et sphère" dir="ltr"><defs><marker id="fg-arr2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="fg-arrh"/></marker></defs>
<path class="fg-plane" d="M60 250 L300 290 L500 220 L260 180 Z"/>
<text class="fg-l" x="452" y="250">P : ax + by + cz + d = 0</text>
<circle class="fg-sph" cx="280" cy="118" r="78"/>
<ellipse class="fg-c3" cx="280" cy="118" rx="78" ry="20" fill="none" stroke-dasharray="5 5"/>
<line class="fg-asym" x1="280" y1="118" x2="280" y2="236"/>
<circle class="fg-pt" cx="280" cy="118" r="5"/><text class="fg-l" x="290" y="114">Ω</text>
<circle class="fg-pt" cx="280" cy="236" r="5"/><text class="fg-l" x="290" y="252">H</text>
<line class="fg-c1" x1="150" y1="236" x2="150" y2="150" marker-end="url(#fg-arr2)"/><text class="fg-l c1" x="160" y="168">n⃗ (a, b, c)</text>
<text class="fg-l" x="300" y="182">d(Ω, P) = |ax₀ + by₀ + cz₀ + d| / √(a² + b² + c²)</text>
<text class="fg-l c2" x="370" y="70">Sphère : centre Ω, rayon R</text>
</svg>`;
    return { svg: s, cap: "Si d(Ω, P) = R le plan est tangent à la sphère en H ; si d < R il la coupe selon un cercle de rayon √(R² − d²)." };
  },
  tree() {
    const s = `<svg viewBox="0 0 720 300" role="img" aria-label="Arbre pondéré" dir="ltr">
<g class="fg-tree"><line x1="60" y1="150" x2="230" y2="80"/><line x1="60" y1="150" x2="230" y2="220"/><line x1="250" y1="80" x2="430" y2="40"/><line x1="250" y1="80" x2="430" y2="120"/><line x1="250" y1="220" x2="430" y2="180"/><line x1="250" y1="220" x2="430" y2="260"/></g>
<circle class="fg-pt" cx="56" cy="150" r="5"/>
<text class="fg-l" x="238" y="76">A</text><text class="fg-l" x="238" y="226">Ā</text>
<text class="fg-l" x="438" y="44">B   → p(A∩B) = 0,4 × 0,7 = 0,28</text><text class="fg-l" x="438" y="124">B̄</text>
<text class="fg-l" x="438" y="184">B   → p(Ā∩B) = 0,6 × 0,2 = 0,12</text><text class="fg-l" x="438" y="264">B̄</text>
<text class="fg-l c1" x="120" y="100">0,4</text><text class="fg-l c1" x="120" y="212">0,6</text>
<text class="fg-l c2" x="330" y="52">0,7</text><text class="fg-l c2" x="330" y="116">0,3</text><text class="fg-l c2" x="330" y="190">0,2</text><text class="fg-l c2" x="330" y="256">0,8</text>
</svg>`;
    return { svg: s, cap: "Probabilités totales : p(B) = 0,28 + 0,12 = 0,4. On multiplie le long d'une branche, on additionne les branches qui mènent à B." };
  },
  scatter() {
    const o = { xmin: 0, xmax: 6, ymin: 0, ymax: 7 }, F = frame(o);
    const pts = [[1, 2], [2, 4], [3, 5], [4, 4], [5, 5]];
    let s = axes(o, F) + curve(x => 0.6 * x + 2.2, 0, 6, F, o, "fg-c1");
    pts.forEach(([x, y]) => { s += `<circle class="fg-pt2" cx="${n2(F.X(x))}" cy="${n2(F.Y(y))}" r="5"/>`; });
    s += `<circle class="fg-pt" cx="${n2(F.X(3))}" cy="${n2(F.Y(4))}" r="6"/>` + label(F, 3.15, 3.55, "G(3, 4)") + label(F, 3.6, 5.6, "y = 0,6x + 2,2", "fg-l c1");
    return { svg: wrap(F, s, "Nuage de points et droite de régression"), cap: "La droite de régression passe toujours par le point moyen G." };
  },
  // ---- physique-chimie ----
  kinetics() {
    const o = { xmin: 0, xmax: 50, ymin: 0, ymax: 2.6, step: 10 }, F = frame(o);
    const x = t => 2 * (1 - Math.exp(-t / 10)), th = 10 * Math.log(2);
    let s = axes({ ...o, step: 100 }, F) + `<line class="fg-asym" x1="${F.p}" x2="${F.w - F.p}" y1="${n2(F.Y(2))}" y2="${n2(F.Y(2))}"/>`;
    s += curve(t => 0.2 * t, 0, 12, F, o, "fg-c3") + curve(x, 0, 50, F, o, "fg-c1");
    s += `<line class="fg-asym" x1="${n2(F.X(th))}" x2="${n2(F.X(th))}" y1="${n2(F.Y(0))}" y2="${n2(F.Y(1))}"/><line class="fg-asym" x1="${n2(F.X(0))}" x2="${n2(F.X(th))}" y1="${n2(F.Y(1))}" y2="${n2(F.Y(1))}"/>`;
    s += label(F, 30, 2.1, "xf = 2 mmol") + label(F, th, -0.2, "t½", "fg-t", "middle") + label(F, 1, 1.05, "xf / 2") + label(F, 12.5, 2.45, "tangente : v(0)", "fg-l") + label(F, 46, 0.12, "t (min)", "fg-t", "end") + label(F, 1, 2.48, "x (mmol)", "fg-t") + label(F, 25, 1.55, "x(t)", "fg-l c1");
    return { svg: wrap(F, s, "Avancement en fonction du temps"), cap: "La vitesse est la pente de la tangente : elle est maximale au début puis diminue. t½ se lit pour x = xf / 2." };
  },
  titration() {
    const Ca = 0.05, Va = 20, Cb = 0.1, Ka = Math.pow(10, -4.8), Kw = 1e-14;
    const pH = Vb => { const T = Va + Vb, Na = Cb * Vb / T, CT = Ca * Va / T; let lo = 0, hi = 14;
      for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2, h = Math.pow(10, -m), f = Na + h - Kw / h - CT * Ka / (Ka + h); if (f > 0) lo = m; else hi = m; } return (lo + hi) / 2; };
    const o = { xmin: 0, xmax: 20, ymin: 0, ymax: 14, step: 2 }, F = frame(o);
    let s = axes(o, F) + curve(pH, 0, 20, F, o, "fg-c1");
    const pE = pH(10);
    s += `<circle class="fg-pt" cx="${n2(F.X(10))}" cy="${n2(F.Y(pE))}" r="6"/><circle class="fg-pt2" cx="${n2(F.X(5))}" cy="${n2(F.Y(4.8))}" r="5"/>`;
    s += `<line class="fg-asym" x1="${n2(F.X(5))}" x2="${n2(F.X(5))}" y1="${n2(F.Y(0))}" y2="${n2(F.Y(4.8))}"/><line class="fg-asym" x1="${n2(F.X(0))}" x2="${n2(F.X(5))}" y1="${n2(F.Y(4.8))}" y2="${n2(F.Y(4.8))}"/>`;
    s += label(F, 10.4, pE - 0.3, `E : VbE = 10 mL, pH ≈ ${String(Math.round(pE * 10) / 10).replace(".", ",")}`) + label(F, 5.4, 4.2, "½ équivalence : pH = pKa = 4,8", "fg-l c2") + label(F, 19.6, 0.5, "Vb (mL)", "fg-t", "end") + label(F, 0.3, 13.3, "pH", "fg-t");
    return { svg: wrap(F, s, "Courbe de dosage acide faible par base forte"), cap: "Dosage d'un acide faible par la soude : saut de pH autour de l'équivalence (pH > 7), et pH = pKa à la demi-équivalence." };
  },
  rc() { return charge("uC", "E", "u_C(t) = E(1 − e^(−t/τ))", "Charge d'un condensateur", "À t = τ = RC, u_C atteint 63 % de E ; la tangente à l'origine coupe u_C = E en t = τ ; après 5τ le condensateur est chargé."); },
  rl() { return charge("i", "I₀", "i(t) = I₀(1 − e^(−t/τ))", "Établissement du courant dans un dipôle RL", "Le courant s'établit progressivement : à t = τ = L/(R + r), i vaut 63 % de I₀ = E/(R + r)."); },
  lc() { return osc("q", "T₀ = 2π√(LC)", "LC : amplitude constante", "RLC : oscillations amorties", "Oscillations libres", "Sans résistance (LC), l'amplitude reste constante. Avec résistance (RLC), l'énergie se dissipe par effet Joule et l'amplitude diminue."); },
  spring() { return osc("x", "T₀ = 2π√(m/k)", "sans frottement", "frottement visqueux : amorties", "Oscillations d'un pendule élastique", "Sans frottement, x(t) = Xm sin(ω₀t + φ) garde la même amplitude. Avec un frottement visqueux, l'énergie mécanique diminue et les oscillations s'amortissent."); },
  resonance() {
    const o = { xmin: 0, xmax: 3, ymin: 0, ymax: 1.15, step: 100, noUnits: true }, F = frame(o);
    const I = Q => x => 1 / Math.sqrt(1 + Q * Q * Math.pow(x - 1 / x, 2));
    let s = axes(o, F) + curve(I(1), 0.02, 3, F, o, "fg-c2") + curve(I(4), 0.02, 3, F, o, "fg-c1");
    s += `<line class="fg-asym" x1="${n2(F.X(1))}" x2="${n2(F.X(1))}" y1="${n2(F.Y(0))}" y2="${n2(F.Y(1))}"/><line class="fg-asym" x1="${F.p}" x2="${F.w - F.p}" y1="${n2(F.Y(Math.SQRT1_2))}" y2="${n2(F.Y(Math.SQRT1_2))}"/>`;
    s += label(F, 1, -0.07, "N₀", "fg-t", "middle") + label(F, 2.2, 0.73, "I₀ / √2") + label(F, 1.08, 1.02, "R faible : résonance aiguë", "fg-l c1") + label(F, 1.9, 0.45, "R grande : résonance floue", "fg-l c2") + label(F, 2.95, 0.04, "N", "fg-t", "end") + label(F, 0.04, 1.1, "I", "fg-t");
    return { svg: wrap(F, s, "Courbes de résonance d'intensité"), cap: "Résonance d'intensité à N = N₀ = 1/(2π√LC). Plus la résistance est faible, plus la résonance est aiguë (bande passante étroite)." };
  },
  wave() {
    const o = { xmin: 0, xmax: 10, ymin: -1.6, ymax: 1.6, step: 100, noUnits: true }, F = frame(o);
    const front = 7, lam = 2;
    let s = axes(o, F) + curve(x => x <= front ? -Math.sin(2 * Math.PI * (front - x) / lam) : 0, 0, 10, F, o, "fg-c1");
    s += `<line class="fg-asym" x1="${n2(F.X(1.5))}" x2="${n2(F.X(3.5))}" y1="${n2(F.Y(1.3))}" y2="${n2(F.Y(1.3))}"/>` + label(F, 2.5, 1.38, "λ", "fg-l", "middle");
    s += `<line class="fg-asym" x1="${n2(F.X(front))}" x2="${n2(F.X(front))}" y1="${n2(F.Y(-1.2))}" y2="${n2(F.Y(1.2))}"/>` + label(F, front + 0.1, -1.3, "front : x = v·t") + label(F, 8.2, 0.25, "repos") + label(F, 9.8, -0.15, "x", "fg-t", "end") + label(F, 0.15, 1.5, "y", "fg-t");
    return { svg: wrap(F, s, "Aspect d'une corde à un instant t"), cap: "À l'instant t, l'onde a parcouru v·t ; au-delà du front la corde est encore au repos. Deux points distants de λ vibrent en phase." };
  },
  decay() {
    const o = { xmin: 0, xmax: 5, ymin: 0, ymax: 1.1, step: 100, noUnits: true }, F = frame(o);
    let s = axes(o, F) + curve(t => Math.pow(2, -t), 0, 5, F, o, "fg-c1");
    [[1, 0.5, "N₀/2"], [2, 0.25, "N₀/4"], [3, 0.125, "N₀/8"]].forEach(([t, v, l]) => { s += `<line class="fg-asym" x1="${n2(F.X(t))}" x2="${n2(F.X(t))}" y1="${n2(F.Y(0))}" y2="${n2(F.Y(v))}"/><line class="fg-asym" x1="${n2(F.X(0))}" x2="${n2(F.X(t))}" y1="${n2(F.Y(v))}" y2="${n2(F.Y(v))}"/>` + label(F, t + 0.08, v + 0.03, l) + label(F, t, -0.06, (t === 1 ? "" : t) + "T", "fg-t", "middle"); });
    s += label(F, 0.08, 1.04, "N₀", "fg-t") + label(F, 4.95, 0.04, "t", "fg-t", "end") + label(F, 2.6, 0.6, "N(t) = N₀ e^(−λt)", "fg-l c1");
    return { svg: wrap(F, s, "Décroissance radioactive"), cap: "Après chaque demi-vie T = ln 2 / λ, il reste la moitié des noyaux : N₀/2, N₀/4, N₀/8…" };
  },
  // ---- maths section ----
  ellipse() {
    const o = { xmin: -4.5, xmax: 4.5, ymin: -2.8, ymax: 2.8 }, F = frame({ ...o, w: 560, h: 360 }), a = 3, b = 2, c = Math.sqrt(5);
    let d = ""; for (let i = 0; i <= 200; i++) { const t = 2 * Math.PI * i / 200; d += (i ? "L" : "M") + n2(F.X(a * Math.cos(t))) + " " + n2(F.Y(b * Math.sin(t))); }
    let s = axes(o, F) + `<path class="fg-c1" d="${d}Z"/>`;
    s += `<circle class="fg-pt" cx="${n2(F.X(c))}" cy="${n2(F.Y(0))}" r="5"/><circle class="fg-pt" cx="${n2(F.X(-c))}" cy="${n2(F.Y(0))}" r="5"/>`;
    const M = [1.8, 1.6]; s += `<line class="fg-c3" x1="${n2(F.X(c))}" y1="${n2(F.Y(0))}" x2="${n2(F.X(M[0]))}" y2="${n2(F.Y(M[1]))}"/><line class="fg-c3" x1="${n2(F.X(-c))}" y1="${n2(F.Y(0))}" x2="${n2(F.X(M[0]))}" y2="${n2(F.Y(M[1]))}"/><circle class="fg-pt2" cx="${n2(F.X(M[0]))}" cy="${n2(F.Y(M[1]))}" r="5"/>`;
    s += label(F, c, -0.35, "F(√5, 0)", "fg-t", "middle") + label(F, -c, -0.35, "F′(−√5, 0)", "fg-t", "middle") + label(F, M[0] + 0.15, M[1] + 0.15, "M") + label(F, 3.05, 0.15, "a = 3") + label(F, 0.1, 2.15, "b = 2") + label(F, -4.3, 2.5, "x²/9 + y²/4 = 1", "fg-l c1");
    return { svg: wrap(F, s, "Ellipse"), cap: "Ellipse x²/9 + y²/4 = 1 : c = √(a² − b²) = √5, et MF + MF′ = 2a = 6 pour tout point M de l'ellipse." };
  },
  // ---- SVT ----
  pa() {
    const o = { xmin: 0, xmax: 5, ymin: -90, ymax: 40, step: 100 }, F = frame(o);
    const V = t => -70 + 102 * Math.exp(-Math.pow((t - 1.5) / 0.28, 2)) * (t < 1.5 ? 1 : 1) - 14 * Math.exp(-Math.pow((t - 2.4) / 0.45, 2));
    let s = `<line class="fg-axis" x1="${F.p}" x2="${F.w - F.p}" y1="${n2(F.Y(0))}" y2="${n2(F.Y(0))}"/><line class="fg-axis" x1="${F.p}" x2="${F.p}" y1="${F.h - F.p}" y2="${F.p}" marker-end="url(#fg-arr)"/>`;
    s += `<line class="fg-asym" x1="${F.p}" x2="${F.w - F.p}" y1="${n2(F.Y(-70))}" y2="${n2(F.Y(-70))}"/>` + curve(V, 0, 5, F, o, "fg-c1");
    s += label(F, 0.1, -64, "repos : −70 mV", "fg-t") + label(F, 1.05, -5, "1", "fg-l c1", "end") + label(F, 1.95, -5, "2", "fg-l c2") + label(F, 2.4, 28, "1 dépolarisation : entrée de Na⁺", "fg-l c1") + label(F, 2.4, 13, "2 repolarisation : sortie de K⁺", "fg-l c2") + label(F, 3.0, -82, "3 hyperpolarisation", "fg-t") + label(F, 0.06, 4, "0", "fg-t") + label(F, 4.95, -88, "t (ms)", "fg-t", "end") + label(F, 0.1, 37, "V (mV)", "fg-t");
    return { svg: wrap(F, s, "Potentiel d'action"), cap: "Potentiel d'action : dépolarisation par entrée de Na⁺, repolarisation par sortie de K⁺, puis brève hyperpolarisation. Son amplitude ne dépend pas de l'intensité du stimulus." };
  },
  cycle() {
    const o = { xmin: 0, xmax: 28, ymin: 0, ymax: 1.1, step: 100, noUnits: true }, F = frame(o);
    const g = (m, s) => t => Math.exp(-Math.pow((t - m) / s, 2));
    const LH = t => 0.12 + 0.88 * g(14, 0.9)(t), FSH = t => 0.18 + 0.25 * g(14, 1)(t) + 0.1 * g(3, 3)(t), E2 = t => 0.1 + 0.6 * g(12.5, 2.2)(t) + 0.3 * g(21, 3)(t), P = t => 0.05 + 0.6 * g(21, 3.5)(t);
    let s = axes(o, F) + curve(LH, 0, 28, F, o, "fg-c1") + curve(FSH, 0, 28, F, o, "fg-c3") + curve(E2, 0, 28, F, o, "fg-c2") + curve(P, 0, 28, F, o, "fg-asym");
    s += `<line class="fg-asym" x1="${n2(F.X(14))}" x2="${n2(F.X(14))}" y1="${n2(F.Y(0))}" y2="${n2(F.Y(1.05))}"/>` + label(F, 14.3, 1.02, "ovulation (J14) : pic de LH", "fg-l c1");
    s += label(F, 9.5, 0.68, "œstradiol", "fg-l c2") + label(F, 22.5, 0.62, "progestérone") + label(F, 2, 0.33, "FSH") + label(F, 3, -0.06, "phase folliculaire", "fg-t") + label(F, 17, -0.06, "phase lutéale", "fg-t") + label(F, 27.8, 0.04, "jours", "fg-t", "end");
    return { svg: wrap(F, s, "Hormones du cycle féminin"), cap: "Le pic d'œstradiol (rétrocontrôle positif) déclenche le pic de LH puis l'ovulation ; le corps jaune sécrète ensuite la progestérone. (Schéma qualitatif, pas à l'échelle.)" };
  },
  axe() { return boxes([["Hypothalamus", 360, 40], ["Hypophyse", 360, 140], ["Cellules de Sertoli", 200, 250], ["Cellules de Leydig", 520, 250]],
    [[0, 1, "GnRH (+)"], [1, 2, "FSH (+)"], [1, 3, "LH (+)"]], "Axe hypothalamo-hypophyso-testiculaire",
    `<path class="fg-asym" d="M620 250 C700 200 700 70 460 40" marker-end="url(#fg-arr)"/><text class="fg-l c2" x="640" y="150">testostérone (−)</text><text class="fg-l" x="120" y="310">spermatogenèse</text><text class="fg-l" x="440" y="310">testostérone → caractères sexuels</text>`,
    "L'hypothalamus commande l'hypophyse (GnRH), qui commande le testicule (FSH, LH). La testostérone freine l'axe : rétrocontrôle négatif."); },
  cross() {
    const g = ["(A B)", "(A b)", "(a B)", "(a b)"], ph = ["[A B]", "[A b]", "[a B]", "[a b]"];
    let s = `<svg viewBox="0 0 620 260" role="img" aria-label="Échiquier de croisement" dir="ltr"><g class="fg-tree">`;
    for (let i = 0; i <= 4; i++) s += `<line x1="${140 + i * 110}" y1="50" x2="${140 + i * 110}" y2="170"/>`;
    s += `<line x1="30" y1="50" x2="580" y2="50"/><line x1="30" y1="110" x2="580" y2="110"/><line x1="30" y1="170" x2="580" y2="170"/><line x1="30" y1="50" x2="30" y2="170"/></g>`;
    s += `<text class="fg-t" x="40" y="86">♂ / ♀</text><text class="fg-t" x="40" y="146">(a b)</text>`;
    g.forEach((x, i) => { s += `<text class="fg-l c1" x="${195 + i * 110}" y="86" text-anchor="middle">${x} ¼</text><text class="fg-l" x="${195 + i * 110}" y="146" text-anchor="middle">${ph[i]} 25 %</text>`; });
    s += `<text class="fg-t" x="30" y="215">Gènes indépendants : 4 phénotypes à 25 %. Gènes liés : 2 parentaux majoritaires,</text><text class="fg-t" x="30" y="237">2 recombinés minoritaires (crossing-over).</text></svg>`;
    return { svg: s, cap: "Test-cross d'un dihybride (A//a, B//b) par un double récessif : les proportions des phénotypes révèlent si les gènes sont indépendants ou liés." };
  },
  pedigree() {
    const sq = (x, y, f) => `<rect x="${x - 14}" y="${y - 14}" width="28" height="28" class="${f ? "fg-pt" : "fg-ped"}"/>`, ci = (x, y, f) => `<circle cx="${x}" cy="${y}" r="15" class="${f ? "fg-pt" : "fg-ped"}"/>`;
    let s = `<svg viewBox="0 0 620 260" role="img" aria-label="Arbre généalogique" dir="ltr"><g class="fg-tree"><line x1="214" y1="50" x2="286" y2="50"/><line x1="250" y1="50" x2="250" y2="95"/><line x1="130" y1="95" x2="370" y2="95"/><line x1="130" y1="95" x2="130" y2="126"/><line x1="250" y1="95" x2="250" y2="126"/><line x1="370" y1="95" x2="370" y2="126"/><line x1="384" y1="140" x2="456" y2="140"/><line x1="420" y1="140" x2="420" y2="200"/></g>`;
    s += sq(200, 50) + ci(300, 50) + sq(130, 140, 1) + ci(250, 140) + sq(370, 140) + ci(470, 140) + ci(420, 214, 1);
    s += `<text class="fg-t" x="30" y="55">I</text><text class="fg-t" x="30" y="145">II</text><text class="fg-t" x="30" y="219">III</text><text class="fg-t" x="190" y="25">1</text><text class="fg-t" x="294" y="25">2</text><text class="fg-t" x="124" y="176">1</text><text class="fg-t" x="244" y="176">2</text><text class="fg-t" x="364" y="176">3</text><text class="fg-t" x="464" y="176">4</text>`;
    s += `<rect x="500" y="20" width="16" height="16" class="fg-pt"/><text class="fg-t" x="522" y="33">atteint</text><rect x="500" y="46" width="16" height="16" class="fg-ped"/><text class="fg-t" x="522" y="59">sain</text></svg>`;
    return { svg: s, cap: "I-1 et I-2 sont sains mais ont un fils atteint (II-1) : l'allèle est récessif. III-1, fille atteinte d'un père sain (II-3), exclut un gène récessif porté par X." };
  },
};
function osc(v, per, l1, l2, title, cap) {
  const o = { xmin: 0, xmax: 20, ymin: -1.2, ymax: 1.2, step: 100, noUnits: true }, F = frame(o);
  const w = 2 * Math.PI / 5;
  let s = axes(o, F) + curve(t => Math.cos(w * t), 0, 20, F, o, "fg-c3") + curve(t => Math.exp(-0.12 * t) * Math.cos(w * t), 0, 20, F, o, "fg-c1") + curve(t => Math.exp(-0.12 * t), 0, 20, F, o, "fg-asym");
  s += `<line class="fg-asym" x1="${n2(F.X(5))}" x2="${n2(F.X(10))}" y1="${n2(F.Y(-1.12))}" y2="${n2(F.Y(-1.12))}"/>` + label(F, 7.5, -1.05, per, "fg-t", "middle");
  s += label(F, 12.6, 1.05, l1) + label(F, 12.6, 0.62, l2, "fg-l c1") + label(F, 19.6, 0.08, "t", "fg-t", "end") + label(F, 0.3, 1.12, v, "fg-t");
  return { svg: wrap(F, s, title), cap };
}
function charge(v, fin, eq, title, cap) {
  const o = { xmin: 0, xmax: 6, ymin: 0, ymax: 1.2, step: 100, noUnits: true }, F = frame(o);
  let s = axes(o, F) + `<line class="fg-asym" x1="${F.p}" x2="${F.w - F.p}" y1="${n2(F.Y(1))}" y2="${n2(F.Y(1))}"/>`;
  s += curve(t => t, 0, 1.15, F, o, "fg-c3") + curve(t => 1 - Math.exp(-t), 0, 6, F, o, "fg-c1");
  s += `<line class="fg-asym" x1="${n2(F.X(1))}" x2="${n2(F.X(1))}" y1="${n2(F.Y(0))}" y2="${n2(F.Y(1))}"/><line class="fg-asym" x1="${n2(F.X(0))}" x2="${n2(F.X(1))}" y1="${n2(F.Y(0.632))}" y2="${n2(F.Y(0.632))}"/><circle class="fg-pt" cx="${n2(F.X(1))}" cy="${n2(F.Y(0.632))}" r="5"/>`;
  s += label(F, 1, -0.07, "τ", "fg-t", "middle") + label(F, 5, -0.07, "5τ", "fg-t", "middle") + label(F, 0.08, 0.66, "0,63 " + fin) + label(F, 4.4, 1.04, fin) + label(F, 2.2, 0.72, eq, "fg-l c1") + label(F, 1.25, 1.12, "tangente à l'origine", "fg-t") + label(F, 5.95, 0.04, "t", "fg-t", "end") + label(F, 0.08, 1.15, v, "fg-t");
  return { svg: wrap(F, s, title), cap };
}
function boxes(list, links, title, extraSvg, cap) {
  let s = `<svg viewBox="0 0 760 330" role="img" aria-label="${esc(title)}" dir="ltr"><defs><marker id="fg-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="fg-arrh"/></marker></defs>`;
  links.forEach(([a, b, t]) => { const A = list[a], B = list[b]; s += `<line class="fg-axis" x1="${A[1]}" y1="${A[2] + 18}" x2="${B[1]}" y2="${B[2] - 22}" marker-end="url(#fg-arr)"/><text class="fg-l c1" x="${(A[1] + B[1]) / 2 + 8}" y="${(A[2] + B[2]) / 2 + 4}">${esc(t)}</text>`; });
  list.forEach(([t, x, y]) => { s += `<rect class="mm-b mm-f${list.indexOf(list.find(l => l[0] === t)) % 6}" x="${x - 95}" y="${y - 18}" width="190" height="36" rx="10"/><text class="mm-bt" x="${x}" y="${y + 6}" text-anchor="middle">${esc(t)}</text>`; });
  return { svg: s + extraSvg + `</svg>`, cap };
}

function mindmap(m) {
  const W = 900, n = m.b.length, cx = 450, cy = 270, rx = 300, ry = 190, bw = 190;
  const ang = i => (-90 + i * 360 / n) * Math.PI / 180;
  let lines = "", nodes = "", maxY = 0;
  m.b.forEach((b, i) => {
    const a = ang(i);
    let x = cx + rx * Math.cos(a), y = cy + ry * Math.sin(a);
    x = Math.max(bw / 2 + 12, Math.min(W - bw / 2 - 12, x));
    lines += `<line class="mm-line mm-s${i % 6}" x1="${cx}" y1="${cy}" x2="${n2(x)}" y2="${n2(y)}"/>`;
    const bh = 34, top = y - bh / 2;
    nodes += `<g><rect class="mm-b mm-f${i % 6}" x="${n2(x - bw / 2)}" y="${n2(top)}" width="${bw}" height="${bh}" rx="10"/><text class="mm-bt" x="${n2(x)}" y="${n2(top + 22)}" text-anchor="middle">${esc(b.t)}</text>`;
    b.k.forEach((k, j) => { const ty = top + bh + 18 + j * 18; maxY = Math.max(maxY, ty); nodes += `<text class="mm-k" x="${n2(x - bw / 2 + 8)}" y="${n2(ty)}">• ${esc(k)}</text>`; });
    nodes += `</g>`;
    maxY = Math.max(maxY, top + bh);
  });
  const H = Math.max(560, Math.ceil(maxY + 20));
  const words = String(m.c).split(" "), l1 = [], l2 = [];
  words.forEach(wd => ((l1.join(" ") + " " + wd).length < 18 && !l2.length ? l1 : l2).push(wd));
  const center = `<ellipse class="mm-c" cx="${cx}" cy="${cy}" rx="112" ry="52"/><text class="mm-ct" x="${cx}" y="${cy + (l2.length ? -4 : 6)}" text-anchor="middle">${esc(l1.join(" "))}</text>` + (l2.length ? `<text class="mm-ct" x="${cx}" y="${cy + 18}" text-anchor="middle">${esc(l2.join(" "))}</text>` : "");
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Carte mentale : ${esc(m.c)}" dir="ltr">${lines}${center}${nodes}</svg>`;
}

window.BMFig = { figure: name => (FIG[name] ? FIG[name]() : null), mindmap };
})();
