'use client';

import Link from 'next/link';
import { memo, useMemo, useRef, type ReactNode } from 'react';
import {
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  type Variants,
} from 'framer-motion';
import ContactForm from './enquiry';
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';

type ContactDetail = {
  readonly id: number;
  readonly icon: 'location' | 'email' | 'phone';
  readonly title: string;
  readonly lines?: readonly string[];
  readonly value?: string;
  readonly href?: string;
};

type ContactSectionData = {
  readonly eyebrow: string;
  readonly heading: {
    readonly lineOne: string;
  };
  readonly description: string;
  readonly details: readonly ContactDetail[];
  readonly form: {
    readonly eyebrow: string;
  };
};

type ContactSectionProps = {
  data: ContactSectionData;
};

/* -------------------------------------------
   Hardcoded contact information (module level:
   created once, never re-created on render)
-------------------------------------------- */

const OFFICE_EMAIL = 'sales@infiniumrealty.com';
const OFFICE_PHONE = '+91-97870-10000';
const OFFICE_PHONE_HREF = 'tel:+919787010000';

const LOCATION_DETAIL: ContactDetail = {
  id: 1,
  icon: 'location',
  title: 'Location',
  lines: [
    'INFINIUM Corporate Office',
    'No. 1733/1, 2nd Floor, Trichy Rd,',
    'Olympus, Ramanathapuram,',
    'Coimbatore - 641 045',
  ],
};

const EMAIL_DETAIL: ContactDetail = {
  id: 2,
  icon: 'email',
  title: 'Email',
  value: OFFICE_EMAIL,
  href: `mailto:${OFFICE_EMAIL}`,
};

const PHONE_DETAIL: ContactDetail = {
  id: 3,
  icon: 'phone',
  title: 'Call',
  value: OFFICE_PHONE,
  href: OFFICE_PHONE_HREF,
};

/* -------------------------------------------
   Easing
-------------------------------------------- */

const ease = [0.22, 1, 0.36, 1] as const;
const expoOut = [0.16, 1, 0.3, 1] as const;

/* -------------------------------------------
   Static animation objects (hoisted so framer
   never sees new object identities per render)
-------------------------------------------- */

const GOLD_GLOW_ANIMATE = { x: [0, 70, 0], y: [0, 40, 0] };
const GOLD_GLOW_TRANSITION = { duration: 14, repeat: Infinity, ease: 'easeInOut' } as const;

const BLUE_GLOW_ANIMATE = { x: [0, -60, 0], y: [0, -30, 0] };
const BLUE_GLOW_TRANSITION = { duration: 17, repeat: Infinity, ease: 'easeInOut' } as const;

const NAVY_GLOW_ANIMATE = { x: [0, 30, 0], y: [0, -24, 0] };
const NAVY_GLOW_TRANSITION = { duration: 15, repeat: Infinity, ease: 'easeInOut' } as const;

const RING_ANIMATE = { rotate: 360 };
const RING_TRANSITION = { duration: 90, repeat: Infinity, ease: 'linear' } as const;

const SHEEN_ANIMATE = { x: ['0%', '620%'] };
const CTA_SHEEN_TRANSITION = {
  duration: 2.2,
  repeat: Infinity,
  repeatDelay: 3,
  ease: 'easeInOut',
} as const;
const PANEL_SHEEN_TRANSITION = {
  duration: 3,
  repeat: Infinity,
  repeatDelay: 6,
  ease: 'easeInOut',
} as const;

const PULSE_INITIAL = { scale: 1, opacity: 0.7 };
const PULSE_ANIMATE = { scale: 1.7, opacity: 0 };
const PULSE_TRANSITION = { duration: 2.2, repeat: Infinity, ease: 'easeOut' } as const;

const SHINE_INITIAL = { backgroundPosition: '120% 50%' };
const SHINE_ANIMATE = { backgroundPosition: ['120% 50%', '-120% 50%'] };

