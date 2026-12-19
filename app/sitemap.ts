import type { MetadataRoute } from 'next';

const BASE_URL = 'https://infiniumrealty.com';

type Entry = {
  path: string;
  changeFrequency: NonNullable<MetadataRoute.Sitemap[number]['changeFrequency']>;
  priority: number;
  /** ISO date. Only set where the real publish/update date is known. */
  lastModified?: string;
};

// Priorities come from Infinium_SEO.xlsx.
const entries: Entry[] = [
  // Core pages
  { path: '/', changeFrequency: 'weekly', priority: 1.0 },
  { path: '/projects', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/about-us', changeFrequency: 'monthly', priority: 0.6 },
  { path: '/infinihome', changeFrequency: 'monthly', priority: 0.5 },
  { path: '/nri', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/contact-us', changeFrequency: 'yearly', priority: 0.7 },
  { path: '/blogs', changeFrequency: 'weekly', priority: 0.7 },
  { path: '/testimonials', changeFrequency: 'monthly', priority: 0.5 },
  { path: '/awards', changeFrequency: 'yearly', priority: 0.4 },
  { path: '/team', changeFrequency: 'yearly', priority: 0.4 },

  // Projects
  { path: '/projects/infinium-altitude-apartments', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/projects/infinium-harmony', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/projects/infinium-lotus-meadows', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/projects/4bhk-villas-for-sale-coimbatore-central-16', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/projects/crimson-crest-2-3bhk-apartments-peelamedu-coimbatore', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/projects/infinium-sky-9-luxury-2-3bhk-apartments-coimbatore', changeFrequency: 'monthly', priority: 0.6 },

  // Blog posts
  { path: '/blogs/property-investment-in-coimbatore-apartments-investment', changeFrequency: 'monthly', priority: 0.6, lastModified: '2026-10-25' },
  { path: '/blogs/gated-community-apartments-coimbatore-infinium', changeFrequency: 'monthly', priority: 0.6, lastModified: '2026-10-20' },
  { path: '/blogs/future-ready-homes-coimbatore-infinium', changeFrequency: 'monthly', priority: 0.6, lastModified: '2026-10-15' },
  { path: '/blogs/high-rise-living-coimbatore-luxury-apartments', changeFrequency: 'monthly', priority: 0.6 },
  { path: '/blogs/modern-living-apartments-coimbatore-infinium', changeFrequency: 'monthly', priority: 0.6 },
  { path: '/blogs/multi-functional-home-flexible-design-guide', changeFrequency: 'monthly', priority: 0.6 },
  { path: '/blogs/what-infiniums-customers-say-real-stories', changeFrequency: 'monthly', priority: 0.6 },
  { path: '/blogs/ganapathy-vs-saravanampatti-coimbatore-micro-markets', changeFrequency: 'monthly', priority: 0.6 },
  { path: '/blogs/inside-infiniums-design-philosophy-aspirational-living', changeFrequency: 'monthly', priority: 0.6 },
  { path: '/blogs/real-estate-investment-in-coimbatore-guide', changeFrequency: 'monthly', priority: 0.6 },
  { path: '/blogs/smart-home-energy-efficient-blueprint', changeFrequency: 'monthly', priority: 0.6 },

  // Legal
  { path: '/privacy-policy', changeFrequency: 'yearly', priority: 0.4 },
  { path: '/terms-and-conditions', changeFrequency: 'yearly', priority: 0.4 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return entries.map(({ path, lastModified, ...rest }) => ({
    url: path === '/' ? BASE_URL : `${BASE_URL}${path}`,
    ...(lastModified ? { lastModified } : {}),
    ...rest,
  }));
}
