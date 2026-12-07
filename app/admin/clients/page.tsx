import { prisma } from "@/lib/prisma";
import ClientManager from "@/components/ClientManager";

export default async function AdminClientsPage() {
  const raw = await prisma.user.findMany({
    where: { role: "CLIENT" },
    select: {
      id: true,
      name: true,
      email: true,
      createdAt: true,
      _count: { select: { projects: true } },
    },
    orderBy: { createdAt: "desc" },
  });

  const clients = raw.map((c) => ({
    ...c,
    createdAt: c.createdAt.toISOString(),
  }));

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-semibold tracking-tight">Clients</h1>
        <p className="text-sm text-[#9B9B9B]">
          Create and manage client portal accounts.
        </p>
      </div>

      <ClientManager clients={clients} />
    </div>
  );
}