const VIEWPORT_ONCE_LEFT = { once: true, amount: 0.18 } as const;
const VIEWPORT_ONCE_RIGHT = { once: true, amount: 0.15 } as const;
const VIEWPORT_ONCE = { once: true } as const;

/* Promote animated layers to the GPU compositor */
const GPU_LAYER = { willChange: 'transform' } as const;

/* -------------------------------------------
   Glass text
-------------------------------------------- */

const clip = {
  WebkitBackgroundClip: 'text',
  backgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
  color: 'transparent',
} as const;

const GLASS_BASE_STYLE = {
  ...clip,
  backgroundImage:
    'linear-gradient(180deg, rgba(255,255,255,1) 0%, rgba(215,225,243,0.92) 40%, rgba(150,168,205,0.7) 100%)',
  filter: 'drop-shadow(0 1px 0 rgba(255,255,255,0.5)) drop-shadow(0 10px 20px rgba(0,0,0,0.35))',
} as const;

const GLASS_SHINE_STYLE = {
  ...clip,
  backgroundImage:
    'linear-gradient(105deg, transparent 0%, transparent 38%, rgba(212,175,55,0.15) 43%, rgba(212,175,55,0.95) 48%, rgba(255,230,150,1) 50%, rgba(212,175,55,0.85) 52%, rgba(212,175,55,0.15) 57%, transparent 62%, transparent 100%)',
  backgroundSize: '280% 100%',
  backgroundRepeat: 'no-repeat',
} as const;

const GlassText = memo(function GlassText({
  children,
  duration = 6,
  animateShine = true,
}: {
  children: ReactNode;
  duration?: number;
  animateShine?: boolean;
}) {
  return (
    <span className="relative isolate inline-block">
      <span className="relative inline-block" style={GLASS_BASE_STYLE}>
        {children}
      </span>

      {animateShine && (
        <motion.span
          aria-hidden
          className="pointer-events-none absolute inset-0 inline-block"
          style={GLASS_SHINE_STYLE}
          initial={SHINE_INITIAL}
          animate={SHINE_ANIMATE}
          transition={{ duration, repeat: Infinity, ease: 'linear' }}
        >
          {children}
        </motion.span>
      )}
    </span>
  );
});

/* -------------------------------------------
   Variants
   (blur filters removed from big / glass
    elements: they are very expensive to animate)
-------------------------------------------- */

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease } },
};

const lineVariants: Variants = {
  hidden: { y: '110%', opacity: 0 },
  visible: {
    y: '0%',
    opacity: 1,
    transition: { duration: 1, ease: expoOut },
  },
};

const detailVariants: Variants = {
  hidden: { opacity: 0, y: 14, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.75, ease: expoOut },
  },
};

const eyebrowLineVariants: Variants = {
  hidden: { scaleX: 0 },
  visible: { scaleX: 1, transition: { duration: 0.9, ease } },
};

const dividerVariants: Variants = {
  hidden: { scaleX: 0, opacity: 0 },
  visible: { scaleX: 1, opacity: 1, transition: { duration: 1.2, ease } },
};

/* -------------------------------------------
   Icons
-------------------------------------------- */

const detailIconSize =
  'h-[17px] w-[17px] min-[120rem]:h-6 min-[120rem]:w-6 min-[160rem]:h-8 min-[160rem]:w-8';

const DetailIcon = memo(function DetailIcon({ icon }: { icon: ContactDetail['icon'] }) {
  if (icon === 'location') {
    return <MapPin strokeWidth={1.5} className={detailIconSize} />;
  }

  if (icon === 'email') {
    return <Mail strokeWidth={1.5} className={detailIconSize} />;
  }

  return <Phone strokeWidth={1.5} className={detailIconSize} />;
});

/* -------------------------------------------
   Primary CTA
-------------------------------------------- */

