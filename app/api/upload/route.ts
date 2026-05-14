import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { getPresignedUploadUrl } from "@/lib/s3";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { fileName, fileType, fileSize, folderId } = await req.json();

  if (!fileName || !fileType) {
    return NextResponse.json({ error: "fileName and fileType required" }, { status: 400 });
  }

  const maxSize = 100 * 1024 * 1024; // 100MB
  if (fileSize > maxSize) {
    return NextResponse.json({ error: "File too large (max 100MB)" }, { status: 413 });
  }

  const { url, key } = await getPresignedUploadUrl(fileName, fileType, session.user.id);
  const ext = fileName.split(".").pop()?.toLowerCase() || "bin";

  const file = await prisma.file.create({
    data: {
      name: fileName,
      originalName: fileName,
      type: ext,
      mimeType: fileType,
      size: fileSize,
      url: `https://${process.env.S3_BUCKET_NAME}.s3.${process.env.AWS_REGION}.amazonaws.com/${key}`,
      key,
      userId: session.user.id,
      folderId: folderId || null,
    },
  });

  return NextResponse.json({ uploadUrl: url, file });
}
