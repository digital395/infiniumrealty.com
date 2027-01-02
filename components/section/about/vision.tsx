'use client';

import Image from 'next/image';
import { useEffect, useRef, type CSSProperties } from 'react';

const visionItems = [
  ['Transparency', 'Open communication, built on trust.'],
  ['Customer Centricity', 'People at the centre of our decisions.'],
  ['Excellence', 'Quality in every considered detail.'],
  ['Teamwork', 'A shared commitment to better living.'],
] as const;

const STATEMENT = 'Vibrant spaces. Richer lives. Lasting value. ';

/* Class names are prefixed "ov-" so these rules never touch other sections */
const CSS = `
@media (prefers-reduced-motion:no-preference){
  .ov-reveal:not([data-seen]){opacity:0}
  .ov-reveal[data-seen]{animation:ov-in .8s cubic-bezier(.22,1,.36,1) var(--d,0s) backwards}
  .ov-shine{animation:ov-shine 8s linear infinite paused;will-change:transform}
  [data-live] .ov-shine{animation-play-state:running}
}
@keyframes ov-in{from{opacity:0;translate:0 24px}}
@keyframes ov-shine{from{background-position:120% 50%}to{background-position:-120% 50%}}
`;

const clip: CSSProperties = {
  WebkitBackgroundClip: 'text',
  backgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
};

const BODY_STYLE: CSSProperties = {
  ...clip,
  color: '#0B1F3A',
  backgroundColor: '#0B1F3A',
  filter:
    'drop-shadow(0 1px 0 rgba(255,255,255,0.15)) drop-shadow(0 10px 20px rgba(11,31,58,0.22))',
};

const SHINE_STYLE: CSSProperties = {
  ...clip,
  backgroundImage:
    'linear-gradient(105deg, transparent 0%, transparent 38%, rgba(187,135,83,0.15) 43%, rgba(187,135,83,0.9) 48%, rgba(255,226,170,1) 50%, rgba(187,135,83,0.8) 52%, rgba(187,135,83,0.15) 57%, transparent 62%, transparent 100%)',
  backgroundSize: '280% 100%',
  backgroundRepeat: 'no-repeat',
};

