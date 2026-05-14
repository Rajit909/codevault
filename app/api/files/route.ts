import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET(req: Request) {
  const session = await auth();
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { searchParams } = new URL(req.url);
  const folderId = searchParams.get("folderId");
  const search = searchParams.get("search");
  const type = searchParams.get("type"); // starred | trashed | code | all
  const sort = searchParams.get("sort") || "createdAt";
  const order = searchParams.get("order") || "desc";

  const where: any = {
    userId: session.user.id,
    trashed: type === "trashed",
  };

  if (type === "starred") where.starred = true;
  if (folderId) where.folderId = folderId;
  else if (!type || type === "all" || type === "starred") where.folderId = null;

  if (search) where.name = { contains: search, mode: "insensitive" };

  const files = await prisma.file.findMany({
    where,
    orderBy: { [sort]: order },
    include: { tags: { include: { tag: true } }, sharedFiles: { select: { id: true } } },
  });

  return NextResponse.json({ files });
}

export async function DELETE(req: Request) {
  const session = await auth();
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { ids } = await req.json();

  await prisma.file.updateMany({
    where: { id: { in: ids }, userId: session.user.id },
    data: { trashed: true },
  });

  return NextResponse.json({ success: true });
}
