"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();
    setLoading(false);

    if (!res.ok) {
      setError(data.error || "Sign in failed");
      return;
    }

    router.push(data.role === "ADMIN" ? "/admin" : "/client");
    router.refresh();
  }

  return (
    <main className="min-h-screen bg-[#191919] text-[#E6E6E6] flex items-center justify-center p-6">
      <div className="w-full max-w-sm bg-[#202020] border border-[#2F2F2F] rounded-xl p-8 flex flex-col gap-6">
        <div className="flex flex-col gap-1">
          <h1 className="text-xl font-semibold tracking-tight">Tan Studio</h1>
          <p className="text-sm text-[#9B9B9B]">Design & Web Services Workspace</p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs text-[#9B9B9B]">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@company.com"
              className="bg-[#191919] border border-[#2F2F2F] rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#525252]"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs text-[#9B9B9B]">Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="bg-[#191919] border border-[#2F2F2F] rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#525252]"
            />
          </div>

          {error && <p className="text-xs text-red-400">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="bg-[#E6E6E6] text-[#191919] font-medium text-sm rounded-lg py-2 hover:bg-white transition disabled:opacity-50 cursor-pointer"
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>
      </div>
    </main>
  );
}