"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useState } from "react";

function hasWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext("webgl2") || canvas.getContext("webgl"))
    );
  } catch {
    return false;
  }
}

// Three.js must only run in the browser
const BuildingScene = dynamic(() => import("./BuildingScene"), { ssr: false });

export default function Hero3D() {
  const [mounted, setMounted] = useState(false);
  const [runKey, setRunKey] = useState(0);
  const [webgl, setWebgl] = useState<boolean | null>(null);

  useEffect(() => {
    setMounted(true);
    setWebgl(hasWebGL());
  }, []);

  const reveal = (delay: number) =>
    `transition-all duration-1000 ease-out ${
      mounted ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
    } [transition-delay:${delay}ms]`;

  return (
    <section className="relative h-screen min-h-[640px] w-full overflow-hidden bg-gradient-to-b from-[#2f5fa8] via-[#8fb4d9] to-[#f6c77a]">
      {/* sunset glow behind the building */}
      <div className="pointer-events-none absolute bottom-0 right-0 h-2/3 w-2/3 bg-[radial-gradient(ellipse_at_bottom_right,rgba(255,214,130,0.85),transparent_65%)]" />

      {/* 3D scene */}
      {webgl === true && (
        <div className="absolute inset-0 md:left-[18%]">
          <BuildingScene runKey={runKey} />
        </div>
      )}

      {/* fallback when WebGL is unavailable: static render */}
      {webgl === false && (
        <Image
          src="/images/hero.jpg"
          alt="Modern residential apartments at sunset"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[60%_50%]"
        />
      )}

      {/* readability gradient for text */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/55 via-black/10 to-transparent" />

      {/* copy */}
      <div className="pointer-events-none relative z-10 flex h-full flex-col justify-center px-6 md:px-14">
        <div className="max-w-xl">
          <p className={`mb-4 text-xs font-medium uppercase tracking-[0.4em] text-amber-200 ${reveal(300)}`}>
            Premium Apartments · Chennai
          </p>
          <h1 className={`text-4xl font-light leading-tight text-white sm:text-5xl md:text-7xl ${reveal(500)}`}>
            Watch your{" "}
            <span className="font-semibold italic text-amber-200">home</span> rise
          </h1>
          <p className={`mt-6 max-w-md text-base text-white/85 md:text-lg ${reveal(700)}`}>
            Sky gardens, golden facades and green surroundings, built floor by floor.
          </p>
          <div className={`pointer-events-auto mt-10 flex flex-wrap gap-4 ${reveal(900)}`}>
            <a
              href="#enquire"
              className="rounded-full bg-amber-300 px-8 py-3.5 text-sm font-semibold text-black transition hover:scale-105 hover:bg-amber-200"
            >
              Book a Site Visit
            </a>
            {webgl && (
              <button
                onClick={() => setRunKey((k) => k + 1)}
                className="rounded-full border border-white/60 px-8 py-3.5 text-sm text-white backdrop-blur-sm transition hover:bg-white/15"
              >
                ↻ Replay build
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
