"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const TOTAL_FRAMES = 360;

const SECTION_RANGES = [
  { selector: "#section-1", start: 0, end: 175 },
  { selector: "#section-2", start: 176, end: 215 },
  { selector: "#section-3", start: 216, end: 285 },
  { selector: "#section-4", start: 286, end: 359 },
] as const;

function getFrameSrc(index: number) {
  return `/frames/frame_${String(index).padStart(3, "0")}.webp`;
}

export function ScrollSequenceCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const playheadRef = useRef({ frame: 0 });
  const [progress, setProgress] = useState(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let loadedCount = 0;
    const imgs: HTMLImageElement[] = [];

    const drawFrame = (frameIndex: number) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const clamped = Math.max(0, Math.min(TOTAL_FRAMES - 1, Math.round(frameIndex)));
      const img = imgs[clamped];
      if (!img || !img.complete || img.naturalWidth === 0) return;

      const cw = canvas.width;
      const ch = canvas.height;
      const scale = Math.max(cw / img.naturalWidth, ch / img.naturalHeight);
      const dw = img.naturalWidth * scale;
      const dh = img.naturalHeight * scale;
      const dx = (cw - dw) / 2;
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
        const pct = Math.round((loadedCount / TOTAL_FRAMES) * 100);
        setProgress(pct);

        if (i === 0) {
          drawFrame(0);
        }
        if (loadedCount === TOTAL_FRAMES) {
          setReady(true);
          ScrollTrigger.refresh();
        }
      };

      img.onload = onDone;
      img.onerror = onDone;
      imgs.push(img);
    }

    imagesRef.current = imgs;

    const gsapCtx = gsap.context(() => {
      SECTION_RANGES.forEach(({ selector, start, end }) => {
        gsap.fromTo(
          playheadRef.current,
          { frame: start },
          {
            frame: end,
            ease: "none",
            immediateRender: false,
            onUpdate: () => drawFrame(playheadRef.current.frame),
            scrollTrigger: {
              trigger: selector,
              start: "top top",
              end: "bottom top",
              scrub: 0.4,
            },
          }
        );
      });
    });

    return () => {
      window.removeEventListener("resize", handleResize);
      gsapCtx.revert();
    };
  }, []);

  return (
    <>
      <div className="fixed inset-0 z-0 pointer-events-none bg-[#191919]">
        <canvas ref={canvasRef} className="w-full h-full block" />
        <div className="absolute inset-0 bg-[#191919]/45" />
      </div>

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