export const PrimaryCta = memo(function PrimaryCta({
  href,
  children,
  reduce,
}: {
  href: string;
  children: ReactNode;
  reduce: boolean;
}) {
  return (
    <Link
      href={href}
      className="group bg-brand-gold text-brand-navy relative inline-flex items-center gap-2.5 overflow-hidden rounded-full py-1.5 pr-1.5 pl-5 text-[13px] font-semibold tracking-[0.02em] shadow-[0_14px_40px_-12px_rgba(212,175,55,0.6)] transition-shadow duration-500 hover:shadow-[0_18px_50px_-10px_rgba(212,175,55,0.9)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:text-[14px] min-[120rem]:gap-4 min-[120rem]:py-2 min-[120rem]:pr-2 min-[120rem]:pl-8 min-[120rem]:text-[18px] min-[160rem]:py-3 min-[160rem]:pr-3 min-[160rem]:pl-11 min-[160rem]:text-[24px]"
    >
      {!reduce && (
        <motion.span
          aria-hidden
          className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/4 skew-x-[-18deg] bg-linear-to-r from-transparent via-white/70 to-transparent"
          style={GPU_LAYER}
          animate={SHEEN_ANIMATE}
          transition={CTA_SHEEN_TRANSITION}
        />
      )}

      <span className="relative">{children}</span>

      <span className="bg-brand-navy text-brand-gold relative grid h-9 w-9 place-items-center rounded-full transition-transform duration-500 group-hover:rotate-45 min-[120rem]:h-12 min-[120rem]:w-12 min-[160rem]:h-16 min-[160rem]:w-16">
        {!reduce && (
          <motion.span
            aria-hidden
            className="border-brand-navy/60 absolute inset-0 rounded-full border"
            style={GPU_LAYER}
            initial={PULSE_INITIAL}
            animate={PULSE_ANIMATE}
            transition={PULSE_TRANSITION}
          />
        )}

        <ArrowUpRight
          strokeWidth={1.8}
          className="h-4 w-4 min-[120rem]:h-5 min-[120rem]:w-5 min-[160rem]:h-7 min-[160rem]:w-7"
        />
      </span>
    </Link>
  );
});

/* -------------------------------------------
   Ghost CTA
-------------------------------------------- */

export const GhostCta = memo(function GhostCta({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      className="group hover:border-brand-gold/60 relative inline-flex items-center gap-2 overflow-hidden rounded-full border border-white/25 bg-white/15 px-5 py-2.75 text-[13px] font-medium tracking-[0.02em] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_10px_26px_rgba(0,0,0,0.25)] transition-colors duration-500 hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:text-[14px] min-[120rem]:px-8 min-[120rem]:py-4 min-[120rem]:text-[18px] min-[160rem]:px-11 min-[160rem]:py-6 min-[160rem]:text-[24px]"
    >
      <span className="relative">{children}</span>

      <ArrowUpRight className="relative h-3.75 w-3.75 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 min-[120rem]:h-5 min-[120rem]:w-5 min-[160rem]:h-7 min-[160rem]:w-7" />
    </Link>
  );
});

/* -------------------------------------------
   Contact detail card
   (backdrop-blur removed: it re-blurs the
    animated background every frame. A slightly
    stronger tint gives the same glass look.)
-------------------------------------------- */

