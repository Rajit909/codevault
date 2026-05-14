import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getPresignedDownloadUrl } from "@/lib/s3";

export async function GET(req: Request, { params }: { params: { token: string } }) {
  const share = await prisma.sharedFile.findUnique({
    where: { shareToken: params.token },
    include: { file: true, sharedBy: { select: { name: true, email: true } } },
  });

  if (!share) return NextResponse.json({ error: "Not found" }, { status: 404 });

  if (share.expiresAt && share.expiresAt < new Date()) {
    return NextResponse.json({ error: "Link expired" }, { status: 410 });
  }

  const downloadUrl = await getPresignedDownloadUrl(share.file.key);
  return NextResponse.json({ share, downloadUrl });
}
