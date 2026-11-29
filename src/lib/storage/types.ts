export interface UploadOptions {
  folder?: string;
  isPrivate?: boolean;
  mimeType?: string;
}

export interface UploadResult {
  key: string;       // Storage key / identifier (e.g., 'public/covers/photo-123.jpg' or 'private/screenshots/rec-456.png')
  url: string;       // Accessible URL for browser (direct or via auth API)
  filename: string;  // Generated filename
}

export interface IStorageService {
  /**
   * Uploads a file buffer or stream to storage.
   */
  uploadFile(
    fileBuffer: Buffer,
    originalFilename: string,
    options?: UploadOptions
  ): Promise<UploadResult>;

  /**
   * Generates or returns the public URL or authenticated download URL for a file key.
   */
  getFileUrl(key: string, isPrivate?: boolean): string;

  /**
   * For private files stored locally, returns absolute filesystem path to stream securely.
   */
  getPrivateFilePath(key: string): string;

  /**
   * For remote private files (e.g. Supabase Storage), fetches the buffer securely.
   */
  getPrivateFileBuffer?(
    key: string
  ): Promise<{ buffer: Buffer; contentType: string } | null>;

  /**
   * Deletes a file by key.
   */
  deleteFile(key: string, isPrivate?: boolean): Promise<void>;
}