const DetailCard = memo(function DetailCard({
  detail,
  reduce,
}: {
  detail: ContactDetail;
  reduce: boolean;
}) {
  const mx = useMotionValue(-300);
  const my = useMotionValue(-300);

  const spotlight = useMotionTemplate`
    radial-gradient(
      200px circle at ${mx}px ${my}px,
      rgba(212,175,55,0.2),
      transparent 70%
    )
  `;

  return (
    <motion.div
      variants={detailVariants}
      onMouseMove={
        reduce
          ? undefined
          : (e) => {
              const r = e.currentTarget.getBoundingClientRect();
              mx.set(e.clientX - r.left);
              my.set(e.clientY - r.top);
            }
      }
      onMouseLeave={
        reduce
          ? undefined
          : () => {
              mx.set(-300);
              my.set(-300);
            }
      }
      className="group hover:border-brand-gold/40 relative h-full overflow-hidden rounded-xl border border-white/12 bg-white/8 p-3.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_16px_32px_-20px_rgba(0,0,0,0.6)] transition-[transform,background-color,border-color] duration-500 hover:-translate-y-1 hover:bg-white/12 sm:p-4 min-[120rem]:rounded-2xl min-[120rem]:p-6 min-[160rem]:rounded-3xl min-[160rem]:p-9"
    >
      {!reduce && (
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{ backgroundImage: spotlight }}
        />
      )}

      <span
        aria-hidden
        className="via-brand-gold/70 absolute inset-x-[12%] top-0 h-px bg-linear-to-r from-transparent to-transparent opacity-50 transition-[left,right,opacity] duration-500 group-hover:inset-x-[4%] group-hover:opacity-100"
      />

      <div className="relative flex w-full items-start gap-3 min-[120rem]:gap-5 min-[160rem]:gap-7">
        {/* Icon */}
        <span className="text-brand-gold group-hover:bg-brand-gold group-hover:text-brand-navy flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.25)] transition-[transform,background-color,color] duration-500 group-hover:scale-105 group-hover:rotate-[8deg] min-[120rem]:h-14 min-[120rem]:w-14 min-[120rem]:rounded-xl min-[160rem]:h-20 min-[160rem]:w-20 min-[160rem]:rounded-2xl">
          <DetailIcon icon={detail.icon} />
        </span>

        {/* Content */}
        <div className="flex min-w-0 flex-1 flex-col">
          <h3 className="text-[14px] font-semibold tracking-[-0.01em] text-white sm:text-[15px] 2xl:text-[16px] min-[120rem]:text-[20px] min-[160rem]:text-[28px]">
            {detail.title}
          </h3>

          {/* Address */}
          {detail.lines ? (
            <div className="mt-1 space-y-0.5 text-[13px] leading-[1.6] text-white/60 sm:text-[14px] 2xl:text-[15px] min-[120rem]:mt-2 min-[120rem]:text-[18px] min-[160rem]:text-[25px]">
              {detail.lines.map((line, index) => (
                <p key={`${detail.id}-${index}`}>{line}</p>
              ))}
            </div>
          ) : detail.value ? (
            /* Email / Phone */
            <Link
              href={detail.href ?? '#'}
              className="hover:text-brand-gold focus-visible:ring-brand-gold/50 mt-1 inline-flex max-w-full items-center gap-1 text-[13px] leading-[1.6] text-white/60 transition-colors duration-300 focus-visible:ring-2 focus-visible:outline-none sm:text-[14px] 2xl:text-[15px] min-[120rem]:mt-2 min-[120rem]:gap-2 min-[120rem]:text-[18px] min-[160rem]:text-[25px]"
            >
              <span className="min-w-0 break-all">{detail.value}</span>

              <ArrowUpRight className="h-3.5 w-3.5 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 min-[120rem]:h-5 min-[120rem]:w-5 min-[160rem]:h-7 min-[160rem]:w-7" />
            </Link>
          ) : null}
        </div>
      </div>
    </motion.div>
  );
});

/* -------------------------------------------
   Static decorative layers (memoized SVGs)
-------------------------------------------- */

const DOT_PATTERN_STYLE = {
  backgroundImage: 'radial-gradient(circle, #ffffff 0.7px, transparent 0.8px)',
  backgroundSize: '22px 22px',
} as const;

const InfinityWatermark = memo(function InfinityWatermark() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 32 16"
      className="pointer-events-none absolute -right-8 bottom-4 -z-10 w-60 opacity-[0.018] sm:w-105 min-[120rem]:w-150 min-[160rem]:w-205"
      fill="none"
    >
      <path
        d="M16 8c-2.6-3.4-5-5-7.6-5C5.4 3 3 5.2 3 8s2.4 5 5.4 5c2.6 0 5-1.6 7.6-5Zm0 0c2.6 3.4 5 5 7.6 5 3 0 5.4-2.2 5.4-5s-2.4-5-5.4-5C21 3 18.6 4.6 16 8Z"
        stroke="#ffffff"
        strokeWidth="0.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
});

