// باك معاك — server. Node 18+ and no dependencies.
// Run: node server.js   (settings in .env, see .env.example)
const http = require("http");
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const cfg = require("./config");
const Store = require("./store");
const { SECTIONS, MODES, buildSystem } = require("./prompts");

const db = new Store(cfg.dataFile);
const D = db.data;
const PUBLIC = path.join(__dirname, "public");
const MIME = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8", ".svg": "image/svg+xml", ".png": "image/png", ".ico": "image/x-icon", ".webmanifest": "application/manifest+json", ".json": "application/json; charset=utf-8" };


// Course content: every chapter of every course, for the tutor's context.
const CHAPTERS = new Map();
try {
  const idx = JSON.parse(fs.readFileSync(path.join(PUBLIC, "content", "index.json"), "utf8"));
  for (const c of idx.courses) {
    const course = JSON.parse(fs.readFileSync(path.join(PUBLIC, "content", c.file), "utf8"));
    for (const ch of course.chapters) if (!CHAPTERS.has(ch.id)) CHAPTERS.set(ch.id, { ch, course });
  }
} catch { console.warn("course content not found (public/content/index.json)"); }
function chapterContext(id) {
  const hit = CHAPTERS.get(id);
  if (!hit) return "";
  const { ch, course } = hit;
  return `\n\nCOURSE CONTEXT (Bac M3ak lesson "${ch.title}", ${course.subject}, section ${course.section}; use the same notation and level): ` + ch.resume.map(p => p.h + ": " + p.pts.join(" ")).join(" | ").slice(0, 3500);
}

// ---------- helpers ----------
const id = (n = 16) => crypto.randomBytes(n).toString("hex");
const today = () => new Intl.DateTimeFormat("en-CA", { timeZone: "Africa/Tunis" }).format(new Date()); // YYYY-MM-DD in Tunis
function send(res, code, obj, headers = {}) {
  res.writeHead(code, { "Content-Type": "application/json; charset=utf-8", ...headers });
  res.end(JSON.stringify(obj));
}
function redirect(res, to) { res.writeHead(302, { Location: to }); res.end(); }
function readBody(req, limit = 7e6) {
  return new Promise((resolve, reject) => {
    let size = 0; const chunks = [];
    req.on("data", c => { size += c.length; if (size > limit) { reject(Object.assign(new Error("too large"), { code: 413 })); req.destroy(); } else chunks.push(c); });
    req.on("end", () => { try { resolve(chunks.length ? JSON.parse(Buffer.concat(chunks).toString("utf8")) : {}); } catch { reject(Object.assign(new Error("bad json"), { code: 400 })); } });
    req.on("error", reject);
  });
}
function cookies(req) {
  const out = {};
  for (const p of (req.headers.cookie || "").split(";")) { const i = p.indexOf("="); if (i > 0) out[p.slice(0, i).trim()] = decodeURIComponent(p.slice(i + 1).trim()); }
  return out;
}
const secure = cfg.publicUrl.startsWith("https://");
const sessionCookie = (tok, maxAge) => `bm_s=${tok}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAge}${secure ? "; Secure" : ""}`;

function hashPass(pw, salt = id(16)) { return salt + ":" + crypto.scryptSync(pw, salt, 64).toString("hex"); }
function checkPass(pw, stored) {
  const [salt, h] = String(stored).split(":");
  const a = Buffer.from(h || "", "hex"), b = crypto.scryptSync(pw, salt || "", 64);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}
function currentUser(req) {
  const tok = cookies(req).bm_s; const s = tok && D.sessions[tok];
  if (!s) return null;
  if (s.exp < Date.now()) { delete D.sessions[tok]; db.save(); return null; }
  return D.users[s.uid] || null;
}
const isPaid = u => !!(u.plan && u.plan.until && new Date(u.plan.until) > new Date());
function quota(u) {
  const limit = isPaid(u) ? cfg.paidPerDay : cfg.freePerDay;
  const used = u.usage && u.usage.day === today() ? u.usage.count : 0;
  return { limit, used, left: Math.max(0, limit - used) };
}
const publicUser = u => ({ name: u.name, email: u.email, paid: isPaid(u), until: u.plan && u.plan.until, quota: quota(u) });

// Simple in-memory rate limit for login/signup (per IP).
const hits = new Map();
function limited(req, key, max = 20, windowMs = 10 * 60e3) {
  const ip = (req.headers["x-forwarded-for"] || req.socket.remoteAddress || "").split(",")[0].trim();
  const k = key + ":" + ip, now = Date.now();
  const h = (hits.get(k) || []).filter(t => now - t < windowMs);
  h.push(now); hits.set(k, h);
  return h.length > max;
}

