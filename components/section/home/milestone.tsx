'use client';

import Image from 'next/image';
import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react';


export type Stat = { value: number; suffix: string; decimals?: number; label: string };

export type MilestoneData = {
  backgroundImage: string;
  items: readonly Stat[];
};


const particles = [
  { x: '6%', y: '20%', size: 3, delay: 0, duration: 8 },
  { x: '14%', y: '70%', size: 2, delay: 1.5, duration: 10 },
  { x: '23%', y: '35%', size: 3, delay: 2.5, duration: 9 },
  { x: '34%', y: '82%', size: 2, delay: 0.8, duration: 11 },
  { x: '45%', y: '18%', size: 3, delay: 2, duration: 8 },
  { x: '55%', y: '65%', size: 2, delay: 3, duration: 12 },
  { x: '65%', y: '30%', size: 3, delay: 1, duration: 9 },
  { x: '76%', y: '78%', size: 2, delay: 2.5, duration: 11 },
  { x: '86%', y: '22%', size: 3, delay: 0.5, duration: 10 },
  { x: '94%', y: '55%', size: 2, delay: 3, duration: 9 },
  { x: '11%', y: '48%', size: 2, delay: 4, duration: 12 },
  { x: '42%', y: '55%', size: 2, delay: 1, duration: 10 },
  { x: '71%', y: '50%', size: 2, delay: 2, duration: 11 },
  { x: '89%', y: '88%', size: 2, delay: 4.5, duration: 13 },
];

const blobs = [
  'top-[-45%] right-[-18%] h-[115%] w-[70%] animate-glow-1 bg-[radial-gradient(closest-side,rgba(217,183,131,0.34),rgba(217,183,131,0.16)_40%,rgba(217,183,131,0.05)_72%,transparent)]',
  'top-[5%] right-[2%] h-[65%] w-[42%] animate-glow-2 bg-[radial-gradient(closest-side,rgba(241,212,167,0.22),rgba(241,212,167,0.10)_42%,rgba(241,212,167,0.03)_72%,transparent)]',
  'top-[18%] right-[15%] h-[32%] w-[24%] animate-glow-3 bg-[radial-gradient(closest-side,rgba(241,212,167,0.22),rgba(241,212,167,0.09)_45%,transparent)]',
  'bottom-[-55%] left-[35%] h-[85%] w-[55%] animate-glow-4 bg-[radial-gradient(closest-side,rgba(184,148,88,0.22),rgba(184,148,88,0.09)_42%,rgba(184,148,88,0.03)_72%,transparent)]',
  'top-[-35%] left-[35%] h-[75%] w-[45%] animate-glow-5 bg-[radial-gradient(closest-side,rgba(15,76,129,0.5),rgba(15,76,129,0.22)_42%,rgba(15,76,129,0.06)_72%,transparent)]',
];

const glowBase = 'absolute motion-reduce:animate-none';

const EASE = 'ease-[cubic-bezier(0.22,1,0.36,1)]';
const EXPO = 'ease-[cubic-bezier(0.16,1,0.3,1)]';

const delay = (index: number, step: number): CSSProperties => ({
  transitionDelay: `${100 + index * 180 + step * 120}ms`,
});

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;


