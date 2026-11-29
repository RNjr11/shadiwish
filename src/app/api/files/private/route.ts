import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { storageService } from "@/lib/storage";
import fs from "fs";
import path from "path";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const key = searchParams.get("key");

    if (!key) {
      return NextResponse.json({ error: "Missing file key" }, { status: 400 });
    }

    // Remote storage (e.g. Supabase)
    if (storageService.getPrivateFileBuffer) {
      const remoteFile = await storageService.getPrivateFileBuffer(key);
      if (!remoteFile) {
        return NextResponse.json({ error: "File not found" }, { status: 404 });
      }
      return new NextResponse(new Uint8Array(remoteFile.buffer), {
        headers: {
          "Content-Type": remoteFile.contentType,
          "Cache-Control": "private, max-age=3600",
        },
      });
    }

    const filePath = storageService.getPrivateFilePath(key);

    if (!fs.existsSync(filePath)) {
      return NextResponse.json({ error: "File not found" }, { status: 404 });
    }

    const ext = path.extname(filePath).toLowerCase();
    const mimeMap: Record<string, string> = {
      ".jpg": "image/jpeg",
      ".jpeg": "image/jpeg",
      ".png": "image/png",
      ".webp": "image/webp",
      ".gif": "image/gif",
      ".pdf": "application/pdf",
    };
    const contentType = mimeMap[ext] || "application/octet-stream";

    const fileStream = fs.createReadStream(filePath);
    // Convert Node ReadStream to Web ReadableStream
    const readable = new ReadableStream({
      start(controller) {
        fileStream.on("data", (chunk) => controller.enqueue(chunk));
        fileStream.on("end", () => controller.close());
        fileStream.on("error", (err) => controller.error(err));
      },
    });

    return new NextResponse(readable, {
      headers: {
        "Content-Type": contentType,
        "Cache-Control": "private, max-age=3600",
      },
    });
  } catch (error: any) {
    console.error("Private file read error:", error);
    return NextResponse.json(
      { error: error?.message || "Failed to retrieve private file" },
      { status: 500 }
    );
  }
}
