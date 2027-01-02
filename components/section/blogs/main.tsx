'use client';

import { useEffect, useState, type ReactNode } from 'react';
import Link from 'next/link';
import { ArrowUpRight, CalendarDays, Search, X } from 'lucide-react';
import PlaceholderImage from '@/components/commons/PlaceholderImage';
import Eyebrow from '@/utils/Eyebrow';
import GlassText from '@/utils/GlassText';
import {
  blogCategories,
  type BlogCardData,
  type BlogCategory,
  type BlogCategoryOption,
} from '@/data/blogs/types';

const page = `bg-[#f5f5f5] px-3 pt-3 pb-10 md:px-5 [&_:is(h1,h2,h3)]:[font-family:inherit]`;
const iconProps = { size: 18, strokeWidth: 1.5, 'aria-hidden': true } as const;
const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b48a46]';

const labelOf = (id: BlogCategory) => blogCategories.find((c) => c.id === id)?.label;

// 2026-12-25 -> 25 Dec 2026
const niceDate = (post: BlogCardData) =>
  post.isoDate
    ? new Intl.DateTimeFormat('en-GB', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        timeZone: 'UTC',
      }).format(new Date(post.isoDate))
    : post.date;

export function Meta({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2">
      {icon}
      {children}
    </span>
  );
}

export function Box({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="bg-white p-5">
      <h3 className="mb-4 text-xl font-bold text-[#0f1442]">{title}</h3>
      {children}
    </div>
  );
}

/* ---------- Cards ---------- */

// 99/50 matches your banner artwork, so the text inside the images isn't cut off
export function BlogCard({ post, large = false }: { post: BlogCardData; large?: boolean }) {
  return (
    <Link
      href={`/blogs/${post.slug}`}
      className={`group flex h-full flex-col border border-[#0f1442]/10 bg-white transition duration-300 hover:border-[#b48a46] hover:shadow-[0_16px_40px_rgba(15,20,66,0.12)] ${focusRing}`}
    >
      <div className={large ? 'p-3 md:p-4' : 'p-3'}>
        <div className="relative aspect-99/50 overflow-hidden">
          <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-105 motion-reduce:transform-none">
            <PlaceholderImage
              src={post.cardImage.src}
              alt={post.cardImage.alt}
              label="Blog image"
              sizes={large ? '(min-width:1024px) 66vw, 100vw' : '(min-width:1024px) 33vw, (min-width:768px) 50vw, 100vw'}
            />
          </div>
        </div>
      </div>
      <div className={`flex flex-1 flex-col ${large ? 'px-6 pt-2 pb-6 md:px-8' : 'px-5 pt-1 pb-5'}`}>
        <div className={`flex flex-wrap items-center justify-between gap-2 ${large ? 'text-sm' : 'text-base'}`}>
          <span className="bg-[#b48a46]/12 px-3 py-1 font-bold text-[#8a672f]">{labelOf(post.category)}</span>
          <span className="text-neutral-500">
            <Meta icon={<CalendarDays {...iconProps} />}>{niceDate(post)}</Meta>
          </span>
        </div>
        <h3
          className={`mt-4 mb-5 leading-snug font-bold text-[#0f1442] ${
            large ? 'text-2xl md:text-4xl' : 'line-clamp-3 text-xl md:text-[1.375rem]'
          }`}
        >
          {post.title}
        </h3>
        <div className="mt-auto flex items-center justify-between border-t border-[#0f1442]/10 pt-4 text-lg font-bold text-[#0f1442]">
          Read article
          <span className="grid size-10 place-items-center bg-[#0f1442] text-white transition-colors group-hover:bg-[#b48a46]">
            <ArrowUpRight size={20} aria-hidden />
          </span>
        </div>
      </div>
    </Link>
  );
}

// The two links under Topics
const TILES = [
  { title: 'Explore our projects', text: 'Apartments and villas in Coimbatore', href: '/projects' },
  { title: 'Learn more about us', text: 'The Infinium story', href: '/about-us' },
];

