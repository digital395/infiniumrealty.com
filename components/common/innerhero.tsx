'use client';

import { memo, useEffect, useRef } from 'react';
import Link from 'next/link';

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface HeroProps {
  title: string;
  homeLabel: string;
  homeHref: string;
  breadcrumbs?: readonly BreadcrumbItem[];
  eyebrow?: string;
  locationLabel?: string;
}

/* CSS only: scaling and intro run on first paint, before hydration */
const HERO_CSS = `
@media (min-width:1600px){.bp-hero{zoom:1.11}}
@media (min-width:1760px){.bp-hero{zoom:1.22}}
@media (min-width:1920px){.bp-hero{zoom:1.333}}
@media (min-width:2240px){.bp-hero{zoom:1.555}}
@media (min-width:2560px){.bp-hero{zoom:1.777}}
@media (min-width:3200px){.bp-hero{zoom:2.222}}
@media (min-width:3840px){.bp-hero{zoom:2.666}}
.bp-bar{transform:translateX(101%)}
@media (prefers-reduced-motion:no-preference){
  .bp-word{animation:bp-show 1ms linear backwards;animation-delay:calc(var(--d) + .4s)}
  .bp-bar{animation:bp-wipe .8s cubic-bezier(.42,0,.58,1) var(--d) backwards}
  .bp-rule{animation:bp-grow 1s cubic-bezier(.22,1,.36,1) .1s backwards}
  .bp-nav{animation:bp-up .7s cubic-bezier(.42,0,.58,1) 1.1s backwards}
}
@keyframes bp-show{from{opacity:0}}
@keyframes bp-wipe{0%{transform:translateX(-101%)}50%{transform:translateX(0)}100%{transform:translateX(101%)}}
@keyframes bp-grow{from{transform:scaleY(0)}}
@keyframes bp-up{from{opacity:0;transform:translateY(12px)}}
`;

interface Building {
  x: number;
  z: number;
  w: number;
  d: number;
  h: number;
  dist: number;
}
interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  z: number;
  r: number;
  p: number;
  s: number;
  sx: number;
  sy: number;
}

/** Seeded PRNG so the city is the same on every visit */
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
      if ((i === 0 && j === 0) || rnd() < 0.18) continue;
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
  out.push({ x: 0, z: 0, w: 0.9, d: 0.9, h: 5, dist: 5 });
  return out;
})();

/** Vertex bits: 1 = +x, 2 = top, 4 = +z */
const FACES = [
  { idx: [1, 3, 7, 5], n: [1, 0, 0], side: true },
  { idx: [0, 2, 6, 4], n: [-1, 0, 0], side: true },
  { idx: [4, 6, 7, 5], n: [0, 0, 1], side: true },
  { idx: [0, 2, 3, 1], n: [0, 0, -1], side: true },
  { idx: [2, 3, 7, 6], n: [0, 1, 0], side: false },
] as const;

const GROUND_Y = -1.6;
const TAU = Math.PI * 2;
const DEPTH = 18;
const FRAME_MS = 1000 / 60;
const LINK_BUCKETS = 10;
const LINK_MAX_ALPHA = 0.22;
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const easeOutCubic = (v: number) => 1 - Math.pow(1 - v, 3);
const easeOutBack = (v: number) => 1 + 2.2 * Math.pow(v - 1, 3) + 1.2 * Math.pow(v - 1, 2);

/** Unit-circle tables, built once instead of cos/sin on every frame */
function circleTable(steps: number) {
  const cos = new Float64Array(steps + 1);
  const sin = new Float64Array(steps + 1);
  for (let i = 0; i <= steps; i++) {
    const a = (i / steps) * TAU;
    cos[i] = Math.cos(a);
    sin[i] = Math.sin(a);
  }
  return { cos, sin };
}
const RING_96 = circleTable(96);
const RING_72 = circleTable(72);

