import PlaceholderImage from '@/components/commons/PlaceholderImage';

type Props = {
  name: string;
  location: string;
  quote: string;
  avatar?: string;
};

const initialsOf = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join('')
    .toUpperCase();

export default function TestimonialCard({ name, location, quote, avatar }: Props) {
  return (
    <figure className="relative flex w-[280px] shrink-0 cursor-pointer flex-col overflow-hidden rounded-xl border border-black/10  p-5 shadow-sm transition-colors duration-300 hover:bg-[#dfc994] sm:w-[320px] sm:p-6">
      <figcaption className="flex items-center gap-3 border-b border-black/20 pb-4">
        {/* <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full bg-gradient-to-br from-[#1b2150] to-[#b9825a] ring-2 ring-white/50">
          {avatar ? (
            <PlaceholderImage src={avatar} alt={`${name} profile`} label="" sizes="40px" />
          ) : (
            <span
              aria-hidden="true"
              className="flex h-full w-full items-center justify-center text-xs font-semibold tracking-wide text-white"
            >
              {initialsOf(name)}
            </span>
          )}
        </div> */}

        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-[#1b2150]">{name}</p>
          <p className="truncate text-xs text-[#1b2150]/70">{location}</p>
        </div>
      </figcaption>

      <blockquote className="mt-4 min-h-[110px] text-sm leading-relaxed text-[#1b2150] sm:text-base">
        {quote}
      </blockquote>
    </figure>
  );
}
