import { Clock, MapPin, ArrowUpRight } from 'lucide-react';
import type { contactContent } from '@/data/contact';

type OfficeMapProps = {
  data: (typeof contactContent)['office'];
};

export default function OfficeMap({ data }: OfficeMapProps) {
  const {
    label,
    heading,
    address,
    hours,
    directionsHref,
    directionsLabel,
    mapEmbedSrc,
    mapTitle,
  } = data;

  return (
    <section className="px-6 pb-14 md:px-10 md:pb-20">
      <div className="mx-auto grid max-w-7xl gap-8 rounded-2xl bg-white p-6 sm:p-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] lg:gap-12 lg:p-12">
        <div className="flex flex-col justify-center">
          <p className="text-[10px] font-medium tracking-[0.25em] text-[#1b2150] uppercase">
            {label}
          </p>
          <h2 className="mt-4 text-3xl leading-tight text-[#1b2150] sm:text-4xl">{heading}</h2>

          <p className="mt-6 flex gap-3 text-sm leading-relaxed text-neutral-600">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#b9825a]" aria-hidden />
            <span>{address}</span>
          </p>

          {hours.length > 0 && (
            <div className="mt-5 flex gap-3 text-sm leading-relaxed text-neutral-600">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#b9825a]" aria-hidden />
              <ul>
                {hours.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </div>
          )}

          <a
            href={directionsHref}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-[#b9825a] px-6 py-2.5 text-sm text-white transition hover:bg-[#a37049]"
          >
            {directionsLabel}
            <ArrowUpRight className="h-4 w-4" aria-hidden />
          </a>
        </div>

        <div className="relative aspect-4/3 min-h-70 w-full overflow-hidden rounded-xl bg-neutral-200 lg:aspect-auto lg:min-h-105">
          <iframe
            title="Infinium Realty office location map"
            src={mapEmbedSrc}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
            className="absolute inset-0 h-full w-full border-0"
          />
        </div>
      </div>
    </section>
  );
}
