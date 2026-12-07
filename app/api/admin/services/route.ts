import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";

export async function POST(req: Request) {
  const user = await getSession();
  if (!user || user.role !== "ADMIN") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { categoryId, name, priceMin, priceMax } = await req.json();
  if (!categoryId || !name || priceMin === undefined || priceMax === undefined) {
    return NextResponse.json({ error: "All fields are required" }, { status: 400 });
  }

  const service = await prisma.service.create({
    data: {
      categoryId,
      name: String(name).trim(),
      priceMin: Number(priceMin),
      priceMax: Number(priceMax),
    },
  });

  return NextResponse.json({ service }, { status: 201 });
}