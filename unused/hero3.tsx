'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';

const easeInOut = [0.42, 0, 0.58, 1] as const;
const easeOut = [0.22, 1, 0.36, 1] as const;

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface HeroProps {
  title: string;
  /** @deprecated Images are no longer used. Safe to remove from callers. */
  backgroundImage?: string;
  /** @deprecated Images are no longer used. Safe to remove from callers. */
  mobileBackgroundImage?: string;
  homeLabel: string;
  homeHref: string;
  breadcrumbs?: readonly BreadcrumbItem[];
  /** Small gold line above the title */
  eyebrow?: string;
  /** Blueprint-style coordinate tag, bottom right */
  locationLabel?: string;
}

/* -------------------------------------------------------------------------- */
/*  "Blueprint City": a 3D wireframe township that builds itself, rotates,    */
/*  scans upward, and floats in a mouse-reactive particle field               */
/* -------------------------------------------------------------------------- */

interface Building {
  x: number;
  z: number;
  w: number;
  d: number;
  h: number;
  dist: number;
}

interface V3 {
  x: number;
  y: number;
  z: number;
}

interface Particle {
  x: number; // home position (screen space, before parallax)
  y: number;
  vx: number; // velocity added by the cursor / drift
  vy: number;
  z: number; // depth layer 0.25 (far) .. 1 (near)
  r: number;
  p: number; // twinkle phase
  s: number; // base rise speed
  sx: number; // computed screen position
  sy: number;
}

/** Seeded PRNG so the city is identical on server and client every time */
function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const CITY: Building[] = (() => {
  const rnd = mulberry32(2026);
  const out: Building[] = [];
  for (let i = -3; i <= 3; i++) {
    for (let j = -3; j <= 3; j++) {
      if (i === 0 && j === 0) continue;
      if (rnd() < 0.18) continue;
      const dist = Math.hypot(i, j);
      const boost = 1 + Math.max(0, 1 - dist / 4.2) * 1.8;
      out.push({
        x: i * 1.3 + (rnd() - 0.5) * 0.2,
        z: j * 1.3 + (rnd() - 0.5) * 0.2,
        w: 0.6 + rnd() * 0.3,
        d: 0.6 + rnd() * 0.3,
        h: (0.5 + rnd() * 1.1) * boost,
        dist,
      });
    }
  }
  // The signature tower in the middle (rises last)
  out.push({ x: 0, z: 0, w: 0.9, d: 0.9, h: 5, dist: 5 });
  return out;
})();

/**
 * Box faces. Vertex bits: 1 = +x, 2 = top, 4 = +z.
 * idx order is [bottomA, topA, topB, bottomB] for side faces.
 */
const FACES = [
  { idx: [1, 3, 7, 5], n: [1, 0, 0], side: true },
  { idx: [0, 2, 6, 4], n: [-1, 0, 0], side: true },
  { idx: [4, 6, 7, 5], n: [0, 0, 1], side: true },
  { idx: [0, 2, 3, 1], n: [0, 0, -1], side: true },
  { idx: [2, 3, 7, 6], n: [0, 1, 0], side: false },
] as const;

const GROUND_Y = -1.6;
const TAU = Math.PI * 2;

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const easeOutCubic = (v: number) => 1 - Math.pow(1 - v, 3);
const easeOutBack = (v: number) => {
  const c1 = 1.2;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(v - 1, 3) + c1 * Math.pow(v - 1, 2);
};

