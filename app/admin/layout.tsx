import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";
import { getSession } from "@/lib/auth";
import WorkspaceShell from "@/components/WorkspaceShell";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const user = await getSession();
  if (!user) redirect("/login");
  if (user.role !== "ADMIN") redirect("/client");

  return <WorkspaceShell user={user}>{children}</WorkspaceShell>;
}