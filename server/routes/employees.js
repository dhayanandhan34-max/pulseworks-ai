import { Router } from "express";
import mongoose from "mongoose";
import Employee from "../models/Employee.js";
import Task from "../models/Task.js";
import { requireAdmin } from "../middleware/auth.js";
import { upload } from "../middleware/upload.js";
import { ah, HttpError } from "../utils/http.js";
import { AVATAR_LOOK, deleteImage, uploadImage } from "../utils/cloud.js";
import { employeeSchema } from "../validators.js";

const router = Router();
const find = async (id) => {
  const e = mongoose.isValidObjectId(id) ? await Employee.findById(id) : null;
  if (!e) throw new HttpError(404, "Person not found.");
  return e;
};

// Everyone logged in can see the team. Only admins can change it.
router.get("/", ah(async (_req, res) => res.json(await Employee.find().sort({ createdAt: 1 }))));

router.post("/", requireAdmin, upload, ah(async (req, res) => {
  const data = employeeSchema.parse(req.body);
  const emp = new Employee(data);
  if (req.file) {
    const img = await uploadImage(req.file.buffer, "team", AVATAR_LOOK);
    emp.photoUrl = img.url; emp.photoId = img.publicId;
  }
  await emp.save();
  res.status(201).json(emp);
}));

// Add many people at once (used by "Add sample people"), skipping emails that already exist
router.post("/bulk", requireAdmin, ah(async (req, res) => {
  if (!Array.isArray(req.body) || req.body.length > 50) throw new HttpError(400, "Send a list of up to 50 people.");
  const have = new Set((await Employee.find({}, "email")).map((e) => e.email));
  const fresh = [];
  for (const item of req.body) {
    const p = employeeSchema.safeParse({ ...item, phone: item.phone ?? "", department: item.department || "Operations" });
    if (p.success && !have.has(p.data.email.toLowerCase())) { fresh.push(p.data); have.add(p.data.email.toLowerCase()); }
  }
  const added = fresh.length ? await Employee.insertMany(fresh) : [];
  res.status(201).json({ added: added.length });
}));

router.put("/:id", requireAdmin, upload, ah(async (req, res) => {
  const emp = await find(req.params.id);
  emp.set(employeeSchema.partial().parse(req.body));
  if (req.file) {
    const img = await uploadImage(req.file.buffer, "team", AVATAR_LOOK);
    await deleteImage(emp.photoId);
    emp.photoUrl = img.url; emp.photoId = img.publicId;
  } else if (req.body.removeFile === "true") {
    await deleteImage(emp.photoId);
    emp.photoUrl = ""; emp.photoId = "";
  }
  await emp.save();
  res.json(emp);
}));

router.delete("/:id", requireAdmin, ah(async (req, res) => {
  const emp = await find(req.params.id);
  if (await Task.exists({ assigneeId: emp.id })) throw new HttpError(409, "This person still has tasks. Give those tasks to someone else first.");
  await deleteImage(emp.photoId);
  await emp.deleteOne();
  res.json({ ok: true });
}));

export default router;
