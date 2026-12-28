import type { Metadata } from 'next';
import Hero from '@/components/common/InnerHero/hero';
import OurStory from '@/components/common/InnerAbout/main';
import LivingApproach from '@/components/section/about/about/about';
import OurVision from '@/components/section/about/vision';
import ContactSection from '@/components/common/cta';
import { AboutData } from '@/data/about';

const { seo } = AboutData;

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

export default function AboutUs() {
  const { hero, ourStory, philosophy, contact } = AboutData;

  return (
    <main>
      <Hero {...hero} />
      <OurStory data={ourStory} />
      <LivingApproach tabs={philosophy} />
      <OurVision />
      <ContactSection data={contact} />
    </main>
  );
}
