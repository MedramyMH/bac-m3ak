// End-to-end test with fake Claude and fake Flouci. Run: node test/run.js
const assert = require("assert");
const fs = require("fs");
const os = require("os");
const path = require("path");

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "bm-"));
Object.assign(process.env, {
  PORT: "0", DATA_FILE: path.join(tmp, "db.json"), PUBLIC_URL: "http://localhost",
  ANTHROPIC_API_KEY: "test-key", FLOUCI_PUBLIC_KEY: "pub", FLOUCI_SECRET_KEY: "sec", FREE_PER_DAY: "2",
});

const realFetch = globalThis.fetch;
const calls = [];
globalThis.fetch = async (url, opts = {}) => {
  url = String(url);
  if (url.startsWith("http://127.0.0.1")) return realFetch(url, opts);
  calls.push({ url, opts });
  if (url.includes("anthropic")) {
    const body = JSON.parse(opts.body);
    assert.ok(body.system.includes("Tunisian Arabic dialect"), "system prompt sent");
    assert.strictEqual(body.messages.at(-1).role, "user");
    const events = [
      { type: "message_start", message: { usage: { input_tokens: 50 } } },
      { type: "content_block_delta", delta: { type: "text_delta", text: "باهي، توّا " } },
      { type: "content_block_delta", delta: { type: "text_delta", text: "نفسّرلك $x^2$." } },
      { type: "message_delta", usage: { output_tokens: 12 } },
    ];
    const sse = events.map(e => `event: ${e.type}\ndata: ${JSON.stringify(e)}\n\n`).join("");
    return new Response(sse, { status: 200, headers: { "content-type": "text/event-stream" } });
  }
  if (url.endsWith("/generate_payment")) {
    const b = JSON.parse(opts.body);
    assert.strictEqual(opts.headers.Authorization, "Bearer pub:sec");
    fakePay = { id: "pay_123", tracking: b.developer_tracking_id, amount: Number(b.amount) };
    return Response.json({ result: { success: true, payment_id: "pay_123", link: "https://flouci.example/pay/pay_123", developer_tracking_id: b.developer_tracking_id }, code: 0 });
  }
  if (url.includes("/verify_payment/pay_123")) {
    return Response.json({ success: true, result: { status: "SUCCESS", amount: fakePay.amount, developer_tracking_id: fakePay.tracking }, code: 0 });
  }
  throw new Error("unexpected fetch " + url);
};
let fakePay = null;

const { server, db } = require("../server");

