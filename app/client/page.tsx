import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";
import ProjectWorkspace, { type ProjectItem } from "@/components/ProjectWorkspace";

export default async function ClientOngoingPage() {
  const user = await getSession();

  const raw = await prisma.project.findMany({
    where: {
      clientId: user!.id,
      status: { not: "FINISHED" },
    },
    include: {
      client: { select: { name: true, email: true } },
      service: { include: { category: true } },
      milestones: { orderBy: { order: "asc" } },
      attachments: { orderBy: { createdAt: "desc" } },
    },
    orderBy: { createdAt: "desc" },
  });

  const projects: ProjectItem[] = raw.map((p) => ({
    ...p,
    startDate: p.startDate.toISOString(),
    dueDate: p.dueDate.toISOString(),
    brief: p.brief as ProjectItem["brief"],
  }));

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-semibold tracking-tight">
          On Going Projects
        </h1>
        <p className="text-sm text-[#9B9B9B]">
          Click any project row to view brief, progress milestones, and files.
        </p>
      </div>

      <ProjectWorkspace projects={projects} />
    </div>
  );
}