function AnimatedNumber({
  stat,
  visible,
  start,
  duration,
}: {
  stat: Stat;
  visible: boolean;
  start: number; 
  duration: number; 
}) {
  const { value, suffix, decimals = 0 } = stat;
  const mainRef = useRef<HTMLSpanElement>(null);
  const shineRef = useRef<HTMLSpanElement>(null);
  const finalText = `${value.toFixed(decimals)}${suffix}`;

  useEffect(() => {
    if (!visible) return;
    const main = mainRef.current;
    const shine = shineRef.current;
    if (!main?.firstChild) return;

    const write = (v: number) => {
      const text = `${v.toFixed(decimals)}${suffix}`;
      main.firstChild!.nodeValue = text;
      if (shine?.firstChild) shine.firstChild.nodeValue = text;
    };

    if (prefersReducedMotion()) {
      write(value);
      return;
    }

    write(0);
    const startAt = performance.now() + start * 1000;
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min(Math.max((now - startAt) / (duration * 1000), 0), 1);
      write(value * (p === 1 ? 1 : 1 - Math.pow(2, -10 * p))); 
      if (p < 1) raf = requestAnimationFrame(tick);
      else if (shine) shine.dataset.done = 'true'; 
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [visible, value, suffix, decimals, start, duration]);

  return (
    <span className="relative inline-block tabular-nums">
      <span className="sr-only">{finalText}</span>

      <span
        ref={mainRef}
        aria-hidden
        className="inline-block text-white transition-[color,text-shadow] duration-500 group-hover/item:text-[#f1d4a7] group-hover/item:[text-shadow:0_0_28px_rgba(241,212,167,0.45)]"
      >
        {finalText}
      </span>

      <span
        ref={shineRef}
        aria-hidden
        className="pointer-events-none absolute inset-0 inline-block bg-[linear-gradient(105deg,transparent_35%,rgba(241,212,167,0.95)_48%,rgba(255,240,205,1)_50%,rgba(241,212,167,0.95)_52%,transparent_65%)] bg-size-[300%_100%] bg-clip-text bg-position-[130%_50%] bg-no-repeat text-transparent opacity-0 transition-[background-position,opacity] duration-1600 ease-in-out [-webkit-text-fill-color:transparent] data-[done=true]:bg-position-[-130%_50%] data-[done=true]:opacity-100 motion-reduce:hidden"
      >
        {finalText}
      </span>
    </span>
  );
}


function StatItem({ stat, index, visible }: { stat: Stat; index: number; visible: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const o = index < 2 ? 1 : 0;

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    ref.current.style.setProperty('--mx', `${e.clientX - r.left}px`);
    ref.current.style.setProperty('--my', `${e.clientY - r.top}px`);
  };

  return (
    <div
      ref={ref}
      onPointerMove={onPointerMove}
      className="group/item relative flex flex-col items-center justify-center px-2 py-4 text-center transition-transform duration-500 [--mx:-300px] [--my:-300px] [--sr:180px] hover:-translate-y-1.5 motion-reduce:transition-none sm:px-4 lg:px-6 min-[120rem]:px-10 min-[120rem]:py-6 min-[120rem]:[--sr:260px] min-[160rem]:px-14 min-[160rem]:py-8 min-[160rem]:[--sr:340px]"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-2xl bg-[radial-gradient(var(--sr)_circle_at_var(--mx)_var(--my),rgba(241,212,167,0.16),transparent_70%)] opacity-0 transition-opacity duration-500 group-hover/item:opacity-100"
      />

      <span
        aria-hidden
        style={delay(index, 0)}
        className={`absolute top-[15%] right-0 h-[70%] w-px origin-top scale-y-0 bg-linear-to-b from-transparent via-white/30 to-transparent opacity-0 transition-[scale,opacity] duration-1200 ${EASE} group-data-[visible=true]/s:scale-y-100 group-data-[visible=true]/s:opacity-100 motion-reduce:transition-none ${
          index % 2 === 0 ? 'block' : 'hidden'
        } ${index < 3 ? 'lg:block' : 'lg:hidden'}`}
      />

      {index < 2 && (
        <span
          aria-hidden
          style={delay(index, 1)}
          className={`absolute bottom-0 left-[10%] h-px w-[80%] origin-left scale-x-0 bg-linear-to-r from-transparent via-white/30 to-transparent opacity-0 transition-[scale,opacity] duration-1200 ${EASE} group-data-[visible=true]/s:scale-x-100 group-data-[visible=true]/s:opacity-100 motion-reduce:transition-none lg:hidden`}
        />
      )}

      <div className="overflow-hidden pb-1">
        <div
          style={delay(index, 1 + o)}
          className={`font-top-luxury translate-y-[105%] text-[38px] leading-[0.95] font-normal tracking-[-0.02em] text-white opacity-0 blur-[10px] transition-[translate,opacity,filter] duration-1100 ${EXPO} group-data-[visible=true]/s:translate-y-0 group-data-[visible=true]/s:opacity-100 group-data-[visible=true]/s:blur-[0px] motion-reduce:transition-none sm:text-[44px] md:text-[48px] lg:text-[52px] xl:text-[58px] min-[120rem]:text-[72px] min-[160rem]:text-[96px]`}
        >
          <AnimatedNumber
            stat={stat}
            visible={visible}
            start={0.25 + index * 0.12}
            duration={2.2 + index * 0.15}
          />
        </div>
      </div>

      <div
        style={delay(index, 2 + o)}
        className={`mt-3 flex w-full scale-x-0 justify-center opacity-0 transition-[scale,opacity] duration-900 ${EASE} group-data-[visible=true]/s:scale-x-100 group-data-[visible=true]/s:opacity-100 motion-reduce:transition-none min-[120rem]:mt-4 min-[160rem]:mt-6`}
      >
        <div className="relative flex h-px w-10 items-center justify-center bg-linear-to-r from-transparent via-[#d9b783] to-transparent transition-[width] duration-500 group-hover/item:w-16 min-[120rem]:w-14 min-[120rem]:group-hover/item:w-24 min-[160rem]:w-20 min-[160rem]:group-hover/item:w-32">
          <span className="absolute h-1 w-1 rounded-full bg-[#f1d4a7] shadow-[0_0_10px_2px_rgba(241,212,167,0.7)] min-[120rem]:h-1.5 min-[120rem]:w-1.5 min-[160rem]:h-2 min-[160rem]:w-2" />
        </div>
      </div>

      <div
        style={delay(index, 3 + o)}
        className={`mt-2.5 translate-y-2.5 tracking-[0.22em] opacity-0 blur-xs transition-[translate,letter-spacing,opacity,filter] duration-1100 ${EASE} group-data-[visible=true]/s:translate-y-0 group-data-[visible=true]/s:tracking-[0.04em] group-data-[visible=true]/s:opacity-100 group-data-[visible=true]/s:blur-[0px] motion-reduce:transition-none sm:mt-3 min-[120rem]:mt-4 min-[160rem]:mt-5`}
      >
        <p className="font-primary text-[10px] leading-snug text-white/85 transition-colors duration-300 group-hover/item:text-white sm:text-[12px] md:text-[13px] lg:text-[14px] min-[120rem]:text-[17px] min-[160rem]:text-[22px]">
          {stat.label}
        </p>
      </div>
    </div>
  );
}

function Decor({ active }: { active: boolean }) {
  return (
    <div
      aria-hidden
      data-active={active}
      className="pointer-events-none absolute inset-0 z-1 overflow-hidden [--ps:1] data-[active=false]:*:[animation-play-state:paused] data-[active=true]:*:will-change-transform min-[120rem]:[--ps:1.3] min-[160rem]:[--ps:1.7]"
    >
      {blobs.slice(0, 4).map((cls) => (
        <div key={cls} className={`${glowBase} ${cls}`} />
      ))}

      {particles.map((p, i) => (
        <span
          key={i}
          className={`animate-particle absolute rounded-full bg-[#f1d4a7] opacity-15 shadow-[0_0_6px_1px_rgba(241,212,167,0.8),0_0_16px_rgba(241,212,167,0.35)] motion-reduce:animate-none motion-reduce:opacity-50 ${
            i % 2 === 1 ? 'max-sm:hidden' : ''
          }`}
          style={{
            left: p.x,
            top: p.y,
            width: `calc(${p.size}px * var(--ps))`,
            height: `calc(${p.size}px * var(--ps))`,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
          }}
        />
      ))}

      <div className={`${glowBase} ${blobs[4]}`} />
    </div>
  );
}


export default function Milestone({ data }: { data: MilestoneData }) {
  const { backgroundImage, items } = data;

  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false); 
  const [active, setActive] = useState(false); 

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        setActive(e.isIntersecting);
        if (e.intersectionRatio >= 0.25) setVisible(true);
      },
      { threshold: [0, 0.25] },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const bg = bgRef.current;
    if (!active || !section || !bg || prefersReducedMotion()) return;

    let raf = 0;
    const update = () => {
      raf = 0;
      const r = section.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.min(Math.max((vh - r.top) / (vh + r.height), 0), 1);
      bg.style.transform = `translate3d(0, ${-6 + 12 * p}%, 0)`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
    };
  }, [active]);

  return (
    <section
      ref={sectionRef}
      data-visible={visible}
      className="group/s relative w-full overflow-hidden bg-[#061c3b] contain-[paint]"
    >
      <div ref={bgRef} aria-hidden className="absolute inset-[-8%] will-change-transform">
        <Image
          src={backgroundImage}
          alt=""
          fill
          sizes="100vw"
          quality={60}
          loading="lazy"
          fetchPriority="low"
          className="object-cover object-center"
        />
      </div>

      <Decor active={active} />

      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-linear-to-r from-[#061c3b]/40 via-transparent to-[#061c3b]/40 opacity-0 transition-opacity duration-1400 group-data-[visible=true]/s:opacity-100 motion-reduce:transition-none"
      />

      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle,#ffffff_0.7px,transparent_0.8px)] bg-size-[22px_22px] opacity-[0.08]"
      />

      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-0 w-[18%] translate-x-[-120%] skew-x-[-18deg] bg-linear-to-r from-transparent via-white/12 to-transparent transition-[translate] delay-200 duration-2400 ease-in-out group-data-[visible=true]/s:translate-x-[650%] motion-reduce:hidden"
      />

      <span
        aria-hidden
        className={`absolute inset-x-[6%] top-0 h-px origin-center scale-x-0 bg-linear-to-r from-transparent via-[#d9b783]/60 to-transparent transition-[scale] duration-1600 ${EASE} group-data-[visible=true]/s:scale-x-100 motion-reduce:transition-none`}
      />
      <span
        aria-hidden
        className={`absolute inset-x-[6%] bottom-0 h-px origin-center scale-x-0 bg-linear-to-r from-transparent via-[#d9b783]/60 to-transparent transition-[scale] delay-200 duration-1600 ${EASE} group-data-[visible=true]/s:scale-x-100 motion-reduce:transition-none`}
      />

      <div className="relative z-10 mx-auto w-full max-w-360 px-5 py-10 sm:px-8 sm:py-12 lg:px-[6%] lg:py-18 min-[120rem]:max-w-[112rem] min-[120rem]:py-24 min-[160rem]:max-w-[144rem] min-[160rem]:py-32">
        <div className="grid grid-cols-2 gap-y-8 sm:gap-y-10 lg:grid-cols-4 lg:gap-y-0">
          {items.map((stat, index) => (
            <StatItem key={stat.label} stat={stat} index={index} visible={visible} />
          ))}
        </div>
      </div>
    </section>
  );
}
