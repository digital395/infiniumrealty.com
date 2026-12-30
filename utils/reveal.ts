export const EASE = [0.22, 1, 0.36, 1] as const;

interface RevealOptions {
  y: number;
  duration: number;
  delay?: number;
}

/** Shared scroll-reveal props; skips the entrance animation for reduced-motion users. */
export const reveal = (reduced: boolean, { y, duration, delay = 0 }: RevealOptions) => ({
  initial: reduced ? false : { opacity: 0, y },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 'some' as const },
  transition: { duration, ease: EASE, delay },
});
