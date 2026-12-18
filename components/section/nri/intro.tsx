'use client';

import type { CSSProperties, ReactNode } from 'react';
import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import { MessageCircle, ShieldCheck, Eye, Clock, ArrowUpRight } from 'lucide-react';

const WHATSAPP_LINK =
  'https://api.whatsapp.com/send?phone=919787010000&text=I%20am%20an%20NRI%20interested%20in%20Infinium%20projects';

const ease = [0.22, 1, 0.36, 1] as const;

const promises = [
  {
    label: 'Quality',
    text: 'Premium materials and craftsmanship in every villa.',
    icon: ShieldCheck,
  },
  { label: 'Transparency', text: 'Clear pricing and regular progress updates.', icon: Eye },
  { label: 'Timely delivery', text: 'Handover on schedule, as committed.', icon: Clock },
];

const clip: CSSProperties = {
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
      <span
        className="relative inline-block pb-[0.1em]"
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

      {animateShine && (
        <motion.span
          aria-hidden
          className="pointer-events-none absolute inset-0 inline-block pb-[0.1em]"
          style={{
            ...clip,
            backgroundImage:
              'linear-gradient(105deg, transparent 0%, transparent 38%, rgba(187,135,83,0.15) 43%, rgba(187,135,83,0.9) 48%, rgba(255,226,170,1) 50%, rgba(187,135,83,0.8) 52%, rgba(187,135,83,0.15) 57%, transparent 62%, transparent 100%)',
            backgroundSize: '280% 100%',
            backgroundRepeat: 'no-repeat',
          }}
          initial={{ backgroundPosition: '120% 50%' }}
          animate={{ backgroundPosition: ['120% 50%', '-120% 50%'] }}
          transition={{ duration, repeat: Infinity, ease: 'linear' }}
        >
          {children}
        </motion.span>
      )}
    </span>
  );
}

function Intro({
  image = '/images/nri/about.webp',
  imageAlt = 'Infinium home in Coimbatore',
}: {
  image?: string;
  imageAlt?: string;
}) {
  const reduced = useReducedMotion();

  return (
    <section className="relative w-full overflow-hidden text-[#0B1F3A]">
      {/* soft decorative glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 -right-32 h-96 w-96 rounded-full bg-[#bb8753]/10 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-360 grid-cols-1 items-center gap-12 px-5 py-14 sm:px-10 sm:py-16 lg:grid-cols-2 lg:gap-20 lg:px-14.5 lg:py-24">
        {/* Left: content */}
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease }}
        >
          <div className="mb-5 inline-flex items-center gap-3 rounded-full border border-[#bb8753]/30 bg-white/70 px-4 py-1.5 backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-[#bb8753]" />
            <span className="text-[11px] font-medium tracking-[0.2em] text-[#bb8753] uppercase">
              NRI Corner
            </span>
          </div>

          <h2 className="font-primary text-[clamp(32px,3.8vw,56px)] leading-[1.08] font-normal tracking-[-0.03em]">
            <GlassText animateShine={!reduced}>Your Home in Coimbatore, Wherever You Are</GlassText>
          </h2>

          <p className="font-secondary mt-5 max-w-140 text-[14px] leading-[1.85] text-[#29344b] lg:text-[16px]">
            Infinium is a new-age Coimbatore developer building sustainable, vibrant homes,
            specialising in villas. For our NRI customers we bring the same promise of quality,
            transparency and timely delivery, with a team that is just a message away.
          </p>

          {/* Promise cards */}
          <ul className="mt-8 grid max-w-160 grid-cols-1 gap-3 sm:grid-cols-3">
            {promises.map(({ label, text, icon: Icon }, i) => (
              <motion.li
                key={label}
                initial={reduced ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, ease, delay: 0.15 + i * 0.1 }}
                className="group rounded-sm border border-[#0B1F3A]/10 bg-white p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#bb8753]/50 hover:shadow-[0_12px_30px_-12px_rgba(11,31,58,0.25)]"
              >
                <span className="mb-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#bb8753]/10 text-[#bb8753] transition-colors duration-300 group-hover:bg-[#bb8753] group-hover:text-white">
                  <Icon size={16} strokeWidth={1.5} />
                </span>
                <p className="text-[11px] font-semibold tracking-[0.14em] uppercase">{label}</p>
                <p className="font-secondary mt-1.5 text-[12px] leading-[1.6] text-[#29344b]/80">
                  {text}
                </p>
              </motion.li>
            ))}
          </ul>

          {/* CTA: WhatsApp only */}
          {/* <div className="mt-8">
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex w-full items-center justify-center gap-2.5 bg-[#0B1F3A] px-8 py-4 text-[12px] font-medium tracking-[0.12em] text-white uppercase shadow-[0_10px_24px_-10px_rgba(11,31,58,0.6)] transition-all duration-300 hover:bg-[#bb8753] hover:shadow-[0_10px_24px_-10px_rgba(187,135,83,0.7)] sm:w-auto"
            >
              <MessageCircle size={16} strokeWidth={1.5} />
              Chat on WhatsApp
              <ArrowUpRight
                size={14}
                strokeWidth={1.5}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </div> */}
        </motion.div>

        {/* Right: image */}
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, ease }}
          className="relative mx-auto w-full max-w-170 lg:max-w-none"
        >
          {/* offset gold frame */}
          <div
            aria-hidden
            className="absolute -right-3 -bottom-3 h-full w-full border border-[#bb8753]/60 sm:-right-5 sm:-bottom-5"
          />

          <div className="group relative aspect-4/3 w-full overflow-hidden bg-[#0B1F3A]/5 shadow-[0_30px_60px_-25px_rgba(11,31,58,0.45)]">
            <Image
              src={image}
              alt={imageAlt}
              fill
              sizes="(max-width: 1023px) 100vw, (max-width: 1439px) 50vw, 640px"
              className="object-cover transition-transform duration-1200 ease-out group-hover:scale-105"
            />
            <div
              aria-hidden
              className="absolute inset-0 bg-linear-to-t from-[#0B1F3A]/50 via-transparent to-transparent"
            />
          </div>

          {/* floating WhatsApp badge (tappable) */}
          <motion.a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noreferrer"
            initial={reduced ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease, delay: 0.4 }}
            className="absolute bottom-4 left-4 flex items-center gap-3 border border-white/40 bg-white/85 px-4 py-3 shadow-lg backdrop-blur-md transition-colors duration-300 hover:bg-white sm:bottom-8 sm:-left-6"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0B1F3A] text-white">
              <MessageCircle size={16} strokeWidth={1.5} />
            </span>
            <div>
              <p className="text-[10px] font-medium tracking-[0.18em] text-[#bb8753] uppercase">
                Dedicated NRI Desk
              </p>
              <p className="text-[13px] font-semibold">Message us on WhatsApp</p>
            </div>
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}

export default Intro;
