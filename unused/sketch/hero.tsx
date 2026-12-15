"use client";

import Image from "next/image";
import { useRef, useState } from "react";

/**
 * Blueprint sketch -> real building reveal hero
 * Next.js (App Router) + TypeScript + Tailwind. No extra packages, no WebGL.
 *
 * Files needed in /public/images/:
 *   building-sketch.png   (line drawing traced from your render)
 *   building.webp         (your real render, transparent background)
 *
 * Timeline
 *   0.4s  blueprint lines are drawn bottom -> top with a glowing pencil line
 *   2.2s  the real colour render develops behind the sketch, bottom -> top
 *   3.2s  blueprint grid fades into the sunset sky
 *   4.6s  sketch lines fade out, leaving the finished building
 */

const SKETCH = "/images/building-sketch.png";
const REAL = "/images/building.webp";
const W = 1800;
const H = 1241;

export default function HeroSketch() {
  const [runKey, setRunKey] = useState(0);
  const parallax = useRef<HTMLDivElement>(null);

  const onMove = (e: React.MouseEvent) => {
    const el = parallax.current;
    if (!el) return;
    const x = (e.clientX / window.innerWidth - 0.5) * 16;
    const y = (e.clientY / window.innerHeight - 0.5) * 8;
    el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  };

  return (
    <section
      onMouseMove={onMove}
      className="relative h-screen min-h-[680px] w-full overflow-hidden bg-gradient-to-b from-[#2f5fa8] via-[#8fb4d9] to-[#f6c77a]"
    >
      <style>{`
        @keyframes hs-wipe {
          from { clip-path: inset(100% 0 0 0); }
          to   { clip-path: inset(0 0 0 0); }
        }
        @keyframes hs-line-y {
          from { top: 100%; }
          to   { top: 0%; }
        }
        @keyframes hs-line-fade {
          0%   { opacity: 0; }
          6%   { opacity: 1; }
          92%  { opacity: 1; }
          100% { opacity: 0; }
        }
        @keyframes hs-develop {
          from { filter: brightness(1.5) saturate(.2) blur(2px); }
          to   { filter: none; }
        }
        @keyframes hs-fade-out { from { opacity: 1; } to { opacity: 0; } }
        @keyframes hs-fade-up {
          from { opacity: 0; transform: translateY(32px); }
          to   { opacity: 1; transform: none; }
        }
        @keyframes hs-float {
          0%,100% { transform: translateY(0); }
          50%     { transform: translateY(-5px); }
        }
        .hs-in { animation: hs-fade-up 1s ease-out both; }

        @media (prefers-reduced-motion: reduce) {
          .hs-anim, .hs-in { animation: none !important; }
          .hs-sketch, .hs-line, .hs-blueprint { display: none !important; }
        }
      `}</style>

      {/* sunset glow */}
      <div className="pointer-events-none absolute bottom-0 right-0 h-3/4 w-3/4 bg-[radial-gradient(ellipse_at_bottom_right,rgba(255,214,130,0.9),transparent_65%)]" />

      {/* blueprint paper + grid (fades away as the real building develops) */}
      <div
        key={`bp-${runKey}`}
        className="hs-anim hs-blueprint pointer-events-none absolute inset-0 bg-[#0f2a55]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(150,190,255,.14) 1px, transparent 1px), linear-gradient(90deg, rgba(150,190,255,.14) 1px, transparent 1px), linear-gradient(rgba(150,190,255,.07) 1px, transparent 1px), linear-gradient(90deg, rgba(150,190,255,.07) 1px, transparent 1px)",
          backgroundSize: "120px 120px, 120px 120px, 24px 24px, 24px 24px",
          animation: "hs-fade-out 2.4s ease-in-out 3.2s both",
        }}
      />

      {/* BUILDING */}
      <div className="pointer-events-none absolute bottom-0 right-0 w-[min(135vw,1180px)] translate-x-[10%] md:translate-x-0">
        <div ref={parallax} className="transition-transform duration-300 ease-out">
          <div
            key={`b-${runKey}`}
            className="hs-anim relative w-full"
            style={{
              aspectRatio: `${W} / ${H}`,
              animation: "hs-float 7s ease-in-out 6s infinite",
            }}
          >
            {/* real render, developed bottom -> top */}
            <div
              className="hs-anim absolute inset-0"
              style={{ animation: "hs-wipe 3.2s cubic-bezier(.45,.05,.35,1) 2.2s both" }}
            >
              <Image
                src={REAL}
                alt="Apartment building with golden facade and rooftop gardens"
                width={W}
                height={H}
                priority
                sizes="(min-width: 1180px) 1180px, 135vw"
                className="hs-anim h-full w-full select-none drop-shadow-[0_30px_40px_rgba(0,0,0,0.3)]"
                style={{ animation: "hs-develop 3.2s ease-out 2.2s both" }}
                draggable={false}
              />
            </div>
            {/* gold "development" line following the real render */}
            <div
              className="hs-anim hs-line absolute left-0 h-[3px] w-full bg-gradient-to-r from-transparent via-amber-300 to-transparent shadow-[0_0_24px_6px_rgba(252,211,77,0.55)]"
              style={{
                animation:
                  "hs-line-y 3.2s cubic-bezier(.45,.05,.35,1) 2.2s both, hs-line-fade 3.2s linear 2.2s both",
              }}
            />

            {/* blueprint sketch, drawn bottom -> top then faded out */}
            <div
              className="hs-anim hs-sketch absolute inset-0"
              style={{
                animation:
                  "hs-wipe 3.4s cubic-bezier(.45,.05,.35,1) .4s both, hs-fade-out 1.2s ease-in 4.6s forwards",
              }}
            >
              <Image
                src={SKETCH}
                alt=""
                aria-hidden
                width={W}
                height={H}
                priority
                sizes="(min-width: 1180px) 1180px, 135vw"
                className="h-full w-full select-none"
                draggable={false}
              />
            </div>
            {/* white pencil line following the sketch */}
            <div
              className="hs-anim hs-line absolute left-0 h-[2px] w-full bg-gradient-to-r from-transparent via-white to-transparent shadow-[0_0_18px_4px_rgba(255,255,255,0.6)]"
              style={{
                animation:
                  "hs-line-y 3.4s cubic-bezier(.45,.05,.35,1) .4s both, hs-line-fade 3.4s linear .4s both",
              }}
            />
          </div>
        </div>
      </div>

      {/* ground fade hides the cut bottom edge */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[14%] bg-gradient-to-t from-[#1f3a22] via-[#1f3a22]/70 to-transparent" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/55 via-black/10 to-transparent" />

    </section>
  );
}
