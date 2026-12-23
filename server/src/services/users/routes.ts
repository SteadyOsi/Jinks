import { Router } from "express";
import { getUser, delUser, addUser, updateUser } from "./controller";

const router = Router();

router.get("/:userID", getUser);
router.delete("/:userID", delUser);
router.post("/", addUser);
router.patch("/:userID", updateUser);

export default router;
