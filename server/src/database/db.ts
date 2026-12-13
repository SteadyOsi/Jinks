import Database from "better-sqlite3";

// Keep database access centralized so every repository uses the same connection,
// foreign-key settings, and SQLite configuration. The relative path is resolved
// from the process working directory; deployment configuration should replace it
// with an environment-specific absolute path.
const dbPath = process.env.DB_PATH ?? "jinksData.db";

const db = new Database(dbPath, {
    // SQL tracing is useful while developing, but can leak application data in
    // production logs. Keep it disabled outside the development environment.
    verbose: process.env.NODE_ENV === "development" ? console.log : undefined,
});

// SQLite permits foreign-key declarations while disabling enforcement by default.
// Enabling it here protects conversation memberships and messages from orphan rows.
db.pragma("foreign_keys = ON");

export default db;
