import { Request, Response } from "express";
import { getUserLoginValid } from "./repository"
import { loginDetails } from "./types"
import argon2 from "argon2";

export function registerAccount(req: Request, res: Response){}
export async function loginAccount(req: Request, res: Response){
    if(
        typeof req.body.userName === "string" && req.body.userName.trim() !== "" &&
        typeof req.body.password === "string" && req.body.password.trim() !== ""
    ){
        const loginParse: loginDetails = {
            username: req.body.userName,
            password: await argon2.verify(req.body.password)
        };

        const loginValidResult = getUserLoginValid(loginParse);
        if(loginValidResult){
            return res.json({
                Authentication: 'Success'
            })
        } else {
            res.status(401).json({
                "error": "invalid_credentials"
            });
        }
    } else {
        res.status(400).json({
            "error": "We don't like what you just sent"
        });
    }
}
export function logoutAccount(req: Request, res: Response){}
export function getAccount(req: Request, res: Response){}
