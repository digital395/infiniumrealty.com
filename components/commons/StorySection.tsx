import PlaceholderImage from '@/components/commons/PlaceholderImage';

type Props = {
  label: string;
  heading: string[];
  subheading: string;
  paragraphs: string[];
  image: { src?: string; alt: string };
};

export default function StorySection({ label, heading, subheading, paragraphs, image }: Props) {
  return (
    <section className="px-4 py-2 md:py-10">
      <div className="mx-auto max-w-7xl">
        <p className="mb-2 flex items-center gap-3 text-[11px] tracking-widest text-[#1b2150] uppercase">
          <span className="h-px w-5 bg-[#1b2150]" /> {label}
        </p>
        <h2 className="font-serif text-3xl leading-tight text-[#1b2150] sm:text-4xl lg:text-5xl">
          {heading.map((l) => (
            <span key={l} className="block">
              {l}
            </span>
          ))}
        </h2>

        <div className="mt-10 grid items-center gap-8 md:grid-cols-2 lg:gap-16">
          <div className="order-2 md:order-1">
            <h3 className="text-xl font-medium text-[#1b2150] sm:text-2xl">{subheading}</h3>
            <div className="mt-6 space-y-4 text-sm leading-relaxed text-neutral-700 sm:text-base">
              {paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
          <div className="relative order-1 aspect-[4/3] w-full overflow-hidden md:order-2">
            <PlaceholderImage
              src={image.src}
              alt={image.alt}
              label="Story image"
              sizes="(min-width:768px) 50vw, 100vw"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
