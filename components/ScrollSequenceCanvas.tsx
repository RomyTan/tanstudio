"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

const TOTAL_FRAMES = 443;
const SCENE_TARGETS = [0, 80, 191, 301, 377, 442, 442] as const;
const SCENE_X_MOBILE = [0.35, 0, -0.1, -0.1, -0.1, -0.1, -0.1] as const;

const AUTOPLAY_START_INDEX = 2;
const AUTOPLAY_END_INDEX = 3;
const AUTOPLAY_BASE_DURATION = 10;

const WUSH_EASE = "power3.inOut";
const INTERRUPT_EASE = "power3.out";
const WUSH_DURATION = 2.5;
const INTERRUPT_DURATION = 1.6;
const WHEEL_THROTTLE_MS = 350;


function getFrameSrc(index: number) {
  return `/frames/frame_${String(index).padStart(3, "0")}.webp`;
}

function getMobileXRatio(frameValue: number): number {
  const f = Math.max(
    SCENE_TARGETS[0],
    Math.min(SCENE_TARGETS[SCENE_TARGETS.length - 1], frameValue)
  );

  for (let i = 0; i < SCENE_TARGETS.length - 1; i++) {
    const startFrame = SCENE_TARGETS[i];
    const endFrame = SCENE_TARGETS[i + 1];
    const startX = SCENE_X_MOBILE[i] ?? 0;
    const endX = SCENE_X_MOBILE[i + 1] ?? startX;

    if (f <= startFrame) return startX;
    if (f <= endFrame) {
      const span = endFrame - startFrame;
      if (span <= 0) return endX;
      const progress = (f - startFrame) / span;
      return startX + (endX - startX) * progress;
    }
  }

  return SCENE_X_MOBILE[SCENE_X_MOBILE.length - 1] ?? 0;
}

