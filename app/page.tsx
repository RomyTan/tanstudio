import Link from "next/link";
import { ScrollSequenceCanvas } from "@/components/ScrollSequenceCanvas";

export default function HomePage() {
  return (
    <div className="relative min-h-screen bg-[#191919] text-[#E6E6E6]">
      <ScrollSequenceCanvas />

      {/* Top Nav */}
      <header className="fixed top-0 inset-x-0 z-20 p-6 md:px-8">
        <div className="max-w-5xl w-full mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#E6E6E6] text-[#191919] font-bold text-sm flex items-center justify-center">
              TS
            </div>
            <span className="font-semibold tracking-tight">Tan Studio</span>
          </div>

          <Link
            href="/login"
            className="text-sm bg-[#262626]/90 backdrop-blur border border-[#3A3A3A] hover:border-[#525252] px-4 py-2 rounded-lg transition"
          >
            Client Login
          </Link>
        </div>
      </header>

      {/* Scroll Sections */}
      <main className="relative z-10">
        {/* Section 1: frames 0..175 */}
        <section
          id="section-1"
          className="h-[260vh] flex items-start justify-center px-6 pt-32"
        >
          <div className="sticky top-28 max-w-3xl w-full mx-auto text-center flex flex-col items-center gap-6">
            <span className="text-xs uppercase tracking-widest text-[#9B9B9B] bg-[#202020]/90 border border-[#2F2F2F] px-3 py-1 rounded-full">
              Design & Web Services
            </span>
            <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-white leading-tight">
              Brand Identity, Packaging, Illustration & Web Development.
            </h1>
            <p className="text-sm md:text-base text-[#9B9B9B] max-w-xl">
              Manage your design briefs, track real-time milestones, and access all
              final deliverables in one workspace.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <Link
                href="/login"
                className="bg-[#E6E6E6] text-[#191919] font-medium text-sm px-6 py-2.5 rounded-lg hover:bg-white transition"
              >
                Get a Design
              </Link>
            </div>
          </div>
        </section>

        {/* Section 2: frames 176..215 */}
        <section
          id="section-2"
          className="h-[110vh] flex items-start justify-center px-6 pt-28"
        >
          <div className="sticky top-28 max-w-2xl w-full mx-auto text-center">
            <h2 className="text-2xl md:text-4xl font-semibold text-white">
              Section 2
            </h2>
          </div>
        </section>

        {/* Section 3: frames 216..285 */}
        <section
          id="section-3"
          className="h-[160vh] flex items-start justify-center px-6 pt-28"
        >
          <div className="sticky top-28 max-w-2xl w-full mx-auto text-center">
            <h2 className="text-2xl md:text-4xl font-semibold text-white">
              Section 3
            </h2>
          </div>
        </section>

        {/* Section 4: frames 286..359 */}
        <section
          id="section-4"
          className="h-[170vh] flex items-start justify-center px-6 pt-28"
        >
          <div className="sticky top-28 max-w-2xl w-full mx-auto text-center">
            <h2 className="text-2xl md:text-4xl font-semibold text-white">
              Section 4
            </h2>
          </div>
        </section>

        {/* Section 5: Fullscreen abu gelap naik dari bawah menutup background */}
        <section
          id="section-5"
          className="relative min-h-screen overflow-hidden flex flex-col justify-between"
        >
          <div
            id="section-5-curtain"
            className="min-h-screen w-full bg-[#242424] border-t border-[#363636] flex flex-col justify-between px-6 pt-28 pb-8"
          >
            <div className="max-w-4xl w-full mx-auto text-center my-auto py-16">
              <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-white">
                Section 5
              </h2>
            </div>

            <footer className="max-w-5xl w-full mx-auto text-center text-xs text-[#7A7A7A]">
              © {new Date().getFullYear()} Tan Studio. All rights reserved.
            </footer>
          </div>
        </section>
      </main>
    </div>
  );
}