const CityCanvas = memo(function CityCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const animate = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const gold = getComputedStyle(canvas).color;
    const navy = canvas.parentElement
      ? getComputedStyle(canvas.parentElement).backgroundColor
      : '#0b1b3a';

    let w = 0;
    let h = 0;
    let raf = 0;
    let time = 0;
    let last = 0;
    let nextDue = 0;
    let ready = false;
    let inView = true;
    let quality = 1; // lowered automatically on slow devices
    let costEma = 0;
    let gapEma = 0;
    let sampled = 0;
    const mouse = { x: 0, y: 0, sx: 0, sy: 0, active: false, power: 0 };
    let pointer = { cx: 0, cy: 0, moved: false };
    let particles: Particle[] = [];

    /* ---------- Reusable scratch memory (no per-frame allocation) ---------- */
    let cx = 0;
    let cy = 0;
    let F = 1;
    let cA = 1;
    let sA = 0;
    let cT = 1;
    let sT = 0;
    let rX = 0;
    let rY = 0;
    let rZ = 0;
    let sX = 0;
    let sY = 0;

    const vrx = new Float64Array(8);
    const vry = new Float64Array(8);
    const vrz = new Float64Array(8);
    const vsx = new Float64Array(8);
    const vsy = new Float64Array(8);
    const nX = new Float64Array(5);
    const nY = new Float64Array(5);
    const nZ = new Float64Array(5);
    const visible = new Uint8Array(5);
    const zc = new Float64Array(CITY.length);
    const order = CITY.map((_, i) => i);
    const byDepth = (p: number, q: number) => zc[q] - zc[p];
    const buckets: number[][] = Array.from({ length: LINK_BUCKETS }, () => []);

    /** Rotate then project one point. Results land in rX/rY/rZ and sX/sY. */
    const project = (x: number, y: number, z: number) => {
      const x1 = x * cA + z * sA;
      const z1 = -x * sA + z * cA;
      rX = x1;
      rY = y * cT + z1 * sT;
      rZ = -y * sT + z1 * cT;
      const s = F / (DEPTH + rZ);
      sX = cx + rX * s;
      sY = cy - rY * s;
    };

    const ringPath = (r: number, table: { cos: Float64Array; sin: Float64Array }) => {
      const n = table.cos.length;
      ctx.beginPath();
      for (let i = 0; i < n; i++) {
        project(table.cos[i] * r, GROUND_Y, table.sin[i] * r);
        if (i) ctx.lineTo(sX, sY);
        else ctx.moveTo(sX, sY);
      }
    };

    const addFace = (f: number) => {
      const idx = FACES[f].idx;
      ctx.moveTo(vsx[idx[0]], vsy[idx[0]]);
      ctx.lineTo(vsx[idx[1]], vsy[idx[1]]);
      ctx.lineTo(vsx[idx[2]], vsy[idx[2]]);
      ctx.lineTo(vsx[idx[3]], vsy[idx[3]]);
      ctx.closePath();
    };

    /* ---------- Particles ---------- */
    const updateParticles = (t: number, dt: number) => {
      const offX = (mouse.sx - w / 2) / w;
      const offY = (mouse.sy - h / 2) / h;
      const radius = Math.max(110, Math.min(190, w * 0.14));
      const k = dt * 60;
      const damp = Math.pow(0.92, k);
      const pushing = mouse.power > 0.01;
      const wobble = t * 0.5;

      for (let i = 0; i < particles.length; i++) {
        const s = particles[i];
        if (animate) {
          s.y -= s.s * s.z * k;
          s.x += Math.sin(wobble + s.p) * 0.06 * s.z * k;

          if (pushing) {
            const dx = s.sx - mouse.sx;
            const dy = s.sy - mouse.sy;
            const d = Math.sqrt(dx * dx + dy * dy);
            if (d < radius && d > 0.1) {
              const q = 1 - d / radius;
              const f = q * q * 1.35 * s.z * mouse.power * k;
              s.vx += ((dx - dy * 0.35) / d) * f;
              s.vy += ((dy + dx * 0.35) / d) * f;
            }
          }

          s.x += s.vx * k;
          s.y += s.vy * k;
          s.vx *= damp;
          s.vy *= damp;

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

    /** Links are grouped into alpha buckets so we stroke ~10 paths, not thousands */
    const drawLinks = () => {
      const maxD = Math.max(80, Math.min(120, w * 0.09));
      const maxD2 = maxD * maxD;
      const n = particles.length;
      for (let b = 0; b < LINK_BUCKETS; b++) buckets[b].length = 0;

      for (let i = 0; i < n; i++) {
        const a = particles[i];
        for (let j = i + 1; j < n; j++) {
          const b = particles[j];
          const dx = a.sx - b.sx;
          if (dx > maxD || dx < -maxD) continue;
          const dy = a.sy - b.sy;
          const d2 = dx * dx + dy * dy;
          if (d2 < maxD2) {
            const alpha = (1 - d2 / maxD2) * Math.min(a.z, b.z); // 0..1
            const bi = Math.min(LINK_BUCKETS - 1, (alpha * LINK_BUCKETS) | 0);
            buckets[bi].push(a.sx, a.sy, b.sx, b.sy);
          }
        }
      }

      ctx.strokeStyle = gold;
      ctx.lineWidth = 0.6;
      for (let b = 0; b < LINK_BUCKETS; b++) {
        const seg = buckets[b];
        if (!seg.length) continue;
        ctx.globalAlpha = ((b + 0.5) / LINK_BUCKETS) * LINK_MAX_ALPHA;
        ctx.beginPath();
        for (let i = 0; i < seg.length; i += 4) {
          ctx.moveTo(seg[i], seg[i + 1]);
          ctx.lineTo(seg[i + 2], seg[i + 3]);
        }
        ctx.stroke();
      }

      if (mouse.power > 0.01) {
        const reach = maxD * 1.5;
        ctx.beginPath();
        // one path per proximity band keeps this cheap while preserving the fade
        for (let i = 0; i < n; i++) {
          const a = particles[i];
          const dx = a.sx - mouse.sx;
          const dy = a.sy - mouse.sy;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < reach) {
            ctx.globalAlpha = (1 - d / reach) * 0.4 * mouse.power;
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
      const pushing = mouse.power > 0.01;
      for (let i = 0; i < particles.length; i++) {
        const s = particles[i];
        if (s.z < minZ || s.z >= maxZ) continue;
        const twinkle = 0.5 + 0.5 * Math.sin(t * 0.9 + s.p);
        let boost = 0;
        if (pushing) {
          const dx = s.sx - mouse.sx;
          const dy = s.sy - mouse.sy;
          const d = Math.sqrt(dx * dx + dy * dy);
          boost = Math.max(0, 1 - d / 200) * 0.5 * mouse.power;
        }
        ctx.globalAlpha = Math.min(1, (0.18 + 0.4 * twinkle) * (0.5 + s.z * 0.6) + boost);
        ctx.beginPath();
        ctx.arc(s.sx, s.sy, s.r * (0.6 + s.z * 0.7) * (1 + boost * 0.8), 0, TAU);
        ctx.fill();
      }
    };

    /* ---------- Main draw ---------- */
    const draw = (t: number, dt: number) => {
      ctx.clearRect(0, 0, w, h);

      const follow = (1 - Math.pow(0.001, dt)) * 0.6;
      mouse.sx += ((mouse.active ? mouse.x : w / 2) - mouse.sx) * follow;
      mouse.sy += ((mouse.active ? mouse.y : h / 2) - mouse.sy) * follow;
      mouse.power += ((mouse.active ? 1 : 0) - mouse.power) * (1 - Math.pow(0.01, dt));
      const px = (mouse.sx - w / 2) / w;
      const py = (mouse.sy - h / 2) / h;

      const mobile = w < 768;
      const intro = animate ? easeOutCubic(clamp01(t / 2.2)) : 1;
      cx = mobile ? w / 2 : w * 0.7;
      cy = h * 0.56;
      const unit = mobile ? Math.min(w * 0.13, h * 0.11) : Math.min(w * 0.07, h * 0.13);
      F = unit * DEPTH * (0.82 + 0.18 * intro);
      const A = 0.6 + t * 0.1 + px * 1.2 + (1 - intro) * 0.9;
      const T = 0.55 + py * 0.18 + (1 - intro) * 0.12;
      cA = Math.cos(A);
      sA = Math.sin(A);
      cT = Math.cos(T);
      sT = Math.sin(T);

      // Face normals depend only on the camera, so rotate them once per frame
      for (let f = 0; f < 5; f++) {
        const n = FACES[f].n;
        const x1 = n[0] * cA + n[2] * sA;
        const z1 = -n[0] * sA + n[2] * cA;
        nX[f] = x1;
        nY[f] = n[1] * cT + z1 * sT;
        nZ[f] = -n[1] * sT + z1 * cT;
      }

      const scanY = ((t * 0.35) % 1) * 5.6;

      updateParticles(t, dt);

      if (mouse.power > 0.01) {
        ctx.fillStyle = gold;
        ctx.globalAlpha = 0.012 * mouse.power;
        for (let i = 6; i >= 1; i--) {
          ctx.beginPath();
          ctx.arc(mouse.sx, mouse.sy, i * 34, 0, TAU);
          ctx.fill();
        }
      }

      drawLinks();
      drawParticles(t, 0, 0.8);

      // Ground grid and plot boundary (all grid lines in a single stroke)
      const groundIn = animate ? easeOutCubic(clamp01((t - 0.05) / 1.1)) : 1;
      ctx.lineWidth = 0.7;
      ctx.strokeStyle = gold;
      ctx.globalAlpha = 0.16 * groundIn;
      const reach = 5.2 * groundIn;
      ctx.beginPath();
      for (let k = -4; k <= 3; k++) {
        const g = (k + 0.5) * 1.3;
        project(-reach, GROUND_Y, g);
        ctx.moveTo(sX, sY);
        project(reach, GROUND_Y, g);
        ctx.lineTo(sX, sY);
        project(g, GROUND_Y, -reach);
        ctx.moveTo(sX, sY);
        project(g, GROUND_Y, reach);
        ctx.lineTo(sX, sY);
      }
      ctx.stroke();

      ctx.setLineDash([4, 7]);
      ctx.lineDashOffset = -t * 12;
      ctx.globalAlpha = 0.4 * groundIn;
      ringPath(5.8 * groundIn, RING_96);
      ctx.stroke();
      ctx.setLineDash([]);

      // Radar pulse
      if (animate && t > 1.2) {
        const rk = (t * 0.28) % 1;
        ctx.lineWidth = 1.1;
        ctx.globalAlpha = (1 - rk) * (1 - rk) * 0.5;
        ringPath(rk * 5.8, RING_72);
        ctx.stroke();
      }

      // Buildings, far to near (sorted in place, no new arrays)
      for (let i = 0; i < CITY.length; i++) {
        const b = CITY[i];
        const y = b.h / 2 + GROUND_Y;
        const z1 = -b.x * sA + b.z * cA;
        zc[i] = -y * sT + z1 * cT;
      }
      order.sort(byDepth);

      let hasTower = false;
      let towerX = 0;
      let towerY = 0;

      for (let oi = 0; oi < order.length; oi++) {
        const bi = order[oi];
        const b = CITY[bi];
        const hero = b.h >= 5;
        const delay = hero ? 1.1 : 0.2 + b.dist * 0.11;
        const rise = animate ? easeOutBack(clamp01((t - delay) / (hero ? 1.5 : 0.9))) : 1;
        if (rise <= 0.001) continue;
        const bh = b.h * rise;

        for (let i = 0; i < 8; i++) {
          project(
            b.x + (i & 1 ? b.w : -b.w) / 2,
            (i & 2 ? bh : 0) + GROUND_Y,
            b.z + (i & 4 ? b.d : -b.d) / 2,
          );
          vrx[i] = rX;
          vry[i] = rY;
          vrz[i] = rZ;
          vsx[i] = sX;
          vsy[i] = sY;
        }

        const zcv = zc[bi];
        const depthAlpha = Math.max(0.3, Math.min(1, 1 - (zcv + 5) / 14));
        const fade = clamp01(rise * 1.6);
        const scanned = clamp01(1 - Math.abs(scanY - bh * 0.5) / 3) * 0.5;

        // Back-face culling
        let count = 0;
        for (let f = 0; f < 5; f++) {
          const c = FACES[f].idx[0];
          const show = nX[f] * vrx[c] + nY[f] * vry[c] + nZ[f] * (vrz[c] + DEPTH) < 0;
          visible[f] = show ? 1 : 0;
          if (show) count++;
        }
        if (count) {
          // 1) solid navy base for all visible faces
          ctx.beginPath();
          for (let f = 0; f < 5; f++) if (visible[f]) addFace(f);
          ctx.globalAlpha = 1;
          ctx.fillStyle = navy;
          ctx.fill();

          // 2) gold tint, sides then top
          ctx.fillStyle = gold;
          ctx.beginPath();
          let sides = false;
          for (let f = 0; f < 4; f++)
            if (visible[f]) {
              addFace(f);
              sides = true;
            }
          if (sides) {
            ctx.globalAlpha = 0.05 + scanned * 0.06;
            ctx.fill();
          }
          if (visible[4]) {
            ctx.beginPath();
            addFace(4);
            ctx.globalAlpha = 0.14 + scanned * 0.1;
            ctx.fill();
          }

          // 3) outline
          ctx.beginPath();
          for (let f = 0; f < 5; f++) if (visible[f]) addFace(f);
          ctx.strokeStyle = gold;
          ctx.lineWidth = hero ? 1.4 : 1;
          ctx.globalAlpha = depthAlpha * fade;
          ctx.stroke();
        }

        if (hero) {
          project(b.x, bh + GROUND_Y, b.z);
          hasTower = true;
          towerX = sX;
          towerY = sY;
        }
      }

      if (hasTower) {
        const pulse = 0.5 + 0.5 * Math.sin(t * 2.4);
        ctx.fillStyle = gold;
        ctx.globalAlpha = 0.12 + 0.12 * pulse;
        ctx.beginPath();
        ctx.arc(towerX, towerY, 9 + pulse * 7, 0, TAU);
        ctx.fill();
      }

      // Scan plane
      const y = scanY + GROUND_Y;
      ctx.beginPath();
      project(-5.2, y, -5.2);
      ctx.moveTo(sX, sY);
      project(5.2, y, -5.2);
      ctx.lineTo(sX, sY);
      project(5.2, y, 5.2);
      ctx.lineTo(sX, sY);
      project(-5.2, y, 5.2);
      ctx.lineTo(sX, sY);
      ctx.closePath();
      ctx.strokeStyle = gold;
      ctx.lineWidth = 1;
      ctx.globalAlpha = 0.3 * (1 - scanY / 6.5);
      ctx.stroke();
      ctx.fillStyle = gold;
      ctx.globalAlpha = 0.04;
      ctx.fill();

      drawParticles(t, 0.8, 2);
      ctx.globalAlpha = 1;
    };

    const resize = () => {
      const nw = canvas.clientWidth;
      const nh = canvas.clientHeight;
      if (!nw || !nh) return;
      // Sharp when zoomed, capped at about 3.5 million pixels, scaled down if the device is slow
      const scale = canvas.getBoundingClientRect().width / nw;
      const dpr =
        Math.min((window.devicePixelRatio || 1) * scale, 2, Math.sqrt(3.5e6 / (nw * nh))) * quality;
      const rebuild = nw !== w; // mobile address bar changes height only
      w = nw;
      h = nh;
      const bw = Math.round(w * dpr);
      const bh = Math.round(h * dpr);
      if (canvas.width !== bw || canvas.height !== bh) {
        canvas.width = bw;
        canvas.height = bh;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (rebuild) {
        mouse.sx = w / 2;
        mouse.sy = h / 2;
        const max = w < 768 ? 36 : 80;
        const count = Math.round(Math.min(max, Math.max(26, (w * h) / 11000)));
        particles = Array.from({ length: count }, () => {
          const x = Math.random() * w;
          const y = Math.random() * h;
          return {
            x,
            y,
            sx: x,
            sy: y,
            vx: 0,
            vy: 0,
            z: 0.25 + Math.random() * 0.75,
            r: Math.random() * 1.3 + 0.6,
            p: Math.random() * TAU,
            s: Math.random() * 0.3 + 0.1,
          };
        });
      }
      if (ready) draw(animate ? time : 0, 0.016);
    };

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);

      // Hold a steady 60fps even on 120/144Hz screens (half the work, same look)
      if (now < nextDue - 1) return;
      nextDue += FRAME_MS;
      if (nextDue < now) nextDue = now + FRAME_MS * 0.5;

      // Read pointer position once per frame instead of on every pointer event
      if (pointer.moved) {
        pointer.moved = false;
        const r = canvas.getBoundingClientRect();
        const ratio = w / r.width; // converts screen pixels when zoomed
        const x = (pointer.cx - r.left) * ratio;
        const y = (pointer.cy - r.top) * ratio;
        mouse.active = x >= 0 && x <= w && y >= 0 && y <= h;
        mouse.x = x;
        mouse.y = y;
      }

      const gap = now - last;
      const dt = Math.max(0, Math.min(gap / 1000, 0.05));
      last = now;
      time += dt;

      const t0 = performance.now();
      draw(time, dt);
      const cost = performance.now() - t0;

      // Adaptive quality: step the canvas resolution down if this device struggles
      costEma = costEma ? costEma * 0.92 + cost * 0.08 : cost;
      gapEma = gapEma ? gapEma * 0.92 + gap * 0.08 : gap;
      sampled++;
      if (sampled > 90 && quality > 0.56 && (costEma > 9 || gapEma > 24)) {
        quality = Math.max(0.55, quality - 0.15);
        sampled = 0;
        costEma = 0;
        gapEma = 0;
        resize();
      }
    };
    const start = () => {
      if (!ready || raf || !animate || !inView || document.hidden) return;
      last = performance.now();
      nextDue = last;
      raf = requestAnimationFrame(frame);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };

    const onMove = (e: PointerEvent) => {
      if (!inView) return;
      pointer.cx = e.clientX;
      pointer.cy = e.clientY;
      pointer.moved = true;
    };
    const onLeave = () => {
      mouse.active = false;
      pointer.moved = false;
    };
    const onVisibility = () => (document.hidden ? stop() : start());

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    const intersectionObserver = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      if (inView) start();
      else {
        stop();
        mouse.active = false;
        pointer.moved = false;
      }
    });
    intersectionObserver.observe(canvas);
    if (animate) {
      window.addEventListener('pointermove', onMove, { passive: true });
      document.documentElement.addEventListener('mouseleave', onLeave);
    }
    document.addEventListener('visibilitychange', onVisibility);

    // Let the page finish its first paint before the canvas starts working
    const boot = window.setTimeout(() => {
      ready = true;
      resize();
      if (!animate) draw(0, 0.016);
      start();
    }, 200);

    return () => {
      window.clearTimeout(boot);
      stop();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="text-brand-gold pointer-events-none absolute inset-0 h-full w-full opacity-50 md:opacity-100"
    />
  );
});

export default function Hero({ title, homeLabel, homeHref, breadcrumbs = [] }: HeroProps) {
  return (
    <section className="bp-hero bg-brand-navy relative flex min-h-80 w-full items-center overflow-hidden sm:min-h-90 md:min-h-100 lg:min-h-112">
      <style>{HERO_CSS}</style>

      <div
        aria-hidden="true"
        className="bg-brand-gold/15 absolute top-1/2 right-[8%] h-72 w-72 -translate-y-1/2 rounded-full blur-[120px] sm:h-104 sm:w-104"
      />

      <CityCanvas />

      <span
        aria-hidden="true"
        className="bp-rule via-brand-gold absolute top-0 bottom-0 left-0 w-px origin-top bg-linear-to-b from-transparent to-transparent"
      />
      <div
        aria-hidden="true"
        className="via-brand-gold/70 absolute right-0 bottom-0 left-0 h-px bg-linear-to-r from-transparent to-transparent"
      />

      <div className="pointer-events-none relative z-10 mx-auto w-full max-w-7xl px-4 pt-28 pb-16 sm:px-6 md:px-10 md:pt-32 md:pb-20 lg:pt-36">
        <div className="flex min-w-0 flex-col items-start text-left md:max-w-[52%]">
          <h1
            aria-label={title}
            className="max-w-full text-[clamp(32px,11vw,44px)] leading-[1.05] font-normal tracking-[-1.5px] wrap-anywhere text-white sm:text-[52px] md:text-[60px] lg:text-[68px]"
          >
            {title.split(' ').map((word, i) => (
              <span
                key={`${word}-${i}`}
                aria-hidden="true"
                style={{ '--d': `${0.25 + i * 0.14}s` } as React.CSSProperties}
                className="relative mr-[0.25em] inline-block max-w-full overflow-hidden pb-[0.12em] align-bottom"
              >
                <span className="bp-word inline-block">{word}</span>
                <span className="bp-bar bg-brand-gold absolute inset-0" />
              </span>
            ))}
          </h1>

          <nav
            aria-label="Breadcrumb"
            className="bp-nav pointer-events-auto mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] font-medium tracking-[0.18em] uppercase sm:text-[13px]"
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
                <div key={`${item.label}-${index}`} className="flex min-w-0 items-center gap-3">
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
          </nav>
        </div>
      </div>
    </section>
  );
}
