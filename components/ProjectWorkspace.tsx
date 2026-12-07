"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  X,
  CheckCircle2,
  Circle,
  ExternalLink,
  Upload,
  FileText,
  Calendar,
  CreditCard,
} from "lucide-react";

export type ProjectItem = {
  id: string;
  title: string;
  status: "PENDING_PAYMENT" | "ON_GOING" | "REVIEW" | "FINISHED";
  progress: number;
  startDate: string;
  dueDate: string;
  agreedPrice: number | null;
  paymentStatus: "PENDING" | "VERIFIED";
  paymentProofUrl: string | null;
  brief: {
    brandName?: string;
    description?: string;
    targetAudience?: string;
    styles?: string[];
    colors?: string;
    notes?: string;
  };
  client: { name: string; email: string };
  service: { name: string; category: { name: string } };
  milestones: {
    id: string;
    title: string;
    percentage: number;
    isCompleted: boolean;
    order: number;
  }[];
  attachments: {
    id: string;
    name: string;
    url: string;
    type: "REFERENCE" | "PREVIEW" | "FINAL";
  }[];
};

const STATUS_BADGE: Record<ProjectItem["status"], string> = {
  PENDING_PAYMENT: "bg-amber-500/15 text-amber-300 border-amber-500/30",
  ON_GOING: "bg-blue-500/15 text-blue-300 border-blue-500/30",
  REVIEW: "bg-purple-500/15 text-purple-300 border-purple-500/30",
  FINISHED: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
};

const STATUS_LABEL: Record<ProjectItem["status"], string> = {
  PENDING_PAYMENT: "Pending Payment",
  ON_GOING: "On Going",
  REVIEW: "In Review",
  FINISHED: "Finished",
};

