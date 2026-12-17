'use client';

import { useEffect, useRef, useState } from 'react';
import {
  motion,
  animate,
  useMotionValue,
  useMotionTemplate,
  useTransform,
  useInView,
  useReducedMotion,
  useScroll,
  type Variants,
} from 'framer-motion';

const stats = [
  { value: 10, suffix: '+', label: 'Years of Experience' },
  { value: 85, suffix: '+', label: 'Our Projects' },
  { value: 500, suffix: '+', label: 'Happy Customers' },
  { value: 1.0, suffix: 'M+', decimals: 1, label: 'Sqft Developed' },
];

const ease = [0.22, 1, 0.36, 1] as const;
const expoOut = [0.16, 1, 0.3, 1] as const;

/* -------------------------------------------
   Variants
-------------------------------------------- */

const gridVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.18, delayChildren: 0.1 } },
};

// each stat orchestrates its own children in sequence
const itemVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

// number rises out of a mask, sharpening as it lands
const numberVariants: Variants = {
  hidden: { y: '105%', opacity: 0, filter: 'blur(10px)' },
  visible: {
    y: '0%',
    opacity: 1,
    filter: 'blur(0px)',
    transition: { duration: 1.1, ease: expoOut },
  },
};

// gold accent draws out from the centre
const accentVariants: Variants = {
  hidden: { scaleX: 0, opacity: 0 },
  visible: {
    scaleX: 1,
    opacity: 1,
    transition: { duration: 0.9, ease },
  },
};

// label tracks in from wide letter-spacing
const labelVariants: Variants = {
  hidden: { opacity: 0, y: 10, letterSpacing: '0.22em', filter: 'blur(4px)' },
  visible: {
    opacity: 1,
    y: 0,
    letterSpacing: '0.04em',
    filter: 'blur(0px)',
    transition: { duration: 1.1, ease },
  },
};

