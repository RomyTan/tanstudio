import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const user = await getSession();
  if (!user || user.role !== "ADMIN") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const { name, priceMin, priceMax } = await req.json();

  const service = await prisma.service.update({
    where: { id },
    data: {
      ...(name !== undefined && { name: String(name).trim() }),
      ...(priceMin !== undefined && { priceMin: Number(priceMin) }),
      ...(priceMax !== undefined && { priceMax: Number(priceMax) }),
    },
  });

  return NextResponse.json({ service });
}

export async function DELETE(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const user = await getSession();
  if (!user || user.role !== "ADMIN") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;

  const projectCount = await prisma.project.count({ where: { serviceId: id } });
  if (projectCount > 0) {
    return NextResponse.json(
      { error: "Cannot delete a service linked to existing projects." },
      { status: 400 }
    );
  }

  await prisma.service.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}