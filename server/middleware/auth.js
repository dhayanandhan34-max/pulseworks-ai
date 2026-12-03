import jwt from "jsonwebtoken";
import User from "../models/User.js";
import { ah, HttpError } from "../utils/http.js";

export const signToken = (user) => jwt.sign({ sub: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: "7d" });

// AUTHENTICATION: who are you? Reads "Authorization: Bearer <token>".
export const requireAuth = ah(async (req, _res, next) => {
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : null;
  if (!token) throw new HttpError(401, "Please log in first.");
  let payload;
  try { payload = jwt.verify(token, process.env.JWT_SECRET); }
  catch { throw new HttpError(401, "Your session has ended. Please log in again."); }
  // Load the user fresh, so a deleted user or a changed role takes effect straight away
  const user = await User.findById(payload.sub);
  if (!user) throw new HttpError(401, "This account no longer exists.");
  req.user = user;
  next();
});

// AUTHORIZATION: are you allowed to do this?
export const requireAdmin = (req, _res, next) =>
  req.user.role === "admin" ? next() : next(new HttpError(403, "Only an admin can do this."));

// Admins can change anything. Members can only change what they created.
export const canModify = (user, doc) => user.role === "admin" || String(doc.createdBy) === user.id;
