import { blogListingContent, type BlogListItem } from '../blog';
import { classifyTitle } from './categories';
import { augustBlogs } from './augustBlogDetails';
import { julyBlogDetails } from './julyBlogDetails';
import { octoberBlogDetails } from './octoberBlogDetails';
import { septemberBlogDetails } from './septemberBlogDetails';
import { juneBlogDetails } from './juneBlogDetails';
import { mayBlogDetails } from './mayBlogDetails';
import { blogCategories, type BlogCardData, type BlogCategory, type BlogPost } from './types';
import { oldBlogDetails } from './oldBlogDetails';
import { novBlogDetails } from './novBlogDetails';
import { decBlogDetails } from './decBlogDetail';

export { blogCategories };
export type { BlogCardData, BlogCategory, BlogPost };

export const SITE_URL = 'https://infiniumrealty.com';

// Flip to false once the real files are in /public/images/blogs/...
const USE_PLACEHOLDER_IMAGES = false;
const img = (src?: string) => (USE_PLACEHOLDER_IMAGES ? undefined : src);

export const blogsPageContent = {
  title: 'Blogs',
  // hero: {
  //   title: 'Blogs',
  //   breadcrumb: [
  //     { label: 'Home', href: '/' },
  //     { label: 'Blogs', href: '/blogs' },
  //   ],
  // },
  hero: {
    title: 'Blogs',

    backgroundImage: '/images/common/hero.jpg',
    mobileBackgroundImage: '/images/common/hero.jpg',

    homeLabel: 'Home',
    homeHref: '/',

    breadcrumbs: [
      {
        label: 'Blogs',
        href: '/blogs',
      },
    ],
  },
  intro: {
    label: 'Our Story',
    heading: ['A considered approach.', 'A richer way to live.'],
  },
  toolbar: {
    searchLabel: 'Search articles by title',
    searchPlaceholder: 'Search blogs...',
    allLabel: 'All',
    emptyText: 'No articles match your search.',
    clearLabel: 'Clear filters',
    loadMoreLabel: 'Load more',
    pageSize: 9,
  },
  seo: {
    title: 'Coimbatore Real Estate Blog & Buying Guides | Infinium',
    description:
      'Coimbatore property insights from Infinium Realty: investment guides, locality comparisons, gated community living and home design ideas.',
    keywords: [
      'Coimbatore real estate blog',
      'property investment in Coimbatore',
      'home buying guide Coimbatore',
    ],
    url: 'https://infiniumrealty.com/blogs',
    siteName: 'Infinium Realty',
    locale: 'en_IN',
    image: {
      url: 'https://infiniumrealty.com/images/about/philosophy/aspirational.webp',
      alt: 'Home buying guides from Infinium Realty',
    },
    twitterHandle: '@infinium_realty',
  },
  schema: {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        url: 'https://infiniumrealty.com/blogs',
        name: 'Coimbatore Real Estate Blog & Buying Guides | Infinium',
        description:
          'Coimbatore property insights from Infinium Realty: investment guides, locality comparisons, gated community living and home design ideas.',
        primaryImageOfPage: 'https://infiniumrealty.com/images/about/philosophy/aspirational.webp',
        about: {
          '@id': 'https://infiniumrealty.com/#organization',
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: 'https://infiniumrealty.com',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Blogs',
            item: 'https://infiniumrealty.com/blogs',
          },
        ],
      },
    ],
  },
};

// My assignment, please review. Keys are the slugs from your listing URLs.

// Listing slug -> slug used inside the detail files, where the two differ
const detailSlugAlias: Record<string, string> = {
  'premium-homes-in-coimbatore-guide': 'our-luxury-apartments-in-coimbatore',
  'luxury-apartments-in-coimbatore-guide': 'our-luxury-apartments-in-coimbatore-july-10',
  'buying-a-home-in-coimbatore-guide': 'buying-a-home-in-coimbatore-ultimate-buyers-guide',
  'natural-ventilation-in-modern-homes-guide': 'natural-ventilation-in-modern-homes',
  'real-estate-investment-in-coimbatore-guide': 'real-estate-investment-in-coimbatore',
  'smart-home-energy-efficient-blueprint': 'smart-home-energy-efficient-blueprint-2026',
};