function CityCanvas({ animate }: { animate: boolean }) { 
                                                                                                                                                                                                                                                                                                                                                                                                                                                               
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    // Colours come from your real Tailwind theme (brand-gold text, brand-navy parent bg)
    const gold = getComputedStyle(canvas).color;
    const navy = canvas.parentElement
      ? getComputedStyle(canvas.parentElement).backgroundColor
      : '#0b1b3a';
    const white = '#ffffff';

    let w = 0;
    let h = 0;
    let raf = 0;
    let inView = true;
    const mouse = { x: 0, y: 0, sx: 0, sy: 0, active: false, power: 0 };
    let particles: Particle[] = [];

    /* ------------------------------ Particles ------------------------------ */

    const updateParticles = (t: number, dt: number) => {
      // Parallax: far layers barely move, near layers shift more with the cursor
      const offX = (mouse.sx - w / 2) / w;
      const offY = (mouse.sy - h / 2) / h;
      const radius = Math.max(110, Math.min(190, w * 0.14));
      const k = dt * 60; // normalise to 60fps

      for (const s of particles) {
        if (animate) {
          // Gentle rising drift + horizontal sway
          s.y -= s.s * s.z * k;
          s.x += Math.sin(t * 0.5 + s.p) * 0.06 * s.z * k;

          // Cursor interaction: smooth repulsion with a swirl, fading in/out via mouse.power
          if (mouse.power > 0.01) {
            const dx = s.sx - mouse.sx;
            const dy = s.sy - mouse.sy;
            const d2 = dx * dx + dy * dy;
            if (d2 < radius * radius && d2 > 0.01) {
              const d = Math.sqrt(d2);
              const f = Math.pow(1 - d / radius, 2) * 1.35 * s.z * mouse.power;
              s.vx += (dx / d) * f * k + (-dy / d) * f * 0.35 * k;
              s.vy += (dy / d) * f * k + (dx / d) * f * 0.35 * k;
            }
          }

          // Integrate + damping so particles glide back into their drift
          s.x += s.vx * k;
          s.y += s.vy * k;
          const damp = Math.pow(0.92, k);
          s.vx *= damp;
          s.vy *= damp;

          // Wrap around the edges
          if (s.y < -8) {
            s.y = h + 8;
            s.x = Math.random() * w;
          } else if (s.y > h + 8) s.y = -8;
          if (s.x < -8) s.x = w + 8;
          else if (s.x > w + 8) s.x = -8;
        }

        s.sx = s.x - offX * 38 * s.z;
        s.sy = s.y - offY * 26 * s.z;
      }
    };

    const drawLinks = () => {
      const maxD = Math.max(80, Math.min(120, w * 0.09));
      const maxD2 = maxD * maxD;
      ctx.strokeStyle = gold;
      ctx.lineWidth = 0.6;

      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const dx = a.sx - b.sx;
          const dy = a.sy - b.sy;
          const d2 = dx * dx + dy * dy;
          if (d2 < maxD2) {
            ctx.globalAlpha = (1 - d2 / maxD2) * 0.16 * Math.min(a.z, b.z) * 1.4;
            ctx.beginPath();
            ctx.moveTo(a.sx, a.sy);
            ctx.lineTo(b.sx, b.sy);
            ctx.stroke();
          }
        }
        // Cursor links
        if (mouse.power > 0.01) {
          const dx = a.sx - mouse.sx;
          const dy = a.sy - mouse.sy;
          const d2 = dx * dx + dy * dy;
          const cd = maxD * 1.5;
          if (d2 < cd * cd) {
            ctx.globalAlpha = (1 - Math.sqrt(d2) / cd) * 0.4 * mouse.power;
            ctx.beginPath();
            ctx.moveTo(a.sx, a.sy);
            ctx.lineTo(mouse.sx, mouse.sy);
            ctx.stroke();
          }
        }
      }
    };

    const drawParticles = (t: number, minZ: number, maxZ: number) => {
      ctx.fillStyle = gold;
      for (const s of particles) {
        if (s.z < minZ || s.z >= maxZ) continue;
        const twinkle = 0.5 + 0.5 * Math.sin(t * 0.9 + s.p);
        // Particles close to the cursor glow brighter
        let boost = 0;
        if (mouse.power > 0.01) {
          const d = Math.hypot(s.sx - mouse.sx, s.sy - mouse.sy);
          boost = Math.max(0, 1 - d / 200) * 0.5 * mouse.power;
        }
        ctx.globalAlpha = Math.min(1, (0.18 + 0.4 * twinkle) * (0.5 + s.z * 0.6) + boost);
        ctx.beginPath();
        ctx.arc(s.sx, s.sy, s.r * (0.6 + s.z * 0.7) * (1 + boost * 0.8), 0, TAU);
        ctx.fill();
      }
    };

    /* -------------------------------- Frame -------------------------------- */

    const draw = (t: number, dt: number) => {
      ctx.clearRect(0, 0, w, h);

      // Smooth, frame-rate independent mouse follow; drifts back to centre when idle
      const tx = mouse.active ? mouse.x : w / 2;
      const ty = mouse.active ? mouse.y : h / 2;
      const follow = 1 - Math.pow(0.001, dt);
      mouse.sx += (tx - mouse.sx) * follow * 0.6;
      mouse.sy += (ty - mouse.sy) * follow * 0.6;
      mouse.power += ((mouse.active ? 1 : 0) - mouse.power) * (1 - Math.pow(0.01, dt));
      const px = (mouse.sx - w / 2) / w;
      const py = (mouse.sy - h / 2) / h;

      // ---- Camera ----
      const mobile = w < 768;
      const intro = animate ? easeOutCubic(clamp01(t / 2.2)) : 1; // camera settles in
      const cx = mobile ? w / 2 : w * 0.7;
      const cy = h * 0.56;
      const unit = mobile ? Math.min(w * 0.13, h * 0.11) : Math.min(w * 0.07, h * 0.13);
      const D = 18;
      const F = unit * D * (0.82 + 0.18 * intro);
      const A = 0.6 + t * 0.1 + px * 1.2 + (1 - intro) * 0.9; // spin + mouse + intro whip
      const T = 0.55 + py * 0.18 + (1 - intro) * 0.12; // look-down tilt
      const cA = Math.cos(A);
      const sA = Math.sin(A);
      const cT = Math.cos(T);
      const sT = Math.sin(T);

      const rot = (x: number, y: number, z: number): V3 => {
        const x1 = x * cA + z * sA;
        const z1 = -x * sA + z * cA;
        return { x: x1, y: y * cT + z1 * sT, z: -y * sT + z1 * cT };
      };
      const proj = (p: V3): [number, number] => {
        const s = F / (D + p.z);
        return [cx + p.x * s, cy - p.y * s];
      };
      const lerp3 = (a: V3, b: V3, f: number): V3 => ({
        x: a.x + (b.x - a.x) * f,
        y: a.y + (b.y - a.y) * f,
        z: a.z + (b.z - a.z) * f,
      });

      const scanY = ((t * 0.35) % 1) * 5.6;

      // ---- Particles (back + mid layers, behind the city) ----
      updateParticles(t, dt);

      // Soft cursor spotlight: stacked circles, cheap and gradient-colour-safe
      if (mouse.power > 0.01) {
        ctx.fillStyle = gold;
        for (let i = 6; i >= 1; i--) {
          ctx.globalAlpha = 0.012 * mouse.power;
          ctx.beginPath();
          ctx.arc(mouse.sx, mouse.sy, i * 34, 0, TAU);
          ctx.fill();
        }
      }

      drawLinks();
      drawParticles(t, 0, 0.8);

      // ---- Ground: street grid + dashed plot boundary ----
      const groundIn = animate ? easeOutCubic(clamp01((t - 0.05) / 1.1)) : 1;
      ctx.lineWidth = 0.7;
      ctx.strokeStyle = gold;
      ctx.globalAlpha = 0.16 * groundIn;
      const reach = 5.2 * groundIn;
      for (let k = -4; k <= 3; k++) {
        const g = (k + 0.5) * 1.3;
        const a1 = proj(rot(-reach, GROUND_Y, g));
        const a2 = proj(rot(reach, GROUND_Y, g));
        const b1 = proj(rot(g, GROUND_Y, -reach));
        const b2 = proj(rot(g, GROUND_Y, reach));
        ctx.beginPath();
        ctx.moveTo(a1[0], a1[1]);
        ctx.lineTo(a2[0], a2[1]);
        ctx.moveTo(b1[0], b1[1]);
        ctx.lineTo(b2[0], b2[1]);
        ctx.stroke();
      }

      ctx.setLineDash([4, 7]);
      ctx.lineDashOffset = -t * 12;
      ctx.globalAlpha = 0.4 * groundIn;
      ctx.beginPath();
      for (let k = 0; k <= 96; k++) {
        const a = (k / 96) * TAU;
        const p = proj(rot(Math.cos(a) * 5.8 * groundIn, GROUND_Y, Math.sin(a) * 5.8 * groundIn));
        if (k === 0) ctx.moveTo(p[0], p[1]);
        else ctx.lineTo(p[0], p[1]);
      }
      ctx.stroke();
      ctx.setLineDash([]);

      // ---- Radar pulse expanding from the tower base ----
      if (animate && t > 1.2) {
        const rk = ((t * 0.28) % 1);
        const rr = rk * 5.8;
        ctx.strokeStyle = gold;
        ctx.lineWidth = 1.1;
        ctx.globalAlpha = (1 - rk) * (1 - rk) * 0.5;
        ctx.beginPath();
        for (let k = 0; k <= 72; k++) {
          const a = (k / 72) * TAU;
          const p = proj(rot(Math.cos(a) * rr, GROUND_Y, Math.sin(a) * rr));
          if (k === 0) ctx.moveTo(p[0], p[1]);
          else ctx.lineTo(p[0], p[1]);
        }
        ctx.stroke();
      }

      // ---- Buildings (painter's algorithm, far to near, hidden faces culled) ----
      const items = CITY.map((b) => ({ b, zc: rot(b.x, b.h / 2 + GROUND_Y, b.z).z })).sort(
        (p, q) => q.zc - p.zc,
      );

      let towerTop: [number, number] | null = null;

      for (const { b, zc } of items) {
        const hero = b.h >= 5;

        // Staggered rise: buildings grow outward-in, tower last, with a slight overshoot
        const delay = hero ? 1.1 : 0.2 + b.dist * 0.11;
        const rise = animate ? easeOutBack(clamp01((t - delay) / (hero ? 1.5 : 0.9))) : 1;
        if (rise <= 0.001) continue;
        const bh = b.h * rise;

        const hw = b.w / 2;
        const hd = b.d / 2;
        const V: V3[] = [];
        for (let i = 0; i < 8; i++) {
          V.push(
            rot(
              b.x + (i & 1 ? hw : -hw),
              (i & 2 ? bh : 0) + GROUND_Y,
              b.z + (i & 4 ? hd : -hd),
            ),
          );
        }
        const depthAlpha = Math.max(0.3, Math.min(1, 1 - (zc + 5) / 14));
        const fade = clamp01(rise * 1.6);

        // Buildings brighten when the scan plane has just passed through them
        const scanned = clamp01(1 - Math.abs(scanY - bh * 0.5) / 3) * 0.5;

        for (const face of FACES) {
          const [i0, i1, i2, i3] = face.idx;
          const verts = [V[i0], V[i1], V[i2], V[i3]];
          const center = {
            x: (verts[0].x + verts[1].x + verts[2].x + verts[3].x) / 4,
            y: (verts[0].y + verts[1].y + verts[2].y + verts[3].y) / 4,
            z: (verts[0].z + verts[1].z + verts[2].z + verts[3].z) / 4,
          };
          const n = rot(face.n[0], face.n[1], face.n[2]);
          // Camera sits at z = -D; face is visible if its normal points toward it
          if (n.x * center.x + n.y * center.y + n.z * (center.z + D) >= 0) continue;

          const pts = verts.map(proj);
          ctx.beginPath();
          ctx.moveTo(pts[0][0], pts[0][1]);
          for (let k = 1; k < 4; k++) ctx.lineTo(pts[k][0], pts[k][1]);
          ctx.closePath();

          // Solid navy hides what is behind, then a gold tint gives it body
          ctx.globalAlpha = 1;
          ctx.fillStyle = navy;
          ctx.fill();
          ctx.fillStyle = gold;
          ctx.globalAlpha = (face.side ? 0.05 : 0.14) + scanned * (face.side ? 0.06 : 0.1);
          ctx.fill();

          ctx.strokeStyle = gold;
          ctx.lineWidth = hero ? 1.4 : 1;
          ctx.globalAlpha = depthAlpha * fade;
          ctx.stroke();

          // Floor lines; the ones the scan plane is crossing flash white
        //   if (face.side) {
        //     for (let y = 0.45; y < bh - 0.1; y += 0.45) {
        //       const f = y / bh;
        //       const p1 = proj(lerp3(V[i0], V[i1], f));
        //       const p2 = proj(lerp3(V[i3], V[i2], f));
        //       const hot = Math.abs(y - scanY) < 0.3;
        //       ctx.strokeStyle = hot ? white : gold;
        //       ctx.lineWidth = hot ? 1.5 : 0.6;
        //       ctx.globalAlpha = (hot ? 0.95 : depthAlpha * 0.22) * fade;
        //       ctx.beginPath();
        //       ctx.moveTo(p1[0], p1[1]);
        //       ctx.lineTo(p2[0], p2[1]);
        //       ctx.stroke();
        //     }
        //   }
        }

        if (hero) {
          const top = proj(rot(b.x, bh + GROUND_Y, b.z));
          towerTop = top;
        }
      }

      // ---- Pulsing beacon on top of the signature tower ----
     // ---- Pulsing glow on top of the signature tower ----
if (towerTop) {
  const pulse = 0.5 + 0.5 * Math.sin(t * 2.4);

  ctx.fillStyle = gold;
  ctx.globalAlpha = 0.12 + 0.12 * pulse;
  ctx.beginPath();
  ctx.arc(towerTop[0], towerTop[1], 9 + pulse * 7, 0, TAU);
  ctx.fill();
}
      // ---- The scan plane sweeping up through the city ----
      const sq = [
        rot(-5.2, scanY + GROUND_Y, -5.2),
        rot(5.2, scanY + GROUND_Y, -5.2),
        rot(5.2, scanY + GROUND_Y, 5.2),
        rot(-5.2, scanY + GROUND_Y, 5.2),
      ].map(proj);
      ctx.beginPath();
      ctx.moveTo(sq[0][0], sq[0][1]);
      for (let k = 1; k < 4; k++) ctx.lineTo(sq[k][0], sq[k][1]);
      ctx.closePath();
      ctx.strokeStyle = gold;
      ctx.lineWidth = 1;
      ctx.globalAlpha = 0.3 * (1 - scanY / 6.5);
      ctx.stroke();
      ctx.fillStyle = gold;
      ctx.globalAlpha = 0.04;
      ctx.fill();

      // ---- Foreground particles (nearest layer drifts in front of the city) ----
      drawParticles(t, 0.8, 2);

      ctx.globalAlpha = 1;
    };

    const buildParticles = () => {
      const count = Math.round(Math.min(80, Math.max(26, (w * h) / 11000)));
      particles = Array.from({ length: count }, () => {
        const x = Math.random() * w;
        const y = Math.random() * h;
        return {
          x,
          y,
          vx: 0,
          vy: 0,
          z: 0.25 + Math.random() * 0.75,
          r: Math.random() * 1.3 + 0.6,
          p: Math.random() * TAU,
          s: Math.random() * 0.3 + 0.1,
          sx: x,
          sy: y,
        };
      });
    };

    let time = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = rect.width;
      h = rect.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      mouse.sx = mouse.x = w / 2;
      mouse.sy = mouse.y = h / 2;
      buildParticles();
      if (!animate) draw(0, 0.016);
    };

    // ---- Loop control: pauses when off-screen or tab hidden ----
    let last = 0;
    const frame = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      time += dt;
      draw(time, dt);
      raf = requestAnimationFrame(frame);
    };
    const start = () => {
      if (raf || !animate) return;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      mouse.active = x >= 0 && x <= r.width && y >= 0 && y <= r.height;
      mouse.x = x;
      mouse.y = y;
    };
    const onLeave = () => {
      mouse.active = false;
    };
    const onVisibility = () => {
      if (document.hidden) stop();
      else if (inView) start();
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    const intersectionObserver = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      if (inView && !document.hidden) start();
      else stop();
    });
    intersectionObserver.observe(canvas);

    window.addEventListener('pointermove', onMove);
    document.documentElement.addEventListener('mouseleave', onLeave);
    document.addEventListener('visibilitychange', onVisibility);

    resize();
    start();

    return () => {
      stop();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [animate]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="text-brand-gold pointer-events-none absolute inset-0 h-full w-full opacity-50 md:opacity-100"
    />
  );
}