export function ScrollSequenceCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const playheadRef = useRef({ frame: 0 });
  const sceneIndexRef = useRef(0);
  const activeTlRef = useRef<gsap.core.Timeline | null>(null);
  const goToSceneRef = useRef<((nextIndex: number) => void) | null>(null);

  const lastWheelTimeRef = useRef(0);
  const lastWheelDirRef = useRef(0);
  const touchStartYRef = useRef<number | null>(null);
  const touchSwipedRef = useRef(false);

  const [progress, setProgress] = useState(0);
  const [ready, setReady] = useState(false);
  const [activeScene, setActiveScene] = useState(0);

  useEffect(() => {
    let loadedCount = 0;
    const imgs: HTMLImageElement[] = [];

    const drawFrame = (frameValue: number) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const clamped = Math.max(
        0,
        Math.min(TOTAL_FRAMES - 1, Math.round(frameValue))
      );
      const img = imgs[clamped];
      if (!img || !img.complete || img.naturalWidth === 0) return;

      const cw = canvas.width;
      const ch = canvas.height;
      const scale = Math.max(cw / img.naturalWidth, ch / img.naturalHeight);
      const dw = img.naturalWidth * scale;
      const dh = img.naturalHeight * scale;

      const isMobile = window.innerWidth < 768;
      const centerX = (cw - dw) / 2;
      const offsetX = isMobile ? getMobileXRatio(frameValue) * dw : 0;
      const dx = centerX + offsetX;
      const dy = (ch - dh) / 2;

      ctx.clearRect(0, 0, cw, ch);
      ctx.drawImage(img, dx, dy, dw, dh);
    };

    const handleResize = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      drawFrame(playheadRef.current.frame);
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    for (let i = 0; i < TOTAL_FRAMES; i++) {
      const img = new Image();
      img.decoding = "async";
      img.src = getFrameSrc(i);

      const onDone = () => {
        loadedCount += 1;
        setProgress(Math.round((loadedCount / TOTAL_FRAMES) * 100));
        if (i === 0) drawFrame(0);
        if (loadedCount === TOTAL_FRAMES) setReady(true);
      };

      img.onload = onDone;
      img.onerror = onDone;
      imgs.push(img);
    }

    const OFFERING_SCENE = 3;
    gsap.set("#section-4-curtain", { yPercent: 100 });
    gsap.set(".offering-reveal", { y: 44, opacity: 0 });
    gsap.set("#section-6-curtain", { yPercent: 100 });

    const goToScene = (nextIndex: number) => {
      const clampedIndex = Math.max(
        0,
        Math.min(SCENE_TARGETS.length - 1, nextIndex)
      );
      if (clampedIndex === sceneIndexRef.current) return;

      const wasAnimating = Boolean(activeTlRef.current?.isActive());
      activeTlRef.current?.kill();

      const shouldAutoplayAfter191 = clampedIndex === AUTOPLAY_START_INDEX;
      const sectionIndexForScroll = shouldAutoplayAfter191
        ? AUTOPLAY_START_INDEX
        : clampedIndex;

      sceneIndexRef.current = sectionIndexForScroll;
      setActiveScene(sectionIndexForScroll);
      window.dispatchEvent(
        new CustomEvent("tanstudio:scenechange", {
          detail: sectionIndexForScroll,
        })
      );

      const targetSection = document.getElementById(
        `section-${sectionIndexForScroll + 1}`
      );
      const targetY = targetSection ? targetSection.offsetTop : 0;
      const scrollProxy = { y: window.scrollY };
      const targetFrame = SCENE_TARGETS[clampedIndex];
      const showCurtain =
        sectionIndexForScroll === SCENE_TARGETS.length - 1 ? 0 : 100;
      const offeringCurtainY =
        sectionIndexForScroll < OFFERING_SCENE
          ? 100
          : sectionIndexForScroll === OFFERING_SCENE
          ? 0
          : -100;

      const duration = wasAnimating ? INTERRUPT_DURATION : WUSH_DURATION;
      const ease = wasAnimating ? INTERRUPT_EASE : WUSH_EASE;

      const tl = gsap.timeline();

      tl.to(
        scrollProxy,
        {
          y: targetY,
          duration,
          ease,
          onUpdate: () => window.scrollTo(0, scrollProxy.y),
        },
        0
      )
        .to(
          playheadRef.current,
          {
            frame: targetFrame,
            duration,
            ease,
            onUpdate: () => drawFrame(playheadRef.current.frame),
          },
          0
        )
        .to(
          "#section-6-curtain",
          {
            yPercent: showCurtain,
            duration,
            ease,
          },
          0
        );

      const currentOfferingY = Number(
        gsap.getProperty("#section-4-curtain", "yPercent")
      );
      const isSkippingOverOffering =
        sectionIndexForScroll !== OFFERING_SCENE &&
        Math.abs(currentOfferingY) >= 99;

      if (isSkippingOverOffering) {
        gsap.set("#section-4-curtain", { yPercent: offeringCurtainY });
        gsap.set(".offering-reveal", { y: 44, opacity: 0 });
      } else {
        tl.to(
          "#section-4-curtain",
          {
            yPercent: offeringCurtainY,
            duration,
            ease,
            onComplete: () => {
              if (sceneIndexRef.current !== OFFERING_SCENE) {
                gsap.set(".offering-reveal", { y: 44, opacity: 0 });
              }
            },
          },
          0
        );

        if (sectionIndexForScroll === OFFERING_SCENE) {
          tl.to(
            ".offering-reveal",
            {
              y: 0,
              opacity: 1,
              duration: Math.min(0.9, duration * 0.5),
              stagger: 0.1,
              ease: "power3.out",
            },
            duration * 0.28
          );
        }
      }

      if (shouldAutoplayAfter191) {
        const startFrame = SCENE_TARGETS[AUTOPLAY_START_INDEX];
        const endFrame = SCENE_TARGETS[AUTOPLAY_END_INDEX];
        const spanFrames = Math.max(1, endFrame - startFrame);
        const autoplayDuration =
          (spanFrames / TOTAL_FRAMES) * AUTOPLAY_BASE_DURATION;

        tl.to(playheadRef.current, {
          frame: endFrame,
          duration: autoplayDuration,
          ease: "none",
          onUpdate: () => drawFrame(playheadRef.current.frame),
        });
      }

      activeTlRef.current = tl;
    };

    goToSceneRef.current = goToScene;

    const onGotoEvent = (e: Event) => {
      const custom = e as CustomEvent<number>;
      if (typeof custom.detail === "number") {
        goToScene(custom.detail);
      }
    };

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      if (Math.abs(e.deltaY) < 12) return;

      const dir = e.deltaY > 0 ? 1 : -1;
      const now = performance.now();

      // Throttle singkat hanya untuk arah sama agar satu flick tidak loncat banyak scene
      if (
        dir === lastWheelDirRef.current &&
        now - lastWheelTimeRef.current < WHEEL_THROTTLE_MS
      ) {
        return;
      }

      lastWheelTimeRef.current = now;
      lastWheelDirRef.current = dir;
      goToScene(sceneIndexRef.current + dir);
    };

    const onTouchStart = (e: TouchEvent) => {
      touchStartYRef.current = e.touches[0]?.clientY ?? null;
      touchSwipedRef.current = false;
    };

    const onTouchMove = (e: TouchEvent) => {
      e.preventDefault();
      if (touchStartYRef.current === null || touchSwipedRef.current) return;
      const currentY = e.touches[0]?.clientY ?? touchStartYRef.current;
      const diffY = touchStartYRef.current - currentY;
      if (Math.abs(diffY) > 45) {
        touchSwipedRef.current = true;
        goToScene(sceneIndexRef.current + (diffY > 0 ? 1 : -1));
      }
    };

    const onTouchEnd = () => {
      touchStartYRef.current = null;
      touchSwipedRef.current = false;
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowDown" || e.key === "PageDown") {
        e.preventDefault();
        goToScene(sceneIndexRef.current + 1);
      } else if (e.key === "ArrowUp" || e.key === "PageUp") {
        e.preventDefault();
        goToScene(sceneIndexRef.current - 1);
      }
    };

    window.addEventListener("tanstudio:goto", onGotoEvent);
    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("keydown", onKeyDown);

    return () => {
      goToSceneRef.current = null;
      activeTlRef.current?.kill();
      window.removeEventListener("tanstudio:goto", onGotoEvent);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const isLastScene = activeScene >= SCENE_TARGETS.length - 1;

  return (
    <>
      <div className="fixed inset-0 z-0 pointer-events-none bg-[#191919]">
        <canvas ref={canvasRef} className="w-full h-full block" />
        <div className="absolute inset-0 bg-[#191919]/45" />
      </div>

      {ready && (
        <button
          type="button"
          aria-label={
            isLastScene
              ? "Kembali ke section awal"
              : "Pindah ke section berikutnya"
          }
          onClick={() =>
            goToSceneRef.current?.(isLastScene ? 0 : activeScene + 1)
          }
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 w-11 h-11 rounded-full bg-transparent text-[#E6E6E6]/80 hover:text-[#E6E6E6] hover:bg-white/5 flex items-center justify-center transition-colors cursor-pointer"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.75}
            className={`w-6 h-6 transition-transform duration-300 ${
              isLastScene ? "rotate-180" : "rotate-0"
            }`}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M6 9l6 6 6-6"
            />
          </svg>
        </button>
      )}

      {!ready && (
        <div className="fixed inset-0 z-50 bg-[#191919] text-[#E6E6E6] flex flex-col items-center justify-center gap-3 px-6">
          <span className="text-xs uppercase tracking-widest text-[#9B9B9B]">
            Loading Scene
          </span>
          <div className="w-56 h-1.5 bg-[#2A2A2A] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#E6E6E6] transition-all duration-150"
              style={{ width: `${progress}%` }}
            />
          </div>
          <span className="text-xs text-[#9B9B9B]">{progress}%</span>
        </div>
      )}
    </>
  );
}
