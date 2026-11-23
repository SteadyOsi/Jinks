import { Request, Response } from "express";
import { Message } from "./types";
import {
        addMessage,
        getMesByMesId,
        delMesByMesId,
        updateMesByMesId,
} from "./repository";

export function getMesID(req: Request, res: Response) {
        // Route parameters are external input and must be validated before they reach
        // SQLite. A positive integer is the only representation accepted by this API.
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
                return res.status(400).json({ error: "ID must be a positive integer" });
        }

        const mes = getMesByMesId(id);

        if (mes) {
                return res.json(mes);
        } else {
                return res.status(404).json({ error: "Message not found" });
        }
}

export function delID(req: Request, res: Response) {
        // Validate the resource ID before attempting the mutation so malformed input
        // produces a client error instead of a repository miss.
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
                return res.status(400).json({ error: "ID must be a positive integer" });
        }

        const mesDelRes = delMesByMesId(id);

        // better-sqlite3 returns a RunResult for successful SQL execution even when
        // no row matched. changes === 0 therefore distinguishes success from not-found.
        if (mesDelRes.changes === 0) {
                return res.status(404).json({ error: "Message not found" });
        }

        // 204 means the resource was removed and intentionally has no response body.
        return res.status(204).send();
}

export function addMes(req: Request, res: Response) {
        // Validate every externally supplied field at the HTTP boundary. senderID and
        // conversationID are positive database IDs, and content must contain real text.
        if (
                typeof req.body.senderID === "number" &&
                Number.isInteger(req.body.senderID) &&
                req.body.senderID > 0 &&
                typeof req.body.content === "string" &&
                typeof req.body.conversationID === "number" &&
                Number.isInteger(req.body.conversationID) &&
                req.body.conversationID > 0 &&
                req.body.content.trim() !== ""
        ) {
                const newMessage: Message = {
                        // The insert ID is assigned by SQLite, so -1 is only a temporary
                        // application-layer placeholder before the RunResult is returned.
                        id: -1,
                        senderID: req.body.senderID,
                        conversationID: req.body.conversationID,
                        content: req.body.content.trim(),
                        createdAT: new Date().toISOString(),
                };

                const addMesRes = addMessage(newMessage);

                // Return 201 for a newly created resource and expose the generated ID
                // rather than the placeholder value used by the input object.
                return res.status(201).json({
                        success: true,
                        message: {
                                ...newMessage,
                                id: Number(addMesRes.lastInsertRowid),
                        },
                });
        }

        return res.status(400).json({
                error: "senderID and conversationID must be positive integers, and content must be non-empty",
        });
}

export function updateMes(req: Request, res: Response) {
        const id = Number(req.params.id);
        const bodyContent = req.body.content;

        // Keep route-ID validation separate from body validation so clients receive
        // an actionable error describing which part of the request failed.
        if (!Number.isInteger(id) || id <= 0) {
                return res.status(400).json({ error: "ID must be a positive integer" });
        }

        if (typeof bodyContent !== "string" || bodyContent.trim() === "") {
                return res.status(400).json({ error: "content must be a non-empty string" });
        }

        const mesUpdateRes = updateMesByMesId(id, bodyContent.trim());

        // A RunResult alone does not prove the target existed; changes does.
        if (mesUpdateRes.changes === 0) {
                return res.status(404).json({ error: "Message not found" });
        }

        return res.status(204).send();
}
