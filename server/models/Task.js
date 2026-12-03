import mongoose from "mongoose";

const taskSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    assigneeId: { type: String, required: true },
    priority: { type: String, enum: ["Low", "Medium", "High"], required: true },
    dueDate: { type: String, required: true }, // YYYY-MM-DD
    status: { type: String, enum: ["Not started", "In progress", "Done"], required: true },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null },
    attachmentUrl: { type: String, default: "" }, // picture stored on Cloudinary
    attachmentId: { type: String, default: "" },
  },
  { timestamps: true }
);

taskSchema.set("toJSON", {
  transform: (_d, ret) => {
    ret.id = ret._id.toString();
    ret.createdBy = ret.createdBy ? ret.createdBy.toString() : null;
    delete ret._id; delete ret.__v; delete ret.attachmentId;
    return ret;
  },
});

export default mongoose.model("Task", taskSchema);
