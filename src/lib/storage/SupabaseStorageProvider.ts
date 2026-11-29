import path from "path";
import crypto from "crypto";
import { IStorageService, UploadOptions, UploadResult } from "./types";

/**
 * Supabase Storage implementation using the native REST API (zero extra SDK dependencies).
 * Activated when `STORAGE_PROVIDER=supabase`.
 *
 * Required env vars:
 * - SUPABASE_URL (e.g. https://xyzproject.supabase.co)
 * - SUPABASE_SECRET_KEY (new `sb_secret_...` key) or SUPABASE_SERVICE_ROLE_KEY (legacy JWT)
 * Optional env vars:
 * - SUPABASE_PUBLIC_BUCKET (defaults to "public-uploads")
 * - SUPABASE_PRIVATE_BUCKET (defaults to "private-uploads")
 */
export class SupabaseStorageProvider implements IStorageService {
  private supabaseUrl: string;
  private secretKey: string;
  private publicBucket: string;
  private privateBucket: string;

  constructor() {
    this.supabaseUrl = (process.env.SUPABASE_URL || "").replace(/\/$/, "");
    this.secretKey =
      process.env.SUPABASE_SECRET_KEY ||
      process.env.SUPABASE_SERVICE_ROLE_KEY ||
      "";
    this.publicBucket = process.env.SUPABASE_PUBLIC_BUCKET || "public-uploads";
    this.privateBucket = process.env.SUPABASE_PRIVATE_BUCKET || "private-uploads";

    if (!this.supabaseUrl || !this.secretKey) {
      throw new Error(
        "SUPABASE_URL and SUPABASE_SECRET_KEY (or SUPABASE_SERVICE_ROLE_KEY) are required when STORAGE_PROVIDER=supabase."
      );
    }
  }

  /**
   * Builds auth headers compatible with both new `sb_secret_...` keys
   * (authenticated via `apikey` header only) and legacy JWT `service_role` keys.
   */
  private getAuthHeaders(extra?: Record<string, string>): Record<string, string> {
    const headers: Record<string, string> = {
      apikey: this.secretKey,
      ...extra,
    };
    if (!this.secretKey.startsWith("sb_secret_")) {
      headers.Authorization = `Bearer ${this.secretKey}`;
    }
    return headers;
  }

  private sanitizeFilename(originalFilename: string): string {
    const ext = path.extname(originalFilename).toLowerCase() || ".png";
    const base = path
      .basename(originalFilename, ext)
      .replace(/[^a-zA-Z0-9_-]/g, "-")
      .slice(0, 40);
    const uniqueId = crypto.randomBytes(6).toString("hex");
    return `${base}-${Date.now()}-${uniqueId}${ext}`;
  }

  async uploadFile(
    fileBuffer: Buffer,
    originalFilename: string,
    options?: UploadOptions
  ): Promise<UploadResult> {
    const folder = options?.folder || "general";
    const isPrivate = options?.isPrivate ?? false;
    const filename = this.sanitizeFilename(originalFilename);
    const bucket = isPrivate ? this.privateBucket : this.publicBucket;
    const objectPath = `${folder}/${filename}`;
    const key = `${isPrivate ? "private" : "public"}/${objectPath}`;
    const contentType = options?.mimeType || "application/octet-stream";

    const uploadUrl = `${this.supabaseUrl}/storage/v1/object/${bucket}/${objectPath}`;
    const res = await fetch(uploadUrl, {
      method: "POST",
      headers: this.getAuthHeaders({
        "Content-Type": contentType,
        "x-upsert": "true",
      }),
      body: new Uint8Array(fileBuffer),
    });

    if (!res.ok) {
      const errText = await res.text();
      throw new Error(`Supabase upload failed (${res.status}): ${errText}`);
    }

    const url = this.getFileUrl(key, isPrivate);
    return { key, url, filename };
  }

  getFileUrl(key: string, isPrivate?: boolean): string {
    const cleanKey = key.replace(/^(public|private)\//, "");
    if (isPrivate || key.startsWith("private/")) {
      return `/api/files/private?key=${encodeURIComponent(key)}`;
    }
    return `${this.supabaseUrl}/storage/v1/object/public/${this.publicBucket}/${cleanKey}`;
  }

  getPrivateFilePath(key: string): string {
    // Not a local filesystem path in Supabase mode; use getPrivateFileBuffer instead.
    return key;
  }

  async getPrivateFileBuffer(
    key: string
  ): Promise<{ buffer: Buffer; contentType: string } | null> {
    const cleanKey = key.replace(/^private\//, "");
    const downloadUrl = `${this.supabaseUrl}/storage/v1/object/authenticated/${this.privateBucket}/${cleanKey}`;
    const res = await fetch(downloadUrl, {
      headers: this.getAuthHeaders(),
    });

    if (!res.ok) {
      return null;
    }

    const arrayBuffer = await res.arrayBuffer();
    const contentType =
      res.headers.get("content-type") || "application/octet-stream";
    return {
      buffer: Buffer.from(arrayBuffer),
      contentType,
    };
  }

  async deleteFile(key: string, isPrivate?: boolean): Promise<void> {
    const privateMode = isPrivate ?? key.startsWith("private/");
    const bucket = privateMode ? this.privateBucket : this.publicBucket;
    const cleanKey = key.replace(/^(public|private)\//, "");

    const deleteUrl = `${this.supabaseUrl}/storage/v1/object/${bucket}/${cleanKey}`;
    await fetch(deleteUrl, {
      method: "DELETE",
      headers: this.getAuthHeaders(),
    });
  }
}
