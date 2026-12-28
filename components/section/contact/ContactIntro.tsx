import type { contactContent } from '@/data/contact';

type ContactIntroProps = {
  data: (typeof contactContent)['intro'];
};

export default function ContactIntro({ data }: ContactIntroProps) {
  const { label, heading, subheading } = data;

  return (
    <section className="px-6 pt-14 pb-10 md:px-10 md:pt-20 md:pb-14">
      <div className="mx-auto max-w-7xl">
        <p className="text-[10px] font-medium tracking-[0.25em] text-[#1b2150] uppercase">
          {label}
        </p>

        <h2 className="mt-6 text-3xl leading-tight font-medium tracking-wide text-[#1b2150] sm:text-4xl md:text-5xl">
          {heading.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </h2>

        <p className="mt-6 text-xs text-[#1b2150] md:text-sm">{subheading}</p>
      </div>
    </section>
  );
}
