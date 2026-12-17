'use client';

import Image from 'next/image';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

type Props = {
  mascot: string;
  teaser: string;
  open: boolean;
  isLarge: boolean;
  showTeaser: boolean;
  onToggle: () => void;
  onDismissTeaser: () => void;
};

export function ChatLauncher({
  mascot,
  teaser,
  open,
  isLarge,
  showTeaser,
  onToggle,
  onDismissTeaser,
}: Props) {
  const reduceMotion = useReducedMotion();
  const pulsing = !open && isLarge && !reduceMotion;

  return (
    <div
      className={`focus-visible:outline-brand-gold relative order-2 m-0 shrink-0 self-end border-0 bg-transparent p-0 leading-none transition-all focus-visible:outline-2 focus-visible:outline-offset-2 ${!isLarge ? 'mb-4' : 'mb-0'} `}
    >
      {' '}
      {/* Teaser bubble */}
      <AnimatePresence>
        {showTeaser && !open && (
          <motion.div
            initial={{ opacity: 0, x: 16, scale: 0.85 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 16, scale: 0.85 }}
            transition={{
              type: 'spring',
              stiffness: 300,
              damping: 22,
            }}
            style={{ transformOrigin: 'right center' }}
            className="relative order-1 mb-8 max-w-[calc(100vw-9rem)] sm:mb-12 sm:max-w-none"
          >
            <motion.button
              type="button"
              onClick={onToggle}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.96 }}
              animate={reduceMotion ? undefined : { y: [0, -3, 0] }}
              transition={
                reduceMotion
                  ? undefined
                  : {
                      duration: 2.4,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }
              }
              className="border-border bg-background text-brand-navy shadow-brand-navy/20 flex items-center gap-2 rounded-2xl border px-4 py-2.5 text-[13px] font-medium whitespace-nowrap shadow-xl"
            >
              <motion.span
                aria-hidden
                className="inline-block origin-bottom-right"
                animate={reduceMotion ? undefined : { rotate: [0, 18, -8, 18, 0] }}
                transition={{
                  duration: 1.6,
                  repeat: Infinity,
                  repeatDelay: 1.6,
                }}
              >
                👋
              </motion.span>

              {teaser}
            </motion.button>

            <span
              aria-hidden
              className="border-border bg-background absolute top-1/2 -right-1 size-2.5 -translate-y-1/2 rotate-45 border-t border-r"
            />

            <button
              type="button"
              onClick={onDismissTeaser}
              aria-label="Dismiss"
              className="bg-brand-navy text-background hover:bg-brand-gold absolute -top-2 -left-2 grid size-6 place-items-center rounded-full text-[12px] leading-none shadow transition active:scale-90"
            >
              ×
            </button>
          </motion.div>
        )}
      </AnimatePresence>
      {/* Mascot */}
      <motion.button
        type="button"
        onClick={onToggle}
        aria-label={open ? 'Close chat' : 'Open chat'}
        aria-expanded={open}
        initial={{ opacity: 0, y: 40 }}
        animate={{
          opacity: 1,
          y: 0,

          // Large initially → small circle after 15 seconds
          width: isLarge ? 190 : 64,
          height: isLarge ? 215 : 64,
        }}
        transition={{
          opacity: { duration: 0.4 },

          y: {
            type: 'spring',
            stiffness: 200,
            damping: 16,
          },

          width: {
            type: 'spring',
            stiffness: 160,
            damping: 20,
          },

          height: {
            type: 'spring',
            stiffness: 160,
            damping: 20,
          },
        }}
        whileHover={{
          scale: 1.06,
        }}
        whileTap={{
          scale: 0.94,
        }}
        style={{
          transformOrigin: 'bottom center',
        }}
        className={`focus-visible:outline-brand-gold relative order-2 m-0 shrink-0 self-end border-0 bg-transparent p-0 leading-none focus-visible:outline-2 focus-visible:outline-offset-2 ${!isLarge ? 'overflow-visible rounded-full' : ''} `}
      >
        {/* Pulse rings — only while mascot is large */}
        {pulsing &&
          [0, 1].map((i) => (
            <motion.span
              key={i}
              aria-hidden
              className="bg-brand-gold/25 absolute inset-x-0 bottom-0 -z-10 mx-auto size-24 rounded-full"
              animate={{
                scale: [0.8, 1.7],
                opacity: [0.6, 0],
              }}
              transition={{
                duration: 2.4,
                repeat: Infinity,
                delay: i * 1.2,
                ease: 'easeOut',
              }}
            />
          ))}

        {/* Mascot */}
        <motion.div
          className={`absolute inset-0 ${!isLarge ? 'border-brand-gold bg-background overflow-hidden rounded-full border-2 shadow-xl' : ''} `}
          style={{
            transformOrigin: 'bottom center',
          }}
          animate={
            reduceMotion || open
              ? undefined
              : {
                  scaleY: [1, 1.03, 1],
                  scaleX: [1, 0.985, 1],
                }
          }
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <Image
            src={mascot}
            alt="Chat assistant mascot"
            fill
            priority
            sizes={isLarge ? '180px' : '64px'}
            className={
              isLarge
                ? 'object-contain object-bottom drop-shadow-lg'
                : 'object-contain object-center p-1'
            }
          />
        </motion.div>

        {/* Online dot */}
        <span
          aria-hidden
          className={`border-background absolute rounded-full border-2 bg-green-500 shadow transition-all duration-500 ${
            isLarge ? 'top-5 right-3 size-4' : '-top-0.5 -right-0.5 size-4'
          } `}
        />
      </motion.button>
    </div>
  );
}
