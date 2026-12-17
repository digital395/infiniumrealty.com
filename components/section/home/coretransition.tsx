'use client';

import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Core from './core';
import AboutInfinium from './about';

gsap.registerPlugin(ScrollTrigger);

export default function HeroCoreTransition() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const wrap = wrapRef.current;
    const heroBox = heroRef.current;
    if (!wrap || !heroBox) return;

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
      const horizon = q<HTMLElement>('.core-horizon');

      const flT = q<HTMLElement>('.core-fl-t');
      const flR = q<HTMLElement>('.core-fl-r');
      const flB = q<HTMLElement>('.core-fl-b');
      const flL = q<HTMLElement>('.core-fl-l');

      const ticks = qa<HTMLElement>('.core-tick');
      const loops = qa<SVGPathElement>('.core-loop');
      const comets = qa<SVGGElement>('.core-comet-wrap');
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
      // CURTAIN
      // --------------------------------------------------

      const curtain = { p: 100 };

      const applyCurtain = () => {
        const value = `polygon(0 ${curtain.p}%, 100% ${curtain.p}%, 100% 100%, 0 100%)`;
        core.style.setProperty('clip-path', value);
        core.style.setProperty('-webkit-clip-path', value);
        edge.style.top = `${curtain.p}%`;
      };

      applyCurtain();

      // --------------------------------------------------
      // INITIAL STATES
      // --------------------------------------------------

      gsap.set(edge, { opacity: 1 });
      gsap.set(glow, { opacity: 0 });

      gsap.set(flT, { scaleX: 0, transformOrigin: '0% 50%' });
      gsap.set(flR, { scaleY: 0, transformOrigin: '50% 0%' });
      gsap.set(flB, { scaleX: 0, transformOrigin: '100% 50%' });
      gsap.set(flL, { scaleY: 0, transformOrigin: '50% 100%' });

      gsap.set(ticks, { opacity: 0 });
      gsap.set(loops, { strokeDashoffset: 1 });
      gsap.set(infinity, { opacity: 1, scale: 1, transformOrigin: '50% 50%' });
      gsap.set(comets, { opacity: 0 });
      gsap.set(horizon, { scaleX: 0, transformOrigin: '50% 50%' });

      gsap.set(chars, { opacity: 0, y: 30, filter: 'blur(10px)' });

      rules.forEach((r, i) => {
        gsap.set(r, { scaleX: 0, transformOrigin: i === 0 ? '100% 50%' : '0% 50%' });
      });

      gsap.set(mark, { opacity: 0, scale: 0.6, transformOrigin: '50% 50%' });

      gsap.set(zoom, { scale: 1.12, transformOrigin: '50% 50%', force3D: true });

      // --------------------------------------------------
      // MAIN TIMELINE — ONE SCROLL PLAYS EVERYTHING
      //
      // The whole sequence (curtain, frame, infinity, buildings, text) is the
      // timeline below. It is tied to the scrollbar, but it SNAPS to its two
      // ends: the first scroll tick in any direction auto-plays the entire
      // sequence to the end (or back to the start), so you never have to
      // keep scrolling to see the next part.
      // --------------------------------------------------

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrap,
          start: 'top top',
          end: '+=900', // short pin; the snap does the rest
          scrub: 0.6,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          refreshPriority: 1,
          snap: {
            snapTo: [0, 1], // only rest fully closed or fully revealed
            directional: true, // a small scroll in a direction goes to that end
            duration: { min: 2, max: 3.4 }, // seconds the auto-play takes
            delay: 0,
            ease: 'power1.inOut',
          },
        },
      });

      // PHASE 1 — CURTAIN + HERO
      tl.to(curtain, { p: 0, duration: 1, ease: 'power2.inOut', onUpdate: applyCurtain }, 0);
      tl.to(edge, { opacity: 0, duration: 0.2, ease: 'power1.out' }, 0.85);
      tl.to(zoom, { scale: 1, duration: 1, ease: 'power2.out' }, 0);
      tl.to(heroBox, { scale: 1.06, y: -120, duration: 1, ease: 'power2.inOut' }, 0);
      tl.to(glow, { opacity: 1, duration: 0.8, ease: 'power1.out' }, 0.3);

      // PHASE 2 — FRAME + HORIZON
      tl.to(flT, { scaleX: 1, duration: 0.45, ease: 'power2.inOut' }, 0.6);
      tl.to(flR, { scaleY: 1, duration: 0.35, ease: 'power2.inOut' }, 1.0);
      tl.to(flB, { scaleX: 1, duration: 0.45, ease: 'power2.inOut' }, 1.35);
      tl.to(flL, { scaleY: 1, duration: 0.35, ease: 'power2.inOut' }, 1.7);
      tl.to(ticks, { opacity: 1, duration: 0.3, stagger: 0.05 }, 1.8);
      tl.to(horizon, { scaleX: 1, duration: 0.8, ease: 'power2.out' }, 0.7);

      // PHASE 3 — INFINITY
      tl.to(
        loops,
        { strokeDashoffset: 0, duration: 1.2, ease: 'power2.inOut', stagger: 0.03 },
        0.5,
      );
      tl.to(comets, { opacity: 1, duration: 0.4 }, 2.1);

      // PHASE 4 — TEXT
      const WORD_START = 1.7;

      tl.to(
        chars,
        {
          opacity: 1,
          y: 0,
          filter: 'blur(0px)',
          duration: 0.6,
          ease: 'power3.out',
          stagger: { amount: 0.7, from: 'start' },
        },
        WORD_START,
      );

      tl.to(rules, { scaleX: 1, duration: 0.5, ease: 'power2.out' }, WORD_START + 0.7);

      tl.to(
        mark,
        { opacity: 1, scale: 1, duration: 0.4, ease: 'back.out(1.6)' },
        WORD_START + 0.95,
      );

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
      {/* HERO */}
      <div
        ref={heroRef}
        className="relative will-change-transform"
        style={{ transformOrigin: '50% 50%' }}
      >
        <AboutInfinium />
      </div>

      {/* CORE */}
      <Core />
    </div>
  );
}