type RawDetail = {
  slug: string;
  heroImage: string;
  heroAlt: string;
  sections: { heading?: string; paragraphs: string[] }[];
  introduction?: string;
  intro?: string[];
  seo?: { title: string; description: string; ogImage: string };
  ogTitle?: string;
  ogDescription?: string;
};

const details = new Map<string, { raw: RawDetail; ignoreSeo: boolean }>();
const addDetails = (list: RawDetail[], ignoreSeo = false) =>
  list.forEach((raw) => details.set(raw.slug, { raw, ignoreSeo }));

addDetails(augustBlogs);
addDetails(julyBlogDetails, true); // July's seo blocks carry titles from other articles, so they are ignored
addDetails(octoberBlogDetails);
addDetails(septemberBlogDetails);
addDetails(juneBlogDetails);
addDetails(mayBlogDetails);
addDetails(oldBlogDetails);
addDetails(novBlogDetails);
addDetails(decBlogDetails);

const MONTHS = [
  'january',
  'february',
  'march',
  'april',
  'may',
  'june',
  'july',
  'august',
  'september',
  'october',
  'november',
  'december',
];

function toIsoDate(display: string): string | undefined {
  const m = display.match(/^(\d{1,2})(?:st|nd|rd|th)?\s+([A-Za-z]+)\s+(\d{4})$/);
  if (!m) return undefined;
  const month = MONTHS.indexOf(m[2].toLowerCase());
  if (month < 0) return undefined;
  return `${m[3]}-${String(month + 1).padStart(2, '0')}-${m[1].padStart(2, '0')}`;
}

const slugFromUrl = (url: string) => url.split('/').filter(Boolean).pop() ?? url;

function categoryFor(item: BlogListItem): BlogCategory {
  if (item.category) return item.category; // an explicit category always wins

  const result = classifyTitle(item.title);
  if (process.env.NODE_ENV === 'development' && result.reason !== 'keyword') {
    console.warn(
      `[blogs] ${result.reason === 'tie' ? 'Tie' : 'No keyword match'} for "${item.title}" -> ${result.category}. ` +
        `Scores: ${JSON.stringify(result.scores)}. Add keywords in data/blogs/categories.ts ` +
        `or set category on the listing item.`,
    );
  }
  return result.category;
}

const posts: BlogPost[] = blogListingContent
  .map((item): BlogPost => {
    const slug = slugFromUrl(item.url);
    const entry = details.get(detailSlugAlias[slug] ?? slug);
    const raw = entry?.raw;
    const seo = entry && !entry.ignoreSeo ? raw?.seo : undefined;

    return {
      slug,
      title: item.title,
      description: item.description,
      date: item.date,
      isoDate: toIsoDate(item.date),
      author: item.author,
      category: categoryFor(item),
      cardImage: { src: img(item.image), alt: item.title },
      heroImage: { src: img(raw?.heroImage ?? item.image), alt: raw?.heroAlt ?? item.title },
      intro: raw?.intro ?? (raw?.introduction ? [raw.introduction] : [item.description]),
      sections: raw?.sections ?? [],
      hasFullContent: Boolean(raw),
      seo: {
        title: seo?.title ?? raw?.ogTitle ?? `${item.title} | Infinium Realty`,
        description: seo?.description ?? raw?.ogDescription ?? item.description,
      },
    };
  })
  .sort((a, b) => (b.isoDate ?? '').localeCompare(a.isoDate ?? ''));

const toCard = ({
  slug,
  title,
  description,
  date,
  isoDate,
  category,
  cardImage,
}: BlogPost): BlogCardData => ({
  slug,
  title,
  description,
  date,
  isoDate,
  category,
  cardImage,
});

export const getAllPosts = () => posts;
export const getPostBySlug = (slug: string) => posts.find((p) => p.slug === slug);
export const getBlogCards = (): BlogCardData[] => posts.map(toCard);

export function getRelatedPosts(slug: string, limit = 3): BlogCardData[] {
  const current = getPostBySlug(slug);
  const others = posts.filter((p) => p.slug !== slug);
  const same = others.filter((p) => p.category === current?.category);
  const rest = others.filter((p) => p.category !== current?.category);
  return [...same, ...rest].slice(0, limit).map(toCard);
}
