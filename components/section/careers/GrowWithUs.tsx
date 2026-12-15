import Link from 'next/link';
import PlaceholderImage from '@/components/commons/PlaceholderImage';

type Props = {
  heading: string;
  text: string;
  cta: { label: string; href: string };
  image: { src?: string; alt: string };
};

export default function GrowWithUs({ heading, text, cta, image }: Props) {
  const external = /^https?:\/\//.test(cta.href);

  return (
    <section className="bg-[#f4ebe4] px-4 py-10 md:py-14">
      <div className="mx-auto max-w-6xl bg-[#10203b] p-6 sm:p-10 lg:p-16">
        <div className="grid items-center gap-8 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] md:gap-12">
          <div className="relative aspect-[4/3] w-full overflow-hidden bg-neutral-300">
            <PlaceholderImage
              src={image.src}
              alt={image.alt}
              label="Team image"
              sizes="(min-width:768px) 40vw, 90vw"
            />
          </div>

          <div>
            <h2 className="text-xl font-medium tracking-wide text-white uppercase">{heading}</h2>
            <p className="mt-5 text-sm leading-relaxed text-white/85">{text}</p>
            <Link
              href={cta.href}
              {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className="mt-6 inline-block bg-white px-4 py-2 text-xs text-[#10203b] transition hover:bg-[#f4ebe4]"
            >
              {cta.label}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
