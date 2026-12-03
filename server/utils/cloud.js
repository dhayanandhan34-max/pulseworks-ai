import { v2 as cloudinary } from "cloudinary";
import { HttpError } from "./http.js";

let configured = false;
export function cloudReady() {
  const { CLOUDINARY_CLOUD_NAME: cloud_name, CLOUDINARY_API_KEY: api_key, CLOUDINARY_API_SECRET: api_secret } = process.env;
  if (!cloud_name || !api_key || !api_secret) return false;
  if (!configured) { cloudinary.config({ cloud_name, api_key, api_secret, secure: true }); configured = true; }
  return true;
}

// Send an image (a Buffer from multer) to Cloudinary. Returns its public link and id.
export function uploadImage(buffer, folder, transformation) {
  if (!cloudReady()) {
    throw new HttpError(503, "Photo upload is not set up yet. Add your Cloudinary keys to the .env file.");
  }
  return new Promise((resolve, reject) => {
    cloudinary.uploader
      .upload_stream({ folder: `pulseworks/${folder}`, resource_type: "image", transformation }, (err, result) =>
        err ? reject(new HttpError(502, "Cloudinary could not save the photo. Please try again.")) : resolve({ url: result.secure_url, publicId: result.public_id })
      )
      .end(buffer);
  });
}

// Remove an old image so Cloudinary does not fill up with unused files.
export async function deleteImage(publicId) {
  if (!publicId || !cloudReady()) return;
  try { await cloudinary.uploader.destroy(publicId, { resource_type: "image" }); }
  catch (e) { console.warn("Could not delete image from Cloudinary:", e.message); }
}

export const AVATAR_LOOK = [{ width: 300, height: 300, crop: "fill", gravity: "auto" }, { quality: "auto" }];
export const ATTACHMENT_LOOK = [{ width: 1400, crop: "limit" }, { quality: "auto" }];
