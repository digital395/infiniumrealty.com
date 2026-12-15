import Image from 'next/image';
import PlaceholderImage from '@/components/commons/PlaceholderImage';
import { awardFrameSrc, type Award } from '@/data/awards';

function Logo({ src, alt }: { src?: string; alt: string }) {
  return (
    <div className="relative h-14 w-36 shrink-0 overflow-hidden rounded-sm bg-white sm:h-16 sm:w-40">
      <PlaceholderImage src={src} alt={alt} label="Logo" sizes="160px" className="object-contain" />
    </div>
  );
}

export default function AwardCard({ title, description, image, logoTop, logoBottom }: Award) {
  return (
    <article className="grid h-full overflow-hidden rounded-xl bg-white shadow-md md:grid-cols-2">
      {/* Left: award image */}
      <div className="flex items-center justify-center bg-white p-4 sm:p-6">
        <div className="relative aspect-[568/455] w-full">
          <PlaceholderImage
            src={image.src}
            alt={image.alt}
            label="Award image"
            sizes="(min-width:768px) 40vw, 90vw"
            className="object-contain"
          />
        </div>
      </div>

      {/* Right: blue frame background + logo, title, logo */}
      <div className="relative isolate flex flex-col items-center justify-center gap-6 overflow-hidden bg-[#1b1784] px-6 py-10 text-center text-white sm:px-10">
        <Image
          src={awardFrameSrc}
          alt=""
          aria-hidden="true"
          fill
          sizes="(min-width:768px) 50vw, 100vw"
          className="-z-10 object-cover object-right-bottom opacity-30"
        />

        {logoTop && <Logo {...logoTop} />}

        <div>
          <h3 className="font-serif text-xl leading-snug font-semibold sm:text-2xl lg:text-3xl">
            {title}
          </h3>
          {description && (
            <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-white/80">
              {description}
            </p>
          )}
        </div>

        {logoBottom && <Logo {...logoBottom} />}
      </div>
    </article>
  );
}
