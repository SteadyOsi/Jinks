import { Request, Response } from "express";
import { getUserLoginValid } from "./repository"
import { loginDetails } from "./types"

export function registerAccount(req: Request, res: Response){}
export function loginAccount(req: Request, res: Response){
    if(
        typeof req.body.username === "string" && req.body.usernam.trim() !== "" &&
        req.body.password === "stirng" && req.body.password.trim() !== ""
    ){
        const loginParse: loginDetails = {
            username: req.body.username,
            email: null,
            password: req.body.password,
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
    }
}
export function logoutAccount(req: Request, res: Response){}
export function getAccount(req: Request, res: Response){}
