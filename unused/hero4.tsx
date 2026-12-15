'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';

const ease = [0.42, 0, 0.58, 1] as const;

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface HeroProps {
  title: string;
  /** @deprecated unused */
  backgroundImage?: string;
  /** @deprecated unused */
  mobileBackgroundImage?: string;
  homeLabel: string;
  homeHref: string;
  breadcrumbs?: readonly BreadcrumbItem[];
  eyebrow?: string;
  locationLabel?: string;
}

type V3 = { x: number; y: number; z: number };

/** Fixed pseudo-random value, so the city never changes between renders */
const hash = (n: number) => {
  const s = Math.sin(n * 127.1) * 43758.5453;
  return s - Math.floor(s);
};

const CITY = (() => {
  const out: { x: number; z: number; w: number; h: number }[] = [];
  for (let i = -3; i <= 3; i++) {
    for (let j = -3; j <= 3; j++) {
      const k = (i + 3) * 7 + j + 4;
      if ((i === 0 && j === 0) || hash(k) < 0.18) continue;
      const boost = 1 + Math.max(0, 1 - Math.hypot(i, j) / 4.2) * 1.6;
      out.push({ x: i * 1.3, z: j * 1.3, w: 0.65 + hash(k + 50) * 0.25, h: (0.5 + hash(k + 99)) * boost });
    }
  }
  out.push({ x: 0, z: 0, w: 0.95, h: 5 });
  return out;
})();

/** Vertex bits: 1 = +x, 2 = top, 4 = +z. `light` shades each side differently */
const FACES = [
  { idx: [1, 3, 7, 5], n: [1, 0, 0], light: 0.16 },
  { idx: [0, 2, 6, 4], n: [-1, 0, 0], light: 0.05 },
  { idx: [4, 6, 7, 5], n: [0, 0, 1], light: 0.09 },
  { idx: [0, 2, 3, 1], n: [0, 0, -1], light: 0.12 },
  { idx: [2, 3, 7, 6], n: [0, 1, 0], light: 0.28 },
] as const;

const GY = -1.6;

function CityCanvas({ animate }: { animate: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const gold = getComputedStyle(canvas).color;
    const navy = getComputedStyle(canvas.parentElement!).backgroundColor;
    let w = 0;
    let h = 0;
    let raf = 0;
    let target = 0;
    let sway = 0;

    const path = (pts: number[][], close = true) => {
      ctx.beginPath();
      pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
      if (close) ctx.closePath();
    };
    const paint = (color: string, alpha: number, stroke = false, width = 1) => {
      ctx.globalAlpha = alpha;
      if (stroke) {
        ctx.strokeStyle = color;
        ctx.lineWidth = width;
        ctx.stroke();
      } else {
        ctx.fillStyle = color;
        ctx.fill();
      }
    };

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      sway += (target - sway) * 0.05;

      const mobile = w < 768;
      const cx = mobile ? w / 2 : w * 0.71;
      const cy = h * 0.57;
      const D = 18;
      const F = D * Math.min(w * (mobile ? 0.12 : 0.065), h * 0.125);
      const A = 0.6 + t * 0.08 + sway;
      const cA = Math.cos(A);
      const sA = Math.sin(A);
      const cT = Math.cos(0.5);
      const sT = Math.sin(0.5);

      const rot = (x: number, y: number, z: number): V3 => {
        const z1 = -x * sA + z * cA;
        return { x: x * cA + z * sA, y: y * cT + z1 * sT, z: -y * sT + z1 * cT };
      };
      const proj = (p: V3) => [cx + (p.x * F) / (D + p.z), cy - (p.y * F) / (D + p.z)];
      const mix = (a: number[], b: number[], f: number) => [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];
      const ring = (r: number, y: number) =>
        Array.from({ length: 72 }, (_, i) => {
          const a = (i / 72) * Math.PI * 2;
          return proj(rot(Math.cos(a) * r, y + GY, Math.sin(a) * r));
        });

      // Ground: street grid and surveyed boundary
      for (let k = -4; k <= 3; k++) {
        const g = (k + 0.5) * 1.3;
        path([proj(rot(-5.2, GY, g)), proj(rot(5.2, GY, g))], false);
        paint(gold, 0.16, true, 0.7);
        path([proj(rot(g, GY, -5.2)), proj(rot(g, GY, 5.2))], false);
        paint(gold, 0.16, true, 0.7);
      }
      ctx.setLineDash([4, 7]);
      ctx.lineDashOffset = -t * 10;
      path(ring(5.9, 0));
      paint(gold, 0.45, true);
      ctx.setLineDash([]);

      const scan = ((t * 0.22) % 1) * 6;

      // Far to near, so closer buildings cover the ones behind
      const order = CITY.map((b, id) => ({ ...b, id, depth: rot(b.x, 0, b.z).z })).sort((a, b) => b.depth - a.depth);

      for (const b of order) {
        const V = Array.from({ length: 8 }, (_, i) =>
          rot(b.x + (i & 1 ? b.w : -b.w) / 2, (i & 2 ? b.h : 0) + GY, b.z + (i & 4 ? b.w : -b.w) / 2),
        );
        const near = Math.max(0.35, Math.min(1, 1 - (b.depth + 5) / 14));

        FACES.forEach((face, fi) => {
          const n = rot(face.n[0], face.n[1], face.n[2]);
          const v = V[face.idx[0]];
          if (n.x * v.x + n.y * v.y + n.z * (v.z + D) >= 0) return;

          const p = face.idx.map((i) => proj(V[i]));
          path(p);
          paint(navy, 1);
          paint(gold, face.light);
          paint(gold, near * 0.85, true, b.h >= 5 ? 1.3 : 0.8);
          if (fi === 4) return;

          // Windows: some lit, all flashing as the scan passes
          const floors = Math.floor(b.h / 0.36);
          for (let f = 0; f < floors; f++) {
            const lo = (f * 0.36 + 0.1) / b.h;
            const hi = (f * 0.36 + 0.27) / b.h;
            const hot = Math.abs(f * 0.36 - scan) < 0.25;
            for (let c = 0; c < 3; c++) {
              const lit = hash(b.id * 97 + fi * 31 + f * 7 + c) > 0.68;
              const at = (u: number, y: number) => mix(mix(p[0], p[1], y), mix(p[3], p[2], y), u);
              const u = 0.12 + c * 0.28;
              path([at(u, lo), at(u, hi), at(u + 0.18, hi), at(u + 0.18, lo)]);
              paint(hot ? '#fff' : gold, hot ? 0.9 : near * (lit ? 0.8 : 0.1));
            }
          }
        });

        // Spire and beacon on the landmark tower
        if (b.h >= 5) {
          const tip = proj(rot(0, b.h + 0.9 + GY, 0));
          path([proj(rot(0, b.h + GY, 0)), tip], false);
          paint(gold, 1, true, 1.5);
          ctx.beginPath();
          ctx.arc(tip[0], tip[1], 2.5, 0, Math.PI * 2);
          paint('#fff', 0.5 + 0.5 * Math.sin(t * 3));
        }
      }

      path(ring(5.2, scan));
      paint(gold, 0.35 * (1 - scan / 6), true);
      ctx.globalAlpha = 1;
    };

    let time = 0;
    let last = 0;
    const frame = (now: number) => {
      time += Math.min((now - last) / 1000, 0.05);
      last = now;
      draw(time);
      raf = requestAnimationFrame(frame);
    };

    const resize = new ResizeObserver(() => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw(time);
    });
    resize.observe(canvas);

    const visible = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(raf);
      if (!entry.isIntersecting || !animate) return;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    });
    visible.observe(canvas);

    const onMove = (e: PointerEvent) => {
      target = (e.clientX / window.innerWidth - 0.5) * 0.9;
    };
    if (animate) window.addEventListener('pointermove', onMove);

    return () => {
      cancelAnimationFrame(raf);
      resize.disconnect();
      visible.disconnect();
      window.removeEventListener('pointermove', onMove);
    };
  }, [animate]);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="text-brand-gold pointer-events-none absolute inset-0 h-full w-full opacity-40 md:opacity-100"
    />
  );
}

