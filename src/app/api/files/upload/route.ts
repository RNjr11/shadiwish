import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { storageService } from "@/lib/storage";

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get("file") as File | null;
    const folder = (formData.get("folder") as string) || "general";
    const isPrivate = formData.get("isPrivate") === "true";

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    // Payment screenshots can be uploaded by guests without login (isPrivate=true).
    // Other uploads (like couple cover photo or wish photo) require login.
    if (!isPrivate) {
      const session = await getServerSession(authOptions);
      if (!session?.user?.id) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
      }
    }

    // Convert file to Buffer
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    const result = await storageService.uploadFile(buffer, file.name, {
      folder,
      isPrivate,
      mimeType: file.type,
    });

    return NextResponse.json({
      success: true,
      url: result.url,
      key: result.key,
      filename: result.filename,
    });
  } catch (error: any) {
    console.error("Upload error:", error);

    const isDiskFull = error.code === "ENOSPC" || error.message?.includes("ENOSPC");
    const friendlyMessage = isDiskFull
      ? "Disk full: Not enough free disk space on your computer to save this image. Please free up some disk space on drive C: (or configure D: drive in .env)."
      : error?.message || "File upload failed";

    return NextResponse.json(
      { error: friendlyMessage },
      { status: isDiskFull ? 507 : 500 }
    );
  }
}
