"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Bebas_Neue } from "next/font/google";
import { ScrollSequenceCanvas } from "@/components/ScrollSequenceCanvas";

const condensed = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

const STUDIO_EMAIL = "hello@tanstudio.co";
const CONNECT_SCENE = 6;

const SCENES = [
  { id: "00", label: "Intro", scene: 0 },
  { id: "01", label: "Standard", scene: 1 },
  { id: "02", label: "Services", scene: 2 },
  { id: "03", label: "Offerings", scene: 3 },
  { id: "04", label: "Works", scene: 4 },
  { id: "05", label: "Process", scene: 5 },
  { id: "06", label: "Connect", scene: 6 },
] as const;

const CREED_PILLARS = [
  { code: "01", label: "Zero Templates" },
  { code: "02", label: "Design + Code" },
  { code: "03", label: "Exact Geometry" },
  { code: "04", label: "Built to Command" },
] as const;

const SERVICES = [
  {
    num: "01",
    title: "Brand Identity & Packaging",
    short: "Branding",
    desc: "Visual systems, custom typography, print-ready packaging dielines, and brand books built for shelf and digital authority.",
  },
  {
    num: "02",
    title: "3D Product Visualization",
    short: "3D Visuals",
    desc: "Precision geometric modeling, studio e-commerce packshots, lighting direction, and photorealistic launch visuals.",
  },
  {
    num: "03",
    title: "Bespoke Websites & Storefronts",
    short: "Websites",
    desc: "High-speed Next.js sites, interactive scroll narratives, and custom storefronts engineered without off-the-shelf themes.",
  },
  {
    num: "04",
    title: "Custom B2B Web Systems",
    short: "B2B Systems",
    desc: "Tailored wholesale ordering portals, role-based client catalogs, admin consoles, and accounting/inventory sync.",
  },
  {
    num: "05",
    title: "UI/UX & Motion Craft",
    short: "UI & Motion",
    desc: "Tactile interfaces, choreographed GSAP transitions, and scalable component architecture built directly for production.",
  },
] as const;

const SERVICE_CARDS = [
  {
    num: "01",
    title: "BRANDING",
    keyword: "IDENTITY",
    scope: "Brand & Packaging",
    desc: "Bespoke marks, typography, and identity systems engineered from zero templates.",
  },
  {
    num: "02",
    title: "PACKAGING",
    keyword: "PACKAGING",
    scope: "Brand & Packaging",
    desc: "Print-ready dielines, foil & emboss specs, and retail packaging built to command shelves.",
  },
  {
    num: "03",
    title: "3D VISUALS",
    keyword: "PRECISION",
    scope: "3D Visualization",
    desc: "Exact-geometry modeling, standardized studio packshots, and launch-grade renders.",
  },
  {
    num: "04",
    title: "WEB SYSTEMS",
    keyword: "PERFORMANCE",
    scope: "Custom B2B System",
    desc: "Fast Next.js storefronts, interactive scrolls, and full-stack B2B ordering portals.",
  },
  {
    num: "05",
    title: "FULL SUITE",
    keyword: "AUTHORITY",
    scope: "Website / Storefront",
    desc: "All of the above under one roof. One visual language, zero handoff friction.",
  },
] as const;

const SELECTED_WORKS = [
  {
    num: "01",
    category: "Brand · Packaging · 3D",
    title: "Artisanal Heritage Identity",
    summary:
      "Full brand system, print-ready ring & box dielines, and standardized 3D studio catalog packshots across product lines.",
    deliverable: "Identity + 3D Catalog",
    year: "2026",
  },
  {
    num: "02",
    category: "B2B Platform · Full-Stack",
    title: "Wholesale Ordering System",
    summary:
      "Custom B2B commerce app with customer-specific catalog visibility, sub-account hierarchy, and real-time admin control.",
    deliverable: "Custom Web App",
    year: "2026",
  },
  {
    num: "03",
    category: "Industrial 3D · Product",
    title: "Portable Luxury Compact",
    summary:
      "Surface modeling, bespoke material shaders, and studio-grade product visuals ready for commercial launch.",
    deliverable: "3D Product Suite",
    year: "2026",
  },
] as const;

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Scope & Direction",
    desc: "Align on commercial goals, visual territory, deliverables, and fixed milestones before a single pixel moves.",
  },
  {
    step: "02",
    title: "Craft & Prototype",
    desc: "Iterative visual exploration, exact 3D reference checks, and live interactive builds—no static guesswork.",
  },
  {
    step: "03",
    title: "Production & Workspace",
    desc: "Print-ready masters, clean deployment, and milestone tracking inside your dedicated Client Workspace.",
  },
] as const;

