import { prisma } from "@/lib/prisma";
import ServiceManager from "@/components/ServiceManager";

export default async function AdminServicesPage() {
  const categories = await prisma.category.findMany({
    include: {
      services: { orderBy: { priceMin: "asc" } },
    },
    orderBy: { name: "asc" },
  });

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-semibold tracking-tight">
          Services & Pricing
        </h1>
        <p className="text-sm text-[#9B9B9B]">
          Manage service offerings and price ranges across all categories.
        </p>
      </div>

      <ServiceManager categories={categories} />
    </div>
  );
}