'use client';

import { useState } from 'react';
import { Folder, Heart, MapPin } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { Job } from '@/data/careers';

export default function JobCard({ title, location, category, description, url }: Job) {
  const [saved, setSaved] = useState(false);

  return (
    <article className="group relative flex h-full flex-col border border-transparent p-5 shadow-sm transition duration-300 hover:border-[#2f80c8] hover:shadow-md sm:p-6">
      <button
        type="button"
        aria-pressed={saved}
        aria-label={saved ? `Unsave ${title}` : `Save ${title}`}
        onClick={() => setSaved((v) => !v)}
        className="absolute top-4 right-4 z-10 flex h-8 w-8 items-center justify-center text-neutral-500 transition hover:text-[#b9825a]"
      >
        <Heart className={cn('h-4 w-4', saved && 'fill-[#b9825a] text-[#b9825a]')} />
      </button>

      <h3 className="pr-8 text-sm leading-snug font-semibold text-[#1b2150]">
        {/* the stretched link makes the whole card clickable without nesting the heart button inside an <a> */}
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="transition-colors group-hover:text-[#1d6fb8] after:absolute after:inset-0"
        >
          {title}
        </a>
      </h3>

      <ul className="mt-4 space-y-2 text-xs text-neutral-600">
        <li className="flex items-center gap-2">
          <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden /> {location}
        </li>
        <li className="flex items-center gap-2">
          <Folder className="h-3.5 w-3.5 shrink-0" aria-hidden /> {category}
        </li>
      </ul>

      {description && (
        <p className="mt-4 line-clamp-4 text-xs leading-relaxed text-neutral-600">{description}</p>
      )}
    </article>
  );
}
