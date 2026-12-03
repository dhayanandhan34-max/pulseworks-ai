import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true, unique: true },
    // Only the bcrypt hash is stored. The real password is never saved.
    passwordHash: { type: String, required: true, select: false },
    role: { type: String, enum: ["admin", "member"], default: "member" },
    avatarUrl: { type: String, default: "" },
    avatarId: { type: String, default: "" },
  },
  { timestamps: true }
);

userSchema.statics.hashPassword = (plain) => bcrypt.hash(plain, 12);
userSchema.methods.checkPassword = function (plain) { return bcrypt.compare(plain, this.passwordHash); };

userSchema.set("toJSON", {
  transform: (_d, ret) => {
    ret.id = ret._id.toString();
    delete ret._id; delete ret.__v; delete ret.passwordHash; delete ret.avatarId;
    return ret;
  },
});

export default mongoose.model("User", userSchema);
