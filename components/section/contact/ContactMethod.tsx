import { ArrowUpRight, Headset, Mail, Phone } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa6';
import { contactContent, type ContactMethod } from '@/data/contact';

const icons = { phone: Phone, whatsapp: FaWhatsapp, mail: Mail, support: Headset };

const shell =
  'group flex h-full flex-col items-center rounded-2xl border border-[#1b2150]/10 bg-white p-6 text-center transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-8';

function Badge({ icon }: { icon: ContactMethod['icon'] }) {
  const Icon = icons[icon];
  return (
    <span className="flex h-14 w-14 items-center justify-center rounded-full text-[#b9825a] transition-colors duration-300 group-hover:bg-[#b9825a] group-hover:text-white">
      <Icon className="h-6 w-6" aria-hidden />
    </span>
  );
}

function MethodCard({ m }: { m: ContactMethod }) {
  // Several numbers: a plain card with one tap-to-call link per number
  if (m.links?.length) {
    return (
      <div className={shell}>
        <Badge icon={m.icon} />
        <h3 className="mt-5 text-xl text-[#1b2150]">{m.title}</h3>

        <ul className="mt-3">
          {m.links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="inline-block py-1.5 text-base whitespace-nowrap text-[#1b2150] underline-offset-4 transition-colors hover:text-[#b9825a] hover:underline"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <span className="mt-auto pt-5 text-xs font-medium tracking-widest text-[#b9825a] uppercase">
          {m.cta}
        </span>
      </div>
    );
  }

  // Single action: the whole card is one link
  return (
    <a
      href={m.href}
      {...(m.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={shell}
    >
      <Badge icon={m.icon} />
      <h3 className="mt-5 text-xl text-[#1b2150]">{m.title}</h3>
      <p className="mt-2 max-w-[18rem] text-sm leading-relaxed wrap-break-word text-neutral-600">
        {m.value}
      </p>

      <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-xs font-medium tracking-widest text-[#b9825a] uppercase">
        {m.cta}
        <ArrowUpRight
          className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          aria-hidden
        />
      </span>
    </a>
  );
}

export default function ContactMethods() {
  const { items } = contactContent.methods;

  return (
    <section className="px-6 pb-10 md:px-10 md:pb-14">
      <ul className="mx-auto flex max-w-7xl flex-wrap justify-center gap-4">
        {items.map((m) => (
          <li key={m.id} className="w-full sm:w-[calc(50%-0.5rem)] lg:w-[calc(25%-0.75rem)]">
            <MethodCard m={m} />
          </li>
        ))}
      </ul>
    </section>
  );
}
