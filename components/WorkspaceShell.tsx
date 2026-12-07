"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import {
  PlusCircle,
  Clock,
  CheckCircle2,
  FolderKanban,
  Layers,
  Users,
  LogOut,
  PanelLeftClose,
  PanelLeftOpen,
} from "lucide-react";
import type { SessionUser } from "@/lib/auth";

const CLIENT_NAV = [
  { label: "Start New Project", href: "/client/new", icon: PlusCircle },
  { label: "On Going Project", href: "/client", icon: Clock },
  { label: "Finished Project", href: "/client/finished", icon: CheckCircle2 },
];

const ADMIN_NAV = [
  { label: "All Projects", href: "/admin", icon: FolderKanban },
  { label: "Services & Pricing", href: "/admin/services", icon: Layers },
  { label: "Clients", href: "/admin/clients", icon: Users },
];

export default function WorkspaceShell({
  user,
  children,
}: {
  user: SessionUser;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [collapsed, setCollapsed] = useState(false);

  const navItems = user.role === "ADMIN" ? ADMIN_NAV : CLIENT_NAV;

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
    router.refresh();
  }

  return (
    <div className="min-h-screen bg-[#191919] text-[#E6E6E6] flex">
      {/* Sidebar */}
      <aside
        className={`${
          collapsed ? "w-16" : "w-64"
        } bg-[#202020] border-r border-[#2F2F2F] flex flex-col justify-between p-3 transition-all shrink-0`}
      >
        <div className="flex flex-col gap-6">
          {/* Header */}
          <div className="flex items-center justify-between px-2 py-1">
            {!collapsed && (
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded bg-[#E6E6E6] text-[#191919] font-bold text-xs flex items-center justify-center">
                  TS
                </div>
                <span className="text-sm font-semibold tracking-tight">Tan Studio</span>
              </div>
            )}
            <button
              onClick={() => setCollapsed(!collapsed)}
              className="text-[#9B9B9B] hover:text-white p-1 rounded hover:bg-[#2C2C2C] cursor-pointer"
              title="Toggle Sidebar"
            >
              {collapsed ? <PanelLeftOpen size={16} /> : <PanelLeftClose size={16} />}
            </button>
          </div>

          {/* Nav Links */}
          <nav className="flex flex-col gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-2.5 px-2.5 py-2 rounded-md text-sm transition ${
                    active
                      ? "bg-[#2C2C2C] text-white font-medium"
                      : "text-[#9B9B9B] hover:bg-[#262626] hover:text-[#E6E6E6]"
                  }`}
                >
                  <Icon size={16} className="shrink-0" />
                  {!collapsed && <span>{item.label}</span>}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Footer User & Logout */}
        <div className="border-t border-[#2F2F2F] pt-3 flex flex-col gap-2">
          {!collapsed && (
            <div className="px-2 flex flex-col">
              <span className="text-xs font-medium truncate">{user.name}</span>
              <span className="text-xs text-[#787878] truncate">{user.role}</span>
            </div>
          )}
          <button
            onClick={handleLogout}
            className="flex items-center gap-2.5 px-2.5 py-2 rounded-md text-sm text-[#9B9B9B] hover:bg-[#262626] hover:text-red-400 transition cursor-pointer"
          >
            <LogOut size={16} className="shrink-0" />
            {!collapsed && <span>Logout</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0 p-8 overflow-y-auto">{children}</main>
    </div>
  );
}