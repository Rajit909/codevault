import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { deleteS3Object } from "@/lib/s3";

export async function GET(req: Request, { params }: { params: { id: string } }) {
  const session = await auth();
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const file = await prisma.file.findFirst({
    where: { id: params.id, userId: session.user.id },
    include: { tags: { include: { tag: true } }, folder: true },
  });

  if (!file) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ file });
}

export async function PATCH(req: Request, { params }: { params: { id: string } }) {
  const session = await auth();
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  const allowed = ["name", "starred", "trashed", "folderId"];
  const data: any = {};
  for (const key of allowed) {
    if (key in body) data[key] = body[key];
  }

  const file = await prisma.file.updateMany({
    where: { id: params.id, userId: session.user.id },
    data,
  });

  return NextResponse.json({ success: true });
}

export async function DELETE(req: Request, { params }: { params: { id: string } }) {
  const session = await auth();
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const file = await prisma.file.findFirst({
    where: { id: params.id, userId: session.user.id },
  });

  if (!file) return NextResponse.json({ error: "Not found" }, { status: 404 });

  try {
    await deleteS3Object(file.key);
  } catch (e) {
    console.error("S3 delete failed:", e);
  }

  await prisma.file.delete({ where: { id: params.id } });
  return NextResponse.json({ success: true });
}
