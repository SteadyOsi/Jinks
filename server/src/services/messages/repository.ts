import { Message } from "./types";
import db from "../../database/db";

export function getAllMessages() {
    // This broad read is currently kept for development/testing. Production APIs
    // should normally filter by conversation and apply pagination.
    const stmt = db.prepare(`
        SELECT *
        FROM messages
    `);

    return stmt.all() as Message[];
}

export function getMesByMesId(mesId: number) {
    // Parameter binding prevents values from being interpreted as SQL.
    const stmt = db.prepare(`
        SELECT *
        FROM messages
        WHERE id = ?
    `);

    // get() returns one row or undefined, allowing the controller to distinguish
    // a missing resource from an existing message.
    return stmt.get(mesId) as Message | undefined;
}

export function addMessage(mes: Message) {
    // Insert the immutable sender/conversation/timestamp fields together with
    // content. The caller should treat lastInsertRowid as the created resource ID.
    const stmt = db.prepare(`
        INSERT INTO messages (senderID, conversationID, content, createdAT)
        VALUES (?, ?, ?, ?)
    `);

    return stmt.run(
        mes.senderID,
        mes.conversationID,
        mes.content,
        mes.createdAT,
    );
}

export function delMesByMesId(mesId: number) {
    const stmt = db.prepare(`
        DELETE
        FROM messages
        WHERE id = ?
    `);

    // Returning RunResult preserves changes so callers can detect a missing row.
    return stmt.run(mesId);
}

export function updateMesByMesId(mesId: number, mesContent: string) {
    // Content is intentionally the only mutable message field. Sender and conversation
    // ownership should remain stable after a message is created.
    const stmt = db.prepare(`
        UPDATE messages
        SET content = ?
        WHERE id = ?
    `);

    // Return the full RunResult rather than only a truthy value; changes is the
    // reliable indicator that the WHERE clause matched a row.
    return stmt.run(mesContent, mesId);
}
