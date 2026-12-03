import multer from "multer";
import { HttpError } from "../utils/http.js";

// Keeps the file in memory, then we stream it to Cloudinary. Nothing is saved on disk.
export const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 3 * 1024 * 1024, files: 1 },
  fileFilter: (_req, file, cb) =>
    ["image/jpeg", "image/png", "image/webp"].includes(file.mimetype)
      ? cb(null, true)
      : cb(new HttpError(400, "Please choose a JPG, PNG or WebP picture.")),
}).single("file");
