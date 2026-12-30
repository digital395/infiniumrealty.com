import type { Metadata } from 'next';

type Seo = {
  title: string;
  description: string;
  url: string;
  siteName: string;
  locale: string;
  image: { url: string; alt: string };
  twitterHandle?: string;
  keywords: readonly string[];
};

export function buildMetadata(seo: Seo): Metadata {
  const { title, description, url, siteName, locale, image, twitterHandle, keywords } = seo;
  const handle = twitterHandle || undefined;

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    keywords: [...keywords],
    openGraph: {
      type: 'website',
      locale,
      siteName,
      url,
      title,
      description,
      images: [{ ...image }],
    },
    twitter: {
      card: 'summary_large_image',
      site: handle,
      creator: handle,
      title,
      description,
      images: [{ ...image }],
    },
  };
}
