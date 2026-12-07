# باك معاك (Bac M3ak) — by MRM

An AI tutor for Tunisian bac students that explains lessons, corrects exercises (including photos), sets bac-style practice and builds revision plans, all in Tunisian dialect with French technical terms. Students get free questions every day and pay in dinars through Flouci for more.

## What's inside

| File | What it does |
| --- | --- |
| `server.js` | The whole backend: accounts, daily question limits, the tutor (Claude API, streamed), Flouci payments |
| `prompts.js` | The tutor's personality and rules (Tunisian dialect, bac programme, teaching style). Edit this to improve answers |
| `config.js` + `.env` | All settings: keys, prices, limits |
| `store.js` | Saves data to `data/db.json`. Good for the first few hundred students |
| `public/` | The website students use (`index.html`, `app.js`, `style.css`, `privacy.html`) |
| `public/app.js`, `public/figures.js` | Courses, exercises, bac analysis, mind maps and drawings, and the tutor chat |
| `content-src/` | The course content (one file per group of chapters, plus `bac.js` for the past-paper analysis and `mock.js` for the 2027 practice paper). Edit these, then run `node content-src/build.js` to rebuild `public/content/math-exp.json` |
| `test/run.js` | Automatic test of the full flow with fake Claude and fake Flouci |

No packages to install. It needs Node.js 18 or newer.

## Content so far

- Maths, section Sciences expérimentales: all 11 chapters of the programme, each with a Tounsi explanation, a French résumé, a mind map, bac tips, common mistakes, YouTube links and 5 corrected exercises (3 for statistics).
- Bac analysis: 15 main sessions (2010–2019, 2022–2026) and a 2027 practice paper.
- Next subjects follow the same format: Maths section Maths, Physique, SVT, Maths Éco-Gestion.
- Every course must be checked by a teacher before it is sold.

## Run it on your computer

```bash
cp .env.example .env      # then put your keys in .env
node test/run.js          # should print: All tests passed ✔
node server.js            # open http://localhost:3000
```

## Before launch: what the owner must do

1. **Register as auto-entrepreneur** (needed to open a Flouci merchant account).
2. **Flouci account** at app.flouci.com: upload your registration (RNE). The API sandbox opens right after the upload, so you can test before approval. Put the keys in `.env`.
3. **Claude API key** from console.anthropic.com. API usage is billed by card in dollars. Ask your bank about a card that works for online payments abroad (for example the "carte technologique internationale"), or ask an accountant how to pay foreign software bills legally.
4. **Domain and hosting**: any Linux server with Node.js and HTTPS. A small VPS is enough at the start. Put Caddy or Nginx in front for HTTPS, and keep `node server.js` running (systemd or pm2).
5. **Fill in `public/privacy.html`**: your name, tax ID, support email and launch date (marked with [brackets]).
6. **Back up `data/db.json` every day** (it holds accounts and payments).

## Setting prices

Each question costs money in API fees. The server records tokens used per student (`tokens` in `db.json`). During the beta:

1. Let 20–50 students use it free for 2–3 weeks.
2. From the Anthropic console bill, work out the average cost per question.
3. Set `PAID_PER_DAY` and prices so that a student who uses every question still costs less than they pay, after Flouci's fee.

The prices in `.env.example` (29 TND/month, 99 TND until the bac) are placeholders, not a recommendation.

## Quality and safety

- A teacher should test each subject before it's sold, starting with math, physics and SVT, the subjects where mistakes are easiest to spot.
- Most students are under 18: collect as little data as possible. The privacy page says so, and parents should pay for subscriptions.
- The tutor won't help during a live exam, and it points students in distress to a trusted adult and to emergency services (190).

## Growing past the first version

- Move from `db.json` to SQLite or Postgres after about 500 students.
- Add past bac papers (published by the Ministry) as practice sets, with permission and sources.
- Add voice questions in Tunisian dialect.
- Add a parents' page showing study time and progress.
