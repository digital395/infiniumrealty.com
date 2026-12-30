import type { MetadataRoute } from 'next';
import { getAllPosts } from '@/data/blogs';
import { projects } from '@/data/project';

const BASE_URL = 'https://infiniumrealty.com';

type Entry = {
  path: string;
  changeFrequency: NonNullable<MetadataRoute.Sitemap[number]['changeFrequency']>;
  priority: number;
  /** ISO date. Only set where the real publish/update date is known. */
  lastModified?: string;
};

const pages: Entry[] = [
  // Core pages
  { path: '/', changeFrequency: 'weekly', priority: 1.0 },
  { path: '/projects', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/about-us', changeFrequency: 'monthly', priority: 0.6 },
  { path: '/infinihome', changeFrequency: 'monthly', priority: 0.5 },
  { path: '/nri', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/contact-us', changeFrequency: 'yearly', priority: 0.7 },
  { path: '/blogs', changeFrequency: 'weekly', priority: 0.7 },
  { path: '/careers', changeFrequency: 'weekly', priority: 0.5 },
  { path: '/testimonials', changeFrequency: 'monthly', priority: 0.5 },
  { path: '/awards', changeFrequency: 'yearly', priority: 0.4 },
  { path: '/leadership', changeFrequency: 'yearly', priority: 0.4 },

  // Legal
  { path: '/privacy-policy', changeFrequency: 'yearly', priority: 0.4 },
  { path: '/terms-and-conditions', changeFrequency: 'yearly', priority: 0.4 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const projectEntries: Entry[] = projects.map(({ slug }) => ({
    path: `/projects/${slug}`,
    changeFrequency: 'weekly',
    priority: 0.9,
  }));

  const blogEntries: Entry[] = getAllPosts().map(({ slug, isoDate }) => ({
    path: `/blogs/${slug}`,
    changeFrequency: 'monthly',
    priority: 0.6,
    lastModified: isoDate,
  }));

  return [...pages, ...projectEntries, ...blogEntries].map(({ path, lastModified, ...rest }) => ({
    url: path === '/' ? BASE_URL : `${BASE_URL}${path}`,
    ...(lastModified ? { lastModified } : {}),
    ...rest,
  }));
}