/* -------------------------------------------
   Animated Number (with a one-time gold shimmer)
-------------------------------------------- */
function BackgroundParticles({ reduceMotion }: { reduceMotion: boolean }) {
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

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 z-1 overflow-hidden">
      {/* --------------------------------
          Animated blobs
      -------------------------------- */}
      {/* --------------------------------
    Premium Gold Organic Blob
-------------------------------- */}

      {/* Main gold blob */}
      <motion.div
        className="absolute top-[-45%] right-[-18%] h-[115%] w-[70%] bg-[#d9b783]/35 mix-blend-screen blur-[90px] will-change-transform"
        style={{
          borderRadius: '58% 42% 65% 35%',
        }}
        animate={
          reduceMotion
            ? undefined
            : {
                x: ['0%', '-7%', '5%', '0%'],
                y: ['0%', '8%', '-6%', '0%'],
                scale: [1, 1.12, 0.94, 1],
                borderRadius: [
                  '58% 42% 65% 35%',
                  '42% 58% 38% 62%',
                  '68% 32% 52% 48%',
                  '58% 42% 65% 35%',
                ],
              }
        }
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* Soft champagne inner glow */}
      <motion.div
        className="absolute top-[5%] right-[2%] h-[65%] w-[42%] bg-[#f1d4a7]/20 mix-blend-screen blur-[75px] will-change-transform"
        style={{
          borderRadius: '45% 55% 60% 40%',
        }}
        animate={
          reduceMotion
            ? undefined
            : {
                x: ['0%', '-8%', '6%', '0%'],
                y: ['0%', '6%', '-5%', '0%'],
                scale: [1, 1.08, 0.95, 1],
                borderRadius: [
                  '45% 55% 60% 40%',
                  '60% 40% 45% 55%',
                  '38% 62% 55% 45%',
                  '45% 55% 60% 40%',
                ],
              }
        }
        transition={{
          duration: 17,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* Small bright gold core */}
      <motion.div
        className="absolute top-[18%] right-[15%] h-[32%] w-[24%] bg-[#f1d4a7]/16 mix-blend-screen blur-[55px] will-change-transform"
        animate={
          reduceMotion
            ? undefined
            : {
                x: ['0%', '8%', '-5%', '0%'],
                y: ['0%', '-5%', '7%', '0%'],
                scale: [1, 1.15, 0.9, 1],
              }
        }
        transition={{
          duration: 13,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* Bottom gold reflection */}
      <motion.div
        className="absolute bottom-[-55%] left-[35%] h-[85%] w-[55%] bg-[#b89458]/20 mix-blend-screen blur-[110px] will-change-transform"
        style={{
          borderRadius: '65% 35% 45% 55%',
        }}
        animate={
          reduceMotion
            ? undefined
            : {
                x: ['0%', '-8%', '8%', '0%'],
                y: ['0%', '-5%', '5%', '0%'],
                scale: [1, 0.94, 1.08, 1],
                borderRadius: [
                  '65% 35% 45% 55%',
                  '45% 55% 65% 35%',
                  '55% 45% 35% 65%',
                  '65% 35% 45% 55%',
                ],
              }
        }
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* --------------------------------
          Floating particles
      -------------------------------- */}
      {particles.map((particle, index) => (
        <motion.span
          key={index}
          className="absolute rounded-full bg-[#f1d4a7] will-change-transform"
          style={{
            left: particle.x,
            top: particle.y,
            width: particle.size,
            height: particle.size,
            boxShadow: '0 0 6px 1px rgba(241,212,167,0.8), 0 0 16px rgba(241,212,167,0.35)',
          }}
          initial={{
            opacity: 0.15,
          }}
          animate={
            reduceMotion
              ? {
                  opacity: 0.5,
                }
              : {
                  opacity: [0.1, 0.8, 0.35, 0.9, 0.1],
                  x: [0, 15, -10, 12, 0],
                  y: [0, -20, -40, -15, 0],
                  scale: [0.7, 1.15, 0.8, 1.2, 0.7],
                }
          }
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
      {/* --------------------------------
    Fourth animated blob
-------------------------------- */}
      <motion.div
        className="absolute top-[-35%] left-[35%] h-[75%] w-[45%] rounded-full bg-[#0f4c81]/45 mix-blend-screen blur-[130px] will-change-transform"
        animate={
          reduceMotion
            ? undefined
            : {
                x: ['0%', '12%', '-10%', '0%'],
                y: ['0%', '-8%', '10%', '0%'],
                scale: [1, 1.15, 0.9, 1],
                rotate: [0, 8, -6, 0],
              }
        }
        transition={{
          duration: 24,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
    </div>
  );
}

function AnimatedNumber({
  value,
  suffix,
  decimals = 0,
  reduceMotion,
  delay,
  duration,
}: {
  value: number;
  suffix: string;
  decimals?: number;
  reduceMotion: boolean;
  delay: number;
  duration: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const [done, setDone] = useState(false);

  const count = useMotionValue(0);
  const formatted = useTransform(count, (v) => `${v.toFixed(decimals)}${suffix}`);

  useEffect(() => {
    if (!isInView) return;

    if (reduceMotion) {
      count.set(value);
      setDone(true);
      return;
    }

    const controls = animate(count, value, {
      duration,
      delay,
      ease: expoOut,
      onComplete: () => setDone(true),
    });

    return () => controls.stop();
  }, [isInView, value, reduceMotion, count, delay, duration]);

  return (
    <span ref={ref} className="relative inline-block tabular-nums">
      <motion.span className="inline-block">{formatted}</motion.span>

      {/* gold light sweeps across the digits once the count lands */}
      {!reduceMotion && (
        <motion.span
          aria-hidden
          className="pointer-events-none absolute inset-0 inline-block"
          style={{
            backgroundImage:
              'linear-gradient(105deg, transparent 35%, rgba(241,212,167,0.95) 48%, rgba(255,240,205,1) 50%, rgba(241,212,167,0.95) 52%, transparent 65%)',
            backgroundSize: '300% 100%',
            backgroundRepeat: 'no-repeat',
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            color: 'transparent',
          }}
          initial={{ backgroundPosition: '130% 50%', opacity: 0 }}
          animate={
            done
              ? { backgroundPosition: '-130% 50%', opacity: 1 }
              : { backgroundPosition: '130% 50%', opacity: 0 }
          }
          transition={{ duration: 1.6, ease: 'easeInOut' }}
        >
          {formatted}
        </motion.span>
      )}
    </span>
  );
}

/* -------------------------------------------
   Single stat
-------------------------------------------- */

function StatItem({
  stat,
  index,
  reduceMotion,
}: {
  stat: (typeof stats)[number];
  index: number;
  reduceMotion: boolean;
}) {
  const mx = useMotionValue(-300);
  const my = useMotionValue(-300);
  const spotlight = useMotionTemplate`radial-gradient(180px circle at ${mx}px ${my}px, rgba(241,212,167,0.16), transparent 70%)`;

  return (
    <motion.div
      variants={itemVariants}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        mx.set(e.clientX - r.left);
        my.set(e.clientY - r.top);
      }}
      onMouseLeave={() => {
        mx.set(-300);
        my.set(-300);
      }}
      whileHover={reduceMotion ? undefined : { y: -6 }}
      transition={{ duration: 0.5, ease }}
      className="group relative flex flex-col items-center justify-center px-2 py-4 text-center sm:px-4 lg:px-6"
    >
      {/* Cursor-following spotlight */}
      {!reduceMotion && (
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{ backgroundImage: spotlight }}
        />
      )}

      {/* Vertical divider — draws top to bottom */}
      <motion.span
        aria-hidden
        variants={{
          hidden: { scaleY: 0, opacity: 0 },
          visible: { scaleY: 1, opacity: 1, transition: { duration: 1.2, ease } },
        }}
        style={{ originY: 0 }}
        className={`absolute top-[15%] right-0 h-[70%] w-px bg-linear-to-b from-transparent via-white/30 to-transparent ${
          index % 2 === 0 ? 'block' : 'hidden'
        } ${index < 3 ? 'lg:block' : 'lg:hidden'}`}
      />

      {/* Horizontal divider (mobile only, top row) */}
      {index < 2 && (
        <motion.span
          aria-hidden
          variants={{
            hidden: { scaleX: 0, opacity: 0 },
            visible: { scaleX: 1, opacity: 1, transition: { duration: 1.2, ease } },
          }}
          style={{ originX: 0 }}
          className="absolute bottom-0 left-[10%] h-px w-[80%] bg-linear-to-r from-transparent via-white/30 to-transparent lg:hidden"
        />
      )}

      {/* Number (masked rise) */}
      <div className="overflow-hidden pb-1">
        <motion.div
          variants={numberVariants}
          className="font-top-luxury relative text-[38px] leading-[0.95] font-normal tracking-[-0.02em] text-white transition-[color,text-shadow] duration-500 group-hover:text-[#f1d4a7] group-hover:[text-shadow:0_0_28px_rgba(241,212,167,0.45)] sm:text-[44px] md:text-[48px] lg:text-[52px] xl:text-[58px]"
        >
          <AnimatedNumber
            value={stat.value}
            suffix={stat.suffix}
            decimals={stat.decimals}
            reduceMotion={reduceMotion}
            delay={0.25 + index * 0.12}
            duration={2.2 + index * 0.15}
          />
        </motion.div>
      </div>

      {/* Accent line with a travelling gold dot */}
      <motion.div
        variants={accentVariants}
        style={{ originX: 0.5 }}
        className="relative mt-3 flex h-px w-10 items-center justify-center bg-linear-to-r from-transparent via-[#d9b783] to-transparent transition-[width] duration-500 group-hover:w-16"
      >
        <span className="absolute h-1 w-1 rounded-full bg-[#f1d4a7] shadow-[0_0_10px_2px_rgba(241,212,167,0.7)]" />
      </motion.div>

      {/* Label */}
      <motion.div
        variants={labelVariants}
        className="font-primary mt-2.5 text-[10px] leading-snug text-white/85 transition-colors duration-300 group-hover:text-white sm:mt-3 sm:text-[12px] md:text-[13px] lg:text-[14px]"
      >
        {stat.label}
      </motion.div>
    </motion.div>
  );
}

/* -------------------------------------------
   Stats Section
-------------------------------------------- */

export default function StatsSection() {
  const shouldReduceMotion = useReducedMotion() ?? false;
  const sectionRef = useRef<HTMLElement>(null);

  // subtle background parallax tied to scroll
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);

  return (
    <section ref={sectionRef} className="relative w-full overflow-hidden bg-[#061c3b]">
      {/* Parallax background */}
      <motion.div
        aria-hidden
        className="absolute inset-[-8%] bg-cover bg-center bg-no-repeat will-change-transform"
        style={{
          backgroundImage: "url('/images/common/footer-bg.jpg')",
          y: shouldReduceMotion ? 0 : bgY,
        }}
      />
      <BackgroundParticles reduceMotion={shouldReduceMotion} />

      {/* Colour wash */}
      <motion.div
        aria-hidden
        initial={shouldReduceMotion ? false : { opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.4, ease }}
        className="pointer-events-none absolute inset-0 bg-linear-to-r from-[#061c3b]/40 via-transparent to-[#061c3b]/40"
      />

      {/* Dot pattern */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage: 'radial-gradient(circle, #ffffff 0.7px, transparent 0.8px)',
          backgroundSize: '22px 22px',
        }}
      />

      {/* One-time light beam crossing the section on entry */}
      {!shouldReduceMotion && (
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-0 w-[18%] skew-x-[-18deg] bg-linear-to-r from-transparent via-white/12 to-transparent blur-xl"
          initial={{ x: '-120%' }}
          whileInView={{ x: '650%' }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 2.4, delay: 0.2, ease: 'easeInOut' }}
        />
      )}

      {/* Hairlines top and bottom */}
      <motion.span
        aria-hidden
        initial={shouldReduceMotion ? false : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.6, ease }}
        className="absolute inset-x-[6%] top-0 h-px bg-linear-to-r from-transparent via-[#d9b783]/60 to-transparent"
      />
      <motion.span
        aria-hidden
        initial={shouldReduceMotion ? false : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.6, delay: 0.2, ease }}
        className="absolute inset-x-[6%] bottom-0 h-px bg-linear-to-r from-transparent via-[#d9b783]/60 to-transparent"
      />

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-360 px-5 py-10 sm:px-8 sm:py-12 lg:px-[6%] lg:py-18">
        <motion.div
          variants={gridVariants}
          initial={shouldReduceMotion ? false : 'hidden'}
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          className="grid grid-cols-2 gap-y-8 sm:gap-y-10 lg:grid-cols-4 lg:gap-y-0"
        >
          {stats.map((stat, index) => (
            <StatItem
              key={stat.label}
              stat={stat}
              index={index}
              reduceMotion={shouldReduceMotion}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
