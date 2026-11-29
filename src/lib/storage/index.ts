import { IStorageService } from "./types";
import { LocalStorageProvider } from "./LocalStorageProvider";
import { S3StorageProvider } from "./S3StorageProvider";
import { SupabaseStorageProvider } from "./SupabaseStorageProvider";

let storageInstance: IStorageService;

export function getStorageService(): IStorageService {
  if (!storageInstance) {
    const provider = process.env.STORAGE_PROVIDER || "local";
    if (provider === "supabase") {
      storageInstance = new SupabaseStorageProvider();
    } else if (provider === "s3") {
      storageInstance = new S3StorageProvider();
    } else {
      storageInstance = new LocalStorageProvider();
    }
  }
  return storageInstance;
}

export const storageService = getStorageService();
export * from "./types";
