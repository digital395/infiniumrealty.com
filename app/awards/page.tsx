import type { Metadata } from 'next';
import Hero from '@/components/common/InnerHero/hero';
import OurStory from '@/components/common/InnerAbout/main';
import AwardsShowcase from '@/components/section/awards/details';
import ContactSection from '@/components/common/cta';
import { awardsContent } from '@/data/awards';
import { buildMetadata } from '@/lib/seo';
import JsonLd from '@/components/JsonLd';

export const metadata = buildMetadata(awardsContent.seo);


export default function AwardsPage() {
  const { hero, ourStory, showcase, awards, contact } = awardsContent;

  return (
    
    <main className="overflow-x-hidden">
      <JsonLd data={awardsContent.schema} />
      <Hero {...hero} />
      <OurStory data={ourStory} />
      <AwardsShowcase data={showcase} awards={awards} />
      <ContactSection data={contact} />
    </main>
  );
}