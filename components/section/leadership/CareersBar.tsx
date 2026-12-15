import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

type Props = { text: string; label: string; href: string };

export default function CareersBar({ text, label, href }: Props) {
  return (
    <section className="px-4 pb-6 md:pb-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-5 border-t border-[#1b2150] pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-2xl text-[#1b2150] sm:text-3xl">{text}</p>
        <Link
          href={href}
          className="inline-flex w-fit items-center gap-3 bg-[#b9825a] px-5 py-3 text-[11px] font-medium tracking-widest text-white uppercase transition hover:bg-[#a37049]"
        >
          {label}
          <ArrowUpRight className="h-4 w-4" aria-hidden />
        </Link>
      </div>
    </section>
  );
}
