import type { Metadata } from 'next';
import Hero from '@/components/common/InnerHero/hero';
import OurStory from '@/components/common/InnerAbout/main';
import AwardsShowcase from '@/components/section/awards/details';
import ContactSection from '@/components/common/cta';
import { awardsContent } from '@/data/awards';

const { seo } = awardsContent;

export const metadata: Metadata = {
  title: { absolute: seo.title }, // stops the layout adding the brand name twice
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
    site: seo.twitterHandle,
    creator: seo.twitterHandle,
    title: seo.title,
    description: seo.description,
    images: [{ url: seo.image.url, alt: seo.image.alt }],
  },
};

export default function AwardsPage() {
  const { hero, ourStory, showcase, awards, contact } = awardsContent;

  return (
    <main className="overflow-x-hidden">
      <Hero {...hero} />
      <OurStory data={ourStory} />
      <AwardsShowcase data={showcase} awards={awards} />
      <ContactSection data={contact} />
    </main>
  );
}