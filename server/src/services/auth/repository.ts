import { loginDetails } from "./types";
import db from "../../database/db"

export function getUserLoginValid(userDeets: loginDetails) {
    const stmt = db.prepare(`
        SELECT *
        FROM users
        WHERE users.usernam = ? AND users.password = ?;
    `);

    const result = stmt.get(userDeets.username, userDeets.password);

    return result;
}