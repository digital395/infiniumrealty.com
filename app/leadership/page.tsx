import type { Metadata } from 'next';
import Hero from '@/components/common/InnerHero/hero';
import TeamSection from '@/components/section/leadership/TeamSection';
import CareersBar from '@/components/section/leadership/CareersBar';
import OurVision from '@/components/section/about/vision';
import ContactSection from '@/components/common/cta';
import { leadershipContent } from '@/data/leadership';
import { buildMetadata } from '@/lib/seo';
import JsonLd from '@/components/JsonLd';

export const metadata = buildMetadata(leadershipContent.seo);

export default function LeadershipPage() {
  const { hero, team, careers, contact } = leadershipContent;

  return (
    <main className="overflow-x-hidden">
      <JsonLd data={leadershipContent.schema} />
      <Hero {...hero} />
      <TeamSection {...team} />
      <CareersBar {...careers} />
      <OurVision />
      <ContactSection data={contact} />
    </main>
  );
}
