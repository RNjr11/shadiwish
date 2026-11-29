import fs from "fs";
import path from "path";
import crypto from "crypto";
import { IStorageService, UploadOptions, UploadResult } from "./types";

export class LocalStorageProvider implements IStorageService {
  private publicUploadsDir: string;
  private privateUploadsDir: string;

  constructor() {
    // If UPLOAD_BASE_DIR is defined (e.g. D:/marriage-gifts-uploads), use it to avoid C: drive ENOSPC
    const customBase = process.env.UPLOAD_BASE_DIR;
    if (customBase) {
      this.publicUploadsDir = path.join(customBase, "public_uploads");
      this.privateUploadsDir = path.join(customBase, "private_uploads");
    } else {
      this.publicUploadsDir = path.join(process.cwd(), "public", "uploads");
      this.privateUploadsDir = path.join(process.cwd(), "private_uploads");
    }
    this.ensureDirectories();
  }

  private ensureDirectories() {
    try {
      if (!fs.existsSync(this.publicUploadsDir)) {
        fs.mkdirSync(this.publicUploadsDir, { recursive: true });
      }
      if (!fs.existsSync(this.privateUploadsDir)) {
        fs.mkdirSync(this.privateUploadsDir, { recursive: true });
      }
    } catch (e: any) {
      console.warn("Failed to ensure upload directories:", e.message);
    }
  }

  async uploadFile(
    fileBuffer: Buffer,
    originalFilename: string,
    options?: UploadOptions
  ): Promise<UploadResult> {
    const isPrivate = options?.isPrivate ?? false;
    const folder = options?.folder || (isPrivate ? "screenshots" : "general");

    const ext = path.extname(originalFilename).toLowerCase() || ".png";
    const randomHex = crypto.randomBytes(16).toString("hex");
    const uniqueFilename = `${Date.now()}-${randomHex}${ext}`;

    const targetBaseDir = isPrivate ? this.privateUploadsDir : this.publicUploadsDir;
    const targetFolder = path.join(targetBaseDir, folder);

    try {
      if (!fs.existsSync(targetFolder)) {
        fs.mkdirSync(targetFolder, { recursive: true });
      }

      const fullFilePath = path.join(targetFolder, uniqueFilename);
      await fs.promises.writeFile(fullFilePath, fileBuffer);
    } catch (err: any) {
      if (err.code === "ENOSPC") {
        throw new Error(
          "Disk full (ENOSPC): Your drive has run out of free space. Please free up disk space on C: drive or set UPLOAD_BASE_DIR=D:/marriage-gifts-uploads in your .env file."
        );
      }
      throw err;
    }

    const key = `${folder}/${uniqueFilename}`;
    const url = isPrivate
      ? `/api/files/private?key=${encodeURIComponent(key)}`
      : `/uploads/${folder}/${uniqueFilename}`;

    return {
      key,
      url,
      filename: uniqueFilename,
    };
  }

  getFileUrl(key: string, isPrivate?: boolean): string {
    if (isPrivate) {
      return `/api/files/private?key=${encodeURIComponent(key)}`;
    }
    return `/uploads/${key}`;
  }

  getPrivateFilePath(key: string): string {
    const safeKey = path.normalize(key).replace(/^(\.\.[\/\\])+/, "");
    const fullPath = path.join(this.privateUploadsDir, safeKey);

    if (!fullPath.startsWith(this.privateUploadsDir)) {
      throw new Error("Invalid file path request");
    }

    return fullPath;
  }

  async deleteFile(key: string, isPrivate?: boolean): Promise<void> {
    try {
      const baseDir = isPrivate ? this.privateUploadsDir : this.publicUploadsDir;
      const safeKey = path.normalize(key).replace(/^(\.\.[\/\\])+/, "");
      const fullPath = path.join(baseDir, safeKey);

      if (fs.existsSync(fullPath) && fullPath.startsWith(baseDir)) {
        await fs.promises.unlink(fullPath);
      }
    } catch (err) {
      console.error(`Failed to delete file key ${key}:`, err);
    }
  }
}
