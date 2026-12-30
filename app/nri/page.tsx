import type { Metadata } from 'next';
import Hero from '@/components/common/InnerHero/hero';
import ContactSection from '@/components/common/cta';
import NriFaq from '@/components/section/nri/faq';
import NriIntro from '@/components/section/nri/intro';
import NriWhy from '@/components/section/nri/why';
import { nriData } from '@/data/nri';
import { buildMetadata } from '@/lib/seo';
import JsonLd from '@/components/JsonLd';

export const metadata = buildMetadata(nriData.seo);

export default function NriPage() {
  const { hero, intro, why, faq, contact } = nriData;

  return (
    <main>
      <JsonLd data={nriData.schema} />
      <Hero {...hero} />
      <NriIntro data={intro} />
      <NriWhy data={why} />
      <NriFaq data={faq} />
      <ContactSection data={contact} />
    </main>
  );
}
