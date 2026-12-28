'use client';

import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';

import Eyebrow from '@/utils/Eyebrow';
import GlassText from '@/utils/GlassText';
import { reveal } from '@/utils/reveal';

type OurStoryData = {
  eyebrow: string;
  headingLines: readonly string[];
  subheading: string;
  paragraphs: readonly string[];
  image: { src: string; alt: string };
};

export default function OurStory({ data }: { data: OurStoryData }) {
  const { eyebrow, headingLines, subheading, paragraphs, image } = data;
  const reduced = useReducedMotion() ?? false;

  return (
    <section className="overflow-hidden bg-white text-[#292566]">
      <div className="mx-auto grid max-w-360 grid-cols-1 items-center gap-10 px-5 py-10 sm:px-10 sm:py-12 lg:grid-cols-2 lg:gap-12 lg:px-14.5 lg:py-16">
        {/* Text */}
        <motion.div {...reveal(reduced, { y: 20, duration: 0.7 })}>
          <Eyebrow>{eyebrow}</Eyebrow>

          <h2 className="font-primary text-[clamp(22px,6.6vw,42px)] leading-[1.15] font-normal tracking-[-0.02em] lg:text-[clamp(30px,3.3vw,50px)]">
            <GlassText duration={7}>
              {headingLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </GlassText>
          </h2>

          <p className="font-primary text-brand-gold mt-4 text-[19px] leading-[1.35] sm:text-[22px] 2xl:text-[24px]">
            {subheading}
          </p>

          <div className="border-brand-gold/40 mt-5 max-w-xl space-y-4 border-l pl-4 text-[15px] leading-[1.7] text-[#292566]/80 sm:pl-6 sm:text-[16px] lg:text-[17px] 2xl:max-w-2xl 2xl:text-[18px]">
            {paragraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
        </motion.div>

        {/* Image with offset gold frame */}
        <motion.div
          {...reveal(reduced, { y: 20, duration: 0.7, delay: 0.15 })}
          className="relative pr-3 pb-3 sm:pr-5 sm:pb-5"
        >
          <div className="border-brand-gold/60 absolute top-6 right-0 bottom-0 left-6 rounded-2xl border sm:top-10 sm:left-10" />

          <div className="group relative aspect-4/3 w-full overflow-hidden rounded-2xl shadow-[0_30px_60px_-30px_rgba(41,37,102,0.5)]">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              priority
              sizes="(max-width: 1023px) 100vw, 50vw"
              className="object-cover object-center transition-transform duration-1000 group-hover:scale-[1.04] motion-reduce:transform-none"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
