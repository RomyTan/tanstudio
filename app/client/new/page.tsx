import { prisma } from "@/lib/prisma";
import NewProjectForm from "@/components/NewProjectForm";

export default async function StartNewProjectPage() {
  const categories = await prisma.category.findMany({
    include: { services: true },
    orderBy: { name: "asc" },
  });

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-semibold tracking-tight">
          Start New Project
        </h1>
        <p className="text-sm text-[#9B9B9B]">
          Select a service, fill out the design brief, and submit to begin.
        </p>
      </div>

      <NewProjectForm categories={categories} />
    </div>
  );
}