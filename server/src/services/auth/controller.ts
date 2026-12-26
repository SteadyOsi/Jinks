import { Request, Response } from "express";
import { getUserHash } from "./repository";
import { loginDetails } from "./types";
import argon2 from "argon2";

export function registerAccount(req: Request, res: Response) {}

export async function loginAccount(req: Request, res: Response) {
    if (
        typeof req.body.userName !== "string" ||
        req.body.userName.trim() === "" ||
        typeof req.body.password !== "string" ||
        req.body.password.trim() === ""
    ) {
        return res.status(400).json({
            error: "Missing username or password ",
        });
    }

    const storedHash = getUserHash(req.body.userName);

    if (!storedHash || !(await argon2.verify(storedHash, req.body.password))) {
        return res.status(401).json({
            success: false,
            error: "Invalid credentials",
        });
    }

    return res.status(200).json({ success: true });
}
export function logoutAccount(req: Request, res: Response) {}

export function getAccount(req: Request, res: Response) {}
