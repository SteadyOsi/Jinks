import express from "express";
import authenticationRouter from "./services/auth/authentication"
import messageRouter from "./services/messages/routes";
import userRouter from "./services/users/routes";
import conversationRouter from "./services/conversations/routes";
import { initaliseDbTables } from "./database/schema";
import path from "path";

// Make sure the database schema exists before any route can query it.
initaliseDbTables();

const app = express();

const PORT = 3000;

app.use(express.json());

app.get("/api/health", (req, res) => {
    res.send("server is running");
});

// Mount each feature's endpoints under its own URL prefix.
//app.use("/api/auth", authenticationRouter)
app.use("/api/messages/", messageRouter);
app.use("/api/user/", userRouter);
app.use("/api/conversations/", conversationRouter);

// Serve the built Angular app. In the container it's copied to /app/public.
const clientDir = path.join(__dirname, "..", "public");
app.use(express.static(clientDir));

// Any other GET that isn't an API route or a file gets the Angular app.
app.get("/{*splat}", (req, res) => {
    res.sendFile(path.join(clientDir, "index.html"));
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
