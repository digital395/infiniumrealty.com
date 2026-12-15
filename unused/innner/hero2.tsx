"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

/**
 * Hero section – Next.js (App Router) + TypeScript + Tailwind CSS
 * Put your building render at: /public/images/hero.jpg
 * No extra dependencies required.
 */

const stats = [
  { value: "2 & 3 BHK", label: "Residences" },
  { value: "5 Floors", label: "Low-rise living" },
  { value: "70%", label: "Open green space" },
];

export default function Hero() {
  const [mounted, setMounted] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    setMounted(true);
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        setScrollY(window.scrollY);
        ticking = false;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // helper for staggered reveal
  const reveal = (delay: number) =>
    `transition-all duration-1000 ease-out ${
      mounted ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
    }` + ` [transition-delay:${delay}ms]`;

  return (
    <section className="relative h-screen min-h-[640px] w-full overflow-hidden bg-neutral-950">
      {/* Background image: slow zoom-out on load + parallax on scroll */}
      <div
        className="absolute inset-0 will-change-transform"
        style={{ transform: `translateY(${scrollY * 0.25}px)` }}
      >
        <div
          className={`relative h-full w-full transition-transform duration-[3000ms] ease-out ${
            mounted ? "scale-100" : "scale-125"
          }`}
        >
          <Image
            src="/hero.webp"
            alt="Modern residential apartments with golden facade at sunset"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[60%_50%]"
          />
        </div>
      </div>

      {/* Overlays: readability + warm sunset glow */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/70 via-black/25 to-transparent" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/30" />
      <div className="pointer-events-none absolute -right-32 top-1/3 h-[480px] w-[480px] rounded-full bg-amber-300/20 blur-3xl" />

      {/* Navbar */}

      {/* Content */}
      <div
        className="relative z-10 flex h-full flex-col justify-center px-6 md:px-14"
        style={{ opacity: Math.max(0, 1 - scrollY / 600) }}
      >
        <div className="max-w-2xl">
          <p
            className={`mb-4 text-xs font-medium uppercase tracking-[0.4em] text-amber-300 ${reveal(300)}`}
          >
            Premium Apartments · Chennai
          </p>

          <h1
            className={`text-4xl font-light leading-tight text-white sm:text-5xl md:text-7xl ${reveal(500)}`}
          >
            Live where{" "}
            <span className="font-semibold italic text-amber-200">
              nature
            </span>{" "}
            meets design
          </h1>

          <p
            className={`mt-6 max-w-lg text-base leading-relaxed text-white/80 md:text-lg ${reveal(700)}`}
          >
            Thoughtfully crafted homes with sky gardens, warm timber-toned
            facades and lush landscaped surroundings.
          </p>

          <div className={`mt-10 flex flex-wrap gap-4 ${reveal(900)}`}>
            <a
              href="#enquire"
              className="rounded-full bg-amber-300 px-8 py-3.5 text-sm font-semibold text-black shadow-lg shadow-amber-300/20 transition hover:scale-105 hover:bg-amber-200"
            >
              Book a Site Visit
            </a>
            <a
              href="#gallery"
              className="rounded-full border border-white/50 px-8 py-3.5 text-sm text-white backdrop-blur-sm transition hover:bg-white/10"
            >
              View Gallery
            </a>
          </div>
        </div>
      </div>

      {/* Stats bar */}
      <div
        className={`absolute inset-x-0 bottom-0 z-10 px-6 pb-8 md:px-14 ${reveal(1200)}`}
      >
        <div className="grid max-w-3xl grid-cols-3 gap-4 rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-md">
          {stats.map((s) => (
            <div key={s.label} className="text-center md:text-left">
              <p className="text-lg font-semibold text-white md:text-2xl">
                {s.value}
              </p>
              <p className="text-[11px] uppercase tracking-widest text-white/60 md:text-xs">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-8 right-8 z-10 hidden flex-col items-center gap-2 text-white/70 md:flex">
        <span className="text-[10px] uppercase tracking-[0.3em] [writing-mode:vertical-rl]">
          Scroll
        </span>
        <span className="h-12 w-px animate-pulse bg-white/60" />
      </div>
    </section>
  );
}
