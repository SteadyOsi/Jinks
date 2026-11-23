import {Request, Response } from "express";
import { User } from "./types";
import { createUser, getUserById, deleteUser, updateUserName, updateUserEmail, updateUserPassword } from "./repository";
import argon2 from "argon2";

export function getUser(req: Request, res: Response){
    // IDs originate in the URL and must be parsed and validated before querying.
    const userId = Number(req.params.userID);
    if (!Number.isInteger(userId) || userId <= 0) {
        return res.status(400).json({ error: "invalid userID" });
    }

    const user = getUserById(userId);

    if(user) {
        // Password hashes are authentication data and must never be exposed as
        // public API fields, even when the account record is otherwise valid.
        const { password, ...publicUser } = user;
        return res.json(publicUser);
    }

    return res.status(404).json({error: "data not found"});
}

export function delUser(req: Request, res: Response){
    const userId = Number(req.params.userID);

    if (!Number.isInteger(userId) || userId <= 0) {
        return res.status(400).json({ error: "invalid userID" });
    }

    const resultFromDel = deleteUser(userId);

    // SQLite reports success as a RunResult, including deletes with no matched rows.
    // changes === 0 is required to distinguish a missing user from a valid deletion.
    if(resultFromDel.changes === 0){
        return res.status(404).json({error: "data not found"});
    }

    // A deleted resource has no response body, so 204 is the appropriate status.
    return res.status(204).send();
}

export async function addUser(req: Request, res: Response){
    // Validate required account fields at the HTTP boundary before hashing or
    // writing to the database. Normalizing whitespace keeps stored profile values
    // consistent while Argon2 prevents plaintext password persistence.
    if(typeof req.body.userName === "string"
        && typeof req.body.email === "string"
        && typeof req.body.password === "string"
        && req.body.userName.trim() !== ""
        && req.body.email.trim() !== ""
        && req.body.password.trim() !== ""){

        const newUser: User = {
            userID: -1,
            username: req.body.userName.trim(),
            email: req.body.email.trim(),
            password: await argon2.hash(req.body.password)
        };

        const CreationResult = createUser(newUser);

        // 201 indicates creation and lastInsertRowid is the database-generated ID;
        // this response deliberately excludes the hashed password.
        return res.status(201).json({
            success: true,
            user: {
                userID: Number(CreationResult.lastInsertRowid),
                username: newUser.username,
                email: newUser.email
            }
        });
    }

    return res.status(400).json({ error: "username, email, and password are required" });
}

export async function updateUser(req: Request, res: Response) {
    const userId = Number(req.params.userID);
    const username = req.body.username;
    const email = req.body.email;
    const password = req.body.password;

    if (!Number.isInteger(userId) || userId <= 0) {
        return res.status(400).json({error: "invalid userID"});
    }

    // A PATCH should not be allowed to perform a no-op update with an empty body.
    if (username === undefined && email === undefined && password === undefined) {
        return res.status(400).json({ error: "At least one field is required" });
    }

    if (username !== undefined) {
        if (typeof username !== "string" || username.trim() === "") {
            return res.status(400).json({error: "username must be a non-empty string"});
        }

        const result = updateUserName(userId, username.trim());
        if (result.changes === 0) {
            return res.status(404).json({error: "data not found"});
        }
    }

    if (email !== undefined) {
        if (typeof email !== "string" || email.trim() === "") {
            return res.status(400).json({error: "email must be a non-empty string"});
        }

        const result = updateUserEmail(userId, email.trim());
        if (result.changes === 0) {
            return res.status(404).json({error: "data not found"});
        }
    }

    if (password !== undefined) {
        if (typeof password !== "string" || password.trim() === "") {
            return res.status(400).json({error: "password must be a non-empty string"});
        }

        // Password updates must hash the replacement value too. The plaintext
        // request value should never reach SQLite or a public response.
        const result = updateUserPassword(userId, await argon2.hash(password));
        if (result.changes === 0) {
            return res.status(404).json({error: "data not found"});
        }
    }

    const updatedUser = getUserById(userId);
    if (!updatedUser) {
        return res.status(404).json({error: "data not found"});
    }

    // Return the updated public profile, not internal authentication fields.
    const { password: _password, ...publicUser } = updatedUser;
    return res.status(200).json(publicUser);
}