// ---------- auth ----------
async function signup(req, res) {
  if (limited(req, "auth")) return send(res, 429, { error: "برشا محاولات. استنّى شويّة وعاود." });
  const b = await readBody(req, 1e4);
  const email = String(b.email || "").trim().toLowerCase(), name = String(b.name || "").trim().slice(0, 60), pw = String(b.password || "");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return send(res, 400, { error: "الإيميل موش صحيح." });
  if (pw.length < 8) return send(res, 400, { error: "كلمة السرّ لازمها 8 حروف على الأقل." });
  if (D.emails[email]) return send(res, 409, { error: "الإيميل هذا عندو حساب. ادخل بيه." });
  const u = { id: id(8), email, name: name || email.split("@")[0], pass: hashPass(pw), plan: null, usage: { day: today(), count: 0 }, created: new Date().toISOString() };
  D.users[u.id] = u; D.emails[email] = u.id;
  return login(req, res, b, u);
}
async function login(req, res, body, user) {
  if (!user) {
    if (limited(req, "auth")) return send(res, 429, { error: "برشا محاولات. استنّى شويّة وعاود." });
    const b = await readBody(req, 1e4);
    const uid = D.emails[String(b.email || "").trim().toLowerCase()];
    user = uid && D.users[uid];
    if (!user || !checkPass(String(b.password || ""), user.pass)) return send(res, 401, { error: "الإيميل ولا كلمة السرّ غالطين." });
  }
  const tok = id(24), days = 30;
  D.sessions[tok] = { uid: user.id, exp: Date.now() + days * 864e5 };
  db.save();
  send(res, 200, { user: publicUser(user) }, { "Set-Cookie": sessionCookie(tok, days * 86400) });
}
function logout(req, res) {
  const tok = cookies(req).bm_s; if (tok) { delete D.sessions[tok]; db.save(); }
  send(res, 200, { ok: true }, { "Set-Cookie": sessionCookie("", 0) });
}

// ---------- tutor ----------
function cleanMessages(list) {
  if (!Array.isArray(list)) return null;
  let msgs = list.slice(-14).map(m => ({ role: m.role === "assistant" ? "assistant" : "user", content: String(m.content || "").slice(0, 6000) })).filter(m => m.content.trim());
  while (msgs.length && msgs[0].role !== "user") msgs.shift();
  // merge consecutive same-role turns (the API wants them alternating)
  const out = [];
  for (const m of msgs) { const last = out[out.length - 1]; if (last && last.role === m.role) last.content += "\n\n" + m.content; else out.push({ ...m }); }
  if (!out.length || out[out.length - 1].role !== "user") return null;
  return out;
}

