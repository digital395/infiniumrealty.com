import { blogListingContent, type BlogListItem } from '../blog';
import { classifyTitle } from './categories';
import { blogDetails } from './blogDetails';
import { blogCategories, type BlogCardData, type BlogCategory, type BlogPost } from './types';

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


const details = new Map(blogDetails.map((d) => [d.slug, d]));


function toIsoDate(display: string): string | undefined {
  const m = display.match(/^(\d{1,2})(?:st|nd|rd|th)?\s+([A-Za-z]+)\s+(\d{4})$/);
  if (!m) return undefined;
}

const slugFromUrl = (url: string) => url.split('/').filter(Boolean).pop() ?? url;

function categoryFor(item: BlogListItem): BlogCategory {
  if (item.category) return item.category; 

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
    const raw = details.get(slug);
    const seo = raw?.ignoreSeo ? undefined : raw?.seo;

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
