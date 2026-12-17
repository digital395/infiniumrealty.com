'use client';

import { Search, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { BlogCategory, BlogCategoryOption } from '@/data/blogs/types';

type Props = {
  query: string;
  onQueryChange: (value: string) => void;
  category: 'all' | BlogCategory;
  onCategoryChange: (value: 'all' | BlogCategory) => void;
  categories: readonly BlogCategoryOption[];
  counts: Record<string, number>;
  copy: { searchLabel: string; searchPlaceholder: string; allLabel: string };
};

const chip = (active: boolean) =>
  cn(
    'rounded-full border px-4 py-1.5 text-[11px] uppercase tracking-widest transition',
    active
      ? 'border-[#b9825a] bg-[#b9825a] text-white'
      : 'border-[#1b2150]/30 text-[#1b2150] hover:border-[#1b2150]',
  );

export default function BlogFilters({
  query,
  onQueryChange,
  category,
  onCategoryChange,
  categories,
  counts,
  copy,
}: Props) {
  return (
    <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
      <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
        <button
          type="button"
          aria-pressed={category === 'all'}
          onClick={() => onCategoryChange('all')}
          className={chip(category === 'all')}
        >
          {copy.allLabel} <span className="opacity-70">({counts.all ?? 0})</span>
        </button>
        {categories.map((c) => (
          <button
            key={c.id}
            type="button"
            aria-pressed={category === c.id}
            onClick={() => onCategoryChange(c.id)}
            className={chip(category === c.id)}
          >
            {c.label} <span className="opacity-70">({counts[c.id] ?? 0})</span>
          </button>
        ))}
      </div>

      <div className="relative w-full md:w-72">
        <label htmlFor="blog-search" className="sr-only">
          {copy.searchLabel}
        </label>
        <Search
          className="pointer-events-none absolute top-1/2 left-0 h-4 w-4 -translate-y-1/2 text-[#1b2150]/60"
          aria-hidden
        />
        <input
          id="blog-search"
          type="search"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder={copy.searchPlaceholder}
          className="w-full border-0 border-b border-[#1b2150]/30 bg-transparent py-2.5 pr-8 pl-7 text-sm text-[#1b2150] transition outline-none placeholder:text-neutral-400 focus:border-[#b9825a] [&::-webkit-search-cancel-button]:hidden"
        />
        {query && (
          <button
            type="button"
            aria-label="Clear search"
            onClick={() => onQueryChange('')}
            className="absolute top-1/2 right-0 flex h-6 w-6 -translate-y-1/2 items-center justify-center text-[#1b2150]/60 hover:text-[#1b2150]"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  );
}
