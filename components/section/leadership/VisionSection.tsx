import PlaceholderImage from '@/components/commons/PlaceholderImage';
import type { Value } from '@/data/leadership';

type Props = { label: string; statement: string; values: Value[] };

export default function VisionSection({ label, statement, values }: Props) {
  return (
    <section className="px-4 py-14 md:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-6 lg:grid-cols-[1fr_3fr] lg:gap-10">
          <h2 className="tracking-widest text-[#1b2150] uppercase">{label}</h2>
          <p className="font-serif text-2xl leading-snug text-[#1b2150] sm:text-3xl lg:text-4xl">
            {statement}
          </p>
        </div>

        <ul className="mt-12 grid gap-10 sm:grid-cols-2 md:mt-16 lg:grid-cols-4">
          {values.map((v, i) => (
            <li key={v.id}>
              <div className="relative h-20 w-20 sm:h-24 sm:w-24">
                <PlaceholderImage
                  src={v.icon.src}
                  alt={v.icon.alt}
                  label="Icon"
                  sizes="96px"
                  className="object-contain"
                />
              </div>

              <div className="mt-6 border-t border-[#1b2150]/70 pt-4">
                <span className="text-[11px] tracking-widest text-[#b9825a]">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-3 font-serif text-2xl text-[#1b2150]">{v.title}</h3>
                <p className="mt-2 text-sm text-neutral-500">{v.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
