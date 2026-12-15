'use client';

import { useMemo, useState } from 'react';
import Image from 'next/image';
import DepthCarousel from '@/components/ui/DepthCarousel';
import AwardDetails from './AwardDetails';
import { awardFrameSrc, type Award } from '@/data/awards';

// Shown when an award has no image yet
const PLACEHOLDER =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    "<svg xmlns='http://www.w3.org/2000/svg' width='568' height='455'><rect width='100%' height='100%' fill='#e5e5e5'/><text x='50%' y='50%' fill='#737373' font-family='sans-serif' font-size='18' text-anchor='middle'>AWARD IMAGE</text></svg>",
  );

export default function AwardsList({ awards }: { awards: Award[] }) {
  const [active, setActive] = useState(0);

  // stable reference, so the carousel's autoplay timer isn't reset on every render
  const items = useMemo(
    () =>
      awards.map((a) => ({
        image: a.image.src ?? PLACEHOLDER,
        alt: a.image.alt || a.title,
      })),
    [awards],
  );

  if (!awards.length) return null;

  return (
    <section className="px-4 pt-8 pb-14 md:pt-14 md:pb-20">
      <div className="mx-auto grid max-w-7xl overflow-hidden rounded-2xl bg-white shadow-md md:grid-cols-2">
        {/* Left: blue frame background + carousel */}
        <div className="relative isolate min-h-80 bg-[#1b1784] md:min-h-115">
          <Image
            src={awardFrameSrc}
            alt=""
            aria-hidden="true"
            fill
            sizes="(min-width:768px) 50vw, 100vw"
            className="-z-10 object-cover object-bottom-right opacity-30"
          />
          <div className="absolute inset-0">
            <DepthCarousel
              items={items}
              onChange={(i) => setActive(i)}
              depth={200}
              spread={60}
              tilt={18}
              tiltDirection="right"
              perspective={1400}
              visibleCards={3}
              falloff={0.25}
              blur={4}
              autoplay
              autoplayDelay={4000}
              loop
              cardWidth={520}
              cardHeight={416}
              radius={12}
              tint="#1b1784"
              duration={700}
              ease="power3.out"
              showControls
              showIndicators
            />
          </div>
        </div>

        {/* Right: details of the active award */}
        <div className="flex items-center justify-center px-6 py-10 sm:px-10">
          <AwardDetails key={awards[active].id} {...awards[active]} />
        </div>
      </div>
    </section>
  );
}
