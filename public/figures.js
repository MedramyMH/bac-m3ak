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
  if (o.xmin < 1 && o.xmax > 1 && o.ymin <= 0) s += `<text class="fg-t" x="${n2(F.X(1))}" y="${n2(F.Y(0) + 14)}" text-anchor="middle">1</text>`;
  if (o.ymin < 1 && o.ymax > 1 && o.xmin <= 0) s += `<text class="fg-t" x="${n2(F.X(0) - 6)}" y="${n2(F.Y(1) + 4)}" text-anchor="end">1</text>`;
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
};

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