async function chat(req, res) {
  const u = currentUser(req);
  if (!u) return send(res, 401, { error: "ادخل لحسابك باش تسأل." });
  const q = quota(u);
  if (q.left <= 0) return send(res, 402, { error: isPaid(u) ? "وفّيت أسئلة اليوم. نتلاقاو غدوة!" : "وفّيت الأسئلة المجانية متاع اليوم. اشترك باش تكمّل.", quota: q });
  if (!cfg.anthropicKey) return send(res, 503, { error: "المعلّم موش مركّب بعد (ANTHROPIC_API_KEY ناقص)." });

  const b = await readBody(req);
  const messages = cleanMessages(b.messages);
  if (!messages) return send(res, 400, { error: "السؤال فارغ." });
  const modeId = MODES[b.mode] ? b.mode : "explain";
  const sectionId = SECTIONS[b.section] ? b.section : "math";

  // Optional photo of an exercise, attached to the last question only.
  if (b.image && b.image.data) {
    const type = String(b.image.type || "");
    if (!/^image\/(png|jpeg|webp)$/.test(type) || b.image.data.length > 7e6) return send(res, 400, { error: "الصورة لازمها PNG ولا JPG، وأقل من 5 ميغا." });
    const last = messages[messages.length - 1];
    last.content = [{ type: "image", source: { type: "base64", media_type: type, data: b.image.data } }, { type: "text", text: last.content }];
  }

  // Count the question now; give it back if the call fails.
  if (!u.usage || u.usage.day !== today()) u.usage = { day: today(), count: 0 };
  u.usage.count++; db.save();
  const refund = () => { if (u.usage.day === today() && u.usage.count > 0) { u.usage.count--; db.save(); } };

  const model = isPaid(u) || modeId === "correct" ? cfg.model : cfg.freeModel;
  let upstream;
  try {
    upstream = await fetch(cfg.anthropicUrl, {
      method: "POST",
      headers: { "content-type": "application/json", "x-api-key": cfg.anthropicKey, "anthropic-version": "2023-06-01" },
      body: JSON.stringify({ model, max_tokens: cfg.maxTokens, system: buildSystem(sectionId, b.subject, modeId) + chapterContext(String(b.chapter || "")), messages, stream: true }),
    });
  } catch (e) { refund(); return send(res, 502, { error: "ما نجّمتش نوصل للمعلّم. عاود بعد شويّة." }); }
  if (!upstream.ok || !upstream.body) {
    refund();
    const detail = await upstream.text().catch(() => "");
    console.error("anthropic error", upstream.status, detail.slice(0, 500));
    return send(res, upstream.status === 429 ? 429 : 502, { error: upstream.status === 429 ? "المعلّم مشغول برشا توّا. عاود بعد دقيقة." : "صار مشكل، عاود جرّب بعد شويّة." });
  }

  res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-cache", "X-Accel-Buffering": "no", "X-Quota-Left": String(quota(u).left) });
  const reader = upstream.body.getReader(); const dec = new TextDecoder();
  let buf = "", usage = { in: 0, out: 0 }, wrote = false;
  try {
    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      buf += dec.decode(value, { stream: true });
      let i;
      while ((i = buf.indexOf("\n")) >= 0) {
        const line = buf.slice(0, i).trim(); buf = buf.slice(i + 1);
        if (!line.startsWith("data:")) continue;
        let ev; try { ev = JSON.parse(line.slice(5)); } catch { continue; }
        if (ev.type === "content_block_delta" && ev.delta && ev.delta.type === "text_delta") { res.write(ev.delta.text); wrote = true; }
        else if (ev.type === "message_start" && ev.message && ev.message.usage) usage.in = ev.message.usage.input_tokens || 0;
        else if (ev.type === "message_delta" && ev.usage) usage.out = ev.usage.output_tokens || 0;
        else if (ev.type === "error") throw new Error((ev.error && ev.error.message) || "stream error");
      }
    }
  } catch (e) {
    console.error("stream error", e.message);
    if (!wrote) refund();
    res.write("\n\n[صار مشكل في الجواب، عاود اسأل]");
  }
  u.tokens = { in: (u.tokens?.in || 0) + usage.in, out: (u.tokens?.out || 0) + usage.out }; db.save();
  res.end();
}

// ---------- payments (Flouci) ----------
const flouciAuth = () => ({ Authorization: `Bearer ${cfg.flouciPublic}:${cfg.flouciSecret}`, "Content-Type": "application/json" });

async function payStart(req, res) {
  const u = currentUser(req);
  if (!u) return send(res, 401, { error: "ادخل لحسابك قبل." });
  const b = await readBody(req, 1e4);
  const plan = cfg.plans[b.plan];
  if (!plan) return send(res, 400, { error: "العرض هذا موش موجود." });
  if (!cfg.flouciPublic || !cfg.flouciSecret) return send(res, 503, { error: "الخلاص موش مركّب بعد." });
  const order = { id: "o_" + id(8), uid: u.id, plan: b.plan, millimes: plan.millimes, status: "pending", created: new Date().toISOString() };
  try {
    const r = await fetch(`${cfg.flouciUrl}/generate_payment`, {
      method: "POST", headers: flouciAuth(),
      body: JSON.stringify({
        amount: String(plan.millimes), accept_card: true, session_timeout_secs: 1200,
        success_link: `${cfg.publicUrl}/pay/ok?order=${order.id}`, fail_link: `${cfg.publicUrl}/pay/fail?order=${order.id}`,
        webhook: `${cfg.publicUrl}/api/pay/webhook`, developer_tracking_id: order.id,
      }),
    });
    const j = await r.json();
    if (!j.result || !j.result.success || !j.result.link) throw new Error(JSON.stringify(j).slice(0, 300));
    order.paymentId = j.result.payment_id;
    D.orders[order.id] = order; db.save();
    send(res, 200, { link: j.result.link });
  } catch (e) {
    console.error("flouci generate failed", e.message);
    send(res, 502, { error: "ما نجّمتش نحلّ صفحة الخلاص. عاود بعد شويّة." });
  }
}

