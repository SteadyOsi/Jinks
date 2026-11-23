import { Router } from "express";
import { getAllMessages } from "./repository";
import { getMesID, delID, addMes, updateMes } from "./controller";

const router = Router();

// Development/testing endpoint for inspecting the complete message table.
// Production deployments should replace this with a conversation-scoped,
// authenticated, and paginated listing endpoint.
router.get("/", (req, res) => {
    res.json(getAllMessages());
});

// Resource-oriented message endpoints keep message mutations independent of
// conversation metadata and use the message ID as the resource identifier.
router.get("/:id", getMesID);
router.delete("/:id", delID);
router.post("/", addMes);
router.patch("/:id", updateMes);

export default router;
