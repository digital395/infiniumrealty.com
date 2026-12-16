'use client';

import Image from 'next/image';
import { LazyMotion, domAnimation, m, useReducedMotion, type Variants } from 'framer-motion';

const ease = [0.22, 1, 0.36, 1] as const;

type AboutProps = {
  data: {
    image: string;
    imageAlt: string;
  };
};

const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
};

const rise: Variants = {
  hidden: { opacity: 0, y: 40, scale: 0.98 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 1, ease } },
};

const viewport = { once: true, amount: 0.2 } as const;

const paragraph =
  'font-secondary text-[14px] leading-[1.8] text-[#29344b] sm:text-[15px] xl:text-[17px]';

export default function About({ data }: AboutProps) {
  const reduced = useReducedMotion();
  const initial = reduced ? false : 'hidden';

  return (
    <LazyMotion features={domAnimation} strict>
      <section className="w-full overflow-x-clip px-5 py-10 sm:px-8 sm:py-12 lg:px-12 lg:py-16 xl:px-20 xl:py-20">
        <m.div
          variants={stagger}
          initial={initial}
          whileInView="show"
          viewport={viewport}
          className="mx-auto grid w-full max-w-360 grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-16 xl:gap-24"
        >
          {/* Text */}
          <div className="order-2 mx-auto w-full max-w-140 lg:order-1 lg:mx-0 lg:max-w-none">
            <m.h2
              variants={fadeUp}
              className="font-primary text-[clamp(30px,4.2vw,64px)] leading-[1.08] font-normal tracking-[-0.035em] text-[#172441]"
            >
              Thoughtfully Designed.
              <br />
              Mindfully Built.
              <br />
              <span className="text-[#bb8753] italic">Endlessly Yours.</span>
            </m.h2>

            <m.span variants={fadeUp} className="my-5 block h-px w-12 bg-[#bb8753] xl:my-7 xl:w-16" />

            <div className="space-y-3 xl:space-y-4">
              <m.p variants={fadeUp} className={paragraph}>
                At Infinium Developers, we believe that a home is more than a structure. It is a space
                where your life unfolds. That’s why we don’t just build homes. We craft{' '}
                <span className="font-medium text-[#bb8753]">Infinihomes</span>.
              </m.p>

              <m.p variants={fadeUp} className={paragraph}>
                Whether it’s the warmth of sunlight across your dining area, the wide, welcoming balcony
                that invites conversation, or the small design touches that make everyday tasks feel
                effortless, Infinihomes are crafted for life in full bloom.
              </m.p>

              <m.p variants={fadeUp} className={paragraph}>
                Each Infinihome is a reflection of our deeper vision to enrich lifestyles through
                precision, purpose, and detail. These are homes designed not just for today, but for
                every version of your tomorrow.
              </m.p>
            </div>
          </div>

          {/* Arched image */}
          <m.div
            variants={rise}
            className="relative order-1 mx-auto w-full max-w-85 sm:max-w-105 lg:order-2 lg:max-w-none"
          >
            <div className="relative aspect-[1/1.08] w-full overflow-hidden rounded-t-[999px] bg-[#172441]">
              <Image
                src={data.image}
                alt={data.imageAlt}
                fill
                priority
                sizes="(max-width: 639px) 340px, (max-width: 1023px) 420px, (max-width: 1439px) 45vw, 580px"
                className="object-cover object-center"
              />
            </div>

            {/* Thin arch outline, offset */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 translate-x-3 translate-y-3 rounded-t-[999px] border border-[#bb8753]/60 sm:translate-x-4 sm:translate-y-4"
            />

            {/* Small badge */}
            <div className="font-primary absolute bottom-6 -left-2.5 flex h-14 w-14 items-center justify-center rounded-full bg-[#172441] text-[28px] leading-none text-[#d9a771] shadow-lg sm:-left-5 sm:h-16 sm:w-16 sm:text-[34px] xl:h-20 xl:w-20 xl:text-[42px]">
              ∞
            </div>
          </m.div>
        </m.div>
      </section>
    </LazyMotion>
  );
}
