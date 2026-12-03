import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";
export const cn = (...inputs) => twMerge(clsx(inputs));

// Today as YYYY-MM-DD in the local timezone.
export const todayISO = () => new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);

// Cloudinary can resize pictures for us just by changing the link.
export const thumb = (url, size = 80) =>
  url ? url.replace("/upload/", `/upload/w_${size},h_${size},c_fill,q_auto,f_auto/`) : "";
