'use client';

import Image from 'next/image';
import { useEffect, useRef } from 'react';

import Eyebrow from '@/utils/Eyebrow';
import GlassText from '@/utils/GlassText';

type OurStoryData = {
  eyebrow: string;
  headingLines: readonly string[];
  subheading: string;
  paragraphs: readonly string[];
  image: { src: string; alt: string };
};

/* Class names are prefixed "os-" so these rules never touch other sections */
const CSS = `
@media (prefers-reduced-motion:no-preference){
  .os-reveal:not([data-seen]){opacity:0}
  .os-reveal[data-seen]{animation:os-in .7s cubic-bezier(.22,1,.36,1) var(--d,0s) backwards}
}
@keyframes os-in{from{opacity:0;translate:0 20px}}
`;

export default function OurStory({ data }: { data: OurStoryData }) {
  const { eyebrow, headingLines, subheading, paragraphs, image } = data;
  const sectionRef = useRef<HTMLElement>(null);

  /* Fade each column in once. Only an attribute changes, so React never re-renders. */
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach(({ target, isIntersecting }) => {
          if (!isIntersecting) return;
          target.setAttribute('data-seen', '');
          observer.unobserve(target);
        }),
      { threshold: 0.2 },
    );
    sectionRef.current?.querySelectorAll('.os-reveal').forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="overflow-hidden bg-white text-[#292566]">
      <style>{CSS}</style>

      <div className="mx-auto grid max-w-360 grid-cols-1 items-center gap-10 px-5 py-10 sm:px-10 sm:py-12 lg:grid-cols-2 lg:gap-12 lg:px-14.5 lg:py-16 min-[120rem]:max-w-448 min-[120rem]:gap-20 min-[120rem]:px-16 min-[120rem]:py-24 min-[160rem]:max-w-576 min-[160rem]:gap-28 min-[160rem]:px-24 min-[160rem]:py-32">
        {/* Text */}
        <div className="os-reveal">
          <Eyebrow>{eyebrow}</Eyebrow>

          <h2 className="font-primary text-[clamp(22px,6.6vw,42px)] leading-[1.15] font-normal tracking-[-0.02em] lg:text-[clamp(30px,3.3vw,50px)] min-[120rem]:text-[64px] min-[160rem]:text-[88px]">
            <GlassText duration={7}>
              {headingLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </GlassText>
          </h2>

          <p className="font-primary text-brand-gold mt-4 text-[19px] leading-[1.35] sm:text-[22px] 2xl:text-[24px] min-[120rem]:mt-6 min-[120rem]:text-[30px] min-[160rem]:mt-8 min-[160rem]:text-[40px]">
            {subheading}
          </p>

          <div className="border-brand-gold/40 mt-5 max-w-xl space-y-4 border-l pl-4 text-[15px] leading-[1.7] text-[#292566]/80 sm:pl-6 sm:text-[16px] lg:text-[17px] 2xl:max-w-2xl 2xl:text-[18px] min-[120rem]:mt-7 min-[120rem]:max-w-208 min-[120rem]:space-y-5 min-[120rem]:pl-8 min-[120rem]:text-[21px] min-[160rem]:mt-10 min-[160rem]:max-w-272 min-[160rem]:space-y-7 min-[160rem]:pl-10 min-[160rem]:text-[28px]">
            {paragraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
        </div>

        {/* Image with offset gold frame */}
        <div className="os-reveal relative pr-3 pb-3 [--d:.15s] sm:pr-5 sm:pb-5 min-[120rem]:pr-7 min-[120rem]:pb-7 min-[160rem]:pr-10 min-[160rem]:pb-10">
          <div className="border-brand-gold/60 absolute top-6 right-0 bottom-0 left-6 rounded-2xl border sm:top-10 sm:left-10 min-[120rem]:top-14 min-[120rem]:left-14 min-[160rem]:top-20 min-[160rem]:left-20" />

          <div className="group relative aspect-4/3 w-full overflow-hidden rounded-2xl shadow-[0_30px_60px_-30px_rgba(41,37,102,0.5)]">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              priority
              sizes="(min-width: 160rem) 1000px, (min-width: 120rem) 800px, (min-width: 1024px) 50vw, 100vw"
              className="object-cover object-center transition-transform duration-1000 group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
