'use client';

import { motion, useReducedMotion } from 'framer-motion';

const ease = [0.22, 1, 0.36, 1] as const;

const containerVariants = {
  hidden: {
    opacity: 0,
    x: 35,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.3,
      ease,
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

const buttonVariants = {
  hidden: {
    opacity: 0,
    x: 25,
    scale: 0.85,
  },
  visible: {
    opacity: 1,
    x: 0,
    scale: 1,
    transition: {
      duration: 0.3,
      ease,
    },
  },
};

export default function FloatingContactButtons() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="fixed top-1/2 right-3 z-9999 flex -translate-y-1/2 flex-col items-center gap-3 md:right-5 md:gap-4"
    >
      {/* Call Button */}
      <motion.a
        href="tel:+919787010000"
        aria-label="Call us"
        variants={buttonVariants}
        whileHover={
          shouldReduceMotion
            ? undefined
            : {
                scale: 1.1,
                y: -3,
                transition: { duration: 0.25, ease },
              }
        }
        whileTap={{ scale: 0.92 }}
        animate={
          shouldReduceMotion
            ? undefined
            : {
                y: [0, -3, 0],
              }
        }
        transition={{
          y: {
            duration: 3.5,
            repeat: Infinity,
            ease: 'easeInOut',
          },
        }}
        className="group relative block h-11 w-11 rounded-full outline-none focus-visible:ring-2 focus-visible:ring-[#191638] focus-visible:ring-offset-4 md:h-12 md:w-12"
      >
        {/* Soft shadow */}
        <span className="absolute inset-1 rounded-full bg-black/20 opacity-50 blur-md transition-opacity duration-300 group-hover:opacity-80" />

        <svg viewBox="0 0 100 100" className="relative h-full w-full drop-shadow-md">
          <defs>
            <clipPath id="callClip">
              <circle cx="50" cy="50" r="50" />
            </clipPath>
          </defs>

          <g clipPath="url(#callClip)">
            <circle cx="50" cy="50" r="50" fill="#191638" />

            <path d="M43 40 L100 97 V100 H48 L22 70Z" fill="#100F2E" opacity="0.65" />

            <ellipse cx="65" cy="32" rx="20" ry="15" fill="#EAF8FF" />

            <path d="M49 43 L45 53 L61 45Z" fill="#EAF8FF" />

            <path
              d="
                M17 27
                Q17 23 22 23
                H31
                Q37 23 38 29
                L40 39
                Q41 43 37 46
                L33 50
                Q39 63 52 68
                L56 63
                Q59 59 64 61
                L75 65
                Q80 66 80 72
                V79
                Q80 85 74 85
                Q36 85 21 50
                Q17 40 17 27Z
              "
              fill="white"
            />
          </g>
        </svg>
      </motion.a>

      {/* WhatsApp Button */}
      <motion.a
        href="https://api.whatsapp.com/send?phone=919787010000&text=I%20am%20interested%20in%20the%20project"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp"
        variants={buttonVariants}
        whileHover={
          shouldReduceMotion
            ? undefined
            : {
                scale: 1.1,
                y: -3,
                transition: { duration: 0.25, ease },
              }
        }
        whileTap={{ scale: 0.92 }}
        animate={
          shouldReduceMotion
            ? undefined
            : {
                y: [0, -3, 0],
              }
        }
        transition={{
          y: {
            duration: 3.5,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 0.4,
          },
        }}
        className="group relative block h-11 w-11 rounded-[27%] outline-none focus-visible:ring-2 focus-visible:ring-[#35AD35] focus-visible:ring-offset-4 md:h-12 md:w-12"
      >
        {/* Soft shadow */}
        <span className="absolute inset-1 rounded-[27%] bg-black/20 opacity-50 blur-md transition-opacity duration-300 group-hover:opacity-80" />

        <svg viewBox="0 0 100 100" className="relative h-full w-full drop-shadow-md">
          <defs>
            <clipPath id="whatsappClip">
              <rect x="0" y="0" width="100" height="100" rx="27" />
            </clipPath>
          </defs>

          <g clipPath="url(#whatsappClip)">
            <rect width="100" height="100" fill="#35AD35" />

            <path
              d="
                M31 65
                L44 54
                L77 40
                L130 91
                L100 100
                L49 99
                L27 78Z
              "
              fill="#217C27"
            />

            <circle cx="50" cy="47" r="27" fill="white" />

            <path d="M32 65 L28 79 L44 68Z" fill="white" />

            <path
              d="
                M39 31
                Q36 28 33 33
                L30 37
                Q28 41 33 48
                Q40 59 50 64
                Q56 67 61 62
                L64 58
                Q66 55 62 52
                L56 47
                Q53 45 50 49
                L47 52
                Q41 49 38 43
                L41 40
                Q44 37 41 34Z
              "
              fill="#35AD35"
            />
          </g>
        </svg>
      </motion.a>
    </motion.div>
  );
}
