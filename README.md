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
| `content-src/` | The course content (one file per group of chapters, plus `bac.js` for the past-paper analysis and `mock.js` for the 2027 practice paper). Edit these, then run `node content-src/build.js` to rebuild `public/content/*.json` (one file per course, plus `index.json`) |
| `test/run.js` | Automatic test of the full flow with fake Claude and fake Flouci |

No packages to install. It needs Node.js 18 or newer.

## Content so far

Each chapter has a Tounsi explanation, a French résumé, a mind map, bac tips, common mistakes, a figure where useful, a YouTube search link and corrected exercises (easy to bac level).

| Subject | Section | Chapters | Corrected exercises | Bac analysis |
|---|---|---|---|---|
| Mathématiques | Sciences expérimentales | 11 | 89 | 15 sessions |
| Sciences physiques | Sciences expérimentales | 15 | 83 | 3 sessions |
| SVT | Sciences expérimentales | 7 | 41 | not yet |
| Mathématiques | Mathématiques | 16 | 111 | not yet |
| Sciences physiques | Mathématiques | 14 | 78 | not yet |
| Mathématiques | Sciences techniques | 11 | 85 | not yet |
| Sciences physiques | Sciences techniques | 12 | 66 | not yet |
| Algorithmique et programmation | Sciences de l'informatique | 6 | 22 | not yet |
| Mathématiques | Sciences de l'informatique | 10 | 75 | not yet |
| Technologie | Sciences techniques | 5 | 16 | not yet |
| Économie | Économie et Gestion | 5 | 18 | not yet |
| Gestion | Économie et Gestion | 6 | 19 | not yet |
| Mathématiques | Économie et Gestion | 8 | 58 | not yet |

Not done yet: Lettres and Sport sections; philosophie, arabe, français, anglais, histoire-géographie, pensée islamique, informatique (all sections), SVT for the Maths section; bac analysis for most courses and sessions 2000–2009, 2020, 2021. Chapter lists for Maths Techniques/Informatique and Technologie still need a teacher's check.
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
