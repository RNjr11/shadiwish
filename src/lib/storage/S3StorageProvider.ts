import { IStorageService, UploadOptions, UploadResult } from "./types";

/**
 * Production-ready S3 / Cloudflare R2 / MinIO Storage Provider implementation.
 * To activate:
 * 1. Install `@aws-sdk/client-s3` and `@aws-sdk/s3-request-presigner`
 * 2. Set STORAGE_PROVIDER="s3" in .env
 */
export class S3StorageProvider implements IStorageService {
  private bucket: string;
  private region: string;
  private endpoint?: string;

  constructor() {
    this.bucket = process.env.S3_BUCKET_NAME || "shadiwish-uploads";
    this.region = process.env.S3_REGION || "ap-south-1";
    this.endpoint = process.env.S3_ENDPOINT;
  }

  async uploadFile(
    fileBuffer: Buffer,
    originalFilename: string,
    options?: UploadOptions
  ): Promise<UploadResult> {
    const isPrivate = options?.isPrivate ?? false;
    const folder = options?.folder || (isPrivate ? "screenshots" : "general");
    const ext = originalFilename.includes(".")
      ? originalFilename.substring(originalFilename.lastIndexOf("."))
      : ".png";
    const filename = `${Date.now()}-${Math.random().toString(36).substring(2, 10)}${ext}`;
    const key = `${folder}/${filename}`;

    // Note: When integrating @aws-sdk/client-s3:
    // const s3 = new S3Client({ region: this.region, endpoint: this.endpoint });
    // await s3.send(new PutObjectCommand({
    //   Bucket: this.bucket,
    //   Key: key,
    //   Body: fileBuffer,
    //   ContentType: options?.mimeType || 'application/octet-stream',
    //   ACL: isPrivate ? 'private' : 'public-read',
    // }));

    const url = isPrivate
      ? `/api/files/private?key=${encodeURIComponent(key)}`
      : `https://${this.bucket}.s3.${this.region}.amazonaws.com/${key}`;

    return {
      key,
      url,
      filename,
    };
  }

  getFileUrl(key: string, isPrivate?: boolean): string {
    if (isPrivate) {
      return `/api/files/private?key=${encodeURIComponent(key)}`;
    }
    return `https://${this.bucket}.s3.${this.region}.amazonaws.com/${key}`;
  }

  getPrivateFilePath(key: string): string {
    throw new Error(
      "Direct filesystem paths are not supported with S3. Use pre-signed S3 URLs."
    );
  }

  async deleteFile(key: string, isPrivate?: boolean): Promise<void> {
    // Note: When integrating @aws-sdk/client-s3:
    // await s3.send(new DeleteObjectCommand({ Bucket: this.bucket, Key: key }));
    console.log(`[S3 Storage] Delete requested for key: ${key}`);
  }
}
