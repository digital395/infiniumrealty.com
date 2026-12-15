'use client';

import { useEffect, useId, useRef } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import PlaceholderImage from '@/components/commons/PlaceholderImage';
import type { TeamMember } from '@/data/leadership';

export default function TeamMemberCard({
  name,
  role,
  bio,
  fullBio,
  highlights,
  image,
}: TeamMember) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  const open = () => {
    dialogRef.current?.showModal();
    document.body.style.overflow = 'hidden'; // lock page scroll behind the popup
  };
  const close = () => dialogRef.current?.close();

  // Safety net: never leave the page scroll-locked if we navigate away while open
  useEffect(() => () => void (document.body.style.overflow = ''), []);

  const paragraphs = fullBio?.split(/\n{2,}/).filter(Boolean) ?? [];

  return (
    <article className="group flex h-full flex-col">
      <div className="relative aspect-[7/10] w-full overflow-hidden bg-neutral-200">
        <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-105">
          <PlaceholderImage
            src={image.src}
            alt={image.alt}
            label="Team photo"
            sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw"
          />
        </div>
      </div>

      <h3 className="mt-6 font-serif text-2xl leading-tight text-[#1b2150]">{name}</h3>
      <p className="mt-2 text-[10px] font-medium tracking-[0.2em] text-[#b9825a] uppercase">
        {role}
      </p>
      <p className="mt-4 line-clamp-5 text-sm leading-relaxed text-neutral-600">{bio}</p>

      {paragraphs.length > 0 && (
        <button
          type="button"
          onClick={open}
          aria-haspopup="dialog"
          className="mt-auto inline-flex w-fit items-center gap-2 pt-5 text-xs font-medium tracking-widest text-[#1b2150] uppercase transition hover:text-[#b9825a]"
        >
          <span className="border-b border-current pb-0.5">Read profile</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
        </button>
      )}

      {paragraphs.length > 0 && (
        <dialog
          ref={dialogRef}
          aria-labelledby={titleId}
          onClose={() => (document.body.style.overflow = '')}
          onClick={(e) => {
            // a click on the backdrop targets the <dialog> itself
            if (e.target === dialogRef.current) close();
          }}
          className="m-auto max-h-[90vh] w-[calc(100%-2rem)] max-w-4xl overflow-y-auto rounded-2xl bg-white p-0 shadow-2xl backdrop:bg-black/50 backdrop:backdrop-blur-sm"
        >
          <div className="relative grid gap-6 p-5 sm:p-8 md:grid-cols-[minmax(0,16rem)_minmax(0,1fr)] md:gap-10 md:p-10">
            <button
              type="button"
              onClick={close}
              aria-label="Close profile"
              className="absolute top-3 right-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#1b2150] shadow transition hover:bg-neutral-100"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative mx-auto aspect-[7/10] w-full max-w-[16rem] overflow-hidden bg-neutral-200 md:max-w-none">
              <PlaceholderImage
                src={image.src}
                alt={image.alt}
                label="Team photo"
                sizes="(min-width:768px) 256px, 70vw"
                className="object-top"
              />
            </div>

            <div className="min-w-0 self-center">
              <p className="text-[10px] font-medium tracking-[0.2em] text-[#b9825a] uppercase">
                {role}
              </p>
              <h3
                id={titleId}
                className="mt-2 font-serif text-3xl leading-tight text-[#1b2150] sm:text-4xl"
              >
                {name}
              </h3>

              {highlights && highlights.length > 0 && (
                <ul className="mt-6 flex flex-wrap gap-3">
                  {highlights.map((h) => (
                    <li key={h.label} className="border border-[#1b2150]/15 px-4 py-2.5">
                      <span className="block font-serif text-xl text-[#b9825a]">{h.value}</span>
                      <span className="block text-[10px] tracking-wider text-neutral-600 uppercase">
                        {h.label}
                      </span>
                    </li>
                  ))}
                </ul>
              )}

              <div className="mt-6 space-y-4">
                {paragraphs.map((text, i) => (
                  <p key={i} className="text-base leading-7 text-neutral-700">
                    {text}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </dialog>
      )}
    </article>
  );
}
