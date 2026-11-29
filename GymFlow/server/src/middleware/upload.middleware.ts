import multer from "multer";
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";

const isVercel = Boolean(process.env.VERCEL);
const uploadDirectory = path.resolve(process.cwd(), "uploads", "logos");

const storage = isVercel
  ? multer.memoryStorage()
  : (() => {
      fs.mkdirSync(uploadDirectory, { recursive: true });
      return multer.diskStorage({
        destination: uploadDirectory,
        filename: (_req, file, callback) =>
          callback(null, `${crypto.randomUUID()}${path.extname(file.originalname).toLowerCase()}`),
      });
    })();

export const logoUpload = multer({
  storage,
  limits: { fileSize: 2 * 1024 * 1024 },
  fileFilter: (_req, file, callback) =>
    callback(null, ["image/png", "image/jpeg", "image/webp"].includes(file.mimetype)),
});