export default function Hero({
  title,
  homeLabel,
  homeHref,
  breadcrumbs = [],
  eyebrow = 'Infinium Realty',
  locationLabel = 'Coimbatore · 11.0168° N, 76.9558° E',
}: HeroProps) {
  const animate = !useReducedMotion();

  return (
    <section className="bg-brand-navy relative flex min-h-96 w-full items-center overflow-hidden lg:min-h-[32rem]">
      <div aria-hidden="true" className="bg-brand-gold/20 absolute top-1/2 right-[10%] h-96 w-96 -translate-y-1/2 rounded-full blur-[130px]" />
      <CityCanvas animate={animate} />
      <div aria-hidden="true" className="via-brand-gold/70 absolute inset-x-0 bottom-0 h-px bg-linear-to-r from-transparent to-transparent" />

      <div className="pointer-events-none relative z-10 mx-auto w-full max-w-7xl px-6 py-16 md:px-10">
        <motion.div
          initial={animate ? { opacity: 0, y: 16 } : false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease }}
          className="md:max-w-[50%]"
        >
          <p className="text-brand-gold mb-4 flex items-center gap-3 text-sm font-semibold tracking-[0.25em] uppercase">
            <span className="bg-brand-gold h-px w-12" />
            {eyebrow}
          </p>
          <h1 className="text-[44px] leading-[1.05] font-normal tracking-[-1.5px] text-balance text-white sm:text-[56px] lg:text-[68px]">
            {title}
          </h1>
          <nav
            aria-label="Breadcrumb"
            className="pointer-events-auto mt-7 inline-flex flex-wrap items-center gap-3 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm backdrop-blur-md"
          >
            <Link href={homeHref} className="hover:text-brand-gold text-white transition-colors">{homeLabel}</Link>
            {breadcrumbs.map((item, i) => {
              const last = i === breadcrumbs.length - 1;
              return (
                <span key={`${item.label}-${i}`} className="flex items-center gap-3">
                  <span aria-hidden="true" className="text-white/40">/</span>
                  {item.href && !last ? (
                    <Link href={item.href} className="hover:text-brand-gold text-white/80">{item.label}</Link>
                  ) : (
                    <span aria-current={last ? 'page' : undefined} className="text-brand-gold">{item.label}</span>
                  )}
                </span>
              );
            })}
          </nav>
        </motion.div>
      </div>

      <div aria-hidden="true" className="absolute right-5 bottom-4 font-mono text-[11px] tracking-[0.2em] text-white/55 uppercase sm:right-8">
        {locationLabel}
      </div>
    </section>
  );
}
