import { ChevronDown } from 'lucide-react';
import { contactContent } from '@/data/contact';

export default function ContactFaq() {
  const { label, heading, items } = contactContent.faq;
  if (!items.length) return null;

  return (
    <section className="px-6 pb-16 md:px-10 md:pb-24">
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-16">
        <div>
          <p className="text-[10px] font-medium tracking-[0.25em] text-[#1b2150] uppercase">
            {label}
          </p>
          <h2 className="mt-4 text-3xl leading-tight text-[#1b2150] sm:text-4xl">
            {heading}
          </h2>
        </div>

        <div className="border-t border-[#1b2150]/20">
          {items.map((item, i) => (
            <details
              key={item.q}
              open={i === 0}
              className="group border-b border-[#1b2150]/20 py-5"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg text-[#1b2150] sm:text-xl [&::-webkit-details-marker]:hidden">
                {item.q}
                <ChevronDown
                  className="h-5 w-5 shrink-0 text-[#b9825a] transition-transform duration-300 group-open:rotate-180"
                  aria-hidden
                />
              </summary>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-neutral-600">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
