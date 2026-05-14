import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET(req: Request) {
  const session = await auth();
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { searchParams } = new URL(req.url);
  const parentId = searchParams.get("parentId");

  const folders = await prisma.folder.findMany({
    where: {
      userId: session.user.id,
      parentId: parentId || null,
    },
    include: { _count: { select: { files: true, children: true } } },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json({ folders });
}

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { name, color, parentId } = await req.json();
  if (!name) return NextResponse.json({ error: "Name required" }, { status: 400 });

  const folder = await prisma.folder.create({
    data: {
      name,
      color: color || "#6c63ff",
      userId: session.user.id,
      parentId: parentId || null,
    },
  });

  return NextResponse.json({ folder }, { status: 201 });
}
