import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import SeoListing from '@/components/section/seo/seoListing';
import { getProjects, seoPages } from '@/data/seoPages';

const SITE = 'https://infiniumrealty.com';
type Props = { params: Promise<{ slug: string }> };

export const generateStaticParams = () => seoPages.map(({ slug }) => ({ slug }));

async function load(params: Props['params']) {
  const { slug } = await params;
  const page = seoPages.find((p) => p.slug === slug);
  if (!page) notFound();
  const items = getProjects(page.filter);
  if (!items.length) notFound();
  const names = [...new Set(items.map((p) => p.title))].join(', ');
  const description = `${page.label}: explore ${names} by Infinium Realty. Book a site visit.`;
  return { page, items, description };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { page, description } = await load(params);
  const title = `${page.label} | Infinium Realty`;
  const url = `${SITE}/${page.slug}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, images: [`${SITE}/images/common/hero.jpg`] },
  };
}

export default async function SeoLandingPage({ params }: Props) {
  const { page, items, description } = await load(params);
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: page.label,
    itemListElement: items.map((p, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: p.title,
      url: `${SITE}${p.href}`,
    })),
  };

  return (
    <main className="bg-background">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <SeoListing page={page} items={items} description={description} />
    </main>
  );
}
