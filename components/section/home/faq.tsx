'use client';

import Image from 'next/image';
import { useRef, useState, type ReactNode } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type Variants,
} from 'framer-motion';
import { ArrowUpRight, Phone, Plus } from 'lucide-react';

const ease = [0.22, 1, 0.36, 1] as const;
const expoOut = [0.16, 1, 0.3, 1] as const;

const faqs = [
  {
    question: 'Why should I choose Infinium Realty?',
    answer:
      'Infinium is a new-age Coimbatore developer known for its customer-centric approach, uncompromised quality from foundation to finishing, transparent engagement with customers and partners, exquisite design with natural light, ventilation and greenery, timely project delivery, and lifestyle-rich homes that offer real value for money.',
  },
  {
    question: 'What types of properties does Infinium offer?',
    answer:
      'Infinium specialises in residential living, with a strong focus on villas. Our portfolio includes 2, 3 & 4 BHK apartments and 3 & 4 BHK villas across Coimbatore.',
  },
  {
    question: "Where are Infinium's residential projects located?",
    answer:
      'All our projects are in Coimbatore: Infinium Altitude (2, 3 & 4 BHK apartments, Ganapathy), Infinium Central 16 (4 BHK villas, Ramanathapuram), Infinium Lotus Meadows (2 & 3 BHK apartments and 3 & 4 BHK villas, Saravanampatti), and the upcoming Infinium Harmony (3 BHK apartments and 3 & 4 BHK villas, off Avinashi Road, opposite Reeds World School).',
  },
  {
    question: 'What amenities are available in Infinium projects?',
    answer:
      'Our homes combine thoughtful space planning and smart, efficient layouts with carefully planned social spaces, green environments and recreational facilities, creating vibrant communities where you can connect, relax and live a balanced life. Amenities vary by project, so please check the project page or ask our team.',
  },
  {
    question: 'Can I visit the project site before booking?',
    answer:
      'Absolutely. Call us on +91-97870-10000 or 0422-3524400, message us on WhatsApp, or fill in the quick contact form, and our team will arrange a site visit. You can also visit our office at Olympus, Trichy Road, Ramanathapuram, Coimbatore - 641 045.',
  },
  {
    question: 'How can I know the price and booking process?',
    answer:
      'Pricing and availability differ by project and configuration. Reach out at sales@infiniumrealty.com or +91-97870-10000 and our team will share current prices, availability, payment details and the booking process for the project you are interested in.',
  },
];

const pad = (n: number) => String(n + 1).padStart(2, '0');

/* ------------------------------------------------------------------ */
/* Glass text                                                         */
/* ------------------------------------------------------------------ */

const clip = {
  WebkitBackgroundClip: 'text',
  backgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
  color: 'transparent',
} as const;

function GlassText({
  children,
  duration = 7,
  animateShine = true,
}: {
  children: ReactNode;
  duration?: number;
  animateShine?: boolean;
}) {
  return (
    <span className="relative isolate inline-block">
      <span
        className="relative inline-block"
        style={{
          ...clip,
          backgroundImage:
            'linear-gradient(180deg, rgba(255,255,255,1) 0%, rgba(225,222,248,0.92) 40%, rgba(160,155,214,0.7) 100%)',
          filter:
            'drop-shadow(0 1px 0 rgba(255,255,255,0.45)) drop-shadow(0 12px 25px rgba(8,6,40,0.5))',
        }}
      >
        {children}
      </span>

      {animateShine && (
        <motion.span
          aria-hidden
          className="pointer-events-none absolute inset-0 inline-block"
          style={{
            ...clip,
            backgroundImage:
              'linear-gradient(105deg, transparent 0%, transparent 38%, rgba(199,149,93,0.15) 43%, rgba(212,173,124,0.95) 48%, rgba(255,230,178,1) 50%, rgba(212,173,124,0.85) 52%, rgba(199,149,93,0.15) 57%, transparent 62%, transparent 100%)',
            backgroundSize: '280% 100%',
            backgroundRepeat: 'no-repeat',
          }}
          initial={{ backgroundPosition: '120% 50%' }}
          animate={{
            backgroundPosition: ['120% 50%', '-120% 50%'],
          }}
          transition={{
            duration,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          {children}
        </motion.span>
      )}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Variants                                                           */
/* ------------------------------------------------------------------ */

const headerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.03,
    },
  },
};

const fadeUp: Variants = {
  hidden: {
    opacity: 0,
    y: 14,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease,
    },
  },
};

