import type { Metadata } from 'next';
import Hero from '@/components/common/InnerHero/hero';
import ContactSection from '@/components/common/cta';
import NriFaq from '@/components/section/nri/faq';
import NriIntro from '@/components/section/nri/intro';
import NriWhy from '@/components/section/nri/why';
import { nriData } from '@/data/nri';

const { seo } = nriData;

export const metadata: Metadata = {
  title: { absolute: seo.title },
  description: seo.description,
  alternates: { canonical: seo.url },
  openGraph: {
    type: 'website',
    locale: seo.locale,
    siteName: seo.siteName,
    url: seo.url,
    title: seo.title,
    description: seo.description,
    images: [{ ...seo.image }],
  },
  twitter: {
    card: 'summary_large_image',
    site: seo.twitterHandle || undefined,
    creator: seo.twitterHandle || undefined,
    title: seo.title,
    description: seo.description,
    images: [{ ...seo.image }],
  },
};

export default function NriPage() {
  const { hero, intro, why, faq, contact } = nriData;

  return (
    <main>
      <Hero {...hero} />
      <NriIntro data={intro} />
      <NriWhy data={why} />
      <NriFaq data={faq} />
      <ContactSection data={contact} />
    </main>
  );
}