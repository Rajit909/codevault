import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const files = await prisma.file.findMany({
    where: { userId: session.user.id, trashed: false },
    select: { size: true, type: true },
  });

  const totalUsed = files.reduce((acc: number, f: { size: number }) => acc + f.size, 0);
  const limit = 10 * 1024 * 1024 * 1024; // 10 GB

  const byType: Record<string, number> = {};
  files.forEach((f: { type: string; size: number }) => {
    byType[f.type] = (byType[f.type] || 0) + f.size;
  });

  return NextResponse.json({
    used: totalUsed,
    limit,
    percentage: ((totalUsed / limit) * 100).toFixed(2),
    byType,
    fileCount: files.length,
  });
}
