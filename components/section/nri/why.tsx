'use client';

import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Clock, Eye, Gem, Heart, ShieldCheck, Sparkles, type LucideIcon } from 'lucide-react';

import Eyebrow from '@/utils/Eyebrow';
import GlassText from '@/utils/GlassText';
import { EASE, reveal } from '@/utils/reveal';
import type { NriReason, NriWhyData, NriWhyIcon } from '@/types/nri';

const ICONS: Record<NriWhyIcon, LucideIcon> = {
  eye: Eye,
  shield: ShieldCheck,
  clock: Clock,
  heart: Heart,
  gem: Gem,
  sparkles: Sparkles,
};

/** Thin horizontal band in the middle of the viewport that decides the "active" stop. */
const ACTIVE_BAND = { margin: '-40% 0px -40% 0px' } as const;

const formatIndex = (index: number) => String(index + 1).padStart(2, '0');

interface JourneyStopProps {
  reason: NriReason;
  index: number;
  isLast: boolean;
  activeIndex: number;
  reduced: boolean;
  onActivate: (index: number) => void;
}

function JourneyStop({
  reason,
  index,
  isLast,
  activeIndex,
  reduced,
  onActivate,
}: JourneyStopProps) {
  const Icon = ICONS[reason.icon];
  const isActive = index === activeIndex;
  const isPassed = index < activeIndex;

  const nodeStyle = isActive
    ? 'scale-110 border-[#bb8753] bg-[#bb8753] text-white ring-4 ring-[#bb8753]/25'
    : isPassed
      ? 'border-[#292566] bg-[#292566] text-white'
      : 'border-[#0B1F3A]/20 bg-white text-[#bb8753]';

  return (
    <motion.li
      {...reveal(reduced, { y: 24, duration: 0.6 })}
      className="relative pl-18 sm:pl-20"
    >
      {/* Marks this stop as active when it crosses the middle of the screen */}
      <motion.span
        aria-hidden
        className="pointer-events-none absolute inset-0"
        viewport={ACTIVE_BAND}
        onViewportEnter={() => onActivate(index)}
      />

      {/* Connector to the next stop: grey track + gold fill */}
      {!isLast && (
        <span
          aria-hidden
          className="absolute top-11 -bottom-16 left-6 w-px -translate-x-1/2 bg-[#0B1F3A]/10"
        >
          <span
            className={`absolute inset-0 origin-top bg-[#bb8753] transition-transform duration-700 ease-out ${
              isPassed ? 'scale-y-100' : 'scale-y-0'
            }`}
          />
        </span>
      )}

      {/* Node */}
      <span
        aria-hidden
        className={`absolute top-5 left-0 z-10 flex h-12 w-12 items-center justify-center rounded-full border transition-all duration-500 ${nodeStyle}`}
      >
        <Icon size={22} strokeWidth={1.5} />
      </span>

      {/* Card */}
      <div
        className={`relative overflow-hidden rounded-sm border bg-white p-5 transition-all duration-500 sm:p-6 2xl:p-7 ${
          isActive
            ? 'border-[#bb8753]/60 shadow-[0_24px_44px_-24px_rgba(11,31,58,0.35)]'
            : 'border-[#0B1F3A]/10'
        }`}
      >
        {/* <span
          aria-hidden
          className={`pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_100%_0%,rgba(187,135,83,0.18),transparent_60%)] transition-opacity duration-500 ${
            isActive ? 'opacity-100' : 'opacity-0'
          }`}
        /> */}

        <div className="relative flex items-start justify-between gap-4">
          <h3 className="font-primary text-[clamp(21px,2.2vw,30px)] leading-[1.15] tracking-tight">
            {reason.title}
          </h3>
          <span
            aria-hidden
            className="font-primary text-[36px] leading-none text-[#0B1F3A]/15 sm:text-[44px]"
          >
            {formatIndex(index)}
          </span>
        </div>

        <p className="relative mt-3 text-[15px] leading-[1.7] text-[#29344b] sm:text-[16px] 2xl:text-[18px]">
          {reason.text}
        </p>
      </div>
    </motion.li>
  );
}

interface ProgressPanelProps {
  activeIndex: number;
  total: number;
  title: string;
  reduced: boolean;
}

/** Live counter shown beside the journey on desktop. */
function ProgressPanel({ activeIndex, total, title, reduced }: ProgressPanelProps) {
  return (
    <div className="mt-8 hidden lg:block" aria-hidden>
      <div className="flex items-end gap-3">
        <div className="font-primary relative h-[0.9em] w-[1.35em] overflow-hidden text-[clamp(88px,9vw,150px)] leading-[0.9] text-[#292566]">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={activeIndex}
              className="absolute inset-0"
              initial={reduced ? false : { y: '100%' }}
              animate={{ y: 0 }}
              exit={reduced ? undefined : { y: '-100%' }}
              transition={{ duration: 0.5, ease: EASE }}
            >
              {formatIndex(activeIndex)}
            </motion.span>
          </AnimatePresence>
        </div>
        <span className="font-primary mb-3 text-[22px] text-[#bb8753] 2xl:text-[26px]">
          / {formatIndex(total - 1)}
        </span>
      </div>

      <div className="mt-5 h-px w-full max-w-sm bg-[#0B1F3A]/15">
        <motion.div
          className="h-full origin-left bg-[#bb8753]"
          animate={{ scaleX: (activeIndex + 1) / total }}
          transition={{ duration: reduced ? 0 : 0.6, ease: EASE }}
        />
      </div>

      <p className="mt-4 max-w-sm text-[16px] text-[#29344b] 2xl:text-[18px]">{title}</p>
    </div>
  );
}

function WhyInfinium({ data }: { data: NriWhyData }) {
  const { eyebrow, headingLines, reasons } = data;
  const reduced = useReducedMotion() ?? false;
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    // overflow-x-clip (not overflow-hidden) so the sticky panel keeps working
    <section className="text-brand-navy relative overflow-x-clip">
      {/* <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_0%_0%,rgba(187,135,83,0.14),transparent_70%),radial-gradient(ellipse_50%_40%_at_100%_100%,rgba(41,37,102,0.08),transparent_70%)]"
      /> */}

      <div className="relative mx-auto grid max-w-360 grid-cols-1 gap-8 px-5 py-10 sm:px-8 sm:py-12 md:px-10 lg:grid-cols-12 lg:gap-14 lg:px-14.5 lg:py-16">
        {/* Left: pinned heading + live counter */}
        <motion.div
          {...reveal(reduced, { y: 18, duration: 0.7 })}
          className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start"
        >
          <Eyebrow>{eyebrow}</Eyebrow>

          <h2 className="font-primary text-[clamp(22px,6.6vw,42px)] leading-[1.15] font-normal tracking-[-0.02em] lg:text-[clamp(28px,2.8vw,48px)]">
            <GlassText duration={7}>
              {headingLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </GlassText>
          </h2>

          <ProgressPanel
            activeIndex={activeIndex}
            total={reasons.length}
            title={reasons[activeIndex].title}
            reduced={reduced}
          />
        </motion.div>

        {/* Right: the journey */}
        <ol className="flex flex-col gap-5 lg:col-span-7">
          {reasons.map((reason, index) => (
            <JourneyStop
              key={reason.title}
              reason={reason}
              index={index}
              isLast={index === reasons.length - 1}
              activeIndex={activeIndex}
              reduced={reduced}
              onActivate={setActiveIndex}
            />
          ))}
        </ol>
      </div>
    </section>
  );
}

export default WhyInfinium;