export default function OurVision() {
  const sectionRef = useRef<HTMLElement>(null);

  /* Observers only toggle attributes, so there are no React re-renders while scrolling */
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const live = new IntersectionObserver(([entry]) =>
      section.toggleAttribute('data-live', entry.isIntersecting),
    );
    live.observe(section);

    const seen = new IntersectionObserver(
      (entries) =>
        entries.forEach(({ target, isIntersecting }) => {
          if (!isIntersecting) return;
          target.setAttribute('data-seen', '');
          seen.unobserve(target);
        }),
      { threshold: 0.2 },
    );
    section.querySelectorAll('.ov-reveal').forEach((el) => seen.observe(el));

    return () => {
      live.disconnect();
      seen.disconnect();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full overflow-hidden bg-white px-5 py-12 sm:px-8 sm:py-16 lg:px-[5.5%] lg:py-24 min-[120rem]:py-28 min-[160rem]:py-36"
    >
      <style>{CSS}</style>

      <div className="mx-auto w-full max-w-360 min-[120rem]:max-w-416 min-[160rem]:max-w-528">
        {/* Label + vision statement */}
        <div className="ov-reveal mx-auto max-w-275 text-center min-[120rem]:max-w-330 min-[160rem]:max-w-440">
          <div className="flex items-center justify-center gap-3 min-[160rem]:gap-5">
            <span className="h-px w-10 bg-[#bb8753] min-[120rem]:w-12 min-[160rem]:w-16" />
            <p className="font-secondary text-[12px] font-medium tracking-[0.25em] text-[#bb8753] uppercase sm:text-[14px] min-[120rem]:text-[17px] min-[160rem]:text-[22px]">
              Our Vision
            </p>
            <span className="h-px w-10 bg-[#bb8753] min-[120rem]:w-12 min-[160rem]:w-16" />
          </div>

          <h2 className="text-[22px] leading-none font-normal tracking-[-0.03em] sm:text-[28px] md:text-[36px] lg:text-[46px] xl:text-[56px] min-[120rem]:text-[68px] min-[160rem]:text-[92px]">
            <span className="relative isolate inline-block">
              <span className="relative inline-block pb-[0.1em]" style={BODY_STYLE}>
                {STATEMENT}
              </span>
              <span
                aria-hidden
                className="ov-shine pointer-events-none absolute inset-0 inline-block pb-[0.1em] motion-reduce:hidden"
                style={SHINE_STYLE}
              >
                {STATEMENT}
              </span>
            </span>
          </h2>
        </div>

        {/* Values */}
        <ul className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-6 min-[120rem]:mt-20 min-[120rem]:gap-7 min-[160rem]:mt-28 min-[160rem]:gap-10">
          {visionItems.map(([title, description], index) => (
            <li
              key={title}
              className="ov-reveal h-full"
              style={{ '--d': `${index * 0.1}s` } as CSSProperties}
            >
              <div className="group relative flex h-full flex-col overflow-hidden rounded-tl-[48px] rounded-tr-xl rounded-br-[48px] rounded-bl-xl border border-[#27344b]/10 bg-[#faf7f2] p-6 transition-[translate,background-color,box-shadow] duration-500 hover:-translate-y-2 hover:bg-[#172344] hover:shadow-[0_30px_50px_-25px_rgba(11,31,58,0.6)] lg:p-8 min-[120rem]:rounded-tl-[56px] min-[120rem]:rounded-br-[56px] min-[120rem]:p-10 min-[160rem]:rounded-tl-[72px] min-[160rem]:rounded-br-[72px] min-[160rem]:p-14">
                {/* Large number */}
                <span
                  aria-hidden
                  className="pointer-events-none absolute top-3 right-5 text-[64px] leading-none font-light text-[#bb8753]/25 transition-colors duration-500 group-hover:text-[#e2c98e]/40 min-[120rem]:text-[76px] min-[160rem]:top-5 min-[160rem]:right-8 min-[160rem]:text-[100px]"
                >
                  {String(index + 1).padStart(2, '0')}
                </span>

                <div className="flex h-18 w-18 items-center justify-center rounded-full bg-white shadow-[0_10px_25px_-12px_rgba(11,31,58,0.35)] min-[120rem]:h-22 min-[120rem]:w-22 min-[160rem]:h-28 min-[160rem]:w-28">
                  {/* next/image serves a small WebP/AVIF copy and lazy-loads it */}
                  <Image
                    src={`/images/about/vission/${index + 1}.png`}
                    alt=""
                    width={68}
                    height={68}
                    className="h-11 w-11 object-contain transition-transform duration-500 group-hover:scale-110 min-[120rem]:h-13.5 min-[120rem]:w-13.5 min-[160rem]:h-17 min-[160rem]:w-17"
                  />
                </div>

                <h3 className="mt-8 text-[21px] leading-tight font-normal text-[#18213f] transition-colors duration-500 group-hover:text-white min-[120rem]:mt-10 min-[120rem]:text-[26px] min-[160rem]:mt-14 min-[160rem]:text-[34px]">
                  {title}
                </h3>
                <span className="mt-4 block h-0.5 w-10 bg-[#bb8753] transition-[width] duration-500 group-hover:w-20 min-[120rem]:w-12 min-[120rem]:group-hover:w-24 min-[160rem]:mt-6 min-[160rem]:w-16 min-[160rem]:group-hover:w-32" />
                <p className="font-secondary mt-4 text-[14px] leading-[1.6] text-[#5f6472] transition-colors duration-500 group-hover:text-white/80 min-[120rem]:text-[17px] min-[160rem]:mt-6 min-[160rem]:text-[22px]">
                  {description}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
