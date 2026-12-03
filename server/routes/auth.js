import { Router } from "express";
import bcrypt from "bcryptjs";
import rateLimit from "express-rate-limit";
import { z } from "zod";
import User from "../models/User.js";
import { requireAuth, signToken } from "../middleware/auth.js";
import { upload } from "../middleware/upload.js";
import { ah, HttpError } from "../utils/http.js";
import { AVATAR_LOOK, deleteImage, uploadImage } from "../utils/cloud.js";
import { loginSchema, passwordRule, registerSchema } from "../validators.js";

const router = Router();

// Slows down people who try many passwords
const limiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 30, standardHeaders: true, legacyHeaders: false,
  message: { message: "Too many attempts. Please wait a few minutes and try again." } });

const DUMMY_HASH = bcrypt.hashSync("not-a-real-password", 12); // keeps login time the same for unknown emails

router.post("/register", limiter, ah(async (req, res) => {
  const { name, email, password } = registerSchema.parse(req.body);
  if (await User.exists({ email: email.toLowerCase() })) throw new HttpError(409, "An account with this email already exists.");
  // The very first account becomes the admin. Everyone after that is a member.
  const role = (await User.countDocuments()) === 0 ? "admin" : "member";
  const user = await User.create({ name, email, role, passwordHash: await User.hashPassword(password) });
  res.status(201).json({ token: signToken(user), user });
}));

router.post("/login", limiter, ah(async (req, res) => {
  const { email, password } = loginSchema.parse(req.body);
  const user = await User.findOne({ email: email.toLowerCase() }).select("+passwordHash");
  const ok = user ? await user.checkPassword(password) : (await bcrypt.compare(password, DUMMY_HASH), false);
  if (!ok) throw new HttpError(401, "Wrong email or password.");
  res.json({ token: signToken(user), user });
}));

router.get("/me", requireAuth, (req, res) => res.json({ user: req.user }));

// Change name and/or profile photo
router.put("/me", requireAuth, upload, ah(async (req, res) => {
  const user = req.user;
  if (req.body.name !== undefined) user.name = z.string().trim().min(3, "Name needs at least 3 characters").max(60).parse(req.body.name);
  if (req.file) {
    const img = await uploadImage(req.file.buffer, "avatars", AVATAR_LOOK);
    await deleteImage(user.avatarId);
    user.avatarUrl = img.url; user.avatarId = img.publicId;
  } else if (req.body.removeFile === "true") {
    await deleteImage(user.avatarId);
    user.avatarUrl = ""; user.avatarId = "";
  }
  await user.save();
  res.json({ user });
}));

router.put("/password", requireAuth, limiter, ah(async (req, res) => {
  const { currentPassword, newPassword } = z.object({ currentPassword: z.string().min(1, "Enter your current password"), newPassword: passwordRule }).parse(req.body);
  const user = await User.findById(req.user.id).select("+passwordHash");
  if (!(await user.checkPassword(currentPassword))) throw new HttpError(400, "Your current password is not correct.");
  user.passwordHash = await User.hashPassword(newPassword);
  await user.save();
  res.json({ ok: true });
}));

export default router;
