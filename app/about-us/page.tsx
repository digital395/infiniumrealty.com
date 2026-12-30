import type { Metadata } from 'next';
import Hero from '@/components/common/InnerHero/hero';
import OurStory from '@/components/common/InnerAbout/main';
import LivingApproach from '@/components/section/about/about/about';
import OurVision from '@/components/section/about/vision';
import ContactSection from '@/components/common/cta';
import { AboutData } from '@/data/about';
import { buildMetadata } from '@/lib/seo';
import JsonLd from '@/components/JsonLd';

export const metadata = buildMetadata(AboutData.seo);


export default function AboutUs() {
  const { hero, ourStory, philosophy, contact } = AboutData;

  return (
    <main>
      <JsonLd data={AboutData.schema} />
      <Hero {...hero} />
      <OurStory data={ourStory} />
      <LivingApproach tabs={philosophy} />
      <OurVision />
      <ContactSection data={contact} />
    </main>
  );
}
