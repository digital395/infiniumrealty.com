import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import ProjectCollection from '@/components/section/project/main/overview/projectcollection'; // adjust path
import { projectOverviewData } from '@/data/project-overview'; // adjust path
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

      <section className="bg-brand-navy px-5 pt-32 pb-10 text-white sm:px-8 lg:px-[5vw]">
        <nav aria-label="Breadcrumb" className="text-[11px] tracking-widest uppercase opacity-70">
          <Link href="/">Home</Link> / <Link href="/projects">Projects</Link>
        </nav>
        <h1 className="font-primary mt-3 text-[34px] leading-tight sm:text-[52px]">{page.label}</h1>
        <p className="mt-3 max-w-3xl text-[14px] leading-relaxed opacity-80">{description}</p>
      </section>

      {/* key resets the status tab when moving between slugs */}
      <ProjectCollection key={page.slug} data={{ ...projectOverviewData.projects, items }} />
    </main>
  );
}
