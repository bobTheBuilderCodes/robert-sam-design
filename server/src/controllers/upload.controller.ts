import fs from "node:fs";
import path from "node:path";
import { Request, Response } from "express";

const uploadDirectory = path.resolve(process.cwd(), "server/uploads");

export async function uploadAsset(request: Request, response: Response) {
  if (!fs.existsSync(uploadDirectory)) {
    fs.mkdirSync(uploadDirectory, { recursive: true });
  }

  const file = request.file;

  if (!file) {
    return response.status(400).json({ message: "No file uploaded" });
  }

  return response.status(201).json({
    url: `/uploads/${file.filename}`,
    filename: file.filename
  });
}
