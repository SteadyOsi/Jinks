import db from "./db";

export function initaliseDbTables() {
    // This bootstrap is deliberately idempotent so it is safe to run on every
    // application start. It creates a usable fresh database, while migrations
    // should be used for changes to existing deployed databases.
    db.exec(`
        -- Authentication identity and account profile storage.
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            username TEXT NOT NULL,
            email TEXT UNIQUE NOT NULL,
            password TEXT NOT NULL
        );

        -- A conversation is the ownership boundary for an ordered message thread.
        CREATE TABLE IF NOT EXISTS conversations (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            createdAT TEXT NOT NULL,
            title TEXT
        );

        -- This join table prevents duplicate membership and makes each user/conversation
        -- pair a single source of truth. Cascades remove stale memberships when either
        -- side is deleted.
        CREATE TABLE IF NOT EXISTS conversationMembers (
            conversationID INTEGER NOT NULL,
            userID INTEGER NOT NULL,
            PRIMARY KEY (conversationID, userID),
            FOREIGN KEY(conversationID)
                REFERENCES conversations(id)
                ON DELETE CASCADE,
            FOREIGN KEY(userID)
                REFERENCES users(id)
                ON DELETE CASCADE
        );

        -- Messages belong to exactly one conversation and identify their sender through
        -- senderID. Deleting a conversation or sender removes dependent message rows.
        CREATE TABLE IF NOT EXISTS messages (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            senderID INTEGER NOT NULL,
            conversationID INTEGER NOT NULL,
            content TEXT NOT NULL,
            createdAT TEXT NOT NULL,
            FOREIGN KEY(senderID)
                REFERENCES users(id)
                ON DELETE CASCADE,
            FOREIGN KEY(conversationID)
                REFERENCES conversations(id)
                ON DELETE CASCADE
        );

        -- Insted of using a JWT (Json web token) We are using a Database implimented Session.
        -- It makes more sense for a monolith
        CREATE TABLE IF NOT EXISTS sessions (
            id TEXT PRIMARY KEY, -- SHA-256 hash of the token, never the token itself
            userID INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
            expiresAt TEXT NOT NULL
        );

        -- Supports chronological message reads filtered by conversation ID.
        CREATE INDEX IF NOT EXISTS idx_messages_conversation_created
            ON messages(conversationID, createdAT);

        -- Supports efficient lookup of every conversation a user belongs to.
        CREATE INDEX IF NOT EXISTS idx_conversation_members_user
            ON conversationMembers(userID);
        `);
}