const INQUIRY_SCOPES = [
  "Brand & Packaging",
  "3D Visualization",
  "Website / Storefront",
  "Custom B2B System",
] as const;

function jumpToScene(index: number) {
  window.dispatchEvent(new CustomEvent("tanstudio:goto", { detail: index }));
}

function revealClass(isActive: boolean, delayClass = "") {
  return `transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${delayClass} ${
    isActive
      ? "opacity-100 translate-y-0 blur-0"
      : "opacity-0 translate-y-6 blur-[4px] pointer-events-none"
  }`;
}

export default function HomePage() {
  const [activeScene, setActiveScene] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeService, setActiveService] = useState(0);
  const [activeCard, setActiveCard] = useState(4);
  const [activeWork, setActiveWork] = useState(0);
  const [selectedScope, setSelectedScope] = useState<string>(INQUIRY_SCOPES[0]);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onSceneChange = (e: Event) => {
      const custom = e as CustomEvent<number>;
      if (typeof custom.detail === "number") {
        setActiveScene(custom.detail);
      }
    };
    window.addEventListener("tanstudio:scenechange", onSceneChange);
    return () => {
      window.removeEventListener("tanstudio:scenechange", onSceneChange);
    };
  }, []);

  const handleNav = (scene: number) => {
    setMenuOpen(false);
    jumpToScene(scene);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(STUDIO_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${STUDIO_EMAIL}`;
    }
  };

    const mailtoHref = `mailto:${STUDIO_EMAIL}?subject=${encodeURIComponent(
    "Project Inquiry — Tan Studio"
  )}`;

  return (
    <div className="relative bg-[#191919] text-[#E6E6E6] selection:bg-[#38E8FF] selection:text-[#0B1115]">
      <ScrollSequenceCanvas />

      {/* Subtle Left Readability Vignette */}
      <div
        aria-hidden="true"
        className="fixed inset-0 z-[1] pointer-events-none bg-gradient-to-r from-[#141414]/80 via-[#141414]/30 to-transparent"
      />

      {/* MINIMAL TOP HEADER */}
      <header className="fixed top-0 inset-x-0 z-40">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 md:px-10 h-16 md:h-20 flex items-center justify-between">
          <button
            type="button"
            onClick={() => handleNav(0)}
            className="text-left cursor-pointer"
          >
            <span className="text-xs sm:text-sm md:text-base font-semibold tracking-[0.06em] uppercase text-[#F2F2F2]">
              Tan Studio
            </span>
          </button>

          <div className="hidden md:flex items-center">
            <button
              type="button"
              onClick={() => handleNav(CONNECT_SCENE)}
              className="group relative overflow-hidden px-5 py-2.5 rounded-full bg-[#E6E6E6] hover:bg-[#38E8FF] text-[#0B1115] text-xs font-medium tracking-wide cursor-pointer transition-all duration-300 hover:shadow-[0_0_24px_rgba(56,232,255,0.35)] active:scale-95"
            >
              <span className="block transition-transform duration-300 group-hover:-translate-y-[170%]">
                Start a Project
              </span>
              <span
                aria-hidden="true"
                className="absolute inset-0 flex items-center justify-center translate-y-[170%] transition-transform duration-300 group-hover:translate-y-0"
              >
                Let&apos;s Talk →
              </span>
            </button>
          </div>

          <button
            type="button"
            aria-label="Toggle Menu"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="md:hidden w-9 h-9 rounded-full border border-white/15 bg-[#141414]/65 backdrop-blur-md flex flex-col items-center justify-center gap-1.5 cursor-pointer"
          >
            <span
              className={`w-4 h-[1.5px] bg-[#E6E6E6] transition-transform ${
                menuOpen ? "translate-y-[3.75px] rotate-45" : ""
              }`}
            />
            <span
              className={`w-4 h-[1.5px] bg-[#E6E6E6] transition-transform ${
                menuOpen ? "-translate-y-[3.75px] -rotate-45" : ""
              }`}
            />
          </button>
        </div>

        {/* Mobile Menu Drawer */}
        {menuOpen && (
          <div className="md:hidden mx-4 mt-1 p-5 rounded-2xl border border-white/10 bg-[#141414]/95 backdrop-blur-xl flex flex-col gap-2">
            {SCENES.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.scene)}
                className={`flex items-center justify-between py-2 border-b border-white/[0.06] text-sm text-left cursor-pointer ${
                  activeScene === item.scene
                    ? "text-[#38E8FF] font-medium"
                    : "text-[#9B9B9B]"
                }`}
              >
                <span>{item.label}</span>
                <span className="text-xs font-mono text-[#6E6E6E]">
                  {item.id}
                </span>
              </button>
            ))}
            <div className="pt-2">
              <button
                type="button"
                onClick={() => handleNav(CONNECT_SCENE)}
                className="w-full py-2.5 rounded-full bg-[#38E8FF] text-[#0B1115] text-xs font-semibold cursor-pointer"
              >
                Start a Project
              </button>
            </div>
          </div>
        )}
      </header>

      {/* RIGHT FLOATING NAVIGATION (DESKTOP) */}
      <aside
        aria-label="Section Navigation"
        className="fixed right-5 lg:right-8 top-1/2 -translate-y-1/2 z-40 hidden md:flex flex-col items-end gap-3"
      >
        {SCENES.map((item) => {
          const isCurrent = activeScene === item.scene;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNav(item.scene)}
              className="group flex items-center gap-3 py-0.5 cursor-pointer"
            >
              <span
                className={`text-[11px] font-mono uppercase tracking-[0.16em] transition-all duration-300 ${
                  isCurrent
                    ? "text-[#38E8FF] translate-x-0 opacity-100"
                    : "text-[#8E8E8E] translate-x-1 opacity-70 group-hover:opacity-100 group-hover:text-[#E6E6E6] group-hover:translate-x-0"
                }`}
              >
                {item.label}
              </span>
              <span
                className={`h-[2px] rounded-full transition-all duration-300 ${
                  isCurrent
                    ? "w-7 bg-[#38E8FF] shadow-[0_0_12px_rgba(56,232,255,0.85)]"
                    : "w-2.5 bg-white/25 group-hover:w-5 group-hover:bg-[#38E8FF]/65"
                }`}
              />
            </button>
          );
        })}
      </aside>

      {/* LANDING PAGE SECTIONS */}
      <main className="relative z-10">
        {/* SECTION 1 — INTRO / HERO (CENTERED) */}
        <section
          id="section-1"
          className="h-[100dvh] w-full flex flex-col justify-center"
        >
          <div className="mx-auto max-w-7xl w-full px-5 sm:px-6 md:px-10">
            <div className="max-w-2xl mx-auto text-center">
              <p
                className={`text-[11px] font-mono uppercase tracking-[0.22em] text-[#38E8FF]/90 mb-4 ${revealClass(
                  activeScene === 0,
                  "delay-75"
                )}`}
              >
                ( 00 / Design &amp; Web Engineering )
              </p>

              <h1
                className={`text-4xl sm:text-5xl md:text-7xl font-medium tracking-[-0.03em] leading-[1.03] text-[#F5F5F5] ${revealClass(
                  activeScene === 0,
                  "delay-150"
                )}`}
              >
                Precision built for brands that refuse{" "}
                <span className="italic font-light text-[#38E8FF]">
                  templates.
                </span>
              </h1>

              <p
                className={`mt-5 mx-auto text-xs sm:text-sm md:text-base text-[#C2C2C2] leading-relaxed max-w-lg ${revealClass(
                  activeScene === 0,
                  "delay-200"
                )}`}
              >
                Identity, packaging, photorealistic 3D visuals, and bespoke web
                systems crafted under one roof with disciplined visual restraint.
              </p>

              <div
                className={`mt-7 flex flex-wrap items-center justify-center gap-3 ${revealClass(
                  activeScene === 0,
                  "delay-300"
                )}`}
              >
                <button
                  type="button"
                  onClick={() => jumpToScene(CONNECT_SCENE)}
                  className="group relative overflow-hidden px-6 sm:px-7 py-3 sm:py-3.5 rounded-full bg-[#E6E6E6] hover:bg-[#38E8FF] text-[#0B1115] text-xs sm:text-sm font-medium tracking-wide cursor-pointer transition-all duration-300 hover:shadow-[0_0_28px_rgba(56,232,255,0.35)] active:scale-95"
                >
                  <span className="block transition-transform duration-300 group-hover:-translate-y-[170%]">
                    Start a Project
                  </span>
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 flex items-center justify-center translate-y-[170%] transition-transform duration-300 group-hover:translate-y-0"
                  >
                    Send Brief →
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => jumpToScene(2)}
                  className="px-5 sm:px-6 py-3 sm:py-3.5 rounded-full border border-white/20 bg-[#141414]/40 backdrop-blur-md text-xs sm:text-sm text-[#E6E6E6] hover:border-[#38E8FF]/60 hover:text-[#38E8FF] transition-all cursor-pointer"
                >
                  Explore Services
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2 — THE STANDARD */}
        <section
          id="section-2"
          className="h-[100dvh] w-full flex items-center pt-14 pb-20 md:py-0"
        >
          <div className="mx-auto max-w-7xl w-full px-5 sm:px-6 md:px-10 md:pr-40">
            <div className="max-w-2xl">
              <p
                className={`text-[11px] font-mono uppercase tracking-[0.22em] text-[#38E8FF]/85 mb-3.5 ${revealClass(
                  activeScene === 1,
                  "delay-75"
                )}`}
              >
                ( 01 / The Standard )
              </p>

              <h2
                className={`text-3xl sm:text-4xl md:text-5xl font-medium tracking-[-0.025em] leading-[1.06] text-[#F5F5F5] ${revealClass(
                  activeScene === 1,
                  "delay-150"
                )}`}
              >
                The web has enough safe, recycled design.
              </h2>

              <div
                className={`mt-5 sm:mt-6 space-y-4 text-sm sm:text-base md:text-[17px] text-[#C8C8C8] leading-[1.7] max-w-xl ${revealClass(
                  activeScene === 1,
                  "delay-200"
                )}`}
              >
                <p>
                  Most brands settle for look-alike templates and disconnected
                  vendors—a logo from one place, renders from another, and a
                  website patched together at the end. The result feels
                  forgettable before a customer even reads the headline.
                </p>
                <p className="text-[#A8A8A8]">
                  Tan Studio works differently. Brand identity, packaging
                  geometry, studio 3D visuals, and production web engineering
                  are crafted in a single cohesive pipeline—giving every pixel
                  a job and every touchpoint unmistakable authority.
                </p>
              </div>

              <div
                className={`mt-7 pt-5 border-t border-white/15 grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-xl ${revealClass(
                  activeScene === 1,
                  "delay-300"
                )}`}
              >
                {CREED_PILLARS.map((pillar) => (
                  <div key={pillar.code}>
                    <span className="block text-[10px] font-mono text-[#38E8FF]/80">
                      {pillar.code}
                    </span>
                    <span className="mt-0.5 block text-xs font-medium text-[#E6E6E6]">
                      {pillar.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3 — SERVICES (EDITORIAL LIST) */}
        <section
          id="section-3"
          className="h-[100dvh] w-full flex items-center pt-14 pb-20 md:py-0"
        >
          <div className="mx-auto max-w-7xl w-full px-5 sm:px-6 md:px-10 md:pr-40">
            <div className="w-full max-w-2xl">
              <p
                className={`text-[11px] font-mono uppercase tracking-[0.22em] text-[#38E8FF]/85 mb-3 ${revealClass(
                  activeScene === 2,
                  "delay-75"
                )}`}
              >
                ( 02 / Services )
              </p>

              <h2
                className={`text-3xl sm:text-4xl md:text-5xl font-medium tracking-[-0.025em] leading-[1.06] text-[#F5F5F5] mb-5 sm:mb-6 ${revealClass(
                  activeScene === 2,
                  "delay-150"
                )}`}
              >
                Crafted from first mark to final deploy.
              </h2>

              {/* Mobile Compact Tabs */}
              <div
                className={`sm:hidden ${revealClass(
                  activeScene === 2,
                  "delay-200"
                )}`}
              >
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {SERVICES.map((srv, idx) => (
                    <button
                      key={srv.num}
                      type="button"
                      onClick={() => setActiveService(idx)}
                      className={`px-3 py-1.5 rounded-full border text-xs transition-all cursor-pointer ${
                        activeService === idx
                          ? "border-[#38E8FF] bg-[#38E8FF] text-[#0B1115] font-medium"
                          : "border-white/15 bg-[#141414]/60 text-[#A3A3A3]"
                      }`}
                    >
                      <span className="font-mono text-[10px] mr-1 opacity-70">
                        {srv.num}
                      </span>
                      {srv.short}
                    </button>
                  ))}
                </div>

                <div className="pt-4 border-t border-white/15">
                  <span className="text-[11px] font-mono text-[#38E8FF]">
                    {SERVICES[activeService].num}
                  </span>
                  <h3 className="mt-1 text-lg font-medium text-[#F5F5F5]">
                    {SERVICES[activeService].title}
                  </h3>
                  <p className="mt-2 text-xs text-[#BDBDBD] leading-relaxed">
                    {SERVICES[activeService].desc}
                  </p>
                </div>
              </div>

              {/* Desktop Editorial Numbered Rows */}
              <div
                className={`hidden sm:block border-t border-white/15 divide-y divide-white/10 ${revealClass(
                  activeScene === 2,
                  "delay-200"
                )}`}
              >
                {SERVICES.map((srv) => (
                  <button
                    key={srv.num}
                    type="button"
                    onClick={() => jumpToScene(CONNECT_SCENE)}
                    className="group w-full py-3.5 flex items-baseline justify-between gap-6 text-left hover:pl-2 transition-all duration-300 cursor-pointer"
                  >
                    <div className="flex items-baseline gap-4 min-w-0">
                      <span className="text-[11px] font-mono text-[#7A7A7A] group-hover:text-[#38E8FF] transition-colors shrink-0">
                        {srv.num}
                      </span>
                      <div>
                        <h3 className="text-base font-medium text-[#F2F2F2] group-hover:text-white transition-colors">
                          {srv.title}
                        </h3>
                        <p className="mt-0.5 text-xs text-[#A8A8A8] leading-relaxed max-w-lg">
                          {srv.desc}
                        </p>
                      </div>
                    </div>
                    <span className="text-sm text-[#7A7A7A] group-hover:text-[#38E8FF] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0">
                      ↗
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 4 — ANCHOR FOR OFFERING FULLSCREEN CURTAIN */}
        <section id="section-4" className="h-[100dvh] w-full pointer-events-none" />

        {/* SECTION 4 CURTAIN — FULLSCREEN DARK OFFERINGS */}
        <div
          id="section-4-curtain"
          className={`fixed inset-0 z-30 bg-[#0E1013] border-y border-white/10 flex items-center pt-14 pb-20 md:py-0 ${
            activeScene === 3 ? "pointer-events-auto" : "pointer-events-none"
          }`}
        >
          <div className="mx-auto max-w-7xl w-full px-5 sm:px-6 md:px-10 md:pr-36">
            {/* Eyebrow */}
            <p className="offering-reveal text-[11px] font-mono uppercase tracking-[0.22em] text-[#A3A3A3] mb-2">
              ( 03 / What We Craft )
            </p>

            {/* Giant Condensed Display Headline */}
            <h2
              className={`offering-reveal ${condensed.className} text-5xl sm:text-7xl lg:text-[92px] leading-[0.9] tracking-[0.02em] uppercase text-[#F5F5F5] mb-6 md:mb-8`}
            >
              CRAFTED FOR{" "}
              <span className="text-[#38E8FF] drop-shadow-[0_0_22px_rgba(56,232,255,0.35)]">
                {SERVICE_CARDS[activeCard].keyword}
              </span>
            </h2>

            {/* Mobile: Selector Pills + Active Tall Card */}
            <div className="offering-reveal md:hidden">
              <div className="grid grid-cols-5 gap-1.5 mb-3">
                {SERVICE_CARDS.map((card, idx) => (
                  <button
                    key={card.num}
                    type="button"
                    onClick={() => setActiveCard(idx)}
                    className={`py-2 rounded-lg border text-xs font-mono transition-all cursor-pointer ${
                      activeCard === idx
                        ? "border-[#38E8FF] bg-[#38E8FF] text-[#0B1115] font-bold shadow-[0_0_18px_rgba(56,232,255,0.3)]"
                        : "border-white/15 bg-[#15181C] text-[#9B9B9B]"
                    }`}
                  >
                    {card.num}
                  </button>
                ))}
              </div>

              <div className="min-h-[260px] p-6 rounded-2xl border border-[#38E8FF] bg-[#38E8FF] text-[#0B1115] shadow-[0_0_36px_rgba(56,232,255,0.22)] flex flex-col justify-between">
                <div className="flex items-start justify-between">
                  <span className="text-xs font-mono font-semibold opacity-80">
                    {SERVICE_CARDS[activeCard].num}
                  </span>
                  <button
                    type="button"
                    onClick={() => jumpToScene(CONNECT_SCENE)}
                    className="text-xs font-mono font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-[#0B1115]/10 hover:bg-[#0B1115]/20 transition-colors cursor-pointer"
                  >
                    Inquire ↗
                  </button>
                </div>

                <div>
                  <h3
                    className={`${condensed.className} text-5xl leading-[0.92] tracking-[0.02em] uppercase`}
                  >
                    {SERVICE_CARDS[activeCard].title}
                  </h3>
                  <p className="mt-2.5 text-xs leading-relaxed font-medium text-[#0B1115]/80">
                    {SERVICE_CARDS[activeCard].desc}
                  </p>
                </div>
              </div>
            </div>

            {/* Desktop: 5 Tall Vertical Cards */}
            <div className="offering-reveal hidden md:grid md:grid-cols-5 gap-3 lg:gap-4">
              {SERVICE_CARDS.map((card, idx) => {
                const isActive = activeCard === idx;
                return (
                  <button
                    key={card.num}
                    type="button"
                    onMouseEnter={() => setActiveCard(idx)}
                    onFocus={() => setActiveCard(idx)}
                    onClick={() => jumpToScene(CONNECT_SCENE)}
                    className={`group relative h-[320px] lg:h-[370px] p-5 lg:p-6 rounded-2xl border text-left flex flex-col justify-between transition-all duration-300 cursor-pointer ${
                      isActive
                        ? "bg-[#38E8FF] border-[#38E8FF] text-[#0B1115] -translate-y-1 shadow-[0_0_40px_rgba(56,232,255,0.28)]"
                        : "bg-[#15181C] border-white/12 text-[#F5F5F5] hover:border-[#38E8FF]/60"
                    }`}
                  >
                    <div className="flex items-start justify-between w-full">
                      <span
                        className={`text-[11px] font-mono font-semibold transition-colors ${
                          isActive ? "text-[#0B1115]/80" : "text-[#38E8FF]"
                        }`}
                      >
                        {card.num}
                      </span>

                      <span
                        className={`text-base font-medium transition-all duration-300 ${
                          isActive
                            ? "text-[#0B1115] opacity-100 translate-x-0"
                            : "text-[#38E8FF] opacity-0 -translate-x-1 group-hover:opacity-100"
                        }`}
                      >
                        ↗
                      </span>
                    </div>

                    <div>
                      <h3
                        className={`${condensed.className} text-3xl lg:text-[42px] leading-[0.92] tracking-[0.02em] uppercase transition-colors ${
                          isActive ? "text-[#0B1115]" : "text-[#F5F5F5]"
                        }`}
                      >
                        {card.title}
                      </h3>
                      <p
                        className={`mt-3 text-[11px] lg:text-xs leading-relaxed transition-colors ${
                          isActive
                            ? "text-[#0B1115]/80 font-medium"
                            : "text-[#9E9E9E]"
                        }`}
                      >
                        {card.desc}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* SECTION 5 — SELECTED WORKS */}
        <section
          id="section-5"
          className="h-[100dvh] w-full flex items-center pt-14 pb-20 md:py-0"
        >
          <div className="mx-auto max-w-7xl w-full px-5 sm:px-6 md:px-10 md:pr-40">
            <div className="max-w-2xl">
              <div
                className={`flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6 ${revealClass(
                  activeScene === 4,
                  "delay-75"
                )}`}
              >
                <div>
                  <p className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#38E8FF]/85 mb-2.5">
                    ( 04 / Selected Works )
                  </p>
                  <h2 className="text-3xl sm:text-4xl md:text-5xl font-medium tracking-[-0.025em] text-[#F5F5F5]">
                    Built for flagship launches.
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => jumpToScene(CONNECT_SCENE)}
                  className="self-start sm:self-auto text-[11px] font-mono uppercase tracking-[0.16em] text-[#BDBDBD] hover:text-[#38E8FF] border-b border-white/25 hover:border-[#38E8FF] pb-1 transition-colors cursor-pointer"
                >
                  Request Private Deck →
                </button>
              </div>

              {/* Mobile Case Switcher */}
              <div
                className={`sm:hidden ${revealClass(
                  activeScene === 4,
                  "delay-200"
                )}`}
              >
                <div className="flex gap-2 mb-4">
                  {SELECTED_WORKS.map((work, idx) => (
                    <button
                      key={work.num}
                      type="button"
                      onClick={() => setActiveWork(idx)}
                      className={`flex-1 py-2 rounded-full border text-xs font-mono transition-all cursor-pointer ${
                        activeWork === idx
                          ? "border-[#38E8FF] bg-[#38E8FF] text-[#0B1115] font-semibold"
                          : "border-white/15 bg-[#141414]/60 text-[#9B9B9B]"
                      }`}
                    >
                      Case {work.num}
                    </button>
                  ))}
                </div>

                <article className="pt-4 border-t border-white/15">
                  <div className="flex items-center justify-between text-[11px] font-mono text-[#8E8E8E]">
                    <span>{SELECTED_WORKS[activeWork].category}</span>
                    <span>{SELECTED_WORKS[activeWork].year}</span>
                  </div>
                  <h3 className="mt-2.5 text-xl font-medium text-[#F5F5F5]">
                    {SELECTED_WORKS[activeWork].title}
                  </h3>
                  <p className="mt-2 text-xs text-[#BDBDBD] leading-relaxed">
                    {SELECTED_WORKS[activeWork].summary}
                  </p>
                  <p className="mt-4 text-[11px] font-mono text-[#38E8FF]">
                    {SELECTED_WORKS[activeWork].deliverable} ↗
                  </p>
                </article>
              </div>

              {/* Desktop Editorial Case List */}
              <div
                className={`hidden sm:block border-t border-white/15 divide-y divide-white/10 ${revealClass(
                  activeScene === 4,
                  "delay-200"
                )}`}
              >
                {SELECTED_WORKS.map((work) => (
                  <article
                    key={work.num}
                    className="group py-5 flex items-start justify-between gap-6 hover:pl-2 transition-all duration-300"
                  >
                    <div className="max-w-lg">
                      <div className="flex items-center gap-3 text-[11px] font-mono text-[#8E8E8E]">
                        <span className="text-[#38E8FF]/85">{work.num}</span>
                        <span>·</span>
                        <span>{work.category}</span>
                      </div>
                      <h3 className="mt-1.5 text-xl font-medium text-[#F5F5F5]">
                        {work.title}
                      </h3>
                      <p className="mt-1.5 text-xs sm:text-sm text-[#A8A8A8] leading-relaxed">
                        {work.summary}
                      </p>
                    </div>
                    <div className="text-right shrink-0 pt-1">
                      <span className="block text-[11px] font-mono text-[#8E8E8E]">
                        {work.year}
                      </span>
                      <span className="mt-1 block text-xs font-mono text-[#CCCCCC] group-hover:text-[#38E8FF] transition-colors">
                        {work.deliverable}
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 6 — PROCESS & WORKSPACE */}
        <section
          id="section-6"
          className="h-[100dvh] w-full flex items-center pt-14 pb-20 md:py-0"
        >
          <div className="mx-auto max-w-7xl w-full px-5 sm:px-6 md:px-10 md:pr-40">
            <div className="max-w-2xl">
              <p
                className={`text-[11px] font-mono uppercase tracking-[0.22em] text-[#38E8FF]/85 mb-3 ${revealClass(
                  activeScene === 5,
                  "delay-75"
                )}`}
              >
                ( 05 / Process &amp; Workspace )
              </p>

              <h2
                className={`text-3xl sm:text-4xl md:text-5xl font-medium tracking-[-0.025em] leading-[1.06] text-[#F5F5F5] ${revealClass(
                  activeScene === 5,
                  "delay-150"
                )}`}
              >
                Structured clarity from brief to launch.
              </h2>

              <div
                className={`mt-6 border-t border-white/15 divide-y divide-white/10 ${revealClass(
                  activeScene === 5,
                  "delay-200"
                )}`}
              >
                {PROCESS_STEPS.map((item) => (
                  <div
                    key={item.step}
                    className="py-3.5 sm:py-4 flex items-baseline gap-4"
                  >
                    <span className="text-[11px] font-mono text-[#38E8FF]/85 shrink-0">
                      {item.step}
                    </span>
                    <div>
                      <h3 className="text-sm sm:text-base font-medium text-[#F2F2F2]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs sm:text-sm text-[#A8A8A8] leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div
                className={`mt-5 pt-4 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${revealClass(
                  activeScene === 5,
                  "delay-300"
                )}`}
              >
                <p className="text-xs sm:text-sm text-[#BDBDBD]">
                  Active client? Review deliverables and approvals in your workspace.
                </p>
                <Link
                  href="/login"
                  className="self-start sm:self-auto shrink-0 px-5 py-2.5 rounded-full border border-white/25 text-xs font-medium text-[#F2F2F2] hover:border-[#38E8FF] hover:bg-[#38E8FF] hover:text-[#0B1115] transition-colors"
                >
                  Open Workspace →
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 7 — ANCHOR FOR CURTAIN */}
        <section id="section-7" className="h-[100dvh] w-full pointer-events-none" />

        {/* SECTION CURTAIN — FINAL CTA + STUDIO FOOTER */}
        <div
          id="section-6-curtain"
          className="fixed inset-0 z-30 bg-[#141414] text-[#E6E6E6] flex flex-col justify-between pt-20 md:pt-24 pb-20 px-5 sm:px-6 md:px-10 md:pr-40 border-t border-white/10"
        >
          <div className="mx-auto max-w-7xl w-full my-auto">
            <p
              className={`text-[11px] font-mono uppercase tracking-[0.22em] text-[#38E8FF]/85 mb-3 ${revealClass(
                activeScene === CONNECT_SCENE,
                "delay-75"
              )}`}
            >
              ( 06 / Let&apos;s Connect )
            </p>

            <h2
              className={`text-3xl sm:text-5xl md:text-7xl font-medium tracking-[-0.03em] leading-[1.03] max-w-4xl text-[#F5F5F5] ${revealClass(
                activeScene === CONNECT_SCENE,
                "delay-150"
              )}`}
            >
              You know good craftsmanship when you see it.{" "}
              <span className="text-[#38E8FF]">Let&apos;s build yours.</span>
            </h2>

            <div
              className={`mt-7 flex flex-wrap items-center gap-3 ${revealClass(
                activeScene === CONNECT_SCENE,
                "delay-200"
              )}`}
            >
              <a
                href={mailtoHref}
                className="group relative overflow-hidden px-6 sm:px-7 py-3 sm:py-3.5 rounded-full bg-[#E6E6E6] hover:bg-[#38E8FF] text-[#0B1115] text-xs sm:text-sm font-medium tracking-wide cursor-pointer transition-all duration-300 hover:shadow-[0_0_28px_rgba(56,232,255,0.35)] active:scale-95"
              >
                <span className="block transition-transform duration-300 group-hover:-translate-y-[170%]">
                  Start Project
                </span>
                <span
                  aria-hidden="true"
                  className="absolute inset-0 flex items-center justify-center translate-y-[170%] transition-transform duration-300 group-hover:translate-y-0"
                >
                  Send Brief →
                </span>
              </a>

              <button
                type="button"
                onClick={() => jumpToScene(2)}
                className="px-5 sm:px-6 py-3 sm:py-3.5 rounded-full border border-white/20 bg-[#141414]/40 backdrop-blur-md text-xs sm:text-sm text-[#E6E6E6] hover:border-[#38E8FF]/60 hover:text-[#38E8FF] transition-all cursor-pointer"
              >
                Explore Services
              </button>
            </div>
          </div>

          {/* Studio Footer */}
          <footer className="mx-auto max-w-7xl w-full pt-6 border-t border-white/10">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-5 text-xs text-[#8E8E8E]">
              <div className="col-span-2 md:col-span-1">
                <p className="text-[#F2F2F2] font-semibold tracking-[0.06em] uppercase">
                  Tan Studio
                </p>
                <p className="mt-1.5 text-[11px] leading-relaxed max-w-xs">
                  Independent design, 3D visualization &amp; web engineering
                  studio serving brands worldwide.
                </p>
              </div>

              <div className="flex flex-col gap-1.5">
                <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#666666] mb-0.5">
                  Direct
                </p>
                <a
                  href={`mailto:${STUDIO_EMAIL}`}
                  className="hover:text-[#38E8FF] transition-colors w-fit"
                >
                  {STUDIO_EMAIL}
                </a>
                <Link
                  href="/login"
                  className="hover:text-[#38E8FF] transition-colors w-fit"
                >
                  Client Workspace →
                </Link>
              </div>

              <div className="flex flex-col gap-1.5">
                <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#666666] mb-0.5">
                  Channels
                </p>
                <div className="flex items-center gap-3.5">
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[#38E8FF] transition-colors"
                  >
                    Instagram
                  </a>
                  <a
                    href="https://dribbble.com"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[#38E8FF] transition-colors"
                  >
                    Dribbble
                  </a>
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[#38E8FF] transition-colors"
                  >
                    LinkedIn
                  </a>
                </div>
              </div>

              <div className="col-span-2 md:col-span-1 flex items-end justify-between md:flex-col md:items-end md:justify-between">
                <button
                  type="button"
                  onClick={() => handleNav(0)}
                  className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#BDBDBD] hover:text-[#38E8FF] transition-colors cursor-pointer"
                >
                  Back to top ↑
                </button>
                <p className="text-[11px] text-[#666666]">
                  © {new Date().getFullYear()} Tan Studio
                </p>
              </div>
            </div>
          </footer>
        </div>
      </main>
    </div>
  );
}
