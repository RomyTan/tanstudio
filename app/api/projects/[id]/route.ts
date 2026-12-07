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
  const body = await req.json();

  // 1. Toggle Milestone & Auto-Calculate Progress %
  if (body.toggleMilestoneId) {
    const milestone = await prisma.milestone.findUnique({
      where: { id: body.toggleMilestoneId },
    });
    if (!milestone) {
      return NextResponse.json({ error: "Milestone not found" }, { status: 404 });
    }

    await prisma.milestone.update({
      where: { id: milestone.id },
      data: { isCompleted: !milestone.isCompleted },
    });

    const allMilestones = await prisma.milestone.findMany({
      where: { projectId: id },
    });

    const completed = allMilestones.filter((m) => m.isCompleted);
    const progress =
      completed.length > 0
        ? Math.max(...completed.map((m) => m.percentage))
        : 0;

    await prisma.project.update({
      where: { id },
      data: { progress },
    });

    return NextResponse.json({ progress });
  }

  // 2. Add Preview / Final Attachment
  if (body.newAttachment) {
    const { name, url, type } = body.newAttachment;
    const attachment = await prisma.attachment.create({
      data: { name, url, type, projectId: id },
    });
    return NextResponse.json({ attachment });
  }

  // 3. Update Status / Payment Status
  const updated = await prisma.project.update({
    where: { id },
    data: {
      ...(body.status && { status: body.status }),
      ...(body.paymentStatus && { paymentStatus: body.paymentStatus }),
    },
  });

  return NextResponse.json({ project: updated });
}