(async () => {
  await new Promise(r => server.listen(0, "127.0.0.1", r));
  const base = `http://127.0.0.1:${server.address().port}`;
  let cookie = "";
  const req = async (p, body, extra = {}) => {
    const r = await realFetch(base + p, { method: body ? "POST" : "GET", headers: { "content-type": "application/json", cookie }, body: body && JSON.stringify(body), redirect: "manual", ...extra });
    const sc = r.headers.get("set-cookie"); if (sc) cookie = sc.split(";")[0];
    return r;
  };

  // pages
  let r = await req("/"); assert.strictEqual(r.status, 200); assert.ok((await r.text()).includes("باك"));
  r = await req("/../server.js"); assert.notStrictEqual(r.status, 200, "no path traversal");
  r = await req("/api/config"); const cfg = await r.json(); assert.ok(cfg.sections.math && cfg.plans.month.tnd === 29);

  // must be logged in to ask
  r = await req("/api/chat", { messages: [{ role: "user", content: "سلام" }] }); assert.strictEqual(r.status, 401);

  // signup rules
  r = await req("/api/signup", { email: "bad", password: "12345678" }); assert.strictEqual(r.status, 400);
  r = await req("/api/signup", { email: "a@b.tn", password: "short" }); assert.strictEqual(r.status, 400);
  r = await req("/api/signup", { email: "Eleve@Test.tn", name: "Amine", password: "motdepasse1" }); assert.strictEqual(r.status, 200);
  assert.ok(cookie.startsWith("bm_s="));
  r = await req("/api/signup", { email: "eleve@test.tn", password: "motdepasse1" }); assert.strictEqual(r.status, 409);

  // ask: streams the answer
  r = await req("/api/chat", { section: "math", subject: "الرياضيات", mode: "explain", messages: [{ role: "user", content: "فسّرلي النهايات" }] });
  assert.strictEqual(r.status, 200);
  assert.strictEqual(await r.text(), "باهي، توّا نفسّرلك $x^2$.");
  const u = Object.values(db.data.users)[0];
  assert.strictEqual(u.usage.count, 1); assert.deepStrictEqual(u.tokens, { in: 50, out: 12 });
  assert.strictEqual(JSON.parse(calls[0].opts.body).model, "claude-haiku-5-5", "free users get the cheaper model");

  // image is attached to the last message
  r = await req("/api/chat", { mode: "correct", messages: [{ role: "user", content: "صلّحلي" }], image: { type: "image/png", data: "iVBORw0KGgo=" } });
  assert.strictEqual(r.status, 200); await r.text();
  const sent = JSON.parse(calls[1].opts.body);
  assert.strictEqual(sent.messages[0].content[0].type, "image");
  assert.strictEqual(sent.model, "claude-sonnet-5-5", "correct mode uses the stronger model");

  // course content is served, and the lesson context reaches the tutor
  r = await req("/content/math-exp.json"); assert.strictEqual(r.status, 200); assert.strictEqual((await r.json()).chapters.length, 11);
  u.usage.count = 0;
  r = await req("/api/chat", { mode: "explain", chapter: "ln", messages: [{ role: "user", content: "فسّرلي ln" }] }); assert.strictEqual(r.status, 200); await r.text();
  assert.ok(JSON.parse(calls.at(-1).opts.body).system.includes("COURSE CONTEXT"), "chapter context added");
  assert.ok(JSON.parse(calls.at(-1).opts.body).system.includes("in French, in Latin letters"), "French technical terms rule");
  r = await req("/content/index.json"); assert.strictEqual(r.status, 200);
  const idx = await r.json(); assert.ok(idx.courses.length >= 5, "all courses listed");
  for (const c of idx.courses) { const rc = await req("/content/" + c.file); assert.strictEqual(rc.status, 200); assert.strictEqual((await rc.json()).chapters.length, c.chapters, c.id); }
  u.usage.count = 0;
  r = await req("/api/chat", { mode: "explain", section: "exp", subject: "العلوم الفيزيائية", chapter: "rc", messages: [{ role: "user", content: "فسّرلي le dipôle RC" }] }); assert.strictEqual(r.status, 200); await r.text();
  assert.ok(JSON.parse(calls.at(-1).opts.body).system.includes("Condensateur et dipôle RC"), "physics chapter context added");
  u.usage.count = 2;

  // free quota (2/day) is used up
  r = await req("/api/chat", { messages: [{ role: "user", content: "سؤال ثالث" }] }); assert.strictEqual(r.status, 402);

  // bad image type is refused
  r = await req("/api/chat", { messages: [{ role: "user", content: "x" }], image: { type: "image/gif", data: "R0lG" } });
  assert.ok([400, 402].includes(r.status));

  // pay: start -> Flouci link
  r = await req("/api/pay/start", { plan: "month" }); assert.strictEqual(r.status, 200);
  const { link } = await r.json(); assert.ok(link.startsWith("https://"));
  assert.strictEqual(fakePay.amount, 29000);
  const order = Object.values(db.data.orders)[0]; assert.strictEqual(order.status, "pending");

  // return from Flouci: server verifies with Flouci, then activates the plan
  r = await req(`/pay/ok?order=${order.id}&payment_id=pay_123`); assert.strictEqual(r.status, 302); assert.strictEqual(r.headers.get("location"), "/?paid=1");
  assert.strictEqual(order.status, "paid");
  r = await req("/api/me"); const me = (await r.json()).user; assert.ok(me.paid); assert.strictEqual(me.quota.limit, 60);
  const until1 = me.until;

  // webhook for the same payment does not add a second month
  r = await req("/api/pay/webhook?payment_id=pay_123&success=true"); assert.strictEqual(r.status, 200);
  r = await req("/api/me"); assert.strictEqual((await r.json()).user.until, until1, "idempotent");

  // paid user can ask again, with the stronger model
  r = await req("/api/chat", { messages: [{ role: "user", content: "سؤال بعد الاشتراك" }] }); assert.strictEqual(r.status, 200); await r.text();
  assert.strictEqual(JSON.parse(calls.at(-1).opts.body).model, "claude-sonnet-5-5");

  // logout, login again
  r = await req("/api/logout", {}); assert.strictEqual(r.status, 200);
  r = await req("/api/me"); assert.strictEqual((await r.json()).user, null);
  r = await req("/api/login", { email: "eleve@test.tn", password: "wrongpass1" }); assert.strictEqual(r.status, 401);
  r = await req("/api/login", { email: "eleve@test.tn", password: "motdepasse1" }); assert.strictEqual(r.status, 200);

  // data is saved to disk
  db.flush(); const saved = JSON.parse(fs.readFileSync(path.join(tmp, "db.json"), "utf8"));
  assert.ok(!JSON.stringify(saved).includes("motdepasse1"), "password never stored in clear");

  server.close();
  console.log("All tests passed ✔");
})().catch(e => { console.error(e); process.exit(1); });
