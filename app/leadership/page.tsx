import type { Metadata } from 'next';
import Hero from '@/components/common/InnerHero/hero';
import TeamSection from '@/components/section/leadership/TeamSection';
import CareersBar from '@/components/section/leadership/CareersBar';
import OurVision from '@/components/section/about/vision';
import ContactSection from '@/components/common/cta';
import { leadershipContent } from '@/data/leadership';

const { seo } = leadershipContent;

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

export default function LeadershipPage() {
  const { hero, team, careers, contact } = leadershipContent;

  return (
    <main className="overflow-x-hidden">
      <Hero {...hero} />
      <TeamSection {...team} />
      <CareersBar {...careers} />
      <OurVision />
      <ContactSection data={contact} />
    </main>
  );
}