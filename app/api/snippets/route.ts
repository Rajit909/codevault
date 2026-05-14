import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET(req: Request) {
  const session = await auth();
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { searchParams } = new URL(req.url);
  const search = searchParams.get("search");
  const starred = searchParams.get("starred");

  const where: any = { userId: session.user.id };
  if (search) where.OR = [
    { title: { contains: search, mode: "insensitive" } },
    { content: { contains: search, mode: "insensitive" } },
  ];
  if (starred === "true") where.starred = true;

  const snippets = await prisma.snippet.findMany({
    where,
    orderBy: { updatedAt: "desc" },
  });

  return NextResponse.json({ snippets });
}

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { title, language, content } = await req.json();
  if (!content) return NextResponse.json({ error: "Content required" }, { status: 400 });

  const snippet = await prisma.snippet.create({
    data: {
      title: title || "Untitled Snippet",
      language: language || "text",
      content,
      userId: session.user.id,
    },
  });

  return NextResponse.json({ snippet }, { status: 201 });
}
