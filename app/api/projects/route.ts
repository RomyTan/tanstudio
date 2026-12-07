import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";

type DefaultMilestone = { title: string; percentage: number };

export async function POST(req: Request) {
  const user = await getSession();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const {
    title,
    serviceId,
    startDate,
    dueDate,
    agreedPrice,
    paymentProofUrl,
    brief,
    references = [],
  } = body;

  const service = await prisma.service.findUnique({
    where: { id: serviceId },
    include: { category: true },
  });

  if (!service) {
    return NextResponse.json({ error: "Service not found" }, { status: 404 });
  }

  const defaultMilestones =
    (service.category.defaultMilestones as DefaultMilestone[]) || [];

  const project = await prisma.project.create({
    data: {
      title,
      clientId: user.id,
      serviceId: service.id,
      startDate: new Date(startDate),
      dueDate: new Date(dueDate),
      agreedPrice: agreedPrice ? Number(agreedPrice) : null,
      paymentProofUrl: paymentProofUrl || null,
      brief,
      milestones: {
        create: defaultMilestones.map((m, idx) => ({
          title: m.title,
          percentage: m.percentage,
          order: idx + 1,
        })),
      },
      attachments: {
        create: references.map((ref: { name: string; url: string }) => ({
          name: ref.name,
          url: ref.url,
          type: "REFERENCE",
        })),
      },
    },
  });

  return NextResponse.json({ id: project.id }, { status: 201 });
}