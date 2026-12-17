'use client';

import { useMemo, useState } from 'react';
import BlogCard from './BlogCard';
import BlogFilters from './BlogFilters';
import type { BlogCardData, BlogCategory, BlogCategoryOption } from '@/data/blogs/types';

type Props = {
  label: string;
  heading: string[];
  cards: BlogCardData[];
  categories: readonly BlogCategoryOption[];
  copy: {
    searchLabel: string;
    searchPlaceholder: string;
    allLabel: string;
    emptyText: string;
    clearLabel: string;
    loadMoreLabel: string;
    pageSize: number;
  };
};

export default function BlogsSection({ label, heading, cards, categories, copy }: Props) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'all' | BlogCategory>('all');
  const [visible, setVisible] = useState(copy.pageSize);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return cards.filter(
      (c) =>
        (category === 'all' || c.category === category) &&
        (!q || c.title.toLowerCase().includes(q)),
    );
  }, [cards, query, category]);

  const counts = useMemo(() => {
    const map: Record<string, number> = { all: cards.length };
    cards.forEach((c) => {
      map[c.category] = (map[c.category] ?? 0) + 1;
    });
    return map;
  }, [cards]);

  // Changing a filter returns to the first page
  const changeQuery = (value: string) => {
    setQuery(value);
    setVisible(copy.pageSize);
  };
  const changeCategory = (value: 'all' | BlogCategory) => {
    setCategory(value);
    setVisible(copy.pageSize);
  };
  const clearFilters = () => {
    setQuery('');
    setCategory('all');
    setVisible(copy.pageSize);
  };

  const shown = results.slice(0, visible);

  return (
    <section className="px-4 pt-12 pb-14 md:pt-20 md:pb-20">
      <div className="mx-auto max-w-7xl">
        <p className="mb-2 flex items-center gap-3 text-[11px] tracking-widest text-[#1b2150] uppercase">
          <span className="h-px w-5 bg-[#1b2150]" /> {label}
        </p>
        <h2 className="text-3xl leading-tight text-[#1b2150] sm:text-4xl lg:text-5xl">
          {heading.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </h2>
      </div>

      <div className="mx-auto mt-10 max-w-5xl">
        <BlogFilters
          query={query}
          onQueryChange={changeQuery}
          category={category}
          onCategoryChange={changeCategory}
          categories={categories}
          counts={counts}
          copy={copy}
        />

        <p className="sr-only" aria-live="polite">
          {results.length} articles
        </p>

        {shown.length ? (
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {shown.map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
        ) : (
          <div className="mt-14 text-center">
            <p className="text-sm text-neutral-600">{copy.emptyText}</p>
            <button
              type="button"
              onClick={clearFilters}
              className="mt-4 border border-neutral-400 px-5 py-2 text-[11px] text-neutral-700 transition hover:bg-white"
            >
              {copy.clearLabel}
            </button>
          </div>
        )}

        {results.length > visible && (
          <div className="mt-10 text-center">
            <p className="mb-3 text-xs text-neutral-500">
              Showing {shown.length} of {results.length}
            </p>
            <button
              type="button"
              onClick={() => setVisible((v) => v + copy.pageSize)}
              className="border border-neutral-400 px-5 py-2 text-[11px] text-neutral-700 transition hover:bg-white"
            >
              {copy.loadMoreLabel}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
