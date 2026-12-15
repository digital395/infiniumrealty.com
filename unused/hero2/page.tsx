"use client";

import Image from "next/image";
import { useRef, useState } from "react";

/**
 * Hand-drawn building -> real render hero
 * Next.js (App Router) + TypeScript + Tailwind. No extra packages, no WebGL.
 *
 * Put these in /public/images/ :
 *   building.webp              real render (transparent background)
 *   building-lines.svg         pencil strokes, dark graphite  (theme="paper")
 *   building-lines-light.svg   pencil strokes, cream          (theme="blueprint")
 *
 * Timeline
 *   0.2s  ~800 pencil strokes draw themselves: big structure first,
 *         then window frames and balconies, foliage last
 *   3.0s  the real colour render is "painted in" bottom -> top
 *   4.2s  paper (or blueprint) fades into the sunset sky, text turns white
 *   6.2s  pencil lines fade away, finished building floats gently
 */

const REAL = "/images/building.webp";
const W = 1800;
const H = 1241;

type Theme = "paper" | "blueprint";

export default function HeroDraw({ theme = "paper" }: { theme?: Theme }) {
  const [runKey, setRunKey] = useState(0);
  const parallax = useRef<HTMLDivElement>(null);
  const paper = theme === "paper";
  const lines = paper ? "/images/building-lines.svg" : "/images/building-lines-light.svg";

  const onMove = (e: React.MouseEvent) => {
    const el = parallax.current;
    if (!el) return;
    const x = (e.clientX / window.innerWidth - 0.5) * 16;
    const y = (e.clientY / window.innerHeight - 0.5) * 8;
    el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  };

  // on a light paper background the copy starts dark, then turns white with the sky
  const fg = paper ? "hs-fg" : "";
  const fgAccent = paper ? "hs-fg-accent" : "";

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
        @keyframes hs-develop {
          from { filter: brightness(1.35) saturate(.15); }
          to   { filter: none; }
        }
        @keyframes hs-fade-out { from { opacity: 1; } to { opacity: 0; } }
        @keyframes hs-fade-in  { from { opacity: 0; } to { opacity: 1; } }
        @keyframes hs-fade-up {
          from { opacity: 0; transform: translateY(32px); }
          to   { opacity: 1; transform: none; }
        }
        @keyframes hs-float {
          0%,100% { transform: translateY(0); }
          50%     { transform: translateY(-5px); }
        }
        @keyframes hs-to-white  { from { color: #24211d; } to { color: #fff; } }
        @keyframes hs-to-amber  { from { color: #9a5b00; } to { color: #fde68a; } }

        .hs-in { animation: hs-fade-up 1s ease-out both; }
        .hs-fg { color: #fff; animation: hs-to-white 2.2s ease-in-out 4.2s both; }
        .hs-fg-accent { color: #fde68a; animation: hs-to-amber 2.2s ease-in-out 4.2s both; }

        @media (prefers-reduced-motion: reduce) {
          .hs-anim, .hs-in, .hs-fg, .hs-fg-accent { animation: none !important; }
          .hs-lines, .hs-paper { display: none !important; }
          .hs-fg { color: #fff; }
          .hs-fg-accent { color: #fde68a; }
        }
      `}</style>

      {/* sunset glow */}
      <div className="pointer-events-none absolute bottom-0 right-0 h-3/4 w-3/4 bg-[radial-gradient(ellipse_at_bottom_right,rgba(255,214,130,0.9),transparent_65%)]" />

      {/* drawing paper / blueprint (fades away as the colour render appears) */}
      <div
        key={`paper-${runKey}`}
        className="hs-anim hs-paper pointer-events-none absolute inset-0"
        style={{
          backgroundColor: paper ? "#f3eee4" : "#0f2a55",
          backgroundImage: paper
            ? "radial-gradient(rgba(0,0,0,.05) 1px, transparent 1px)"
            : "linear-gradient(rgba(150,190,255,.14) 1px, transparent 1px), linear-gradient(90deg, rgba(150,190,255,.14) 1px, transparent 1px)",
          backgroundSize: paper ? "6px 6px" : "120px 120px, 120px 120px",
          animation: "hs-fade-out 2.4s ease-in-out 4.2s both",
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
              animation: "hs-float 7s ease-in-out 7s infinite",
            }}
          >
            {/* real render, painted in bottom -> top */}
            <div
              className="hs-anim absolute inset-0"
              style={{ animation: "hs-wipe 3.4s cubic-bezier(.45,.05,.35,1) 3s both" }}
            >
              <Image
                src={REAL}
                alt="Apartment building with golden facade and rooftop gardens"
                width={W}
                height={H}
                priority
                sizes="(min-width: 1180px) 1180px, 135vw"
                className="hs-anim h-full w-full select-none drop-shadow-[0_30px_40px_rgba(0,0,0,0.3)]"
                style={{ animation: "hs-develop 3.4s ease-out 3s both" }}
                draggable={false}
              />
            </div>

            {/* pencil strokes: the SVG draws itself; the ?r= key restarts it on Replay */}
            <div
              className="hs-anim hs-lines absolute inset-0"
              style={{ animation: "hs-fade-out 1.4s ease-in 6.2s forwards" }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`${lines}?r=${runKey}`}
                alt=""
                aria-hidden
                draggable={false}
                className="h-full w-full select-none"
              />
            </div>
          </div>
        </div>
      </div>

      {/* ground fade hides the cut bottom edge, readability gradient fades in with the sky */}
      <div
        className="hs-anim pointer-events-none absolute inset-x-0 bottom-0 h-[14%] bg-gradient-to-t from-[#1f3a22] via-[#1f3a22]/70 to-transparent"
        style={{ animation: "hs-fade-in 2s ease-in-out 4.6s both" }}
      />
      <div
        key={`shade-${runKey}`}
        className="hs-anim pointer-events-none absolute inset-0 bg-gradient-to-r from-black/55 via-black/10 to-transparent"
        style={{ animation: paper ? "hs-fade-in 2.4s ease-in-out 4.2s both" : undefined }}
      />


    </section>
  );
}
