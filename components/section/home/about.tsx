'use client';

import Image from 'next/image';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import GlassText from '@/components/common/glasstext';

export type AboutData = {
  eyebrow: string;
  title: { prefix: string; highlight: string; suffix: string };
  description: string;
  image: { src: string; alt: string; width: number; height: number };
};

const EASE = 'ease-[cubic-bezier(0.22,1,0.36,1)]';

const reveal =
  'translate-y-12 opacity-0 transition-[translate,opacity] duration-[1000ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-data-[visible=true]/a:translate-y-0 group-data-[visible=true]/a:opacity-100 motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none';

const delay = (step: number): CSSProperties => ({ transitionDelay: `${80 + step * 150}ms` });

export default function AboutInfinium({
  data,
  fill = false,
}: {
  data: AboutData;
  fill?: boolean;
}) {
  const { eyebrow, title, description, image } = data;

  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false); 
  const [active, setActive] = useState(false); 

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        setActive(e.isIntersecting);
        if (e.intersectionRatio >= 0.15) setVisible(true);
      },
      { threshold: [0, 0.15] },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      data-visible={visible}
      data-active={active}
      className={`group/a bg-background relative w-full overflow-hidden px-5 contain-[paint] sm:px-8 md:px-10 lg:px-12 min-[120rem]:px-16 min-[160rem]:px-24 ${
        fill
          ? 'flex h-svh items-center py-5 sm:py-8 lg:py-0'
          : 'py-14 sm:py-20 md:py-24 lg:py-25 min-[120rem]:py-32 min-[160rem]:py-44'
      }`}
    >
      <div
        aria-hidden
        className="animate-ambient-a pointer-events-none absolute top-1/4 -left-40 h-87.5 w-87.5 rounded-full bg-[radial-gradient(closest-side,rgba(255,255,255,0.10),rgba(255,255,255,0.03)_55%,transparent)] group-data-[active=false]/a:[animation-play-state:paused] motion-reduce:animate-none min-[120rem]:h-120 min-[120rem]:w-120 min-[160rem]:h-160 min-[160rem]:w-160"
      />
      <div
        aria-hidden
        className="animate-ambient-b pointer-events-none absolute -right-40 bottom-0 h-87.5 w-87.5 rounded-full bg-[radial-gradient(closest-side,rgba(212,175,55,0.14),rgba(212,175,55,0.05)_55%,transparent)] group-data-[active=false]/a:[animation-play-state:paused] motion-reduce:animate-none min-[120rem]:h-120 min-[120rem]:w-120 min-[160rem]:h-160 min-[160rem]:w-160"
      />

      <div
        className={`relative mx-auto grid w-full max-w-360 grid-cols-1 items-center lg:grid-cols-[1.08fr_0.92fr] lg:gap-20 xl:gap-25 min-[120rem]:max-w-[112rem] min-[120rem]:gap-32 min-[160rem]:max-w-[144rem] min-[160rem]:gap-44 ${
          fill ? 'gap-6 sm:gap-8 md:gap-10' : 'gap-12 sm:gap-14 md:gap-16'
        }`}
      >
        <div
          style={delay(0)}
          className={`${reveal} relative mx-auto w-full max-w-190 lg:max-w-none`}
        >
          <div className="relative overflow-hidden rounded-[18px] transition-transform duration-700 hover:scale-[1.012] motion-reduce:transition-none min-[120rem]:rounded-3xl min-[160rem]:rounded-4xl">
            <Image
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              loading="lazy"
              unoptimized
              sizes="(max-width: 639px) 100vw, (max-width: 1023px) 92vw, 55vw"
              className={`h-auto w-full object-cover ${
                fill ? 'max-h-[27svh] sm:max-h-[36svh] lg:max-h-[64svh]' : ''
              }`}
            />
            <div
              aria-hidden
              className="animate-sweep pointer-events-none absolute inset-y-0 left-[-35%] w-[20%] bg-linear-to-r from-transparent via-white/20 to-transparent group-data-[active=false]/a:[animation-play-state:paused] motion-reduce:hidden"
            />
            <div
              aria-hidden
              className="to-brand-gold/1.5 pointer-events-none absolute inset-0 bg-linear-to-br from-white/2.5 via-transparent"
            />
          </div>

          <span
            aria-hidden
            style={{ transitionDelay: '700ms' }}
            className={`bg-brand-gold absolute -bottom-3 left-0 h-px w-15 origin-left scale-x-0 opacity-0 shadow-[0_0_12px_rgba(212,175,55,0.45)] transition-[scale,opacity] duration-700 ${EASE} group-data-[visible=true]/a:scale-x-100 group-data-[visible=true]/a:opacity-100 motion-reduce:transition-none sm:-bottom-4 min-[120rem]:-bottom-5 min-[120rem]:w-20 min-[160rem]:-bottom-6 min-[160rem]:w-28`}
          />
        </div>

        <div className="relative mx-auto w-full max-w-150 lg:mx-0 lg:max-w-142.5 min-[120rem]:max-w-190 min-[160rem]:max-w-250">
          <div style={delay(1)} className={`${reveal} flex items-center gap-3 sm:gap-4`}>
            <span
              aria-hidden
              className={`bg-brand-gold h-px w-10 shrink-0 origin-left scale-x-0 shadow-[0_0_10px_rgba(212,175,55,0.45)] transition-[scale] duration-700 ${EASE} group-data-[visible=true]/a:scale-x-100 motion-reduce:transition-none min-[120rem]:w-14 min-[160rem]:w-20`}
            />
            <GlassText
              duration={3.8}
              className="font-secondary text-[11px] font-medium tracking-[0.24em] uppercase sm:text-[12px] min-[120rem]:text-[14px] min-[160rem]:text-[18px]"
            >
              {eyebrow}
            </GlassText>
          </div>

          <h2
            style={delay(2)}
            className={`${reveal} overflow-visible leading-[1.1] font-normal lg:whitespace-nowrap min-[120rem]:mt-7 min-[120rem]:text-[96px] min-[160rem]:mt-9 min-[160rem]:text-[128px] ${
              fill
                ? 'mt-3 text-[clamp(1.75rem,4.2vw,5rem)] sm:mt-5'
                : 'mt-5 text-[clamp(2rem,4.2vw,5rem)]'
            }`}
          >
            <GlassText duration={5.5} className="whitespace-nowrap">
              {title.prefix} <span className="italic">{title.highlight}</span> {title.suffix}
            </GlassText>
          </h2>

          <div
            aria-hidden
            style={delay(3)}
            className={`${reveal} flex items-center gap-3 min-[120rem]:mt-10 min-[160rem]:mt-14 ${
              fill ? 'mt-4 sm:mt-8' : 'mt-7 sm:mt-8'
            }`}
          >
            <span
              style={{ transitionDelay: '600ms' }}
              className={`bg-brand-gold h-px w-14 origin-left scale-x-0 shadow-[0_0_10px_rgba(212,175,55,0.45)] transition-[scale] duration-700 ${EASE} group-data-[visible=true]/a:scale-x-100 motion-reduce:transition-none min-[120rem]:w-20 min-[160rem]:w-28`}
            />
            <span
              style={{ transitionDelay: '900ms' }}
              className={`bg-brand-gold h-1.5 w-1.5 scale-0 rounded-full shadow-[0_0_9px_rgba(212,175,55,0.65)] transition-[scale] duration-500 ${EASE} group-data-[visible=true]/a:scale-100 motion-reduce:transition-none min-[120rem]:h-2 min-[120rem]:w-2 min-[160rem]:h-2.5 min-[160rem]:w-2.5`}
            />
          </div>

          <p
            style={delay(4)}
            className={`${reveal} font-secondary text-brand-navy/70 max-w-140 font-normal tracking-[0.005em] min-[120rem]:mt-10 min-[120rem]:max-w-none min-[120rem]:text-[20px] min-[160rem]:mt-14 min-[160rem]:text-[26px] ${
              fill
                ? 'mt-4 text-[13.5px] leading-[1.65] sm:mt-6 sm:text-[16px] sm:leading-[1.8] md:text-[17px] lg:text-[16px]'
                : 'mt-7 text-[15px] leading-[1.85] sm:mt-8 sm:text-[16px] sm:leading-[1.9] md:text-[17px] lg:text-[16px]'
            }`}
          >
            {description}
          </p>
        </div>
      </div>
    </section>
  );
}