const lineVariants: Variants = {
  hidden: {
    y: '110%',
    opacity: 0,
    filter: 'blur(10px)',
  },
  visible: {
    y: '0%',
    opacity: 1,
    filter: 'blur(0px)',
    transition: {
      duration: 1,
      ease: expoOut,
    },
  },
};

const listVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.07,
      delayChildren: 0.05,
    },
  },
};

const rowVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 20,
    filter: 'blur(6px)',
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: {
      duration: 0.75,
      ease: expoOut,
    },
  },
};

/* ------------------------------------------------------------------ */
/* FAQ Item                                                           */
/* ------------------------------------------------------------------ */

function FaqItem({
  faq,
  index,
  isOpen,
  onToggle,
  reduce,
}: {
  faq: (typeof faqs)[number];
  index: number;
  isOpen: boolean;
  onToggle: () => void;
  reduce: boolean;
}) {
  const mx = useMotionValue(-300);
  const my = useMotionValue(-300);

  const spotlight = useMotionTemplate`
    radial-gradient(
      260px circle at ${mx}px ${my}px,
      rgba(212,173,124,0.16),
      transparent 70%
    )
  `;

  return (
    <motion.div
      variants={rowVariants}
      onMouseMove={(e) => {
        if (reduce) return;

        const r = e.currentTarget.getBoundingClientRect();

        mx.set(e.clientX - r.left);
        my.set(e.clientY - r.top);
      }}
      onMouseLeave={() => {
        mx.set(-300);
        my.set(-300);
      }}
      className={`group relative overflow-hidden rounded-2xl border backdrop-blur-xl transition-[background-color,border-color,box-shadow] duration-700 ${
        isOpen
          ? 'border-[#c7955d]/40 bg-white/9 shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_25px_50px_-30px_rgba(0,0,0,0.7)]'
          : 'border-white/10 bg-white/4 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] hover:border-white/25 hover:bg-white/[0.07]'
      }`}
    >
      {!reduce && (
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            backgroundImage: spotlight,
          }}
        />
      )}

      <span
        aria-hidden
        className={`absolute inset-x-[10%] top-0 h-px bg-linear-to-r from-transparent via-[#d4ad7c] to-transparent transition-opacity duration-700 ${
          isOpen ? 'opacity-100' : 'opacity-0 group-hover:opacity-50'
        }`}
      />

      <motion.span
        aria-hidden
        initial={false}
        animate={{
          scaleY: isOpen ? 1 : 0,
          opacity: isOpen ? 1 : 0,
        }}
        transition={{
          duration: 0.5,
          ease: expoOut,
        }}
        style={{
          originY: 0.5,
        }}
        className="absolute inset-y-4 left-0 w-0.75 rounded-r-full bg-[#d4ad7c] shadow-[0_0_14px_2px_rgba(212,173,124,0.55)]"
      />

      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={`faq-panel-${index}`}
        id={`faq-trigger-${index}`}
        className="relative flex w-full items-center gap-4 px-5 py-4.5 text-left focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[#d4ad7c] sm:gap-5 sm:px-6 sm:py-5"
      >
        <span
          className={`font-secondary w-7 shrink-0 text-[10px] tracking-[0.2em] tabular-nums transition-colors duration-500 ${
            isOpen ? 'text-[#d4ad7c]' : 'text-white/40 group-hover:text-white/70'
          }`}
        >
          {pad(index)}
        </span>

        <span
          className={`flex-1 text-[16px] leading-[1.35] font-normal tracking-[0.003em] transition-colors duration-500 sm:text-[17px] lg:text-[18px] ${
            isOpen ? 'text-white' : 'text-white/90 group-hover:text-[#ecd5b6]'
          }`}
        >
          {faq.question}
        </span>

        <span
          className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border shadow-[inset_0_1px_0_rgba(255,255,255,0.25)] transition-all duration-500 ${
            isOpen
              ? 'border-[#d4ad7c] bg-[#d4ad7c] text-[#292566]'
              : 'border-white/20 bg-white/10 text-white group-hover:border-[#d4ad7c]/60'
          }`}
        >
          <motion.span
            animate={{
              rotate: isOpen ? 135 : 0,
            }}
            transition={{
              duration: 0.45,
              ease: expoOut,
            }}
            className="grid place-items-center"
          >
            <Plus size={16} strokeWidth={1.6} />
          </motion.span>
        </span>
      </button>

      <motion.div
        id={`faq-panel-${index}`}
        role="region"
        aria-labelledby={`faq-trigger-${index}`}
        initial={false}
        animate={{
          gridTemplateRows: isOpen ? '1fr' : '0fr',
        }}
        transition={{
          duration: 0.55,
          ease: expoOut,
        }}
        className="grid"
      >
        <div className="overflow-hidden">
          <motion.div
            initial={false}
            animate={{
              opacity: isOpen ? 1 : 0,
              y: isOpen ? 0 : -8,
              filter: isOpen ? 'blur(0px)' : 'blur(5px)',
            }}
            transition={{
              duration: 0.5,
              delay: isOpen ? 0.08 : 0,
              ease,
            }}
            className="flex gap-4 px-5 pb-5 sm:gap-5 sm:px-6 sm:pb-6"
          >
            <span className="w-7 shrink-0" aria-hidden />

            <p className="max-w-150 pr-2 text-[13px] leading-[1.8] text-white/70 sm:pr-10 sm:text-[14px]">
              {faq.answer}
            </p>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* Section                                                            */
/* ------------------------------------------------------------------ */

export default function FaqSection({ onContactClick }: { onContactClick?: () => void }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const reduce = useReducedMotion() ?? false;

  /* mascot parallax */
  const px = useMotionValue(0);
  const py = useMotionValue(0);

  const spx = useSpring(px, {
    stiffness: 90,
    damping: 18,
    mass: 0.6,
  });

  const spy = useSpring(py, {
    stiffness: 90,
    damping: 18,
    mass: 0.6,
  });

  const mascotX = useTransform(spx, (v) => v * 14);
  const mascotY = useTransform(spy, (v) => v * 8);

  const haloX = useTransform(spx, (v) => v * -20);
  const haloY = useTransform(spy, (v) => v * -12);

  const stageRef = useRef<HTMLDivElement>(null);

  return (
    <section className="bg-brand-navy relative isolate overflow-hidden text-white">
      {/* ---------------------------------------------------------- */}
      {/* BACKGROUND                                                  */}
      {/* ---------------------------------------------------------- */}

      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_20%_0%,rgba(110,98,210,0.35),transparent_55%),radial-gradient(ellipse_at_90%_100%,rgba(12,8,60,0.7),transparent_60%)]"
      />

      <motion.div
        aria-hidden
        className="pointer-events-none absolute -top-40 -left-40 -z-10 h-120 w-120 rounded-full bg-[#c7955d]/18 blur-[120px]"
        animate={
          reduce
            ? undefined
            : {
                x: [0, 70, 0],
                y: [0, 40, 0],
              }
        }
        transition={{
          duration: 16,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      <motion.div
        aria-hidden
        className="pointer-events-none absolute -right-40 bottom-0 -z-10 h-120 w-120 rounded-full bg-[#6f63d8]/[0.28] blur-[130px]"
        animate={
          reduce
            ? undefined
            : {
                x: [0, -60, 0],
                y: [0, -35, 0],
              }
        }
        transition={{
          duration: 19,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.07]"
        style={{
          backgroundImage: 'radial-gradient(circle, #ffffff 0.7px, transparent 0.8px)',
          backgroundSize: '22px 22px',
        }}
      />

      <motion.svg
        aria-hidden
        viewBox="0 0 400 400"
        className="pointer-events-none absolute -top-32 -left-40 -z-10 h-130 w-130 opacity-[0.22]"
        animate={
          reduce
            ? undefined
            : {
                rotate: 360,
              }
        }
        transition={{
          duration: 120,
          repeat: Infinity,
          ease: 'linear',
        }}
      >
        <circle cx="200" cy="200" r="190" fill="none" stroke="#c7955d" strokeWidth="0.6" />

        <circle
          cx="200"
          cy="200"
          r="150"
          fill="none"
          stroke="#c7955d"
          strokeWidth="0.6"
          strokeDasharray="2 8"
        />

        <circle cx="200" cy="10" r="3.5" fill="#d4ad7c" />
      </motion.svg>

      {/* top hairline */}
      <motion.span
        aria-hidden
        initial={
          reduce
            ? false
            : {
                scaleX: 0,
              }
        }
        whileInView={{
          scaleX: 1,
        }}
        viewport={{
          once: true,
        }}
        transition={{
          duration: 1.4,
          ease,
        }}
        className="absolute inset-x-[6%] top-0 h-px bg-linear-to-r from-transparent via-[#c7955d]/70 to-transparent"
      />

      <div className="relative z-10 mx-auto max-w-360 px-6 sm:px-10 lg:px-14.5">
        {/* ======================================================== */}
        {/* HEADER                                                   */}
        {/* ======================================================== */}
        <div className="grid grid-cols-1 gap-5 pt-12 sm:pt-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14 lg:pt-16">
          {/* ======================================================== */}
          {/* LEFT — HEADING + MASCOT                                */}
          {/* ======================================================== */}

          <div className="flex flex-col">
            {/* FAQ HEADER */}
            <motion.div
              variants={headerVariants}
              initial={reduce ? false : 'hidden'}
              whileInView="visible"
              viewport={{
                once: true,
                amount: 0.25,
              }}
              className="flex flex-col items-center text-center lg:items-start lg:text-left"
            >
              <motion.div
                variants={fadeUp}
                className="mb-4 flex items-center justify-center gap-4 lg:justify-start"
              >
                <span className="h-px w-8 bg-[#c7955d] shadow-[0_0_10px_rgba(199,149,93,0.6)] sm:w-10" />

                <span className="text-[10px] font-semibold tracking-[0.3em] text-[#d2b28c] uppercase sm:text-[11px]">
                  FAQ
                </span>

                <span className="h-px w-8 bg-[#c7955d] shadow-[0_0_10px_rgba(199,149,93,0.6)] lg:hidden" />
              </motion.div>

              <h2 className="font-primary text-[42px] leading-[0.98] font-normal tracking-[-0.035em] sm:text-[58px] md:text-[68px] lg:text-[64px] xl:text-[78px]">
                <span className="block overflow-hidden pb-[0.06em]">
                  <motion.span variants={lineVariants} className="block">
                    <GlassText duration={7.5} animateShine={!reduce}>
                      Frequently Asked
                    </GlassText>
                  </motion.span>
                </span>

                <span className="block overflow-hidden pb-[0.08em]">
                  <motion.span variants={lineVariants} className="block">
                    <GlassText duration={5.5} animateShine={!reduce}>
                      <span className="italic">Questions</span>
                    </GlassText>
                  </motion.span>
                </span>
              </h2>

              <motion.span
                variants={{
                  hidden: {
                    scaleX: 0,
                    opacity: 0,
                  },
                  visible: {
                    scaleX: 1,
                    opacity: 1,
                    transition: {
                      duration: 0.9,
                      ease,
                    },
                  },
                }}
                className="mt-4 h-px w-20 origin-center bg-linear-to-r from-transparent via-[#c7955d] to-transparent shadow-[0_0_12px_rgba(199,149,93,0.4)] sm:w-24"
              />
            </motion.div>

            {/* MASCOT */}
            <motion.div
              ref={stageRef}
              initial={
                reduce
                  ? false
                  : {
                      opacity: 0,
                      x: -30,
                      filter: 'blur(8px)',
                    }
              }
              whileInView={{
                opacity: 1,
                x: 0,
                filter: 'blur(0px)',
              }}
              viewport={{
                once: true,
                amount: 0.15,
              }}
              transition={{
                duration: reduce ? 0 : 1,
                delay: 0.05,
                ease: expoOut,
              }}
              onMouseMove={(e) => {
                if (reduce) return;

                const r = e.currentTarget.getBoundingClientRect();

                px.set((e.clientX - r.left) / r.width - 0.5);
                py.set((e.clientY - r.top) / r.height - 0.5);
              }}
              onMouseLeave={() => {
                px.set(0);
                py.set(0);
              }}
              className="relative mt-4 min-h-107.5 flex-1 sm:min-h-127.5 lg:mt-2 lg:min-h-150"
            >
              {/* HALO */}
              <motion.div
                aria-hidden
                style={
                  reduce
                    ? undefined
                    : {
                        x: haloX,
                        y: haloY,
                      }
                }
                className="absolute bottom-[2%] left-1/2 h-87.5 w-87.5 -translate-x-1/2 sm:h-107.5 sm:w-107.5 lg:h-127.5 lg:w-127.5"
              >
                <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(212,173,124,0.35),rgba(111,99,216,0.18)_55%,transparent_72%)] blur-2xl" />

                <div className="absolute inset-[8%] rounded-full border border-white/15 bg-white/4 shadow-[inset_0_1px_0_rgba(255,255,255,0.25)] backdrop-blur-sm" />

                {!reduce &&
                  [0, 1].map((i) => (
                    <motion.span
                      key={i}
                      className="absolute inset-[8%] rounded-full border border-[#d4ad7c]/50"
                      initial={{
                        scale: 1,
                        opacity: 0.6,
                      }}
                      animate={{
                        scale: 1.35,
                        opacity: 0,
                      }}
                      transition={{
                        duration: 4,
                        repeat: Infinity,
                        delay: i * 2,
                        ease: 'easeOut',
                      }}
                    />
                  ))}

                <motion.svg
                  viewBox="0 0 200 200"
                  className="absolute inset-0 h-full w-full"
                  animate={
                    reduce
                      ? undefined
                      : {
                          rotate: -360,
                        }
                  }
                  transition={{
                    duration: 60,
                    repeat: Infinity,
                    ease: 'linear',
                  }}
                >
                  <circle
                    cx="100"
                    cy="100"
                    r="97"
                    fill="none"
                    stroke="#d4ad7c"
                    strokeOpacity="0.5"
                    strokeWidth="0.5"
                    strokeDasharray="1.5 5"
                  />

                  <circle cx="100" cy="3" r="2.2" fill="#ecd5b6" />
                </motion.svg>
              </motion.div>

              {/* MASCOT */}
              <motion.div
                style={
                  reduce
                    ? undefined
                    : {
                        x: mascotX,
                        y: mascotY,
                      }
                }
                className="absolute -bottom-4 left-1/2 z-10 h-115 w-101.25 -translate-x-1/2 sm:h-135 sm:w-116.25 lg:h-155 lg:w-130"
              >
                <motion.div
                  animate={
                    reduce
                      ? undefined
                      : {
                          y: [0, -7, 0],
                        }
                  }
                  transition={{
                    duration: 5.5,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className="relative h-full w-full"
                >
                  <Image
                    src="/images/home/faq/mascot.webp"
                    alt="Infinium Realty representative"
                    fill
                    priority
                    className="object-contain object-bottom drop-shadow-[0_25px_35px_rgba(8,6,40,0.55)]"
                    sizes="(max-width: 640px) 405px, (max-width: 1024px) 465px, 520px"
                  />
                </motion.div>
              </motion.div>
            </motion.div>
          </div>

          {/* ======================================================== */}
          {/* RIGHT — FAQ LIST                                        */}
          {/* ======================================================== */}

          <div className="pb-12 lg:pt-32 lg:pb-14">
            <motion.div
              variants={listVariants}
              initial={reduce ? false : 'hidden'}
              whileInView="visible"
              viewport={{
                once: true,
                amount: 0.1,
              }}
              className="flex flex-col gap-2.5"
            >
              {faqs.map((faq, index) => (
                <FaqItem
                  key={faq.question}
                  faq={faq}
                  index={index}
                  isOpen={openIndex === index}
                  onToggle={() => setOpenIndex(openIndex === index ? null : index)}
                  reduce={reduce}
                />
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
