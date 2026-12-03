import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import mongoose from "mongoose";
import { ZodError } from "zod";
import auth from "./routes/auth.js";
import tasks from "./routes/tasks.js";
import employees from "./routes/employees.js";
import users from "./routes/users.js";
import { requireAdmin, requireAuth } from "./middleware/auth.js";
import { cloudReady } from "./utils/cloud.js";
import { ah } from "./utils/http.js";
import { seedIfEmpty, seedSampleData } from "./seed.js";

const { MONGO_URI, MONGO_DB_NAME = "pulseworks", JWT_SECRET, PORT = 5000, CLIENT_URL = "http://localhost:5173" } = process.env;
if (!MONGO_URI) { console.error("MONGO_URI is missing. Copy .env.example to .env and fill it in."); process.exit(1); }
if (!JWT_SECRET || JWT_SECRET.length < 16) { console.error("JWT_SECRET is missing or too short (use at least 16 random characters). See .env.example."); process.exit(1); }

const app = express();
app.use(helmet());
app.use(cors({ origin: CLIENT_URL }));
app.use(express.json({ limit: "100kb" }));

// Public routes
app.get("/api/health", (_req, res) => res.json({ ok: true, database: mongoose.connection.readyState === 1 ? "connected" : "not connected", uploads: cloudReady() ? "on" : "off" }));
app.use("/api/auth", auth);

// Everything below needs a logged-in user
app.use("/api/tasks", requireAuth, tasks);
app.use("/api/employees", requireAuth, employees);
app.use("/api/users", requireAuth, users); // admin only (checked inside)
app.post("/api/reset", requireAuth, requireAdmin, ah(async (_req, res) => { await seedSampleData(); res.json({ ok: true }); }));

app.use("/api", (_req, res) => res.status(404).json({ message: "Not found." }));

// One place that turns every error into a clear message
app.use((err, _req, res, _next) => {
  if (err instanceof ZodError) return res.status(400).json({ message: err.issues[0]?.message || "Please check the form." });
  if (err.code === "LIMIT_FILE_SIZE") return res.status(400).json({ message: "That picture is too big. Please use one under 3 MB." });
  if (err.name === "MulterError") return res.status(400).json({ message: "The picture could not be read." });
  if (err.code === 11000) return res.status(409).json({ message: "This email is already in use." });
  if (err.name === "ValidationError" || err.name === "CastError") return res.status(400).json({ message: err.message });
  if (err.status) return res.status(err.status).json({ message: err.message });
  console.error(err);
  res.status(500).json({ message: "Something went wrong on the server." });
});

mongoose.connect(MONGO_URI, { dbName: MONGO_DB_NAME })
  .then(async () => {
    console.log("Connected to MongoDB Atlas:", mongoose.connection.name);
    console.log("Cloudinary photo upload:", cloudReady() ? "ready" : "NOT set up (add keys to .env)");
    await seedIfEmpty();
    app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`));
  })
  .catch((err) => { console.error("Could not connect to MongoDB:", err.message); process.exit(1); });
