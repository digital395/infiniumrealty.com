'use client';

import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { AnimatePresence, motion, useReducedMotion, type Variants } from 'framer-motion';
import Image from 'next/image';

const clip = {
  WebkitBackgroundClip: 'text',
  backgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
};

function GlassText({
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
      {/* brand navy body */}
      <span
        className="relative inline-block"
        style={{
          ...clip,
          color: '#0B1F3A',
          backgroundColor: '#0B1F3A',
          filter:
            'drop-shadow(0 1px 0 rgba(255,255,255,0.15)) drop-shadow(0 10px 20px rgba(11,31,58,0.22))',
        }}
      >
        {children}
      </span>

      {/* moving gold shine */}
      {animateShine && (
        <motion.span
          aria-hidden
          className="pointer-events-none absolute inset-0 inline-block"
          style={{
            ...clip,
            backgroundImage:
              'linear-gradient(105deg, transparent 0%, transparent 38%, rgba(187,135,83,0.15) 43%, rgba(187,135,83,0.9) 48%, rgba(255,226,170,1) 50%, rgba(187,135,83,0.8) 52%, rgba(187,135,83,0.15) 57%, transparent 62%, transparent 100%)',
            backgroundSize: '280% 100%',
            backgroundRepeat: 'no-repeat',
          }}
          initial={{ backgroundPosition: '120% 50%' }}
          animate={{ backgroundPosition: ['120% 50%', '-120% 50%'] }}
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

export type Testimonial = {
  id: string;
  youtubeId: string;
  project: string;
  poster?: string;
  name?: string;
  meta?: string;
  quote?: string;
};

export type OriginCollectiveData = {
  eyebrow: string;
  title: string;
  items: readonly Testimonial[];
};

const ease = [0.22, 1, 0.36, 1] as const;

const AUTOPLAY_DELAY = 6000;

/* ------------------------------------------------------------------ */
/* Section                                                            */
/* ------------------------------------------------------------------ */

export default function OriginCollective({ data }: { data: OriginCollectiveData }) {
  const { eyebrow, title, items } = data;

  const reduce = useReducedMotion();

  const [activeIndex, setActiveIndex] = useState(0);
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [isPaused, setIsPaused] = useState(false);
  const [progress, setProgress] = useState(0);

  const sectionRef = useRef<HTMLElement | null>(null);
  const progressStartRef = useRef<number | null>(null);

  /* ---------------------------------------------------------------- */
  /* Empty state                                                      */
  /* ---------------------------------------------------------------- */

  const hasItems = Boolean(items?.length);

  /* ---------------------------------------------------------------- */
  /* Navigation                                                       */
  /* ---------------------------------------------------------------- */

  const goTo = useCallback(
    (index: number, customDirection?: 1 | -1) => {
      if (!items.length || index === activeIndex) return;

      let calculatedDirection = customDirection;

      if (!calculatedDirection) {
        /*
         * Work out the shortest direction around the carousel.
         */
        if (activeIndex === items.length - 1 && index === 0) {
          calculatedDirection = 1;
        } else if (activeIndex === 0 && index === items.length - 1) {
          calculatedDirection = -1;
        } else {
          calculatedDirection = index > activeIndex ? 1 : -1;
        }
      }

      setDirection(calculatedDirection);
      setPlayingId(null);
      setProgress(0);
      progressStartRef.current = null;
      setActiveIndex(index);
    },
    [activeIndex, items.length],
  );

  const previousIndex = items.length ? (activeIndex - 1 + items.length) % items.length : 0;

  const nextIndex = items.length ? (activeIndex + 1) % items.length : 0;

  const goNext = useCallback(() => {
    if (!items.length) return;

    goTo(nextIndex, 1);
  }, [goTo, nextIndex, items.length]);

  const goPrevious = useCallback(() => {
    if (!items.length) return;

    goTo(previousIndex, -1);
  }, [goTo, previousIndex, items.length]);

  /* ---------------------------------------------------------------- */
  /* Automatic carousel                                               */
  /* ---------------------------------------------------------------- */

  useEffect(() => {
    if (reduce || isPaused || items.length <= 1) {
      setProgress(0);
      return;
    }

    const interval = window.setInterval(() => {
      goTo((activeIndex + 1) % items.length, 1);
    }, AUTOPLAY_DELAY);

    return () => window.clearInterval(interval);
  }, [activeIndex, goTo, isPaused, items.length, reduce]);

  /* ---------------------------------------------------------------- */
  /* Progress animation                                               */
  /* ---------------------------------------------------------------- */

  useEffect(() => {
    if (reduce || isPaused || items.length <= 1) {
      setProgress(0);
      return;
    }

    let animationFrame: number;

    progressStartRef.current = performance.now();

    const updateProgress = (time: number) => {
      if (!progressStartRef.current) {
        progressStartRef.current = time;
      }

      const elapsed = time - progressStartRef.current;

      setProgress(Math.min(elapsed / AUTOPLAY_DELAY, 1));

      animationFrame = window.requestAnimationFrame(updateProgress);
    };

    animationFrame = window.requestAnimationFrame(updateProgress);

    return () => window.cancelAnimationFrame(animationFrame);
  }, [activeIndex, isPaused, reduce, items.length]);

  /* ---------------------------------------------------------------- */
  /* Keyboard navigation                                              */
  /* ---------------------------------------------------------------- */

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (!sectionRef.current) return;

      const target = event.target as HTMLElement | null;

      if (
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.tagName === 'SELECT'
      ) {
        return;
      }

      if (event.key === 'ArrowRight') {
        goNext();
      }

      if (event.key === 'ArrowLeft') {
        goPrevious();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [goNext, goPrevious]);

  /* ---------------------------------------------------------------- */
  /* Swipe / drag                                                     */
  /* ---------------------------------------------------------------- */

  const handleDragEnd = (
    _: MouseEvent | TouchEvent | PointerEvent,
    info: {
      offset: { x: number };
      velocity: { x: number };
    },
  ) => {
    const swipeDistance = Math.abs(info.offset.x);

    const swipeVelocity = Math.abs(info.velocity.x);

    if (swipeDistance > 70 || swipeVelocity > 500) {
      if (info.offset.x < 0) {
        goNext();
      } else {
        goPrevious();
      }
    }
  };

  /* ---------------------------------------------------------------- */
  /* Animation variants                                               */
  /* ---------------------------------------------------------------- */

  const contentVariants: Variants = {
    hidden: reduce
      ? {}
      : {
          opacity: 0,
          y: 25,
        },

    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: reduce ? 0 : 0.8,
        ease,
      },
    },
  };

  const slideVariants = {
    enter: (slideDirection: number) =>
      reduce
        ? {
            opacity: 0,
          }
        : {
            opacity: 0,
            x: slideDirection > 0 ? 55 : -55,
            scale: 0.985,
          },

    center: {
      opacity: 1,
      x: 0,
      scale: 1,
      transition: {
        duration: reduce ? 0 : 0.75,
        ease,
      },
    },

    exit: (slideDirection: number) =>
      reduce
        ? {
            opacity: 0,
          }
        : {
            opacity: 0,
            x: slideDirection > 0 ? -55 : 55,
            scale: 0.985,
            transition: {
              duration: 0.55,
              ease,
            },
          },
  };

  /* ---------------------------------------------------------------- */
  /* Guard empty data AFTER hooks                                    */
  /* ---------------------------------------------------------------- */

  if (!hasItems) return null;

  const active = items[activeIndex];
  const previous = items[previousIndex];
  const next = items[nextIndex];

  return (
    <section
      ref={sectionRef}
      aria-labelledby="origin-collective-title"
      className="relative w-full overflow-hidden bg-white py-16 sm:py-20 lg:py-10"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
    >
      {/* ============================================================ */}
      {/* Header                                                        */}
      {/* ============================================================ */}

      <header className="relative z-10 mx-auto max-w-350 px-5 sm:px-8 lg:px-12">
        <motion.div
          variants={contentVariants}
          initial="hidden"
          whileInView="show"
          viewport={{
            once: true,
            amount: 0.4,
          }}
          className="mx-auto flex w-full flex-col items-center justify-center text-center"
        >
          {/* Eyebrow */}
          <motion.div
            variants={contentVariants}
            className="mb-4 flex w-full items-center justify-center gap-3 sm:mb-6 sm:gap-4"
          >
            <span className="h-px w-7 shrink-0 bg-[#bd8b55] shadow-[0_0_10px_rgba(189,139,85,0.5)] sm:w-12" />

            <span className="text-center text-[10px] font-semibold tracking-[0.25em] text-[#bd8b55] uppercase sm:text-[12px] sm:tracking-[0.28em]">
              {eyebrow}
            </span>

            <span className="h-px w-7 shrink-0 bg-[#bd8b55] shadow-[0_0_10px_rgba(189,139,85,0.5)] sm:w-12" />
          </motion.div>

          {/* Heading */}
          <h2
            id="origin-collective-title"
            className="font-primary mx-auto w-full text-center text-[22px] font-normal sm:text-[28px] md:text-[36px] lg:text-[46px] xl:text-[56px]"
          >
            <span className="block overflow-hidden pb-[0.08em]">
              <motion.span variants={contentVariants} className="block text-center">
                <GlassText duration={6.5}>{title}</GlassText>
              </motion.span>
            </span>
          </h2>

          {/* Gold accent */}
          <motion.span
            variants={{
              hidden: {
                scaleX: 0,
                opacity: 0,
              },
              show: {
                scaleX: 1,
                opacity: 1,
                transition: {
                  duration: reduce ? 0 : 1,
                  delay: reduce ? 0 : 0.35,
                  ease,
                },
              },
            }}
            className="mx-auto mt-4 block h-px w-12 origin-center bg-linear-to-r from-[#bb8753] via-[#bb8753] to-transparent shadow-[0_0_8px_rgba(187,135,83,0.25)] sm:mt-6 sm:w-24"
          />
        </motion.div>

        <div className="flex items-end justify-between gap-8">
          {/* Editorial heading */}
          <motion.div
            variants={contentVariants}
            initial="hidden"
            whileInView="show"
            viewport={{
              once: true,
              amount: 0.4,
            }}
            className="flex flex-1 flex-col"
          >
            {/* ------------------------------------------------------ */}
            {/* Gold accent                                             */}
            {/* ------------------------------------------------------ */}

            <motion.span
              variants={{
                hidden: {
                  scaleX: 0,
                  opacity: 0,
                },

                show: {
                  scaleX: 1,
                  opacity: 1,
                  transition: {
                    duration: reduce ? 0 : 1,
                    delay: reduce ? 0 : 0.35,
                    ease,
                  },
                },
              }}
              className="mt-4 h-px w-12 origin-left bg-linear-to-r from-[#bb8753] via-[#bb8753] to-transparent shadow-[0_0_8px_rgba(187,135,83,0.25)] sm:mt-6 sm:w-24"
            />
          </motion.div>

          {/* -------------------------------------------------------- */}
          {/* Desktop counter                                           */}
          {/* -------------------------------------------------------- */}

          <motion.div
            initial={
              reduce
                ? false
                : {
                    opacity: 0,
                    x: 15,
                  }
            }
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: reduce ? 0 : 0.7,
              delay: reduce ? 0 : 0.25,
              ease,
            }}
            className="hidden shrink-0 items-center gap-4 sm:flex"
          >
            <span className="h-px w-10 bg-[#bb8753] shadow-[0_0_8px_rgba(187,135,83,0.25)]" />

            <span className="font-secondary text-[11px] tracking-[0.2em] text-[#8a777d]">
              {String(activeIndex + 1).padStart(2, '0')}

              <span className="mx-1 text-[#bb8753]">/</span>

              {String(items.length).padStart(2, '0')}
            </span>
          </motion.div>
        </div>
      </header>

      {/* ============================================================ */}
      {/* Main editorial layout                                        */}
      {/* ============================================================ */}

      <div className="relative z-10 mx-auto mt-12 max-w-350 px-5 sm:mt-16 sm:px-8 lg:mt-20 lg:px-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_280px] xl:grid-cols-[minmax(0,1fr)_330px]">
          {/* ======================================================== */}
          {/* Featured story                                            */}
          {/* ======================================================== */}

          <div className="relative">
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div
                key={active.id}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                drag="x"
                dragConstraints={{
                  left: 0,
                  right: 0,
                }}
                dragElastic={0.12}
                onDragEnd={handleDragEnd}
                className="relative cursor-grab active:cursor-grabbing"
              >
                <div className="grid grid-cols-1 gap-8 md:grid-cols-[minmax(0,1fr)_240px] lg:grid-cols-[minmax(0,1fr)_260px] xl:grid-cols-[minmax(0,1fr)_300px]">
                  {/* ================================================= */}
                  {/* Video                                               */}
                  {/* ================================================= */}

                  <div className="relative">
                    {/* Huge number */}
                    <motion.div
                      key={`number-${active.id}`}
                      initial={
                        reduce
                          ? false
                          : {
                              opacity: 0,
                              y: 20,
                            }
                      }
                      animate={{
                        opacity: 1,
                        y: 0,
                      }}
                      transition={{
                        duration: reduce ? 0 : 0.8,
                        ease,
                      }}
                      aria-hidden
                      className="font-primary pointer-events-none absolute -top-8 -left-2 z-0 text-[100px] leading-none tracking-[-0.08em] text-[#51434a]/5.5 select-none sm:-top-12 sm:text-[150px] lg:text-[190px]"
                    >
                      {String(activeIndex + 1).padStart(2, '0')}
                    </motion.div>

                    <div className="relative z-10 aspect-16/10 w-full overflow-hidden rounded-xs bg-[#211d22] shadow-[0_25px_70px_rgba(50,40,40,0.12)] md:aspect-16/11">
                      <AnimatePresence initial={false} mode="wait">
                        {playingId === active.id ? (
                          <motion.div
                            key={`video-${active.id}`}
                            initial={{
                              opacity: 0,
                            }}
                            animate={{
                              opacity: 1,
                            }}
                            exit={{
                              opacity: 0,
                            }}
                            transition={{
                              duration: 0.35,
                            }}
                            className="absolute inset-0"
                          >
                            <VideoPlayer t={active} onClose={() => setPlayingId(null)} />
                          </motion.div>
                        ) : (
                          <motion.div
                            key={`poster-${active.id}`}
                            initial={{
                              opacity: 0,
                              scale: 1.015,
                            }}
                            animate={{
                              opacity: 1,
                              scale: 1,
                            }}
                            exit={{
                              opacity: 0,
                            }}
                            transition={{
                              duration: 0.55,
                              ease,
                            }}
                            className="absolute inset-0"
                          >
                            <VideoPoster t={active} onPlay={() => setPlayingId(active.id)} />
                          </motion.div>
                        )}
                      </AnimatePresence>

                      {/* Bottom project label */}
                      <div className="pointer-events-none absolute right-0 bottom-0 left-0 z-20 flex items-end justify-between gap-6 bg-linear-to-t from-black/60 via-black/10 to-transparent px-5 pt-16 pb-5 sm:px-7 sm:pb-7">
                        <div>
                          <p className="font-secondary text-[9px] tracking-[0.25em] text-white/60 uppercase">
                            Featured story
                          </p>

                          <AnimatePresence mode="wait" initial={false}>
                            <motion.p
                              key={active.id}
                              initial={{
                                opacity: 0,
                                y: 8,
                              }}
                              animate={{
                                opacity: 1,
                                y: 0,
                              }}
                              exit={{
                                opacity: 0,
                                y: -8,
                              }}
                              transition={{
                                duration: 0.4,
                                ease,
                              }}
                              className="font-primary mt-1 text-lg text-white sm:text-xl"
                            >
                              {active.project}
                            </motion.p>
                          </AnimatePresence>
                        </div>

                        <span className="font-secondary hidden text-[10px] tracking-[0.2em] text-white/60 sm:block">
                          {String(activeIndex + 1).padStart(2, '0')}
                        </span>
                      </div>

                      {/* Autoplay progress */}
                      {items.length > 1 && !reduce && (
                        <div className="absolute right-0 bottom-0 left-0 z-30 h-0.5 bg-white/15">
                          <motion.div
                            className="h-full origin-left bg-[#b79d78]"
                            style={{
                              scaleX: progress,
                            }}
                          />
                        </div>
                      )}
                    </div>

                    {/* ================================================= */}
                    {/* Floating quote                                     */}
                    {/* ================================================= */}

                    <AnimatePresence mode="wait" initial={false}>
                      {active.quote && (
                        <motion.div
                          key={`quote-${active.id}`}
                          initial={
                            reduce
                              ? false
                              : {
                                  opacity: 0,
                                  y: 20,
                                }
                          }
                          animate={{
                            opacity: 1,
                            y: 0,
                          }}
                          exit={
                            reduce
                              ? {
                                  opacity: 0,
                                }
                              : {
                                  opacity: 0,
                                  y: -10,
                                }
                          }
                          transition={{
                            duration: reduce ? 0 : 0.65,
                            ease,
                          }}
                          className="relative z-30 mx-4 -mt-8 max-w-140 border border-[#e4ddd5] bg-[#faf8f4] px-6 py-5 shadow-[0_18px_50px_rgba(50,40,40,0.08)] sm:-mt-12 sm:ml-8 sm:px-8 sm:py-7"
                        >
                          <span
                            aria-hidden
                            className="font-primary absolute -top-5 left-7 text-[55px] leading-none text-[#b79d78]"
                          >
                            “
                          </span>

                          <p className="font-primary text-[15px] leading-[1.6] text-[#51434a] italic sm:text-[17px]">
                            {active.quote}
                          </p>

                          <div className="mt-5 flex items-center gap-3">
                            <span className="h-px w-6 bg-[#b79d78]" />

                            <div>
                              <p className="font-primary text-[13px] text-[#51434a]">
                                {active.name ?? active.project}
                              </p>

                              {active.meta && (
                                <p className="font-secondary mt-0.5 text-[10px] tracking-wide text-[#8a777d]">
                                  {active.meta}
                                </p>
                              )}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* ================================================= */}
                  {/* Story information                                  */}
                  {/* ================================================= */}

                  <div className="flex flex-col justify-end pb-1">
                    <div className="hidden md:block">
                      <p className="font-secondary text-[9px] tracking-[0.25em] text-[#8a777d] uppercase">
                        A story from
                      </p>

                      <AnimatePresence mode="wait" initial={false}>
                        <motion.h3
                          key={`title-${active.id}`}
                          initial={{
                            opacity: 0,
                            y: 15,
                          }}
                          animate={{
                            opacity: 1,
                            y: 0,
                          }}
                          exit={{
                            opacity: 0,
                            y: -10,
                          }}
                          transition={{
                            duration: 0.5,
                            ease,
                          }}
                          className="font-primary mt-3 text-[25px] leading-[1.12] text-[#51434a] lg:text-[30px]"
                        >
                          {active.project}
                        </motion.h3>
                      </AnimatePresence>

                      <div className="mt-5 h-px w-12 bg-[#b79d78]" />

                      {active.name && (
                        <motion.p
                          key={`name-${active.id}`}
                          initial={{
                            opacity: 0,
                            y: 10,
                          }}
                          animate={{
                            opacity: 1,
                            y: 0,
                          }}
                          transition={{
                            delay: 0.08,
                            duration: 0.45,
                            ease,
                          }}
                          className="font-primary mt-6 text-[14px] text-[#51434a]"
                        >
                          {active.name}
                        </motion.p>
                      )}

                      {active.meta && (
                        <motion.p
                          key={`meta-${active.id}`}
                          initial={{
                            opacity: 0,
                            y: 10,
                          }}
                          animate={{
                            opacity: 1,
                            y: 0,
                          }}
                          transition={{
                            delay: 0.12,
                            duration: 0.45,
                            ease,
                          }}
                          className="font-secondary mt-1 text-[11px] leading-relaxed text-[#8a777d]"
                        >
                          {active.meta}
                        </motion.p>
                      )}
                    </div>

                    {/* Navigation */}
                    <div className="mt-8 md:mt-auto">
                      <div className="mb-3 flex items-center justify-between">
                        <span className="font-secondary text-[9px] tracking-[0.2em] text-[#8a777d] uppercase">
                          Explore stories
                        </span>

                        <span className="font-secondary text-[10px] text-[#8a777d]">
                          {isPaused ? 'Paused' : 'Auto play'}
                        </span>
                      </div>

                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={goPrevious}
                          aria-label="Previous story"
                          className="grid h-11 w-11 place-items-center border border-[#51434a]/20 bg-transparent text-[#51434a] transition-all duration-300 hover:border-[#51434a] hover:bg-[#51434a] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#51434a]"
                        >
                          <Arrow direction="left" />
                        </button>

                        <button
                          type="button"
                          onClick={goNext}
                          aria-label="Next story"
                          className="grid h-11 w-11 place-items-center bg-[#51434a] text-white transition-all duration-300 hover:bg-[#282262] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#282262]"
                        >
                          <Arrow direction="right" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* ======================================================== */}
          {/* Story previews                                             */}
          {/* ======================================================== */}

          <div className="hidden flex-col gap-5 lg:flex">
            <StoryPreview
              item={next}
              number={nextIndex}
              active={false}
              onClick={() => goTo(nextIndex, 1)}
            />

            {items.length > 2 && (
              <StoryPreview
                item={items[(nextIndex + 1) % items.length]}
                number={(nextIndex + 1) % items.length}
                active={false}
                onClick={() => goTo((nextIndex + 1) % items.length, 1)}
              />
            )}

            {/* Editorial note */}
            <div className="mt-auto border-t border-[#51434a]/10 pt-5">
              <p className="font-primary max-w-55 text-[13px] leading-relaxed text-[#8a777d]">
                Real homes. Real people. Stories that stay long after the project is complete.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ============================================================ */}
      {/* Mobile story selector                                        */}
      {/* ============================================================ */}

      <div className="relative z-10 mt-8 px-5 lg:hidden">
        <div className="flex scrollbar-none gap-3 overflow-x-auto pb-2 [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
          {items.map((item, index) => (
            <button
              key={item.id}
              type="button"
              onClick={() => goTo(index, index > activeIndex ? 1 : -1)}
              className={`group relative h-22.5 w-31.25 shrink-0 overflow-hidden text-left transition-all duration-500 ${
                index === activeIndex ? 'ring-1 ring-[#51434a]' : 'opacity-55'
              }`}
              aria-label={`View ${item.project}`}
              aria-current={index === activeIndex ? 'true' : undefined}
            >
              <PreviewImage item={item} />

              <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/70 to-transparent px-3 pt-8 pb-2">
                <span className="font-secondary text-[9px] tracking-[0.12em] text-white/90">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </span>

              {index === activeIndex && (
                <motion.span
                  layoutId="active-story-indicator"
                  className="absolute right-0 bottom-0 left-0 h-0.5 bg-[#b79d78]"
                />
              )}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Featured poster                                                     */
/* ------------------------------------------------------------------ */

function VideoPoster({ t, onPlay }: { t: Testimonial; onPlay: () => void }) {
  const [fallback, setFallback] = useState(false);

  const poster =
    !fallback && t.poster ? t.poster : `https://i.ytimg.com/vi/${t.youtubeId}/maxresdefault.jpg`;

  return (
    <button
      type="button"
      onClick={onPlay}
      aria-label={`Play video: ${t.project}`}
      className="group absolute inset-0 h-full w-full cursor-pointer focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white"
    >
      {t.poster && !fallback ? (
        <Image
          src={poster}
          alt=""
          fill
          priority
          sizes="
            (max-width: 768px) 100vw,
            (max-width: 1280px) 70vw,
            900px
          "
          onError={() => setFallback(true)}
          className="object-cover transition-transform duration-1800 ease-out group-hover:scale-[1.025]"
        />
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={poster}
          alt=""
          loading="eager"
          decoding="async"
          draggable={false}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-1800 ease-out group-hover:scale-[1.025]"
        />
      )}

      {/* Cinematic overlay */}
      <div
        aria-hidden
        className="absolute inset-0 bg-linear-to-t from-[#17131a]/75 via-[#17131a]/5 to-[#17131a]/10"
      />

      {/* Subtle border */}
      <div aria-hidden className="absolute inset-0 ring-1 ring-white/15 ring-inset" />

      {/* Play button */}
      <span className="absolute top-1/2 left-1/2 grid h-17 w-17 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white/70 bg-white/10 text-white backdrop-blur-md transition-all duration-500 group-hover:scale-110 group-hover:border-white group-hover:bg-white group-hover:text-[#282262] sm:h-19 sm:w-19">
        <svg viewBox="0 0 24 24" className="ml-0.75 h-5 w-5" fill="currentColor" aria-hidden>
          <path d="M7 4.5v15l12-7.5z" />
        </svg>
      </span>
    </button>
  );
}

/* ------------------------------------------------------------------ */
/* YouTube player                                                      */
/* ------------------------------------------------------------------ */

function VideoPlayer({ t, onClose }: { t: Testimonial; onClose: () => void }) {
  return (
    <>
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${t.youtubeId}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
        title={t.project}
        className="absolute inset-0 h-full w-full border-0"
        allow="autoplay; encrypted-media; picture-in-picture; web-share"
        allowFullScreen
      />

      <button
        type="button"
        onClick={onClose}
        aria-label={`Close video: ${t.project}`}
        className="absolute top-4 right-4 z-30 grid h-10 w-10 place-items-center rounded-full bg-black/60 text-white backdrop-blur-md transition-colors hover:bg-black/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        <svg
          viewBox="0 0 24 24"
          className="h-4 w-4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          aria-hidden
        >
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
      </button>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Preview                                                             */
/* ------------------------------------------------------------------ */

function StoryPreview({
  item,
  number,
  active,
  onClick,
}: {
  item: Testimonial;
  number: number;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileHover={{
        x: 4,
      }}
      transition={{
        duration: 0.35,
        ease,
      }}
      className={`group flex w-full gap-4 text-left transition-opacity duration-500 ${
        active ? 'opacity-100' : 'opacity-80 hover:opacity-100'
      }`}
    >
      <div className="relative h-37.5 w-26.25 shrink-0 overflow-hidden bg-[#211d22]">
        <PreviewImage item={item} />

        <div className="absolute inset-0 bg-linear-to-t from-black/55 to-transparent" />

        <span className="font-secondary absolute top-3 left-3 text-[9px] tracking-[0.15em] text-white/80">
          {String(number + 1).padStart(2, '0')}
        </span>

        <span className="absolute right-3 bottom-3 grid h-7 w-7 place-items-center rounded-full border border-white/50 bg-white/10 text-white backdrop-blur-sm transition-transform duration-500 group-hover:scale-110">
          <svg viewBox="0 0 24 24" className="ml-px h-3 w-3" fill="currentColor" aria-hidden>
            <path d="M8 5v14l11-7z" />
          </svg>
        </span>
      </div>

      <div className="min-w-0 pt-1">
        <p className="font-secondary text-[9px] tracking-[0.2em] text-[#8a777d] uppercase">
          Next story
        </p>

        <h3 className="font-primary mt-2 text-[18px] leading-[1.15] text-[#51434a]">
          {item.project}
        </h3>

        {item.name && (
          <p className="font-secondary mt-2 text-[10px] leading-relaxed text-[#8a777d]">
            {item.name}
          </p>
        )}

        <span
          aria-hidden
          className="mt-5 block h-px w-6 bg-[#b79d78] transition-all duration-500 group-hover:w-10"
        />
      </div>
    </motion.button>
  );
}

/* ------------------------------------------------------------------ */
/* Preview image                                                       */
/* ------------------------------------------------------------------ */

function PreviewImage({ item }: { item: Testimonial }) {
  const [fallback, setFallback] = useState(false);

  const poster =
    !fallback && item.poster
      ? item.poster
      : `https://i.ytimg.com/vi/${item.youtubeId}/hqdefault.jpg`;

  if (item.poster && !fallback) {
    return (
      <Image
        src={poster}
        alt=""
        fill
        sizes="120px"
        onError={() => setFallback(true)}
        className="object-cover transition-transform duration-700 group-hover:scale-105"
      />
    );
  }

  // eslint-disable-next-line @next/next/no-img-element
  return (
    <img
      src={poster}
      alt=""
      loading="lazy"
      decoding="async"
      draggable={false}
      className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
    />
  );
}

/* ------------------------------------------------------------------ */
/* Arrow                                                               */
/* ------------------------------------------------------------------ */

function Arrow({ direction }: { direction: 'left' | 'right' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`h-4 w-4 ${direction === 'left' ? 'rotate-180' : ''}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M9 5l7 7-7 7" />
    </svg>
  );
}
