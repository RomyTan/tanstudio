"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Plus, Trash2, Check, Pencil, X } from "lucide-react";

type ServiceItem = {
  id: string;
  name: string;
  priceMin: number;
  priceMax: number;
};

type CategoryGroup = {
  id: string;
  name: string;
  services: ServiceItem[];
};

export default function ServiceManager({
  categories,
}: {
  categories: CategoryGroup[];
}) {
  const router = useRouter();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState("");
  const [editMin, setEditMin] = useState("");
  const [editMax, setEditMax] = useState("");

  const [addingCatId, setAddingCatId] = useState<string | null>(null);
  const [newName, setNewName] = useState("");
  const [newMin, setNewMin] = useState("");
  const [newMax, setNewMax] = useState("");

  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  function startEdit(srv: ServiceItem) {
    setError("");
    setEditingId(srv.id);
    setEditName(srv.name);
    setEditMin(String(srv.priceMin));
    setEditMax(String(srv.priceMax));
  }

  async function saveEdit(id: string) {
    setBusy(true);
    setError("");
    const res = await fetch(`/api/admin/services/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: editName,
        priceMin: Number(editMin),
        priceMax: Number(editMax),
      }),
    });
    setBusy(false);

    if (!res.ok) {
      const data = await res.json();
      setError(data.error || "Failed to update service.");
      return;
    }

    setEditingId(null);
    router.refresh();
  }

  async function handleAdd(categoryId: string) {
    if (!newName.trim() || !newMin || !newMax) return;
    setBusy(true);
    setError("");
    const res = await fetch("/api/admin/services", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        categoryId,
        name: newName,
        priceMin: Number(newMin),
        priceMax: Number(newMax),
      }),
    });
    setBusy(false);

    if (!res.ok) {
      const data = await res.json();
      setError(data.error || "Failed to add service.");
      return;
    }

    setAddingCatId(null);
    setNewName("");
    setNewMin("");
    setNewMax("");
    router.refresh();
  }

  async function handleDelete(id: string) {
    setBusy(true);
    setError("");
    const res = await fetch(`/api/admin/services/${id}`, {
      method: "DELETE",
    });
    setBusy(false);

    if (!res.ok) {
      const data = await res.json();
      setError(data.error || "Failed to delete service.");
      return;
    }

    router.refresh();
  }

  return (
    <div className="flex flex-col gap-6 max-w-4xl pb-12">
      {error && (
        <div className="bg-red-500/10 border border-red-500/30 text-red-400 text-xs rounded-lg px-4 py-2.5">
          {error}
        </div>
      )}

      {categories.map((cat) => (
        <div
          key={cat.id}
          className="bg-[#202020] border border-[#2F2F2F] rounded-xl overflow-hidden flex flex-col"
        >
          {/* Category Header */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-[#2F2F2F] bg-[#242424]">
            <h2 className="text-sm font-semibold text-[#E6E6E6]">{cat.name}</h2>
            <button
              type="button"
              onClick={() => {
                setAddingCatId(addingCatId === cat.id ? null : cat.id);
                setNewName("");
                setNewMin("");
                setNewMax("");
              }}
              className="flex items-center gap-1 text-xs text-[#9B9B9B] hover:text-white bg-[#2C2C2C] hover:bg-[#383838] px-2.5 py-1 rounded transition cursor-pointer"
            >
              <Plus size={13} />
              <span>Add Service</span>
            </button>
          </div>

          {/* Services List */}
          <div className="flex flex-col divide-y divide-[#2A2A2A]">
            {cat.services.map((srv) => {
              const isEditing = editingId === srv.id;

              if (isEditing) {
                return (
                  <div
                    key={srv.id}
                    className="p-3.5 flex flex-wrap items-center gap-2.5 bg-[#1C1C1C]"
                  >
                    <input
                      type="text"
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      placeholder="Service Name"
                      className="flex-1 min-w-44 bg-[#191919] border border-[#3A3A3A] rounded px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-[#525252]"
                    />
                    <input
                      type="number"
                      value={editMin}
                      onChange={(e) => setEditMin(e.target.value)}
                      placeholder="Min USD"
                      className="w-28 bg-[#191919] border border-[#3A3A3A] rounded px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-[#525252]"
                    />
                    <input
                      type="number"
                      value={editMax}
                      onChange={(e) => setEditMax(e.target.value)}
                      placeholder="Max USD"
                      className="w-28 bg-[#191919] border border-[#3A3A3A] rounded px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-[#525252]"
                    />
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() => saveEdit(srv.id)}
                      className="p-1.5 rounded bg-[#E6E6E6] text-[#191919] hover:bg-white cursor-pointer"
                      title="Save"
                    >
                      <Check size={14} />
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditingId(null)}
                      className="p-1.5 rounded bg-[#2C2C2C] text-[#9B9B9B] hover:text-white cursor-pointer"
                      title="Cancel"
                    >
                      <X size={14} />
                    </button>
                  </div>
                );
              }

              return (
                <div
                  key={srv.id}
                  className="px-4 py-3 flex items-center justify-between gap-4 hover:bg-[#252525] transition text-sm"
                >
                  <span className="text-[#E6E6E6] font-medium">{srv.name}</span>
                  <div className="flex items-center gap-4">
                    <span className="text-xs text-[#9B9B9B]">
                      ${srv.priceMin.toLocaleString()} – ${srv.priceMax.toLocaleString()}
                    </span>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => startEdit(srv)}
                        className="p-1.5 rounded text-[#9B9B9B] hover:text-white hover:bg-[#2F2F2F] cursor-pointer"
                        title="Edit"
                      >
                        <Pencil size={13} />
                      </button>
                      <button
                        type="button"
                        disabled={busy}
                        onClick={() => handleDelete(srv.id)}
                        className="p-1.5 rounded text-[#9B9B9B] hover:text-red-400 hover:bg-[#2F2F2F] cursor-pointer"
                        title="Delete"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Add New Service Row */}
            {addingCatId === cat.id && (
              <div className="p-3.5 flex flex-wrap items-center gap-2.5 bg-[#1C1C1C]">
                <input
                  type="text"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="New Service Name"
                  className="flex-1 min-w-44 bg-[#191919] border border-[#3A3A3A] rounded px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-[#525252]"
                />
                <input
                  type="number"
                  value={newMin}
                  onChange={(e) => setNewMin(e.target.value)}
                  placeholder="Min USD"
                  className="w-28 bg-[#191919] border border-[#3A3A3A] rounded px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-[#525252]"
                />
                <input
                  type="number"
                  value={newMax}
                  onChange={(e) => setNewMax(e.target.value)}
                  placeholder="Max USD"
                  className="w-28 bg-[#191919] border border-[#3A3A3A] rounded px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-[#525252]"
                />
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => handleAdd(cat.id)}
                  className="px-3 py-1.5 rounded bg-[#E6E6E6] text-[#191919] text-xs font-medium hover:bg-white cursor-pointer"
                >
                  Save
                </button>
                <button
                  type="button"
                  onClick={() => setAddingCatId(null)}
                  className="p-1.5 rounded bg-[#2C2C2C] text-[#9B9B9B] hover:text-white cursor-pointer"
                >
                  <X size={14} />
                </button>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}