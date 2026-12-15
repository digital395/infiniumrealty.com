'use client';

import { useLayoutEffect, useRef, type ReactNode } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Hero from './hero/hero';
import Core from './core';

gsap.registerPlugin(ScrollTrigger);

export default function HeroCoreTransition({ children }: { children: ReactNode }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const projectsLayerRef = useRef<HTMLDivElement>(null);
  const projectsInnerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const wrap = wrapRef.current;
    const heroBox = heroRef.current;
    const layer = projectsLayerRef.current;
    const inner = projectsInnerRef.current;

    if (!wrap || !heroBox || !layer || !inner) return;

    const ctx = gsap.context(() => {
      const q = <T extends Element>(sel: string) => wrap.querySelector<T>(sel);

      const qa = <T extends Element>(sel: string) => gsap.utils.toArray<T>(sel, wrap);

      const core = q<HTMLElement>('.core-reveal');
      const edge = q<HTMLElement>('.core-edge');
      const zoom = q<HTMLElement>('.core-zoom');
      const glow = q<HTMLElement>('.core-glow');
      const frame = q<HTMLElement>('.core-frame');
      const infinity = q<HTMLElement>('.core-infinity');
      const sky = q<HTMLElement>('.core-sky');
      const content = q<HTMLElement>('.core-content');
      const horizon = q<SVGLineElement>('.core-horizon');

      const flT = q<HTMLElement>('.core-fl-t');
      const flR = q<HTMLElement>('.core-fl-r');
      const flB = q<HTMLElement>('.core-fl-b');
      const flL = q<HTMLElement>('.core-fl-l');

      const ticks = qa<HTMLElement>('.core-tick');
      const loops = qa<SVGPathElement>('.core-loop');
      const comets = qa<SVGGElement>('.core-comet-wrap');
      const back = qa<SVGGElement>('.core-back');
      const towers = qa<SVGGElement>('.core-tower');
      const lit = qa<SVGGElement>('.core-lit');
      const chars = qa<HTMLElement>('.core-char');
      const rules = qa<HTMLElement>('.core-rule');
      const mark = qa<SVGSVGElement>('.core-rule-mark');

      if (
        !core ||
        !edge ||
        !zoom ||
        !glow ||
        !frame ||
        !infinity ||
        !sky ||
        !content ||
        !horizon ||
        !flT ||
        !flR ||
        !flB ||
        !flL
      ) {
        return;
      }

      // --------------------------------------------------
      // HELPERS
      // --------------------------------------------------

      const overflow = () => Math.max(0, inner.offsetHeight - layer.offsetHeight);

      // --------------------------------------------------
      // CURTAIN
      // --------------------------------------------------

      const curtain = { p: 100 };

      const applyCurtain = () => {
        const value = `polygon(
          0 ${curtain.p}%,
          100% ${curtain.p}%,
          100% 100%,
          0 100%
        )`;

        core.style.setProperty('clip-path', value);
        core.style.setProperty('-webkit-clip-path', value);

        edge.style.top = `${curtain.p}%`;
      };

      applyCurtain();

      // --------------------------------------------------
      // PROJECT CENTER LINE
      // --------------------------------------------------

      const LINE_H = 2;

      const box = {
        w: 0,
        h: LINE_H,
        r: LINE_H / 2,
      };

      const applyBox = () => {
        const vw = layer.offsetWidth;
        const vh = layer.offsetHeight;

        const x = Math.max(0, (vw - box.w) / 2);
        const y = Math.max(0, (vh - box.h) / 2);

        layer.style.clipPath = `inset(
          ${y}px
          ${x}px
          ${y}px
          ${x}px
          round ${box.r}px
        )`;
      };

      applyBox();

      // --------------------------------------------------
      // INITIAL STATES
      // --------------------------------------------------

      gsap.set(edge, {
        opacity: 1,
      });

      gsap.set(glow, {
        opacity: 0,
      });

      gsap.set(flT, {
        scaleX: 0,
        transformOrigin: '0% 50%',
      });

      gsap.set(flR, {
        scaleY: 0,
        transformOrigin: '50% 0%',
      });

      gsap.set(flB, {
        scaleX: 0,
        transformOrigin: '100% 50%',
      });

      gsap.set(flL, {
        scaleY: 0,
        transformOrigin: '50% 100%',
      });

      gsap.set(ticks, {
        opacity: 0,
      });

      gsap.set(loops, {
        strokeDashoffset: 1,
      });

      gsap.set(infinity, {
        opacity: 1,
        scale: 1,
        transformOrigin: '50% 50%',
      });

      gsap.set(comets, {
        opacity: 0,
      });

      gsap.set(back, {
        opacity: 0,
      });

      gsap.set(towers, {
        scaleY: 0,
        transformOrigin: '50% 100%',
      });

      gsap.set(lit, {
        opacity: 0,
      });

      gsap.set(horizon, {
        scaleX: 0,
        transformOrigin: '50% 50%',
      });

      gsap.set(chars, {
        opacity: 0,
        y: 30,
        filter: 'blur(10px)',
      });

      rules.forEach((r, i) => {
        gsap.set(r, {
          scaleX: 0,
          transformOrigin: i === 0 ? '100% 50%' : '0% 50%',
        });
      });

      gsap.set(mark, {
        opacity: 0,
        scale: 0.6,
        transformOrigin: '50% 50%',
      });

      gsap.set(zoom, {
        scale: 1.12,
        transformOrigin: '50% 50%',
        force3D: true,
      });

      gsap.set(inner, {
        scale: 1.7,
        y: 0,
        transformOrigin: `50% ${window.innerHeight / 2}px`,
        force3D: true,
      });

      // --------------------------------------------------
      // MAIN SCROLL TIMELINE
      // --------------------------------------------------

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrap,

          start: 'top top',

          // REDUCED FROM 7200
          end: '+=2400',

          // Smoother and more responsive
          scrub: 0.4,

          pin: true,

          anticipatePin: 1,

          invalidateOnRefresh: true,

          // Prevents unnecessary overscroll feeling
          fastScrollEnd: true,

          // Helps mobile refresh/layout
          refreshPriority: 1,
        },
      });

      // ==================================================
      // PHASE 1
      // CURTAIN + HERO
      // ==================================================

      tl.to(
        curtain,
        {
          p: 0,
          duration: 1,
          ease: 'power2.inOut',
          onUpdate: applyCurtain,
        },
        0,
      );

      tl.to(
        edge,
        {
          opacity: 0,
          duration: 0.2,
          ease: 'power1.out',
        },
        0.85,
      );

      tl.to(
        zoom,
        {
          scale: 1,
          duration: 1,
          ease: 'power2.out',
        },
        0,
      );

      tl.to(
        heroBox,
        {
          scale: 1.06,
          y: -120,
          duration: 1,
          ease: 'power1.in',
        },
        0,
      );

      tl.to(
        glow,
        {
          opacity: 1,
          duration: 0.8,
          ease: 'power1.out',
        },
        0.3,
      );

      // ==================================================
      // PHASE 2
      // FRAME + HORIZON
      // ==================================================

      tl.to(
        flT,
        {
          scaleX: 1,
          duration: 0.45,
          ease: 'power2.inOut',
        },
        0.6,
      );

      tl.to(
        flR,
        {
          scaleY: 1,
          duration: 0.35,
          ease: 'power2.inOut',
        },
        1.0,
      );

      tl.to(
        flB,
        {
          scaleX: 1,
          duration: 0.45,
          ease: 'power2.inOut',
        },
        1.35,
      );

      tl.to(
        flL,
        {
          scaleY: 1,
          duration: 0.35,
          ease: 'power2.inOut',
        },
        1.7,
      );

      tl.to(
        ticks,
        {
          opacity: 1,
          duration: 0.3,
          stagger: 0.05,
        },
        1.8,
      );

      tl.to(
        horizon,
        {
          scaleX: 1,
          duration: 0.8,
          ease: 'power2.out',
        },
        0.7,
      );

      // ==================================================
      // PHASE 3
      // INFINITY
      // ==================================================

      tl.to(
        loops,
        {
          strokeDashoffset: 0,
          duration: 1.2,
          ease: 'power2.inOut',
          stagger: 0.03,
        },
        0.5,
      );

      // ==================================================
      // PHASE 4
      // CITY
      // ==================================================

      tl.to(
        back,
        {
          opacity: 1,
          duration: 0.8,
          ease: 'power1.out',
        },
        0.8,
      );

      tl.to(
        towers,
        {
          scaleY: 1,
          duration: 0.8,
          ease: 'power3.out',
          stagger: {
            amount: 0.6,
            from: 'center',
          },
        },
        1.0,
      );

      tl.to(
        lit,
        {
          opacity: 1,
          duration: 0.6,
          stagger: 0.025,
        },
        1.8,
      );

      tl.to(
        comets,
        {
          opacity: 1,
          duration: 0.4,
        },
        2.1,
      );

      // ==================================================
      // PHASE 5
      // TEXT
      // ==================================================

      const WORD_START = 1.7;

      tl.to(
        chars,
        {
          opacity: 1,
          y: 0,
          filter: 'blur(0px)',
          duration: 0.6,
          ease: 'power3.out',
          stagger: {
            amount: 0.7,
            from: 'start',
          },
        },
        WORD_START,
      );

      tl.to(
        rules,
        {
          scaleX: 1,
          duration: 0.5,
          ease: 'power2.out',
        },
        WORD_START + 0.7,
      );

      tl.to(
        mark,
        {
          opacity: 1,
          scale: 1,
          duration: 0.4,
          ease: 'back.out(1.6)',
        },
        WORD_START + 0.95,
      );

      // ==================================================
      // PHASE 6
      // CORE FADE
      // ==================================================

      const FADE_START = 2.8;
      const FADE_DURATION = 0.5;

      tl.to(
        content,
        {
          opacity: 0,
          y: -24,
          filter: 'blur(8px)',
          duration: FADE_DURATION,
          ease: 'power2.inOut',
        },
        FADE_START,
      );

      tl.to(
        infinity,
        {
          opacity: 0,
          scale: 1.25,
          duration: FADE_DURATION,
          ease: 'power2.inOut',
        },
        FADE_START,
      );

      tl.to(
        sky,
        {
          opacity: 0,
          y: 40,
          duration: FADE_DURATION,
          ease: 'power2.inOut',
        },
        FADE_START,
      );

      tl.to(
        frame,
        {
          opacity: 0,
          duration: FADE_DURATION,
          ease: 'power2.inOut',
        },
        FADE_START,
      );

      tl.to(
        glow,
        {
          opacity: 0,
          duration: FADE_DURATION,
          ease: 'power2.inOut',
        },
        FADE_START,
      );

      // ==================================================
      // PHASE 7
      // PROJECTS REVEAL
      // ==================================================

      const LINE_START = FADE_START + FADE_DURATION;

      // Horizontal line expands
      tl.to(
        box,
        {
          w: () => layer.offsetWidth,

          duration: 0.5,

          ease: 'power2.out',

          onUpdate: applyBox,
        },
        LINE_START,
      );

      // Vertical expansion
      tl.to(
        box,
        {
          h: () => layer.offsetHeight,

          r: 0,

          duration: 0.8,

          ease: 'power3.inOut',

          onUpdate: applyBox,
        },
        LINE_START + 0.5,
      );

      // Projects scale into place
      tl.to(
        inner,
        {
          scale: 1,

          duration: 0.8,

          ease: 'power2.out',
        },
        LINE_START + 0.5,
      );

      // ==================================================
      // PHASE 8
      // PROJECTS SCROLL
      // ==================================================

      tl.to(
        inner,
        {
          y: () => -overflow(),

          duration: 1,

          ease: 'none',
        },
        LINE_START + 1.3,
      );

      // --------------------------------------------------
      // REFRESH
      // --------------------------------------------------

      requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });
    }, wrap);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <div ref={wrapRef} className="relative h-svh w-full overflow-hidden bg-white">
      {/* ==================================================
          HERO
      ================================================== */}

      <div
        ref={heroRef}
        className="relative will-change-transform"
        style={{
          transformOrigin: '50% 50%',
        }}
      >
        <Hero
          slides={[
            {
              type: 'video',
              src: '/videos/hero.mp4',
            },

            {
              type: 'property',

              backgroundImage: '/images/home/hero/bg.webp',

              mobileBackgroundImage: '/images/home/hero/phone-bg.webp',

              buildingImage: '/images/home/hero/altitude.webp',

              eyebrow: "THE SKY ISN'T THE LIMIT",

              title: "T'S THE SETTING",

              configuration: 'PREMIUM',

              bhk: '2, 3, 3.5 & 4 BHK',

              apartmentType: 'APARTMENTS',

              location: 'GANAPATHY',

              rera: 'TN/11/Building/0366/2024',

              reraUrl: 'www.rera.tn.gov.in',

              reraQr: '/images/home/hero/reraqr/altitude.webp',
            },

            {
              type: 'property',

              backgroundImage: '/images/home/hero/bg.webp',

              mobileBackgroundImage: '/images/home/hero/phone-bg.webp',

              buildingImage: '/images/home/hero/central16.webp',

              eyebrow: 'A RARER KIND OF ADDRESS.',

              title: 'A MORE PERSONAL KIND OF LIVING.',

              configuration: 'EXCLUSIVE',

              bhk: '4 BHK',

              apartmentType: 'MEDITERRANEAN-INSPIRED VILLAS',

              location: 'RAMANATHAPURAM | COIMBATORE',

              rera: 'TN/11/building/00261/2023',

              reraUrl: 'https://www.rera.tn.gov.in/',

              reraQr: '/images/home/hero/reraqr/central16.webp',
            },

            {
              type: 'property',

              backgroundImage: '/images/home/hero/bg.webp',

              mobileBackgroundImage: '/images/home/hero/phone-bg.webp',

              buildingImage: '/images/home/hero/lotusmeadows.webp',

              eyebrow: 'MORE ROOM TO GROW.',

              title: 'MORE REASONS TO BELONG.',

              configuration: '',

              bhk: '3 & 4 BHK',

              apartmentType: 'LIFESTYLE VILLAS',

              location: 'SARAVANAMPATTI | COIMBATORE',

              rera: 'TN/11/Building/0241/2025',

              reraUrl: 'https://www.rera.tn.gov.in/',

              reraQr: '/images/home/hero/reraqr/lotusmeadows.webp',
            },

            {
              type: 'property',

              backgroundImage: '/images/home/hero/bg.webp',

              mobileBackgroundImage: '/images/home/hero/phone-bg.webp',

              buildingImage: '/images/home/hero/harmony.webp',

              eyebrow: 'TWO WAYS TO LIVE.',

              title: 'ONE BEAUTIFULLY BALANCED ADDRESS.',

              configuration: 'PREMIUM',

              bhk: '3 BHK APARTMENTS',

              apartmentType: '3 & 4 BHK VILLAS',

              location: 'OFF AVINASHI ROAD | COIMBATORE',

              rera: 'TNRERA/11/BLG/0373/2026',

              reraUrl: 'https://www.rera.tn.gov.in/',

              reraQr: '/images/home/hero/reraqr/harmony.webp',
            },
          ]}
        />
      </div>

      {/* ==================================================
          CORE
      ================================================== */}

      <Core />

      {/* ==================================================
          PROJECTS
      ================================================== */}

      <div
        ref={projectsLayerRef}
        className="absolute inset-0 z-40 overflow-hidden bg-white"
        style={{
          clipPath: 'inset(50% 50% 50% 50%)',
        }}
      >
        <div ref={projectsInnerRef} className="absolute top-0 left-0 w-full will-change-transform">
          {children}
        </div>
      </div>
    </div>
  );
}
