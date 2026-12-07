import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";
import { getSession } from "@/lib/auth";
import WorkspaceShell from "@/components/WorkspaceShell";

export default async function ClientLayout({ children }: { children: React.ReactNode }) {
  const user = await getSession();
  if (!user) redirect("/login");
  if (user.role !== "CLIENT") redirect("/admin");

  return <WorkspaceShell user={user}>{children}</WorkspaceShell>;
}