/* ---------- Listing page ---------- */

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

  // Opens the right topic when arriving from an article page
  useEffect(() => {
    const topic = new URLSearchParams(window.location.search).get('topic');
    const match = categories.find((c) => c.id === topic);
    if (match) setCategory(match.id);
  }, [categories]);

  const q = query.trim().toLowerCase();
  const filtering = q !== '' || category !== 'all';
  const results = cards.filter(
    (c) => (category === 'all' || c.category === category) && c.title.toLowerCase().includes(q),
  );
  // The first match is always the big card; the rest go two per row
  const [lead, ...rest] = results;
  // If only one or two would be left over, show them now instead of a button
  const shown = rest.length <= visible + 2 ? rest : rest.slice(0, visible);
  const hasMore = shown.length < rest.length;

  const pick = (value: 'all' | BlogCategory) => {
    setCategory(value);
    setVisible(copy.pageSize);
  };
  const search = (value: string) => {
    setQuery(value);
    setVisible(copy.pageSize);
  };
  const reset = () => {
    search('');
    pick('all');
  };

  const topics = [{ id: 'all' as const, label: copy.allLabel }, ...categories];
  const countOf = (id: 'all' | BlogCategory) =>
    id === 'all' ? cards.length : cards.filter((c) => c.category === id).length;

  return (
    <section className={page}>
      <div className="mx-auto max-w-[96rem]">
        <header className="mx-auto max-w-5xl py-6 text-center md:py-10">
          <Eyebrow className="justify-center">{label}</Eyebrow>
          <h2 className="text-4xl leading-tight sm:text-5xl lg:text-6xl">
            {heading.map((line) => (
              <GlassText key={line} className="mx-auto">
                {line}
              </GlassText>
            ))}
          </h2>
        </header>

        <div className="grid gap-5 lg:grid-cols-[2fr_1fr]">
          <div className="min-w-0">
            {lead ? (
              <BlogCard post={lead} large />
            ) : (
              <div className="bg-white px-6 py-16 text-center">
                <p className="text-lg text-[#0f1442]">{copy.emptyText}</p>
              </div>
            )}
          </div>

          <aside className="order-first flex flex-col gap-5 lg:order-none [&_h3]:text-2xl">
            <Box title="Blog Search">
              <div className="relative">
                <Search {...iconProps} className="absolute top-1/2 left-3 -translate-y-1/2 text-neutral-500" />
                <input
                  type="text"
                  enterKeyHint="search"
                  aria-label={copy.searchLabel}
                  value={query}
                  onChange={(e) => search(e.target.value)}
                  placeholder={copy.searchPlaceholder}
                  className="w-full border border-neutral-300 py-3.5 pr-10 pl-10 text-xl outline-none focus:border-[#b48a46]"
                />
                {query && (
                  <button
                    type="button"
                    aria-label="Clear search"
                    onClick={() => search('')}
                    className={`absolute top-1/2 right-2 -translate-y-1/2 p-1 text-neutral-500 ${focusRing}`}
                  >
                    <X {...iconProps} />
                  </button>
                )}
              </div>
            </Box>

            <Box title="Topics">
              <ul className="divide-y divide-neutral-200">
                {topics.map((t) => (
                  <li key={t.id}>
                    <button
                      type="button"
                      aria-pressed={category === t.id}
                      onClick={() => pick(t.id)}
                      className={`flex w-full items-center justify-between py-4 text-left text-xl font-bold focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#b48a46] ${
                        category === t.id ? 'text-[#0f1442]' : 'text-[#8a672f] hover:text-[#0f1442]'
                      }`}
                    >
                      <span className={category === t.id ? 'border-b-3 border-[#b48a46]' : ''}>{t.label}</span>
                      <span className="text-lg font-normal text-neutral-500">({countOf(t.id)})</span>
                    </button>
                  </li>
                ))}
              </ul>
            </Box>

            {/* Two simple tiles fill the rest of the column beside the first article */}
            <div className="hidden flex-1 flex-col gap-5 lg:flex">
              {TILES.map((tile) => (
                <Link
                  key={tile.href}
                  href={tile.href}
                  className={`group flex flex-1 items-center justify-between gap-4 border border-[#0f1442]/10 bg-white p-5 transition-colors hover:border-[#b48a46] ${focusRing}`}
                >
                  <span>
                    <span className="block text-2xl font-bold text-[#0f1442]">{tile.title}</span>
                    <span className="mt-1 block text-neutral-500">{tile.text}</span>
                  </span>
                  <span className="grid size-10 shrink-0 place-items-center bg-[#0f1442] text-white transition-colors group-hover:bg-[#b48a46]">
                    <ArrowUpRight size={20} aria-hidden />
                  </span>
                </Link>
              ))}
            </div>
          </aside>
        </div>

        {filtering && (
          <div className="mt-6 flex gap-3 text-neutral-600">
            <p role="status">
              {results.length} {results.length === 1 ? 'article' : 'articles'} found
            </p>
            <button type="button" onClick={reset} className="font-bold text-[#8a672f] underline">
              {copy.clearLabel}
            </button>
          </div>
        )}

        <div className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {shown.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>

        {hasMore && (
          <div className="mt-8 text-center">
            <button
              type="button"
              onClick={() => setVisible((v) => v + copy.pageSize)}
              className={`bg-[#0f1442] px-9 py-3 font-bold text-white transition-colors hover:bg-[#b48a46] ${focusRing}`}
            >
              {copy.loadMoreLabel}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
