import { Router } from "express";
import { registerAccount, loginAccount, logoutAccount, getAccount } from "./controller" // the contorller files go in here

const router = Router();

router.post("/register", registerAccount);
router.post("/login", loginAccount);
router.post("/logout", logoutAccount);
router.get("/me", getAccount);

export default router;