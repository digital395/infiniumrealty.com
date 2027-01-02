'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, CalendarDays, Search, X } from 'lucide-react';
import PlaceholderImage from '@/components/commons/PlaceholderImage';
import {
  blogCategories,
  type BlogCardData,
  type BlogCategory,
  type BlogCategoryOption,
  type BlogPost,
} from '@/data/blogs/types';

const labelOf = (id: BlogCategory) => blogCategories.find((c) => c.id === id)?.label;

function Eyebrow({ children, center = false }: { children: React.ReactNode; center?: boolean }) {
  return (
    <p
      className={`flex items-center gap-3 text-sm font-semibold tracking-[0.25em] text-[#a97947] uppercase ${
        center ? 'justify-center' : ''
      }`}
    >
      <span className="h-px w-8 bg-[#b9825a]" />
      {children}
      {center && <span className="h-px w-8 bg-[#b9825a]" />}
    </p>
  );
}

// Navy heading text with a gold shine passing over it
function GlassText({ children }: { children: React.ReactNode }) {
  const reduceMotion = useReducedMotion();

  return (
    <span className="relative isolate inline-block">
      <span
        className="relative inline-block"
        style={{
          color: '#0B1F3A',
          textShadow: '0 1px 0 rgba(255,255,255,0.25), 0 6px 18px rgba(11,31,58,0.1)',
        }}
      >
        {children}
      </span>

      {!reduceMotion && (
        <motion.span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 inline-block"
          style={{
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundImage:
              'linear-gradient(105deg, transparent 0%, transparent 38%, rgba(189,139,85,0.08) 42%, rgba(189,139,85,0.65) 47%, rgba(255,226,170,1) 50%, rgba(189,139,85,0.65) 53%, rgba(189,139,85,0.08) 58%, transparent 63%, transparent 100%)',
            backgroundSize: '280% 100%',
            backgroundRepeat: 'no-repeat',
          }}
          initial={{ backgroundPosition: '120% 50%' }}
          animate={{ backgroundPosition: ['120% 50%', '-120% 50%'] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        >
          {children}
        </motion.span>
      )}
    </span>
  );
}

/* ---------- Cards ---------- */

function BlogCard({ post, featured = false }: { post: BlogCardData; featured?: boolean }) {
  return (
    <Link
      href={`/blogs/${post.slug}`}
      className={`group flex h-full flex-col overflow-hidden rounded-2xl border border-[#e9ddd1] bg-white shadow-[0_6px_20px_rgba(65,45,30,0.06)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(65,45,30,0.14)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b9825a] motion-reduce:transform-none ${
        featured ? 'lg:grid lg:grid-cols-[1.2fr_1fr]' : ''
      }`}
    >
      <div
        className={`relative aspect-7/5 w-full overflow-hidden bg-[#ece4dc] ${
          featured ? 'lg:aspect-auto lg:h-full lg:min-h-96' : ''
        }`}
      >
        <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-105 motion-reduce:transform-none">
          <PlaceholderImage
            src={post.cardImage.src}
            alt={post.cardImage.alt}
            label="Blog image"
            sizes={
              featured
                ? '(min-width:1024px) 55vw, 100vw'
                : '(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw'
            }
          />
        </div>
        <span className="absolute top-3 left-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold tracking-widest text-[#1b2150] uppercase backdrop-blur-sm">
          {labelOf(post.category)}
        </span>
      </div>

      <div className={`flex flex-1 flex-col ${featured ? 'justify-center p-6 lg:p-10' : 'p-5'}`}>
        <p className="flex items-center gap-2 text-sm text-neutral-700">
          <CalendarDays className="h-3.5 w-3.5 text-[#b9825a]" aria-hidden />
          <time dateTime={post.isoDate}>{post.date}</time>
        </p>
        <h3
          className={`font-primary mt-3 leading-snug text-[#1b2150] ${
            featured ? 'text-2xl lg:text-[32px]' : 'line-clamp-2 text-xl'
          }`}
        >
          {post.title}
        </h3>
        <p
          className={`mt-3 leading-relaxed text-neutral-600 ${
            featured ? 'line-clamp-3 text-lg' : 'line-clamp-3 text-base'
          }`}
        >
          {post.description}
        </p>

        <div
          className={`flex items-center justify-between text-sm font-semibold tracking-widest text-[#1b2150] uppercase ${
            featured ? 'mt-8' : 'mt-auto pt-5'
          }`}
        >
          Read article
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#e9ddd1] text-[#b9825a] transition duration-300 group-hover:rotate-45 group-hover:border-[#b9825a] group-hover:bg-[#b9825a] group-hover:text-white">
            <ArrowUpRight className="h-4 w-4" aria-hidden />
          </span>
        </div>
      </div>
    </Link>
  );
}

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

const chip = (active: boolean) =>
  `shrink-0 rounded-full border px-5 py-2.5 text-sm transition ${
    active
      ? 'border-[#1b2150] bg-[#1b2150] text-white'
      : 'border-[#e0d3c6] bg-white text-[#1b2150] hover:border-[#1b2150]'
  }`;

export default function BlogsSection({ label, heading, cards, categories, copy }: Props) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'all' | BlogCategory>('all');
  const [visible, setVisible] = useState(copy.pageSize);

  const q = query.trim().toLowerCase();
  const results = cards.filter(
    (c) =>
      (category === 'all' || c.category === category) &&
      (!q || c.title.toLowerCase().includes(q)),
  );

  // The newest post is highlighted only when nothing is filtered
  const featured = category === 'all' && !q ? results[0] : undefined;
  const rest = featured ? results.slice(1) : results;
  const shown = rest.slice(0, visible);

  // Changing a filter returns to the first page
  const update = (nextQuery: string, nextCategory: 'all' | BlogCategory) => {
    setQuery(nextQuery);
    setCategory(nextCategory);
    setVisible(copy.pageSize);
  };

  const options = [{ id: 'all' as const, label: copy.allLabel }, ...categories];

  return (
    <section className="bg-white px-5 py-10 sm:px-8 lg:px-16 lg:py-12">
      <div className="mx-auto w-full max-w-[1600px]">
        <header className="text-center">
          <Eyebrow center>{label}</Eyebrow>
          <h2 className="font-primary mt-4 text-3xl leading-tight text-[#1b2150] sm:text-4xl lg:text-[42px]">
            {heading.map((line, i) => (
              <span key={line} className="block">
                {i === heading.length - 1 ? <GlassText>{line}</GlassText> : line}
              </span>
            ))}
          </h2>
        </header>

        <div className="mt-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div
            role="group"
            aria-label="Filter by category"
            className="flex gap-2 overflow-x-auto pb-1"
          >
            {options.map((o) => (
              <button
                key={o.id}
                type="button"
                aria-pressed={category === o.id}
                onClick={() => update(query, o.id)}
                className={chip(category === o.id)}
              >
                {o.label}
                <span className="ml-1.5 opacity-60">
                  {o.id === 'all' ? cards.length : cards.filter((c) => c.category === o.id).length}
                </span>
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-80">
            <label htmlFor="blog-search" className="sr-only">
              {copy.searchLabel}
            </label>
            <Search
              className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#b9825a]"
              aria-hidden
            />
            <input
              id="blog-search"
              type="search"
              value={query}
              onChange={(e) => update(e.target.value, category)}
              placeholder={copy.searchPlaceholder}
              className="w-full rounded-full border border-[#e0d3c6] bg-white py-3 pr-10 pl-11 text-base text-[#1b2150] outline-none placeholder:text-neutral-400 focus:border-[#b9825a] focus:ring-2 focus:ring-[#b9825a]/20 [&::-webkit-search-cancel-button]:hidden"
            />
            {query && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => update('', category)}
                className="absolute top-1/2 right-3 -translate-y-1/2 p-1 text-neutral-500 hover:text-[#1b2150]"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        <p className="sr-only" aria-live="polite">
          {results.length} articles
        </p>

        {featured && (
          <div className="mt-8">
            <BlogCard post={featured} featured />
          </div>
        )}

        {shown.length > 0 && (
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {shown.map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
        )}

        {!results.length && (
          <div className="mt-8 rounded-2xl border border-dashed border-[#d9c8b8] bg-white px-6 py-16 text-center">
            <p className="text-sm text-neutral-600">{copy.emptyText}</p>
            <button
              type="button"
              onClick={() => update('', 'all')}
              className="mt-5 rounded-full bg-[#1b2150] px-6 py-2.5 text-xs text-white hover:bg-[#b9825a]"
            >
              {copy.clearLabel}
            </button>
          </div>
        )}

        {rest.length > visible && (
          <div className="mt-12 text-center">
            <p className="mb-4 text-xs text-neutral-500">
              Showing {shown.length + (featured ? 1 : 0)} of {results.length}
            </p>
            <button
              type="button"
              onClick={() => setVisible((v) => v + copy.pageSize)}
              className="rounded-full border border-[#1b2150] px-8 py-3 text-xs tracking-widest text-[#1b2150] uppercase transition hover:bg-[#1b2150] hover:text-white"
            >
              {copy.loadMoreLabel}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

/* ---------- Article page ---------- */

export function ArticleBody({ post }: { post: BlogPost }) {
  const toc = post.sections
    .map((s, i) => ({ id: `section-${i}`, heading: s.heading }))
    .filter((s) => s.heading);
  const hasToc = toc.length > 1;
  const [activeId, setActiveId] = useState('section-0');
  const articleRef = useRef<HTMLElement>(null);

  // A parent with overflow hidden stops the side box from sticking.
  // "clip" still hides sideways overflow but lets sticky work.
  useEffect(() => {
    const changed: { el: HTMLElement; style: string | null }[] = [];
    let el = articleRef.current?.parentElement;
    while (el && el !== document.documentElement) {
      const { overflowX, overflowY } = getComputedStyle(el);
      if ([overflowX, overflowY].some((v) => v === 'hidden' || v === 'auto')) {
        changed.push({ el, style: el.getAttribute('style') });
        el.style.overflowX = 'clip';
        el.style.overflowY = 'visible';
      }
      el = el.parentElement;
    }
    return () =>
      changed.forEach(({ el, style }) =>
        style === null ? el.removeAttribute('style') : el.setAttribute('style', style),
      );
  }, []);

  // Highlights the section currently being read
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const hit = entries.find((e) => e.isIntersecting);
        if (hit) setActiveId(hit.target.id);
      },
      { rootMargin: '-20% 0px -65% 0px' },
    );
    document.querySelectorAll('[data-article-section]').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [post.slug]);

  return (
    <article ref={articleRef} className="bg-white px-5 pt-5 pb-8 sm:px-8 lg:px-16 lg:pt-6 lg:pb-10">
      <div
        className={`mx-auto w-full max-w-[1600px] ${
          hasToc ? 'lg:grid lg:grid-cols-[minmax(0,1fr)_350px] lg:gap-12' : ''
        }`}
      >
        <div className="min-w-0">
          <header>
            <Eyebrow>{labelOf(post.category)}</Eyebrow>
            <h1 className="font-primary mt-3 text-3xl leading-tight text-[#1b2150] sm:text-[42px] lg:text-[50px]">
              <GlassText>{post.title}</GlassText>
            </h1>
            <div className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-base text-neutral-700">
              <span>By {post.author}</span>
              {post.date && <time dateTime={post.isoDate}>{post.date}</time>}
            </div>
          </header>

          <div className="mt-6 overflow-hidden rounded-2xl bg-[#ece4dc]">
            {post.heroImage.src ? (
              <Image
                src={post.heroImage.src}
                alt={post.heroImage.alt}
                width={1600}
                height={900}
                sizes="(min-width:1024px) 65vw, 100vw"
                className="h-auto w-full"
                priority
              />
            ) : (
              <div className="aspect-99/50 w-full" />
            )}
          </div>

          <div className="mt-8 space-y-4 border-l-2 border-[#b9825a] pl-5">
            {post.intro.map((text, i) => (
              <p key={i} className="text-lg leading-[1.7] text-[#1b2150] lg:text-[22px]">
                {text}
              </p>
            ))}
          </div>

          {post.sections.map((section, i) => (
            <section
              key={i}
              id={`section-${i}`}
              data-article-section
              className="mt-10 scroll-mt-28"
            >
              {section.heading && (
                <h2 className="font-primary text-2xl leading-snug text-[#1b2150] sm:text-3xl lg:text-[34px]">
                  {section.heading}
                </h2>
              )}
              <div className="mt-3 space-y-4">
                {section.paragraphs.map((text, j) => (
                  <p key={j} className="text-lg leading-[1.75] text-neutral-900 lg:text-xl">
                    {text}
                  </p>
                ))}
              </div>
            </section>
          ))}

          {!post.hasFullContent && (
            <p className="mt-10 text-base text-neutral-600">The full article is coming soon.</p>
          )}
        </div>

        {hasToc && (
          <aside className="hidden lg:block">
            <nav
              aria-label="In this article"
              className="sticky top-28 max-h-[calc(100vh-8rem)] overflow-y-auto rounded-2xl border border-[#e9ddd1] bg-white p-6 shadow-[0_10px_30px_rgba(65,45,30,0.08)]"
            >
              <p className="text-sm font-semibold tracking-[0.2em] text-[#a97947] uppercase">
                In this article
              </p>
              <ul className="mt-3 divide-y divide-[#e9ddd1]">
                {toc.map((s) => (
                  <li key={s.id}>
                    <a
                      href={`#${s.id}`}
                      aria-current={activeId === s.id ? 'location' : undefined}
                      className={`block border-l-2 py-3 pl-4 text-base leading-relaxed transition-colors hover:text-[#a97947] ${
                        activeId === s.id
                          ? 'border-[#b9825a] font-semibold text-[#1b2150]'
                          : 'border-transparent text-neutral-800'
                      }`}
                    >
                      {s.heading}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>
        )}
      </div>
    </article>
  );
}

/* ---------- Related posts ---------- */

type RelatedProps = { label: string; heading: string; posts: BlogCardData[] };

export function RelatedPosts({ label, heading, posts }: RelatedProps) {
  if (!posts.length) return null;

  return (
    <section className="bg-white px-5 py-10 sm:px-8 lg:px-16 lg:py-12">
      <div className="mx-auto w-full max-w-[1600px]">
        <Eyebrow>{label}</Eyebrow>
        <h2 className="font-primary mt-3 text-3xl text-[#1b2150] sm:text-4xl">
          <GlassText>{heading}</GlassText>
        </h2>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>
      </div>
    </section>
  );
}