/* -------------------------------------------------------------------------- */
/*  Hero                                                                      */
/* -------------------------------------------------------------------------- */

export default function Hero({
  title,
  homeLabel,
  homeHref,
  breadcrumbs = [],
}: HeroProps) {
  const shouldReduceMotion = useReducedMotion();
  const animate = !shouldReduceMotion;
  const words = title.split(' ');

  return (
    <section className="bg-brand-navy relative flex min-h-80 w-full items-center overflow-hidden sm:min-h-90 md:min-h-100 lg:min-h-112">
      {/* One soft gold bloom behind the city */}
      <div
        aria-hidden="true"
        className="bg-brand-gold/15 absolute top-1/2 right-[8%] h-72 w-72 -translate-y-1/2 rounded-full blur-[120px] sm:h-[26rem] sm:w-[26rem]"
      />

      {/* 3D blueprint city + particle field */}
      <CityCanvas animate={animate} />

      {/* Left-edge gold rule */}
      <motion.span
        aria-hidden="true"
        initial={animate ? { scaleY: 0 } : false}
        animate={{ scaleY: 1 }}
        transition={{ duration: 1, delay: 0.1, ease: easeOut }}
        className="via-brand-gold absolute top-0 bottom-0 left-0 w-px origin-top bg-linear-to-b from-transparent to-transparent"
      />

      {/* Bottom hairline */}
      <div
        aria-hidden="true"
        className="via-brand-gold/70 absolute right-0 bottom-0 left-0 h-px bg-linear-to-r from-transparent to-transparent"
      />

      {/* Content */}
      <div className="pointer-events-none relative z-10 mx-auto w-full max-w-7xl px-6 pt-28 pb-16 md:px-10 md:pt-32 md:pb-20 lg:pt-36">
        <div className="flex flex-col items-start text-left md:max-w-[52%]">

          {/* Title: gold bar wipes across each word, then reveals it */}
          <h1
            aria-label={title}
            className="text-[44px] leading-[1.05] font-normal tracking-[-1.5px] text-white sm:text-[52px] md:text-[60px] lg:text-[68px]"
          >
            {words.map((word, i) => {
              const delay = 0.25 + i * 0.14;
              return (
                <span
                  key={`${word}-${i}`}
                  aria-hidden="true"
                  className="relative mr-[0.25em] inline-block overflow-hidden pb-[0.12em] align-bottom"
                >
                  <motion.span
                    className="inline-block"
                    initial={animate ? { opacity: 0 } : false}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0, delay: delay + 0.4 }}
                  >
                    {word}
                  </motion.span>
                  {animate && (
                    <motion.span
                      className="bg-brand-gold absolute inset-0"
                      initial={{ x: '-101%' }}
                      animate={{ x: ['-101%', '0%', '101%'] }}
                      transition={{ duration: 0.8, delay, times: [0, 0.5, 1], ease: easeInOut }}
                    />
                  )}
                </span>
              );
            })}
          </h1>

          {/* Breadcrumb: slim slash-separated path, no pill */}
          <motion.nav
            aria-label="Breadcrumb"
            initial={animate ? { opacity: 0, y: 12 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.1, ease: easeInOut }}
            className="pointer-events-auto mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] font-medium tracking-[0.18em] uppercase sm:text-[13px]"
          >
            <Link
              href={homeHref}
              className="hover:text-brand-gold font-bold text-white transition-colors duration-300"
            >
              {homeLabel}
            </Link>

            {breadcrumbs.map((item, index) => {
              const isLast = index === breadcrumbs.length - 1;
              return (
                <div key={`${item.label}-${index}`} className="flex items-center gap-3">
                  <span className="text-brand-gold" aria-hidden="true">
                    /
                  </span>
                  {item.href && !isLast ? (
                    <Link
                      href={item.href}
                      className="hover:text-brand-gold text-white/80 transition-colors duration-300"
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <span aria-current={isLast ? 'page' : undefined} className="text-brand-gold">
                      {item.label}
                    </span>
                  )}
                </div>
              );
            })}
          </motion.nav>
        </div>
      </div>
    </section>
  );
}
