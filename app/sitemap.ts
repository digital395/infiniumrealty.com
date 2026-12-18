import type { MetadataRoute } from 'next';

const BASE = 'https://infiniumrealty.com';

const projectSlugs = [
  'infinium-altitude-apartments',
  'infinium-harmony',
  'infinium-lotus-meadows',
  '4bhk-villas-for-sale-coimbatore-central-16',
  'crimson-crest-2-3bhk-apartments-peelamedu-coimbatore',
  'infinium-sky-9-luxury-2-3bhk-apartments-coimbatore',
];

const blogs = [
  { slug: 'property-investment-in-coimbatore-apartments-investment', date: '2026-10-25' },
  { slug: 'gated-community-apartments-coimbatore-infinium', date: '2026-10-20' },
  { slug: 'future-ready-homes-coimbatore-infinium', date: '2026-10-15' },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticPages: MetadataRoute.Sitemap = [
    { url: `${BASE}/`, lastModified: now, changeFrequency: 'weekly', priority: 1.0 },
    { url: `${BASE}/projects`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${BASE}/about-us`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/infinihome`, lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE}/nri`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/contact-us`, lastModified: now, changeFrequency: 'yearly', priority: 0.7 },
    { url: `${BASE}/blogs`, lastModified: now, changeFrequency: 'weekly', priority: 0.6 },
  ];

  const projectPages: MetadataRoute.Sitemap = projectSlugs.map((slug) => ({
    url: `${BASE}/projects/${slug}`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 0.9,
  }));

  const blogPages: MetadataRoute.Sitemap = blogs.map((b) => ({
    url: `${BASE}/blogs/${b.slug}`,
    lastModified: new Date(b.date),
    changeFrequency: 'monthly',
    priority: 0.5,
  }));

  return [...staticPages, ...projectPages, ...blogPages];
}