// Always ask Flouci directly; never trust what the browser or the webhook URL says.
async function confirmOrder(order) {
  if (!order || order.status === "paid" || !order.paymentId) return order && order.status === "paid";
  const r = await fetch(`${cfg.flouciUrl}/verify_payment/${encodeURIComponent(order.paymentId)}`, { headers: flouciAuth() });
  const j = await r.json();
  const ok = j && j.success === true && j.result && j.result.status === "SUCCESS";
  const tracked = !j.result?.developer_tracking_id || j.result.developer_tracking_id === order.id;
  const amt = Number(j.result?.amount);
  const amountOk = !j.result || j.result.amount === undefined || amt === order.millimes || amt * 1000 === order.millimes;
  if (!ok || !tracked || !amountOk) {
    if (j.result && ["EXPIRED", "FAILURE"].includes(j.result.status)) { order.status = j.result.status.toLowerCase(); db.save(); }
    return false;
  }
  const u = D.users[order.uid]; const plan = cfg.plans[order.plan];
  const base = isPaid(u) ? new Date(u.plan.until) : new Date();
  const until = plan.days ? new Date(base.getTime() + plan.days * 864e5) : new Date(plan.until + "T23:59:59+01:00");
  if (!u.plan || !u.plan.until || until > new Date(u.plan.until)) u.plan = { name: order.plan, until: until.toISOString() };
  order.status = "paid"; order.paidAt = new Date().toISOString();
  db.save();
  return true;
}

async function payOk(req, res, url) {
  const order = D.orders[url.searchParams.get("order")] || Object.values(D.orders).find(o => o.paymentId === url.searchParams.get("payment_id"));
  let ok = false;
  try { ok = await confirmOrder(order); } catch (e) { console.error("verify failed", e.message); }
  redirect(res, ok ? "/?paid=1" : "/?paid=0");
}
async function payWebhook(req, res, url) {
  const pid = url.searchParams.get("payment_id");
  const order = Object.values(D.orders).find(o => o.paymentId === pid);
  try { await confirmOrder(order); } catch (e) { console.error("webhook verify failed", e.message); }
  send(res, 200, { ok: true });
}

// ---------- static files ----------
function serveStatic(req, res, url) {
  let p = decodeURIComponent(url.pathname);
  if (p === "/") p = "/index.html";
  const file = path.normalize(path.join(PUBLIC, p));
  if (!file.startsWith(PUBLIC + path.sep)) return send(res, 403, { error: "forbidden" });
  fs.readFile(file, (err, data) => {
    if (err) { res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" }); return res.end("ما لقيناش الصفحة"); }
    res.writeHead(200, { "Content-Type": MIME[path.extname(file)] || "application/octet-stream", "X-Content-Type-Options": "nosniff", "Referrer-Policy": "same-origin" });
    res.end(data);
  });
}

// ---------- router ----------
const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, "http://x");
  try {
    if (req.method === "GET" && url.pathname === "/api/config")
      return send(res, 200, { sections: SECTIONS, modes: Object.fromEntries(Object.entries(MODES).map(([k, v]) => [k, v.name])), plans: Object.fromEntries(Object.entries(cfg.plans).map(([k, v]) => [k, { name: v.name, tnd: v.millimes / 1000, days: v.days || null, until: v.until || null }])), freePerDay: cfg.freePerDay });
    if (req.method === "GET" && url.pathname === "/api/me") { const u = currentUser(req); return send(res, 200, { user: u ? publicUser(u) : null }); }
    if (req.method === "POST" && url.pathname === "/api/signup") return await signup(req, res);
    if (req.method === "POST" && url.pathname === "/api/login") return await login(req, res);
    if (req.method === "POST" && url.pathname === "/api/logout") return logout(req, res);
    if (req.method === "POST" && url.pathname === "/api/chat") return await chat(req, res);
    if (req.method === "POST" && url.pathname === "/api/pay/start") return await payStart(req, res);
    if (url.pathname === "/api/pay/webhook") return await payWebhook(req, res, url);
    if (req.method === "GET" && url.pathname === "/pay/ok") return await payOk(req, res, url);
    if (req.method === "GET" && url.pathname === "/pay/fail") return redirect(res, "/?paid=0");
    if (req.method === "GET") return serveStatic(req, res, url);
    send(res, 404, { error: "not found" });
  } catch (e) {
    console.error(e);
    if (!res.headersSent) send(res, e.code === 413 ? 413 : e.code === 400 ? 400 : 500, { error: e.code === 413 ? "الطلب كبير برشا." : "صار مشكل." });
    else res.end();
  }
});

if (require.main === module) {
  server.listen(cfg.port, () => console.log(`باك معاك يخدم على ${cfg.publicUrl} (port ${cfg.port})`));
  const bye = () => { db.flush(); process.exit(0); };
  process.on("SIGINT", bye); process.on("SIGTERM", bye);
}
module.exports = { server, db };
