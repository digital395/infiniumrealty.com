export const blogCategories = [
  { id: 'real-estate', label: 'Real Estate' },
  { id: 'business', label: 'Business' },
  { id: 'construction', label: 'Construction' },
] as const;

export type BlogCategory = (typeof blogCategories)[number]['id'];
export type BlogCategoryOption = (typeof blogCategories)[number];

export type ImageRef = { src?: string; alt: string };
export type BlogSection = { heading?: string; paragraphs: string[] };

export type BlogCardData = {
  slug: string;
  title: string;
  description: string;
  date: string; // as written in your listing, e.g. "25th October 2026"
  isoDate?: string; // for <time> and sorting
  category: BlogCategory;
  cardImage: ImageRef;
};

export type BlogPost = BlogCardData & {
  author: string;
  heroImage: ImageRef;
  intro: string[];
  sections: BlogSection[];
  hasFullContent: boolean;
  seo: { title: string; description: string };
};

export type RawDetail = {
  slug: string;
  heroImage: string;
  heroAlt: string;
  sections: { heading?: string; paragraphs: string[] }[];
  introduction?: string;
  intro?: string[];
  seo?: {
    title: string;
    description: string;
    ogImage: string;
  };
  ogTitle?: string;
  ogDescription?: string;
};
