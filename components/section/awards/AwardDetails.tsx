import PlaceholderImage from '@/components/commons/PlaceholderImage';
import type { Award } from '@/data/awards';

function Logo({ src, alt }: { src?: string; alt: string }) {
  return (
    <div className="relative h-14 w-36 shrink-0 overflow-hidden rounded-sm bg-white sm:h-16 sm:w-40">
      <PlaceholderImage src={src} alt={alt} label="Logo" sizes="160px" className="object-contain" />
    </div>
  );
}

export default function AwardDetails({ title, description, logoTop, logoBottom }: Award) {
  return (
    <div className="animate-fade-up flex flex-col items-center justify-center gap-6 text-center">
      {logoTop && <Logo {...logoTop} />}

      <div>
        <h3 className="font-serif text-xl leading-snug font-semibold text-[#1b2150] sm:text-2xl lg:text-3xl">
          {title}
        </h3>
        {description && (
          <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-neutral-600">
            {description}
          </p>
        )}
      </div>

      {logoBottom && <Logo {...logoBottom} />}
    </div>
  );
}