export default function ProjectWorkspace({
  projects,
  isAdmin = false,
}: {
  projects: ProjectItem[];
  isAdmin?: boolean;
}) {
  const router = useRouter();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const activeProject = projects.find((p) => p.id === selectedId) || null;

  async function patchProject(projectId: string, payload: Record<string, unknown>) {
    setBusy(true);
    await fetch(`/api/projects/${projectId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    setBusy(false);
    router.refresh();
  }

  async function handleAdminUpload(
    e: React.ChangeEvent<HTMLInputElement>,
    type: "PREVIEW" | "FINAL"
  ) {
    const file = e.target.files?.[0];
    if (!file || !activeProject) return;
    setBusy(true);

    const formData = new FormData();
    formData.append("file", file);
    const upRes = await fetch("/api/upload", { method: "POST", body: formData });
    if (upRes.ok) {
      const uploaded = await upRes.json();
      await patchProject(activeProject.id, {
        newAttachment: { name: uploaded.name, url: uploaded.url, type },
      });
    }
    setBusy(false);
  }

  if (projects.length === 0) {
    return (
      <div className="bg-[#202020] border border-[#2F2F2F] rounded-xl p-10 text-center text-sm text-[#9B9B9B]">
        No projects found in this view.
      </div>
    );
  }

  return (
    <div className="relative">
      {/* Notion-Style Table */}
      <div className="bg-[#202020] border border-[#2F2F2F] rounded-xl overflow-x-auto">
        <table className="w-full text-left border-collapse text-sm">
          <thead>
            <tr className="border-b border-[#2F2F2F] text-xs text-[#9B9B9B]">
              <th className="py-3 px-4 font-medium">Project Name</th>
              {isAdmin && <th className="py-3 px-4 font-medium">Client</th>}
              <th className="py-3 px-4 font-medium">Category & Service</th>
              <th className="py-3 px-4 font-medium">Status</th>
              <th className="py-3 px-4 font-medium">Progress</th>
              <th className="py-3 px-4 font-medium">Due Date</th>
              <th className="py-3 px-4 font-medium">Payment</th>
            </tr>
          </thead>
          <tbody>
            {projects.map((p) => (
              <tr
                key={p.id}
                onClick={() => setSelectedId(p.id)}
                className="border-b border-[#2A2A2A] last:border-0 hover:bg-[#262626] transition cursor-pointer"
              >
                <td className="py-3.5 px-4 font-medium text-[#E6E6E6]">
                  {p.title}
                </td>
                {isAdmin && (
                  <td className="py-3.5 px-4 text-[#9B9B9B]">{p.client.name}</td>
                )}
                <td className="py-3.5 px-4">
                  <div className="flex flex-col">
                    <span className="text-[#E6E6E6]">{p.service.name}</span>
                    <span className="text-xs text-[#787878]">
                      {p.service.category.name}
                    </span>
                  </div>
                </td>
                <td className="py-3.5 px-4">
                  <span
                    className={`inline-block text-xs px-2.5 py-0.5 rounded-full border ${
                      STATUS_BADGE[p.status]
                    }`}
                  >
                    {STATUS_LABEL[p.status]}
                  </span>
                </td>
                <td className="py-3.5 px-4">
                  <div className="flex items-center gap-2.5 min-w-28">
                    <div className="flex-1 h-1.5 bg-[#2F2F2F] rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#E6E6E6] transition-all"
                        style={{ width: `${p.progress}%` }}
                      />
                    </div>
                    <span className="text-xs text-[#9B9B9B] w-8 text-right">
                      {p.progress}%
                    </span>
                  </div>
                </td>
                <td className="py-3.5 px-4 text-xs text-[#9B9B9B]">
                  {new Date(p.dueDate).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
                </td>
                <td className="py-3.5 px-4">
                  <span
                    className={`text-xs ${
                      p.paymentStatus === "VERIFIED"
                        ? "text-emerald-400"
                        : "text-amber-400"
                    }`}
                  >
                    {p.paymentStatus === "VERIFIED" ? "Verified" : "Pending"}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Notion Side-Peek Drawer */}
      {activeProject && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/50">
          <div className="w-full max-w-xl bg-[#1E1E1E] border-l border-[#2F2F2F] h-full overflow-y-auto p-6 flex flex-col gap-6">
            {/* Drawer Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[#2F2F2F] pb-4">
              <div className="flex flex-col gap-1">
                <span className="text-xs text-[#9B9B9B]">
                  {activeProject.service.category.name} / {activeProject.service.name}
                </span>
                <h2 className="text-xl font-semibold text-white">
                  {activeProject.title}
                </h2>
              </div>
              <button
                onClick={() => setSelectedId(null)}
                className="p-1.5 rounded hover:bg-[#2C2C2C] text-[#9B9B9B] hover:text-white cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            {/* Properties Grid (Notion-style) */}
            <div className="grid grid-cols-2 gap-3 text-xs bg-[#242424] border border-[#2F2F2F] rounded-lg p-4">
              <div className="flex flex-col gap-1">
                <span className="text-[#787878]">Status</span>
                {isAdmin ? (
                  <select
                    disabled={busy}
                    value={activeProject.status}
                    onChange={(e) =>
                      patchProject(activeProject.id, { status: e.target.value })
                    }
                    className="bg-[#191919] border border-[#3A3A3A] rounded px-2 py-1 text-[#E6E6E6]"
                  >
                    <option value="PENDING_PAYMENT">Pending Payment</option>
                    <option value="ON_GOING">On Going</option>
                    <option value="REVIEW">In Review</option>
                    <option value="FINISHED">Finished</option>
                  </select>
                ) : (
                  <span className="text-[#E6E6E6] font-medium">
                    {STATUS_LABEL[activeProject.status]}
                  </span>
                )}
              </div>

              <div className="flex flex-col gap-1">
                <span className="text-[#787878]">Payment Status</span>
                {isAdmin ? (
                  <select
                    disabled={busy}
                    value={activeProject.paymentStatus}
                    onChange={(e) =>
                      patchProject(activeProject.id, {
                        paymentStatus: e.target.value,
                      })
                    }
                    className="bg-[#191919] border border-[#3A3A3A] rounded px-2 py-1 text-[#E6E6E6]"
                  >
                    <option value="PENDING">Pending</option>
                    <option value="VERIFIED">Verified</option>
                  </select>
                ) : (
                  <span
                    className={
                      activeProject.paymentStatus === "VERIFIED"
                        ? "text-emerald-400 font-medium"
                        : "text-amber-400 font-medium"
                    }
                  >
                    {activeProject.paymentStatus === "VERIFIED"
                      ? "Verified"
                      : "Pending Verification"}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-1.5 text-[#9B9B9B]">
                <Calendar size={13} />
                <span>
                  Due:{" "}
                  {new Date(activeProject.dueDate).toLocaleDateString("en-US")}
                </span>
              </div>

              <div className="flex items-center gap-1.5 text-[#9B9B9B]">
                <CreditCard size={13} />
                <span>
                  Budget:{" "}
                  {activeProject.agreedPrice
                    ? `$${activeProject.agreedPrice.toLocaleString()}`
                    : "TBD"}
                </span>
              </div>

              {activeProject.paymentProofUrl && (
                <a
                  href={activeProject.paymentProofUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="col-span-2 flex items-center gap-1.5 text-blue-400 hover:underline"
                >
                  <ExternalLink size={13} />
                  <span>View Payment Receipt</span>
                </a>
              )}
            </div>

            {/* Progress & Milestones */}
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold">Project Progress</h3>
                <span className="text-xs font-medium text-[#E6E6E6]">
                  {activeProject.progress}%
                </span>
              </div>
              <div className="h-2 bg-[#2F2F2F] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#E6E6E6] transition-all"
                  style={{ width: `${activeProject.progress}%` }}
                />
              </div>

              <div className="flex flex-col gap-1.5">
                {activeProject.milestones.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    disabled={!isAdmin || busy}
                    onClick={() =>
                      patchProject(activeProject.id, { toggleMilestoneId: m.id })
                    }
                    className={`flex items-center justify-between p-2.5 rounded-lg border text-xs transition ${
                      m.isCompleted
                        ? "bg-[#262626] border-[#3A3A3A] text-white"
                        : "bg-[#202020] border-[#2A2A2A] text-[#9B9B9B]"
                    } ${isAdmin ? "cursor-pointer hover:border-[#525252]" : "cursor-default"}`}
                  >
                    <div className="flex items-center gap-2">
                      {m.isCompleted ? (
                        <CheckCircle2 size={15} className="text-emerald-400" />
                      ) : (
                        <Circle size={15} className="text-[#525252]" />
                      )}
                      <span>{m.title}</span>
                    </div>
                    <span className="text-[#787878]">{m.percentage}%</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Design Brief */}
            <div className="flex flex-col gap-2 border-t border-[#2F2F2F] pt-4">
              <h3 className="text-sm font-semibold">Design Brief</h3>
              <div className="flex flex-col gap-2 text-xs text-[#CCCCCC] bg-[#242424] border border-[#2F2F2F] rounded-lg p-4">
                <div>
                  <span className="text-[#787878]">Brand: </span>
                  {activeProject.brief?.brandName || "-"}
                </div>
                <div>
                  <span className="text-[#787878]">Target Audience: </span>
                  {activeProject.brief?.targetAudience || "-"}
                </div>
                <div>
                  <span className="text-[#787878]">Description: </span>
                  <p className="text-[#E6E6E6] leading-relaxed">
                    {activeProject.brief?.description || "-"}
                  </p>
                </div>
                {activeProject.brief?.styles?.length ? (
                  <div className="flex flex-wrap gap-1.5">
                    {activeProject.brief.styles.map((s) => (
                      <span
                        key={s}
                        className="px-2 py-0.5 rounded bg-[#2F2F2F] text-[#E6E6E6]"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                ) : null}
                <div>
                  <span className="text-[#787878]">Colors: </span>
                  {activeProject.brief?.colors || "-"}
                </div>
                <div>
                  <span className="text-[#787878]">Notes: </span>
                  {activeProject.brief?.notes || "-"}
                </div>
              </div>
            </div>

            {/* Files & Deliverables */}
            <div className="flex flex-col gap-3 border-t border-[#2F2F2F] pt-4 pb-6">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold">Files & Deliverables</h3>
                {isAdmin && (
                  <div className="flex gap-2">
                    <label className="flex items-center gap-1.5 text-xs bg-[#2C2C2C] hover:bg-[#383838] px-2.5 py-1.5 rounded cursor-pointer">
                      <Upload size={13} />
                      <span>+ Preview</span>
                      <input
                        type="file"
                        onChange={(e) => handleAdminUpload(e, "PREVIEW")}
                        className="hidden"
                      />
                    </label>
                    <label className="flex items-center gap-1.5 text-xs bg-[#E6E6E6] text-[#191919] hover:bg-white font-medium px-2.5 py-1.5 rounded cursor-pointer">
                      <Upload size={13} />
                      <span>+ Final File</span>
                      <input
                        type="file"
                        onChange={(e) => handleAdminUpload(e, "FINAL")}
                        className="hidden"
                      />
                    </label>
                  </div>
                )}
              </div>

              {activeProject.attachments.length === 0 ? (
                <p className="text-xs text-[#787878]">No files uploaded yet.</p>
              ) : (
                <div className="flex flex-col gap-1.5">
                  {activeProject.attachments.map((file) => (
                    <a
                      key={file.id}
                      href={file.url}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-between p-2.5 rounded-lg bg-[#242424] border border-[#2F2F2F] hover:border-[#525252] text-xs transition"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <FileText size={14} className="text-[#9B9B9B] shrink-0" />
                        <span className="truncate text-[#E6E6E6]">{file.name}</span>
                      </div>
                      <span className="text-[11px] px-2 py-0.5 rounded bg-[#2F2F2F] text-[#9B9B9B] shrink-0">
                        {file.type}
                      </span>
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}