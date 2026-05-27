import path from "node:path";
import fs from "node:fs";
import { Router } from "express";
import multer from "multer";
import { requireAuth } from "../middleware/auth.js";
import { uploadAsset } from "../controllers/upload.controller.js";

const uploadDirectory = path.resolve(process.cwd(), "server/uploads");

if (!fs.existsSync(uploadDirectory)) {
  fs.mkdirSync(uploadDirectory, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (_request, _file, callback) => {
    callback(null, uploadDirectory);
  },
  filename: (_request, file, callback) => {
    const timestamp = Date.now();
    const cleanName = file.originalname.replace(/\s+/g, "-").toLowerCase();
    callback(null, `${timestamp}-${cleanName}`);
  }
});

const upload = multer({ storage });

export const uploadRouter = Router();

uploadRouter.post("/", requireAuth, upload.single("file"), uploadAsset);
