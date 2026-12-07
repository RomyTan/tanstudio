"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { UserPlus } from "lucide-react";

type ClientRow = {
  id: string;
  name: string;
  email: string;
  createdAt: string;
  _count: { projects: number };
};

export default function ClientManager({ clients }: { clients: ClientRow[] }) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const res = await fetch("/api/admin/clients", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
    });

    const data = await res.json();
    setLoading(false);

    if (!res.ok) {
      setError(data.error || "Failed to create client");
      return;
    }

    setName("");
    setEmail("");
    setPassword("");
    router.refresh();
  }

  return (
    <div className="flex flex-col gap-6 max-w-4xl">
      {/* Add Client Form */}
      <form
        onSubmit={handleCreate}
        className="bg-[#202020] border border-[#2F2F2F] rounded-xl p-5 flex flex-col gap-4"
      >
        <div className="flex items-center gap-2 text-sm font-semibold">
          <UserPlus size={16} className="text-[#9B9B9B]" />
          <span>Add New Client</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Client Name"
            className="bg-[#191919] border border-[#2F2F2F] rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#525252]"
          />
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="client@email.com"
            className="bg-[#191919] border border-[#2F2F2F] rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#525252]"
          />
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Temporary Password"
            className="bg-[#191919] border border-[#2F2F2F] rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#525252]"
          />
        </div>

        {error && <p className="text-xs text-red-400">{error}</p>}

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={loading}
            className="bg-[#E6E6E6] text-[#191919] font-medium text-xs px-4 py-2 rounded-lg hover:bg-white transition disabled:opacity-50 cursor-pointer"
          >
            {loading ? "Creating..." : "Create Client Account"}
          </button>
        </div>
      </form>

      {/* Client Table */}
      <div className="bg-[#202020] border border-[#2F2F2F] rounded-xl overflow-x-auto">
        <table className="w-full text-left border-collapse text-sm">
          <thead>
            <tr className="border-b border-[#2F2F2F] text-xs text-[#9B9B9B]">
              <th className="py-3 px-4 font-medium">Name</th>
              <th className="py-3 px-4 font-medium">Email</th>
              <th className="py-3 px-4 font-medium">Projects</th>
              <th className="py-3 px-4 font-medium">Joined</th>
            </tr>
          </thead>
          <tbody>
            {clients.map((c) => (
              <tr
                key={c.id}
                className="border-b border-[#2A2A2A] last:border-0"
              >
                <td className="py-3 px-4 font-medium text-[#E6E6E6]">{c.name}</td>
                <td className="py-3 px-4 text-[#9B9B9B]">{c.email}</td>
                <td className="py-3 px-4 text-[#9B9B9B]">{c._count.projects}</td>
                <td className="py-3 px-4 text-xs text-[#787878]">
                  {new Date(c.createdAt).toLocaleDateString("en-US")}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}