"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Upload, Check, X, CreditCard, Calendar } from "lucide-react";

type Service = {
  id: string;
  name: string;
  priceMin: number;
  priceMax: number;
};

type Category = {
  id: string;
  name: string;
  slug: string;
  services: Service[];
};

const STYLE_TAGS = [
  "Modern",
  "Minimalist",
  "Luxury",
  "Classic",
  "Playful",
  "Bold",
  "Vintage",
  "Corporate",
];

export default function NewProjectForm({
  categories,
}: {
  categories: Category[];
}) {
  const router = useRouter();
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>(
    categories[0]?.id || ""
  );
  const [selectedServiceId, setSelectedServiceId] = useState<string>(
    categories[0]?.services[0]?.id || ""
  );

  const [title, setTitle] = useState("");
  const [startDate, setStartDate] = useState(
    new Date().toISOString().split("T")[0]
  );
  const [dueDate, setDueDate] = useState("");
  const [agreedPrice, setAgreedPrice] = useState("");

  // Design Brief fields
  const [brandName, setBrandName] = useState("");
  const [description, setDescription] = useState("");
  const [targetAudience, setTargetAudience] = useState("");
  const [styles, setStyles] = useState<string[]>([]);
  const [colors, setColors] = useState("");
  const [notes, setNotes] = useState("");

  // Uploads
  const [references, setReferences] = useState<{ name: string; url: string }[]>(
    []
  );
  const [paymentProofUrl, setPaymentProofUrl] = useState("");
  const [uploadingRef, setUploadingRef] = useState(false);
  const [uploadingProof, setUploadingProof] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const currentCategory = categories.find((c) => c.id === selectedCategoryId);
  const currentService = currentCategory?.services.find(
    (s) => s.id === selectedServiceId
  );

  function handleCategoryChange(catId: string) {
    setSelectedCategoryId(catId);
    const cat = categories.find((c) => c.id === catId);
    setSelectedServiceId(cat?.services[0]?.id || "");
  }

  function toggleStyle(tag: string) {
    setStyles((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  }

  async function uploadFile(file: File) {
    const formData = new FormData();
    formData.append("file", file);
    const res = await fetch("/api/upload", { method: "POST", body: formData });
    if (!res.ok) throw new Error("Upload failed");
    return res.json() as Promise<{ url: string; name: string }>;
  }

  async function handleReferenceUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const files = e.target.files;
    if (!files?.length) return;
    setUploadingRef(true);
    try {
      for (const file of Array.from(files)) {
        const uploaded = await uploadFile(file);
        setReferences((prev) => [...prev, uploaded]);
      }
    } catch {
      setError("Failed to upload reference file.");
    } finally {
      setUploadingRef(false);
    }
  }

  async function handleProofUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingProof(true);
    try {
      const uploaded = await uploadFile(file);
      setPaymentProofUrl(uploaded.url);
    } catch {
      setError("Failed to upload payment proof.");
    } finally {
      setUploadingProof(false);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedServiceId || !dueDate) {
      setError("Please select a service and due date.");
      return;
    }

    setError("");
    setSubmitting(true);

    const res = await fetch("/api/projects", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title,
        serviceId: selectedServiceId,
        startDate,
        dueDate,
        agreedPrice: agreedPrice || currentService?.priceMin,
        paymentProofUrl,
        brief: {
          brandName,
          description,
          targetAudience,
          styles,
          colors,
          notes,
        },
        references,
      }),
    });

    setSubmitting(false);

    if (!res.ok) {
      const data = await res.json();
      setError(data.error || "Failed to create project.");
      return;
    }

    router.push("/client");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-4xl flex flex-col gap-8 pb-12">
      {/* 1. Category & Service */}
      <section className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <h2 className="text-base font-semibold">1. Category & Service</h2>
          <p className="text-xs text-[#9B9B9B]">
            Choose a category and specific service for your project.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-2.5">
          {categories.map((cat) => {
            const active = cat.id === selectedCategoryId;
            return (
              <button
                type="button"
                key={cat.id}
                onClick={() => handleCategoryChange(cat.id)}
                className={`text-left p-3.5 rounded-lg border text-sm transition cursor-pointer ${
                  active
                    ? "bg-[#E6E6E6] border-[#E6E6E6] text-[#191919] font-medium"
                    : "bg-[#202020] border-[#2F2F2F] text-[#9B9B9B] hover:border-[#404040]"
                }`}
              >
                {cat.name}
              </button>
            );
          })}
        </div>

        <div className="border-t border-[#2F2F2F] pt-4 flex flex-col gap-3">
          <h3 className="text-sm font-medium text-[#E6E6E6]">Sub-Categories</h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            {currentCategory?.services.map((srv) => {
              const active = srv.id === selectedServiceId;
              return (
                <button
                  type="button"
                  key={srv.id}
                  onClick={() => setSelectedServiceId(srv.id)}
                  className={`flex items-center justify-between p-3.5 rounded-lg border text-sm transition cursor-pointer ${
                    active
                      ? "bg-[#E6E6E6] border-[#E6E6E6] text-[#191919]"
                      : "bg-[#202020] border-[#2F2F2F] text-[#9B9B9B] hover:border-[#404040]"
                  }`}
                >
                  <span className="font-medium">{srv.name}</span>
                  <span
                    className={`text-xs ${
                      active ? "text-[#525252]" : "text-[#9B9B9B]"
                    }`}
                  >
                    ${srv.priceMin.toLocaleString()} – ${srv.priceMax.toLocaleString()}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. Project Details & Timeline */}
      <section className="flex flex-col gap-4 border-t border-[#2F2F2F] pt-6">
        <div className="flex items-center gap-2">
          <Calendar size={16} className="text-[#9B9B9B]" />
          <h2 className="text-base font-semibold">2. Project Details & Timeline</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex flex-col gap-1.5 md:col-span-2">
            <label className="text-xs text-[#9B9B9B]">Project Title *</label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., El Bacan New Packaging Design"
              className="bg-[#202020] border border-[#2F2F2F] rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#525252]"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs text-[#9B9B9B]">Starting Date *</label>
            <input
              type="date"
              required
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="bg-[#202020] border border-[#2F2F2F] rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#525252]"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs text-[#9B9B9B]">Due Date *</label>
            <input
              type="date"
              required
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="bg-[#202020] border border-[#2F2F2F] rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#525252]"
            />
          </div>
        </div>
      </section>

      {/* 3. Design Brief */}
      <section className="flex flex-col gap-4 border-t border-[#2F2F2F] pt-6">
        <div className="flex flex-col gap-1">
          <h2 className="text-base font-semibold">3. Design Brief</h2>
          <p className="text-xs text-[#9B9B9B]">
            Share your brand background, visual direction, and references.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs text-[#9B9B9B]">Brand / Company Name *</label>
            <input
              type="text"
              required
              value={brandName}
              onChange={(e) => setBrandName(e.target.value)}
              placeholder="Brand name to feature"
              className="bg-[#202020] border border-[#2F2F2F] rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#525252]"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs text-[#9B9B9B]">Target Audience</label>
            <input
              type="text"
              value={targetAudience}
              onChange={(e) => setTargetAudience(e.target.value)}
              placeholder="e.g., Cigar enthusiasts, US retail buyers"
              className="bg-[#202020] border border-[#2F2F2F] rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#525252]"
            />
          </div>

          <div className="flex flex-col gap-1.5 md:col-span-2">
            <label className="text-xs text-[#9B9B9B]">Project Description *</label>
            <textarea
              required
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe what you need, goals, and key elements..."
              className="bg-[#202020] border border-[#2F2F2F] rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#525252]"
            />
          </div>

          <div className="flex flex-col gap-2 md:col-span-2">
            <label className="text-xs text-[#9B9B9B]">Style Direction</label>
            <div className="flex flex-wrap gap-2">
              {STYLE_TAGS.map((tag) => {
                const active = styles.includes(tag);
                return (
                  <button
                    type="button"
                    key={tag}
                    onClick={() => toggleStyle(tag)}
                    className={`px-3 py-1.5 rounded-full text-xs border transition cursor-pointer ${
                      active
                        ? "bg-[#E6E6E6] text-[#191919] border-[#E6E6E6] font-medium"
                        : "bg-[#202020] text-[#9B9B9B] border-[#2F2F2F] hover:border-[#525252]"
                    }`}
                  >
                    {tag}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs text-[#9B9B9B]">Color Preferences</label>
            <input
              type="text"
              value={colors}
              onChange={(e) => setColors(e.target.value)}
              placeholder="e.g., Charcoal, Gold, Deep Red"
              className="bg-[#202020] border border-[#2F2F2F] rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#525252]"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs text-[#9B9B9B]">Deliverables & Notes</label>
            <input
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g., Print-ready PDF, AI, dimensions"
              className="bg-[#202020] border border-[#2F2F2F] rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#525252]"
            />
          </div>

          {/* Reference Upload */}
          <div className="flex flex-col gap-2 md:col-span-2">
            <label className="text-xs text-[#9B9B9B]">
              Reference Files (Images / PDF)
            </label>
            <label className="flex items-center justify-center gap-2 border border-dashed border-[#3A3A3A] bg-[#202020] hover:border-[#525252] rounded-lg p-4 text-xs text-[#9B9B9B] cursor-pointer transition">
              <Upload size={15} />
              <span>
                {uploadingRef ? "Uploading..." : "Click to upload reference files"}
              </span>
              <input
                type="file"
                multiple
                onChange={handleReferenceUpload}
                className="hidden"
              />
            </label>

            {references.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {references.map((ref, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-2 bg-[#262626] border border-[#333] px-2.5 py-1 rounded text-xs"
                  >
                    <span className="truncate max-w-48">{ref.name}</span>
                    <button
                      type="button"
                      onClick={() =>
                        setReferences((prev) => prev.filter((_, i) => i !== idx))
                      }
                      className="text-[#9B9B9B] hover:text-red-400 cursor-pointer"
                    >
                      <X size={13} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 4. Payment Section */}
      <section className="flex flex-col gap-4 border-t border-[#2F2F2F] pt-6">
        <div className="flex items-center gap-2">
          <CreditCard size={16} className="text-[#9B9B9B]" />
          <h2 className="text-base font-semibold">4. Payment Information</h2>
        </div>

        <div className="bg-[#202020] border border-[#2F2F2F] rounded-xl p-5 flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <span className="text-xs text-[#9B9B9B]">Send Payment via PayPal to:</span>
            <span className="text-base font-semibold text-white">
              romy.duid@gmail.com
            </span>
            <span className="text-xs text-[#9B9B9B]">
              Estimated range for{" "}
              <strong className="text-[#E6E6E6]">{currentService?.name}</strong>: $
              {currentService?.priceMin.toLocaleString()} – $
              {currentService?.priceMax.toLocaleString()}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs text-[#9B9B9B]">
                Budget / Agreed Amount (USD)
              </label>
              <input
                type="number"
                value={agreedPrice}
                onChange={(e) => setAgreedPrice(e.target.value)}
                placeholder={String(currentService?.priceMin || 299)}
                className="bg-[#191919] border border-[#2F2F2F] rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#525252]"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs text-[#9B9B9B]">
                Payment Proof (Optional)
              </label>
              <label className="flex items-center justify-center gap-2 bg-[#191919] border border-[#2F2F2F] hover:border-[#525252] rounded-lg px-3 py-2 text-xs text-[#9B9B9B] cursor-pointer transition">
                {paymentProofUrl ? (
                  <>
                    <Check size={14} className="text-emerald-400" />
                    <span className="text-emerald-400">Proof Uploaded</span>
                  </>
                ) : (
                  <>
                    <Upload size={14} />
                    <span>
                      {uploadingProof ? "Uploading..." : "Upload Receipt"}
                    </span>
                  </>
                )}
                <input
                  type="file"
                  accept="image/*,.pdf"
                  onChange={handleProofUpload}
                  className="hidden"
                />
              </label>
            </div>
          </div>
        </div>
      </section>

      {error && <p className="text-xs text-red-400">{error}</p>}

      <div className="flex justify-end">
        <button
          type="submit"
          disabled={submitting || uploadingRef || uploadingProof}
          className="bg-[#E6E6E6] text-[#191919] font-medium text-sm px-6 py-2.5 rounded-lg hover:bg-white transition disabled:opacity-50 cursor-pointer"
        >
          {submitting ? "Submitting Project..." : "Submit New Project"}
        </button>
      </div>
    </form>
  );
}