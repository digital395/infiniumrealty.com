'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { type ReactNode } from 'react';
import { ArrowUpRight, CalendarDays } from 'lucide-react';
import { getAllPosts } from '@/data/blogs';

const ease = [0.22, 1, 0.36, 1] as const;

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease },
  },
};

const glassClip: React.CSSProperties = {
  WebkitBackgroundClip: 'text',
  backgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
};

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
          color: '#0B1F3A',
          textShadow: '0 1px 0 rgba(255,255,255,0.25), 0 6px 18px rgba(11,31,58,0.1)',
        }}
      >
        {children}
      </span>

      {animateShine && (
        <motion.span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 inline-block"
          style={{
            ...glassClip,
            backgroundImage:
              'linear-gradient(105deg, transparent 0%, transparent 38%, rgba(189,139,85,0.08) 42%, rgba(189,139,85,0.65) 47%, rgba(255,226,170,1) 50%, rgba(189,139,85,0.65) 53%, rgba(189,139,85,0.08) 58%, transparent 63%, transparent 100%)',
            backgroundSize: '280% 100%',
            backgroundRepeat: 'no-repeat',
          }}
          initial={{ backgroundPosition: '120% 50%' }}
          animate={{ backgroundPosition: ['120% 50%', '-120% 50%'] }}
          transition={{
            duration,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          {children}
        </motion.span>
      )}
    </span>
  );
}

export default function BlogSection() {
  const shouldReduceMotion = useReducedMotion();

  // getAllPosts() is already sorted newest first
  const latestPosts = getAllPosts().slice(0, 3);

  return (
    <section className="relative w-full overflow-hidden px-4 py-10 sm:px-6 sm:py-12 lg:px-10 lg:py-16">
      {/* Decorative Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 -left-24 h-56 w-56 rounded-full border border-[#c7955d]/10"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 -left-14 h-36 w-36 rounded-full border border-[#c7955d]/10"
      />

      <div className="relative z-10 mx-auto w-full max-w-345">
        {/* Heading */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.7,
            ease: 'easeInOut',
          }}
          className="mb-7 flex flex-col items-center text-center sm:mb-9 lg:mb-11"
        >
          {/* Eyebrow */}
          <div className="mb-3 flex items-center justify-center gap-2 sm:mb-4 sm:gap-3">
            <span className="h-px w-6 bg-[#c7955d] sm:w-9" />

            <span className="text-[9px] font-semibold tracking-[0.25em] text-[#a97947] uppercase sm:text-[10px]">
              Our Journal
            </span>

            <span className="h-px w-6 bg-[#c7955d] sm:w-9" />
          </div>

          {/* Heading */}
          <h2 className="font-primary max-w-212.5 text-[27px] leading-[1.08] font-normal tracking-[-0.03em] sm:text-[34px] md:text-[40px] lg:text-[48px] xl:text-[54px]">
            <span className="block overflow-hidden pb-[0.04em]">
              <motion.span
                initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: shouldReduceMotion ? 0 : 0.7,
                  delay: shouldReduceMotion ? 0 : 0.08,
                  ease: 'easeInOut',
                }}
                className="block"
              >
                Stay Informed With Our
              </motion.span>
            </span>

            <span className="block overflow-hidden pb-[0.05em]">
              <motion.span
                initial={shouldReduceMotion ? false : { opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: shouldReduceMotion ? 0 : 0.75,
                  delay: shouldReduceMotion ? 0 : 0.14,
                  ease: 'easeInOut',
                }}
                className="block"
              >
                <GlassText duration={7}>Latest Blog Posts</GlassText>
              </motion.span>
            </span>
          </h2>

          {/* Accent */}
          <span className="mt-3 h-px w-12 bg-linear-to-r from-transparent via-[#bd8b55] to-transparent shadow-[0_0_8px_rgba(189,139,85,0.2)] sm:mt-4 sm:w-16" />

          {/* Description */}
          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.6,
              delay: shouldReduceMotion ? 0 : 0.2,
              ease: 'easeInOut',
            }}
            className="mx-auto mt-3 max-w-140 text-[12px] leading-[1.7] text-[#81746a] sm:text-[14px]"
          >
            Explore fresh perspectives, inspiring ideas and insights from the world of refined
            living and exceptional experiences.
          </motion.p>
        </motion.div>

        {/* Blog Grid */}
        <motion.div
          variants={containerVariants}
          initial={shouldReduceMotion ? false : 'hidden'}
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6"
        >
          {latestPosts.map((post, index) => (
            <motion.article
              key={post.slug}
              variants={cardVariants}
              whileHover={shouldReduceMotion ? undefined : { y: -5 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="group relative overflow-hidden rounded-2xl border border-[#e9ddd1] bg-[#e5d9ce] shadow-[0_6px_20px_rgba(65,45,30,0.05)] transition-shadow duration-500 hover:shadow-[0_14px_30px_rgba(65,45,30,0.15)]"
            >
              <Link
                href={`/blogs/${post.slug}`}
                aria-label={`Read ${post.title}`}
                className="relative block aspect-[1.35/1] w-full outline-none focus-visible:ring-2 focus-visible:ring-[#bd8b55] focus-visible:ring-inset"
              >
                {post.heroImage.src && (
                  <Image
                    src={post.heroImage.src}
                    alt={post.heroImage.alt}
                    fill
                    priority={index === 0}
                    sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                )}

                {/* soft shade so the badges stay readable on any image */}
                <div className="absolute inset-0 bg-linear-to-t from-[#211811]/50 via-transparent to-[#211811]/20 opacity-80 transition-opacity duration-500 group-hover:opacity-100" />

                {/* Date badge */}
                <time
                  dateTime={post.isoDate}
                  className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-white/45 px-3 py-1 text-[11px] font-medium tracking-wide text-[#49382d] shadow-md shadow-black/15 backdrop-blur-sm sm:top-4 sm:left-4 sm:text-[12px]"
                >
                  <CalendarDays size={13} strokeWidth={1.8} className="text-[#bd8b55]" />
                  {post.isoDate
                    ? new Date(post.isoDate).toLocaleDateString('en-IN', {
                        day: '2-digit',
                        month: 'short',
                        year: 'numeric',
                        timeZone: 'UTC',
                      })
                    : post.date}
                </time>

                {/* Arrow */}
                <span className="absolute right-3 bottom-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#bd8b55] shadow-md shadow-black/15 transition-all duration-300 group-hover:rotate-45 group-hover:bg-[#bd8b55] group-hover:text-white sm:right-4 sm:bottom-4">
                  <ArrowUpRight size={16} strokeWidth={1.8} />
                </span>
              </Link>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
