import { loginDetails } from "./types";
import db from "../../database/db"

export function getUserLoginValid(userDeets: loginDetails) {
    console.log(userDeets);

    const stmt = db.prepare(`
        SELECT *
        FROM users
        WHERE users.username = ? AND users.password = ?;
    `);

    const result = stmt.get(userDeets.username, userDeets.password);
    console.log(result);

    return result;
}