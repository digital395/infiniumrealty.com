"use client";

import { useRef, useState } from "react";

/**
 * Real-image "building rises floor by floor" hero.
 * Pure CSS animation – no WebGL, no extra packages.
 *
 * Save your cut-out building image (transparent PNG/WebP) as:
 *   /public/images/building.png
 */

const SRC = "/hero.webp";
const BANDS = 14; // number of horizontal "floors" the image is sliced into
const STEP = 0.2; // seconds between each floor
const START = 0.5; // seconds before first floor
const CROP = 0.72; // visible bottom fraction of image (top 28% is empty sky)

export default function HeroBuilding() {
  const [runKey, setRunKey] = useState(0);
  const wrap = useRef<HTMLDivElement>(null);

  const onMove = (e: React.MouseEvent) => {
    const el = wrap.current;
    if (!el) return;
    const x = (e.clientX / window.innerWidth - 0.5) * 18;
    const y = (e.clientY / window.innerHeight - 0.5) * 10;
    el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  };

  const bandH = 100 / BANDS;

  return (
    <section
      onMouseMove={onMove}
      className="relative h-screen min-h-[680px] w-full overflow-hidden bg-gradient-to-b from-[#2f5fa8] via-[#8fb4d9] to-[#f6c77a]"
    >
      <style>{`
        @keyframes floorIn {
          0%   { opacity: 0; transform: translateY(-90px) scale(.985); filter: blur(8px) brightness(1.6); }
          60%  { opacity: 1; filter: blur(0) brightness(1.15); }
          100% { opacity: 1; transform: none; filter: none; }
        }
        @keyframes edgeFlash {
          0%   { opacity: 0; transform: scaleX(.2); }
          35%  { opacity: 1; transform: scaleX(1); }
          100% { opacity: 0; transform: scaleX(1); }
        }
        @keyframes settle {
          0%,100% { transform: translateY(0); }
          50%     { transform: translateY(-6px); }
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(32px); }
          to   { opacity: 1; transform: none; }
        }
      `}</style>

      {/* sunset glow */}
      <div className="pointer-events-none absolute bottom-0 right-0 h-3/4 w-3/4 bg-[radial-gradient(ellipse_at_bottom_right,rgba(255,214,130,0.9),transparent_65%)]" />

      {/* BUILDING */}
      <div className="pointer-events-none absolute bottom-0 right-0 w-[min(120vw,1050px)] translate-x-[8%] md:translate-x-0">
        <div ref={wrap} className="transition-transform duration-300 ease-out">
          {/* key remounts the whole stack => replay */}
          <div
            key={runKey}
            className="relative w-full"
            style={{
              aspectRatio: `1 / ${CROP}`,
              animation: `settle 7s ease-in-out ${START + BANDS * STEP + 1}s infinite`,
            }}
          >
            {Array.from({ length: BANDS }, (_, i) => {
              // bottom band appears first, roof last
              const delay = START + (BANDS - 1 - i) * STEP;
              const top = i * bandH;
              const bottom = 100 - (i + 1) * bandH - 0.25; // tiny overlap hides seams
              return (
                <div key={i}>
                  <img
                    src={SRC}
                    alt={i === 0 ? "Apartment building" : ""}
                    aria-hidden={i !== 0}
                    draggable={false}
                    className="absolute inset-0 h-full w-full select-none object-cover object-bottom opacity-0 drop-shadow-[0_30px_40px_rgba(0,0,0,0.25)]"
                    style={{
                      clipPath: `inset(${top}% 0 ${Math.max(bottom, 0)}% 0)`,
                      animation: `floorIn 1s cubic-bezier(.2,.9,.3,1) ${delay}s both`,
                    }}
                  />
                  {/* gold construction scan line at the top of each floor */}
                  <div
                    className="absolute left-0 h-[2px] w-full origin-left bg-gradient-to-r from-transparent via-amber-300 to-transparent opacity-0"
                    style={{
                      top: `${top}%`,
                      animation: `edgeFlash 1.1s ease-out ${delay + 0.35}s both`,
                    }}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* hide the cut bottom edge of the image with a ground fade */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[14%] bg-gradient-to-t from-[#1f3a22] via-[#1f3a22]/70 to-transparent" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/55 via-black/10 to-transparent" />

      {/* navbar */}

      {/* copy */}
      <div className="relative z-10 flex h-full flex-col justify-center px-6 md:px-14">
        <div className="max-w-xl">
          <p
            className="mb-4 text-xs font-medium uppercase tracking-[0.4em] text-amber-200"
            style={{ animation: "fadeUp 1s ease-out .3s both" }}
          >
            Premium Apartments · Chennai
          </p>
          <h1
            className="text-4xl font-light leading-tight text-white sm:text-5xl md:text-7xl"
            style={{ animation: "fadeUp 1s ease-out .5s both" }}
          >
            Watch your{" "}
            <span className="font-semibold italic text-amber-200">home</span> rise
          </h1>
          <p
            className="mt-6 max-w-md text-base text-white/85 md:text-lg"
            style={{ animation: "fadeUp 1s ease-out .7s both" }}
          >
            Sky gardens, golden facades and green surroundings, built floor by floor.
          </p>
          <div
            className="mt-10 flex flex-wrap gap-4"
            style={{ animation: "fadeUp 1s ease-out .9s both" }}
          >
            <a
              href="#enquire"
              className="rounded-full bg-amber-300 px-8 py-3.5 text-sm font-semibold text-black transition hover:scale-105 hover:bg-amber-200"
            >
              Book a Site Visit
            </a>
            <button
              onClick={() => setRunKey((k) => k + 1)}
              className="rounded-full border border-white/60 px-8 py-3.5 text-sm text-white backdrop-blur-sm transition hover:bg-white/15"
            >
              ↻ Replay build
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
