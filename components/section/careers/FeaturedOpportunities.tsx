import PlaceholderImage from '@/components/commons/PlaceholderImage';
import type { FeaturedItem } from '@/data/careers';

type Props = { heading: string; items: FeaturedItem[] };

export default function FeaturedOpportunities({ heading, items }: Props) {
  if (!items.length) return null;

  return (
    <section className="bg-[#f4ebe4] px-4 py-10 md:py-14">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-center text-lg font-medium tracking-wide text-[#1b2150] uppercase sm:text-xl">
          {heading}
        </h2>

        <ul className="mt-10 flex flex-wrap justify-center gap-x-8 gap-y-10 sm:gap-x-12">
          {items.map((item) => (
            <li key={item.id} className="group flex w-32 flex-col items-center text-center sm:w-36">
              <div className="rounded-full p-1.5 ring-1 ring-[#cdbfa6]">
                <div className="relative h-24 w-24 overflow-hidden rounded-full bg-neutral-200 sm:h-28 sm:w-28">
                  <div className="absolute inset-0 transition-transform duration-500 group-hover:scale-110">
                    <PlaceholderImage
                      src={item.image.src}
                      alt={item.image.alt}
                      label=""
                      sizes="112px"
                    />
                  </div>
                </div>
              </div>
              <p className="mt-3 text-sm text-[#1b2150]">{item.label}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
