import { loginDetails } from "./types";
import db from "../../database/db";

export function getUserHash(username: string): string | undefined {
    console.log(username);

    const stmt = db.prepare(`
        SELECT u.password
        FROM users u
        WHERE u.username = ?;
    `);

    const row = stmt.get(username) as { password: string } | undefined;
    console.log(row);

    return row?.password;
}