const RingContent = memo(function RingContent() {
  return (
    <>
      <circle cx="200" cy="200" r="190" fill="none" stroke="#d4af37" strokeWidth="0.7" />
      <circle
        cx="200"
        cy="200"
        r="150"
        fill="none"
        stroke="#d4af37"
        strokeWidth="0.7"
        strokeDasharray="2 8"
      />
      <circle cx="200" cy="10" r="4" fill="#ffe696" />
    </>
  );
});

/* -------------------------------------------
   Section
-------------------------------------------- */

export default function ContactSection({ data }: ContactSectionProps) {
  const shouldReduceMotion = useReducedMotion() ?? false;

  /*
   * Pause every infinite animation while the section is off-screen.
   * This is the biggest win: no GPU/main-thread work when not visible.
   */
  const sectionRef = useRef<HTMLElement | null>(null);
  const inView = useInView(sectionRef, { margin: '150px 0px 150px 0px' });
  const animateLoops = inView && !shouldReduceMotion;

  const revealProps = shouldReduceMotion
    ? {}
    : {
        initial: 'hidden',
        whileInView: 'visible',
        viewport: VIEWPORT_ONCE_LEFT,
      };

  /* Heading split */
  const { lineOne, lineTwo } = useMemo(() => {
    const words = data.heading.lineOne.split(' ');
    const mid = Math.ceil(words.length / 2);

    return {
      lineOne: words.slice(0, mid).join(' '),
      lineTwo: words.slice(mid).join(' '),
    };
  }, [data.heading.lineOne]);

  return (
    <section
      ref={sectionRef}
      className="w-full px-4 py-10 sm:px-6 sm:py-12 md:px-10 md:py-14 lg:px-8 lg:py-16 min-[120rem]:px-12 min-[120rem]:py-24 min-[160rem]:px-16 min-[160rem]:py-32"
    >
      <div className="relative mx-auto w-full max-w-335 min-[120rem]:max-w-[112rem] min-[160rem]:max-w-[144rem]">
        <div className="border-brand-navy/10 relative overflow-hidden rounded-3xl border bg-[#fbfaf8] shadow-[0_30px_90px_-30px_rgba(18,35,54,0.45)] sm:rounded-[28px] lg:rounded-4xl min-[120rem]:rounded-[44px] min-[160rem]:rounded-[60px]">
          <div className="relative grid lg:grid-cols-[1.15fr_0.85fr]">
            {/* =====================================================
                LEFT — DARK CTA PANEL
            ===================================================== */}

            <motion.div
              {...revealProps}
              variants={containerVariants}
              className="bg-brand-navy relative isolate min-w-0 overflow-hidden px-5 py-7 contain-[layout_paint] sm:px-8 sm:py-9 md:px-10 md:py-10 lg:py-11 xl:px-12 xl:py-12 min-[120rem]:px-16 min-[120rem]:py-16 min-[160rem]:px-24 min-[160rem]:py-24"
            >
              {/* Gold moving glow */}
              <motion.div
                aria-hidden
                className="pointer-events-none absolute -top-48 -left-40 -z-10 h-115 w-115 bg-[radial-gradient(closest-side,rgba(212,175,55,0.26),transparent)] sm:h-150 sm:w-150 min-[120rem]:h-215 min-[120rem]:w-215 min-[160rem]:h-290 min-[160rem]:w-290"
                style={GPU_LAYER}
                animate={animateLoops ? GOLD_GLOW_ANIMATE : undefined}
                transition={GOLD_GLOW_TRANSITION}
              />

              {/* Blue moving glow */}
              <motion.div
                aria-hidden
                className="pointer-events-none absolute -right-40 -bottom-48 -z-10 h-115 w-115 bg-[radial-gradient(closest-side,rgba(74,111,181,0.34),transparent)] sm:h-150 sm:w-150 min-[120rem]:h-215 min-[120rem]:w-215 min-[160rem]:h-290 min-[160rem]:w-290"
                style={GPU_LAYER}
                animate={animateLoops ? BLUE_GLOW_ANIMATE : undefined}
                transition={BLUE_GLOW_TRANSITION}
              />

              {/* Dot pattern */}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 -z-10 opacity-[0.07]"
                style={DOT_PATTERN_STYLE}
              />

              {/* Rotating ring */}
              <motion.svg
                aria-hidden
                viewBox="0 0 400 400"
                className="pointer-events-none absolute -top-24 -right-24 -z-10 h-65 w-65 opacity-[0.25] sm:h-85 sm:w-85 min-[120rem]:h-125 min-[120rem]:w-125 min-[160rem]:h-170 min-[160rem]:w-170"
                style={GPU_LAYER}
                animate={animateLoops ? RING_ANIMATE : undefined}
                transition={RING_TRANSITION}
              >
                <RingContent />
              </motion.svg>

              {/* Infinity watermark */}
              <InfinityWatermark />

              {/* Eyebrow */}
              <motion.div
                variants={itemVariants}
                className="mb-3 flex items-center gap-3 sm:mb-4 min-[120rem]:mb-6 min-[120rem]:gap-5 min-[160rem]:mb-8 min-[160rem]:gap-7"
              >
                <motion.span
                  variants={eyebrowLineVariants}
                  className="bg-brand-gold h-px w-8 origin-left shadow-[0_0_10px_rgba(212,175,55,0.6)] min-[120rem]:w-12 min-[160rem]:w-16"
                />

                <span className="text-brand-gold text-[11px] font-semibold tracking-[0.24em] uppercase sm:text-[12px] 2xl:text-[13px] min-[120rem]:text-[16px] min-[160rem]:text-[22px]">
                  {data.eyebrow}
                </span>
              </motion.div>

              {/* Heading */}
              <h2 className="font-primary text-[28px] leading-[1.08] font-normal tracking-[-0.03em] min-[30rem]:text-[32px] sm:text-[36px] lg:text-[38px] xl:text-[46px] 2xl:text-[52px] min-[120rem]:text-[68px] min-[160rem]:text-[92px]">
                <span className="block overflow-hidden pb-[0.1em]">
                  <motion.span variants={lineVariants} className="block">
                    <GlassText duration={7} animateShine={animateLoops}>
                      {lineOne}
                    </GlassText>
                  </motion.span>
                </span>

                {lineTwo && (
                  <span className="block overflow-hidden pb-[0.14em]">
                    <motion.span variants={lineVariants} className="block">
                      <GlassText duration={5.2} animateShine={animateLoops}>
                        <span className="italic">{lineTwo}</span>
                      </GlassText>
                    </motion.span>
                  </span>
                )}
              </h2>

              {/* Description */}
              <motion.p
                variants={itemVariants}
                className="mt-3 max-w-lg text-[14px] leading-[1.7] text-white/65 sm:mt-4 sm:text-[15px] 2xl:text-[16px] min-[120rem]:mt-6 min-[120rem]:max-w-2xl min-[120rem]:text-[20px] min-[160rem]:mt-9 min-[160rem]:max-w-4xl min-[160rem]:text-[27px]"
              >
                {data.description}
              </motion.p>

              {/* Divider */}
              <motion.span
                variants={dividerVariants}
                className="from-brand-gold/60 mt-6 block h-px w-full origin-left bg-linear-to-r via-white/15 to-transparent sm:mt-7 min-[120rem]:mt-10 min-[160rem]:mt-14"
              />

              {/* =====================================================
                  CONTACT DETAILS
                  LOCATION LEFT · EMAIL + CALL RIGHT
              ===================================================== */}

              <motion.div
                variants={containerVariants}
                className="mt-5 flex w-full flex-col gap-3 sm:mt-6 sm:flex-row sm:items-stretch min-[120rem]:mt-9 min-[120rem]:gap-5 min-[160rem]:mt-12 min-[160rem]:gap-7"
              >
                {/* LOCATION */}
                <div className="w-full min-w-0 sm:flex-[1.4]">
                  <DetailCard detail={LOCATION_DETAIL} reduce={shouldReduceMotion} />
                </div>

                {/* EMAIL + CALL */}
                <div className="flex w-full min-w-0 flex-col gap-3 sm:flex-[1.5] min-[120rem]:gap-5 min-[160rem]:gap-7">
                  <div className="flex-1">
                    <DetailCard detail={EMAIL_DETAIL} reduce={shouldReduceMotion} />
                  </div>

                  <div className="flex-1">
                    <DetailCard detail={PHONE_DETAIL} reduce={shouldReduceMotion} />
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {/* =====================================================
                RIGHT — GLASS FORM
            ===================================================== */}

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, x: 40 }}
              whileInView={shouldReduceMotion ? undefined : { opacity: 1, x: 0 }}
              viewport={VIEWPORT_ONCE_RIGHT}
              transition={{
                duration: shouldReduceMotion ? 0 : 1,
                delay: 0.1,
                ease: expoOut,
              }}
              className="relative isolate flex min-w-0 flex-col justify-center overflow-hidden px-4 py-6 contain-[layout_paint] sm:px-6 sm:py-8 md:px-8 md:py-9 lg:px-6 lg:py-10 xl:px-9 xl:py-11 min-[120rem]:px-14 min-[120rem]:py-16 min-[160rem]:px-20 min-[160rem]:py-24"
            >
              {/* Navy soft glow */}
              <motion.div
                aria-hidden
                className="pointer-events-none absolute -bottom-40 -left-40 -z-10 h-115 w-115 bg-[radial-gradient(closest-side,rgba(23,29,75,0.13),transparent)] min-[120rem]:h-170 min-[120rem]:w-170 min-[160rem]:h-225 min-[160rem]:w-225"
                style={GPU_LAYER}
                animate={animateLoops ? NAVY_GLOW_ANIMATE : undefined}
                transition={NAVY_GLOW_TRANSITION}
              />

              {/* Gold hairline */}
              <motion.span
                aria-hidden
                initial={shouldReduceMotion ? false : { scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={VIEWPORT_ONCE}
                transition={{ duration: 1.4, delay: 0.4, ease }}
                className="via-brand-gold absolute inset-x-[12%] top-0 h-px bg-linear-to-r from-transparent to-transparent"
              />

              {/* Glass sheen (blur filter removed — soft gradient only) */}
              {animateLoops && (
                <motion.span
                  aria-hidden
                  className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/4 skew-x-[-18deg] bg-linear-to-r from-transparent via-white/60 to-transparent"
                  style={GPU_LAYER}
                  animate={SHEEN_ANIMATE}
                  transition={PANEL_SHEEN_TRANSITION}
                />
              )}

              {/* Live dot */}
              <span
                aria-hidden
                className="absolute top-5 right-5 flex h-2.5 w-2.5 sm:top-6 sm:right-6 min-[120rem]:top-10 min-[120rem]:right-10 min-[120rem]:h-3.5 min-[120rem]:w-3.5 min-[160rem]:top-14 min-[160rem]:right-14 min-[160rem]:h-5 min-[160rem]:w-5"
              >
                {animateLoops && (
                  <span className="bg-brand-gold absolute inline-flex h-full w-full animate-ping rounded-full opacity-70" />
                )}

                <span className="bg-brand-gold relative inline-flex h-full w-full rounded-full shadow-[0_0_10px_2px_rgba(212,175,55,0.6)]" />
              </span>

              {/* Form eyebrow */}
              <div className="relative mb-4 flex items-center gap-3 sm:mb-5 min-[120rem]:mb-8 min-[120rem]:gap-5 min-[160rem]:mb-12 min-[160rem]:gap-7">
                <span className="bg-brand-gold h-px w-7 sm:w-9 min-[120rem]:w-12 min-[160rem]:w-16" />

                <span className="text-brand-gold text-[11px] font-semibold tracking-[0.22em] uppercase sm:text-[12px] 2xl:text-[13px] min-[120rem]:text-[16px] min-[160rem]:text-[22px]">
                  {data.form.eyebrow}
                </span>
              </div>

              {/* Form */}
              <div className="relative">
                <ContactForm />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
