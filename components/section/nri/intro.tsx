'use client';

import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import { ShieldCheck, Eye, Clock, type LucideIcon } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa6';

import Eyebrow from '@/utils/Eyebrow';
import GlassText from '@/utils/GlassText';
import type { NriIntroData, NriIntroIcon, NriPromise, NriWhatsApp } from '@/types/nri';

const EASE = [0.22, 1, 0.36, 1] as const;

const ICONS: Record<NriIntroIcon, LucideIcon> = {
  shield: ShieldCheck,
  eye: Eye,
  clock: Clock,
};

interface RevealOptions {
  y: number;
  duration: number;
  delay?: number;
}

/** Shared scroll-reveal props; skips the entrance animation for reduced-motion users. */
const reveal = (reduced: boolean, { y, duration, delay = 0 }: RevealOptions) => ({
  initial: reduced ? false : { opacity: 0, y },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 'some' as const },
  transition: { duration, ease: EASE, delay },
});

interface RevealProps {
  reduced: boolean;
}

function PromiseCard({
  promise,
  index,
  reduced,
}: RevealProps & { promise: NriPromise; index: number }) {
  const Icon = ICONS[promise.icon];

  return (
    <motion.li
      {...reveal(reduced, { y: 12, duration: 0.5, delay: 0.15 + index * 0.1 })}
      className="group rounded-sm border border-[#0B1F3A]/10 bg-white p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#bb8753]/50 hover:shadow-[0_12px_30px_-12px_rgba(11,31,58,0.25)] 2xl:p-5"
    >
      <span className="mb-2.5 flex h-10 w-10 items-center justify-center rounded-full bg-[#bb8753]/10 text-[#bb8753] transition-colors duration-300 group-hover:bg-[#bb8753] group-hover:text-white">
        <Icon size={20} strokeWidth={1.5} />
      </span>
      <p className="text-[13px] tracking-widest uppercase 2xl:text-[14px]">{promise.label}</p>
      <p className="mt-1 text-[15px] leading-[1.55] text-[#29344b] 2xl:text-[16px]">
        {promise.text}
      </p>
    </motion.li>
  );
}

function WhatsAppBadge({ whatsapp, reduced }: RevealProps & { whatsapp: NriWhatsApp }) {
  return (
    <motion.a
      {...reveal(reduced, { y: 16, duration: 0.7, delay: 0.4 })}
      href={whatsapp.href}
      target="_blank"
      rel="noreferrer"
      aria-label={whatsapp.ariaLabel}
      className="absolute bottom-4 left-4 flex max-w-[calc(100%-2rem)] items-center gap-3 border border-white/40 bg-white/95 px-4 py-3 shadow-lg backdrop-blur-md transition-colors duration-300 hover:bg-white sm:bottom-8 sm:-left-6 sm:max-w-none"
    >
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#0B1F3A] text-white">
        <FaWhatsapp size={22} aria-hidden />
      </span>
      <div className="min-w-0">
        <p className="text-[11px] tracking-[0.16em] text-[#bb8753] uppercase">
          {whatsapp.eyebrow}
        </p>
        <p className="text-[15px] sm:text-[16px]">{whatsapp.text}</p>
      </div>
    </motion.a>
  );
}

function Intro({ data }: { data: NriIntroData }) {
  const reduced = useReducedMotion() ?? false;
  const { eyebrow, headingLines, description, image, promises, whatsapp } = data;

  return (
    <section className="relative w-full overflow-hidden text-[#0B1F3A]">
      <div className="relative mx-auto grid max-w-360 grid-cols-1 items-center gap-8 px-5 py-10 sm:px-10 sm:py-12 lg:grid-cols-2 lg:gap-12 lg:px-14.5 lg:py-16">
        <motion.div className="min-w-0" {...reveal(reduced, { y: 18, duration: 0.7 })}>
          <Eyebrow>{eyebrow}</Eyebrow>

          <h2 className="text-[clamp(22px,6.6vw,42px)] leading-[1.15] tracking-[-0.02em] lg:text-[clamp(30px,3.3vw,50px)]">
            <GlassText>
              {headingLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </GlassText>
          </h2>

          <p className="mt-4 max-w-xl text-[16px] leading-[1.7] text-[#29344b] sm:text-[17px] lg:text-[18px] 2xl:max-w-2xl 2xl:text-[20px]">
            {description}
          </p>

          <ul className="mt-6 grid max-w-2xl grid-cols-1 gap-3 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3 2xl:max-w-3xl">
            {promises.map((promise, index) => (
              <PromiseCard
                key={promise.label}
                promise={promise}
                index={index}
                reduced={reduced}
              />
            ))}
          </ul>
        </motion.div>

        <motion.div
          className="relative mx-auto w-full max-w-170 min-w-0 lg:max-w-none"
          {...reveal(reduced, { y: 24, duration: 0.9 })}
        >
          <div
            aria-hidden
            className="absolute -right-3 -bottom-3 h-full w-full border border-[#bb8753]/60 sm:-right-5 sm:-bottom-5"
          />

          <div className="group relative aspect-4/3 w-full overflow-hidden bg-[#0B1F3A]/5 shadow-[0_30px_60px_-25px_rgba(11,31,58,0.45)]">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="(max-width: 1023px) 100vw, (max-width: 1439px) 50vw, 640px"
              className="object-cover transition-transform duration-1200 ease-out group-hover:scale-105"
            />
            <div
              aria-hidden
              className="absolute inset-0 bg-linear-to-t from-[#0B1F3A]/50 via-transparent to-transparent"
            />
          </div>

          <WhatsAppBadge whatsapp={whatsapp} reduced={reduced} />
        </motion.div>
      </div>
    </section>
  );
}

export default Intro;