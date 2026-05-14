import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { fileId, permission, expiresIn } = await req.json();

  const file = await prisma.file.findFirst({
    where: { id: fileId, userId: session.user.id },
  });

  if (!file) return NextResponse.json({ error: "File not found" }, { status: 404 });

  const expiresAt = expiresIn
    ? new Date(Date.now() + expiresIn * 1000)
    : null;

  const share = await prisma.sharedFile.create({
    data: {
      fileId,
      sharedById: session.user.id,
      permission: permission || "view",
      expiresAt,
    },
  });

  const shareUrl = `${process.env.NEXTAUTH_URL}/share/${share.shareToken}`;
  return NextResponse.json({ share, shareUrl });
}
