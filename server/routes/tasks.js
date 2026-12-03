import { Router } from "express";
import mongoose from "mongoose";
import Task from "../models/Task.js";
import Employee from "../models/Employee.js";
import { canModify } from "../middleware/auth.js";
import { upload } from "../middleware/upload.js";
import { ah, HttpError } from "../utils/http.js";
import { ATTACHMENT_LOOK, deleteImage, uploadImage } from "../utils/cloud.js";
import { taskSchema } from "../validators.js";

const router = Router();

const checkAssignee = async (id) => {
  if (!mongoose.isValidObjectId(id) || !(await Employee.exists({ _id: id }))) throw new HttpError(400, "That person is not in the team.");
};
const findTask = async (id) => {
  const task = mongoose.isValidObjectId(id) ? await Task.findById(id) : null;
  if (!task) throw new HttpError(404, "Task not found.");
  return task;
};

// Everyone who is logged in can see all tasks
router.get("/", ah(async (_req, res) => res.json(await Task.find().sort({ createdAt: -1 }))));

router.post("/", upload, ah(async (req, res) => {
  const data = taskSchema.parse(req.body);
  await checkAssignee(data.assigneeId);
  const task = new Task({ ...data, createdBy: req.user.id });
  if (req.file) {
    const img = await uploadImage(req.file.buffer, "tasks", ATTACHMENT_LOOK);
    task.attachmentUrl = img.url; task.attachmentId = img.publicId;
  }
  await task.save();
  res.status(201).json(task);
}));

router.put("/:id", upload, ah(async (req, res) => {
  const task = await findTask(req.params.id);
  if (!canModify(req.user, task)) throw new HttpError(403, "You can only change tasks you created.");
  const patch = taskSchema.partial().parse(req.body); // only these fields can change
  if (patch.assigneeId) await checkAssignee(patch.assigneeId);
  task.set(patch);
  if (req.file) {
    const img = await uploadImage(req.file.buffer, "tasks", ATTACHMENT_LOOK);
    await deleteImage(task.attachmentId);
    task.attachmentUrl = img.url; task.attachmentId = img.publicId;
  } else if (req.body.removeFile === "true") {
    await deleteImage(task.attachmentId);
    task.attachmentUrl = ""; task.attachmentId = "";
  }
  await task.save();
  res.json(task);
}));

router.delete("/:id", ah(async (req, res) => {
  const task = await findTask(req.params.id);
  if (!canModify(req.user, task)) throw new HttpError(403, "You can only delete tasks you created.");
  await deleteImage(task.attachmentId);
  await task.deleteOne();
  res.json({ ok: true });
}));

export default router;
