// All settings come from environment variables. Copy .env.example to .env and fill it in.
const fs = require("fs");
const path = require("path");

// Minimal .env loader (no dependencies).
const envFile = path.join(__dirname, ".env");
if (fs.existsSync(envFile)) {
  for (const line of fs.readFileSync(envFile, "utf8").split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (m && process.env[m[1]] === undefined) process.env[m[1]] = m[2].replace(/^["']|["']$/g, "");
  }
}

const num = (v, d) => (v === undefined || v === "" ? d : Number(v));

module.exports = {
  port: num(process.env.PORT, 3000),
  publicUrl: (process.env.PUBLIC_URL || "http://localhost:3000").replace(/\/$/, ""),
  dataFile: process.env.DATA_FILE || path.join(__dirname, "data", "db.json"),

  // Claude API
  anthropicKey: process.env.ANTHROPIC_API_KEY || "",
  anthropicUrl: process.env.ANTHROPIC_URL || "https://api.anthropic.com/v1/messages",
  model: process.env.MODEL || "claude-sonnet-5-5",          // used for paid users and for "correct" mode
  freeModel: process.env.FREE_MODEL || "claude-haiku-5-5",  // cheaper model for free questions
  maxTokens: num(process.env.MAX_TOKENS, 1500),

  // Limits (protect your API bill)
  freePerDay: num(process.env.FREE_PER_DAY, 5),
  paidPerDay: num(process.env.PAID_PER_DAY, 60),

  // Prices in millimes (1 TND = 1000 millimes). Decide these before launch — see README.
  plans: {
    month: { name: "شهر كامل", millimes: num(process.env.PRICE_MONTH_MILLIMES, 29000), days: 30 },
    season: { name: "حتّى الباك", millimes: num(process.env.PRICE_SEASON_MILLIMES, 99000), until: process.env.SEASON_END || "2027-06-30" },
  },

  // Flouci payment gateway
  flouciPublic: process.env.FLOUCI_PUBLIC_KEY || "",
  flouciSecret: process.env.FLOUCI_SECRET_KEY || "",
  flouciUrl: (process.env.FLOUCI_URL || "https://developers.flouci.com/api/v2").replace(/\/$/, ""),
};
