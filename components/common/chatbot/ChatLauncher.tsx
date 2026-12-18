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

  const pulsing = isLarge && !open && !reduceMotion;

  return (
    <div
      className="pointer-events-auto relative flex shrink-0 items-end justify-end bg-transparent"
      style={{
        width: isLarge ? 190 : 64,
        height: isLarge ? 215 : 64,
      }}
    >
      {/* TEASER */}
      <AnimatePresence>
        {showTeaser && !open && (
          <motion.div
            initial={{ opacity: 0, x: 16, scale: 0.85 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 16, scale: 0.85 }}
            transition={{ type: 'spring', stiffness: 300, damping: 22 }}
            className="absolute right-0 bottom-full z-50 mb-8"
          >
            <motion.button
              type="button"
              onClick={onToggle}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.96 }}
              className="border-border bg-background text-brand-navy flex items-center gap-2 rounded-2xl border px-4 py-2.5 text-[13px] font-medium whitespace-nowrap shadow-xl"
            >
              <span aria-hidden>👋</span>
              {teaser}
            </motion.button>

            {/* Bubble arrow */}
            <span
              aria-hidden
              className="border-border bg-background absolute top-1/2 -right-1 size-2.5 -translate-y-1/2 rotate-45 border-t border-r"
            />

            {/* Close teaser */}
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

      {/* MASCOT BUTTON */}
      <motion.button
        type="button"
        onClick={onToggle}
        aria-label={open ? 'Close chat' : 'Open chat'}
        aria-expanded={open}
        className="relative block shrink-0 border-0 bg-transparent p-0"
        style={{
          width: isLarge ? 190 : 64,
          height: isLarge ? 215 : 64,
          transformOrigin: 'bottom center',
        }}
        initial={{ opacity: 0, y: 40 }}
        animate={{
          opacity: 1,
          y: 0,
          width: isLarge ? 190 : 64,
          height: isLarge ? 215 : 64,
        }}
        transition={{
          opacity: { duration: 0.4 },
          y: { type: 'spring', stiffness: 200, damping: 16 },
          width: { duration: 0.8, ease: 'easeInOut' },
          height: { duration: 0.8, ease: 'easeInOut' },
        }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.94 }}
      >
        {/* PULSE */}
        {pulsing &&
          [0, 1].map((i) => (
            <motion.span
              key={i}
              aria-hidden
              className="bg-brand-gold/25 absolute bottom-0 left-1/2 z-0 size-24 -translate-x-1/2 rounded-full"
              animate={{ scale: [0.8, 1.7], opacity: [0.6, 0] }}
              transition={{
                duration: 2.4,
                repeat: Infinity,
                delay: i * 1.2,
                ease: 'easeOut',
              }}
            />
          ))}

        {/* IMAGE CONTAINER */}
        <motion.div
          className={`absolute inset-0 ${
            !isLarge
              ? 'border-brand-gold bg-background overflow-hidden rounded-full border-2 shadow-xl'
              : ''
          }`}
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
            sizes={isLarge ? '190px' : '64px'}
            className={
              isLarge
                ? 'object-contain object-bottom drop-shadow-lg'
                : 'object-contain object-center p-1'
            }
          />
        </motion.div>

        {/* ONLINE DOT */}
        <span
          aria-hidden
          className={`border-background absolute z-20 rounded-full border-2 bg-green-500 shadow ${
            isLarge ? 'top-5 right-3 size-4' : '-top-0.5 -right-0.5 size-4'
          }`}
        />
      </motion.button>
    </div>
  );
}
