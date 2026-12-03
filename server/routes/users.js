import { Router } from "express";
import { z } from "zod";
import User from "../models/User.js";
import { requireAdmin } from "../middleware/auth.js";
import { ah, HttpError } from "../utils/http.js";

// Admin only (the guard is added in index.js)
const router = Router();
router.use(requireAdmin);

router.get("/", ah(async (_req, res) => res.json(await User.find().sort({ createdAt: 1 }))));

router.put("/:id/role", ah(async (req, res) => {
  const { role } = z.object({ role: z.enum(["admin", "member"]) }).parse(req.body);
  if (req.params.id === req.user.id) throw new HttpError(400, "You can't change your own role.");
  const user = await User.findByIdAndUpdate(req.params.id, { role }, { new: true });
  if (!user) throw new HttpError(404, "User not found.");
  res.json(user);
}));

export default router;
