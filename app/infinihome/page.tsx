import type { Metadata } from 'next';
import Hero from '@/components/common/InnerHero/hero';
import About from '@/components/section/infinihomes/about';
import VideoSection from '@/components/section/home/video';
import ContactSection from '@/components/common/cta';
import { InfiniHomeData } from '@/data/infinihome';

const { seo } = InfiniHomeData;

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

export default function AboutUs() {
  const { hero, about, contact } = InfiniHomeData;

  return (
    <main>
      <Hero {...hero} />
      <About data={about} />
      <VideoSection />
      <ContactSection data={contact} />
    </main>
  );
}