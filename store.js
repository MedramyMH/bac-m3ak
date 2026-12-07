// Tiny JSON-file database. Fine for the first few hundred students.
// When MRM grows past that, move to SQLite or Postgres (same functions, new storage).
const fs = require("fs");
const path = require("path");

class Store {
  constructor(file) {
    this.file = file;
    fs.mkdirSync(path.dirname(file), { recursive: true });
    this.data = fs.existsSync(file)
      ? JSON.parse(fs.readFileSync(file, "utf8"))
      : { users: {}, emails: {}, sessions: {}, orders: {} };
    this.timer = null;
  }
  save() {
    // Batch writes; write to a temp file then rename so a crash never leaves a half-written file.
    if (this.timer) return;
    this.timer = setTimeout(() => this.flush(), 50);
  }
  flush() {
    clearTimeout(this.timer);
    this.timer = null;
    const tmp = this.file + ".tmp";
    fs.writeFileSync(tmp, JSON.stringify(this.data));
    fs.renameSync(tmp, this.file);
  }
}

module.exports = Store;
