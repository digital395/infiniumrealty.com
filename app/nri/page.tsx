import type { Metadata } from 'next';

import Hero from '@/components/common/InnerHero/hero';
import ContactSection from '@/components/common/cta';
import NriFaq from '@/components/section/nri/faq';
import NriIntro from '@/components/section/nri/intro';
import NriWhy from '@/components/section/nri/why';
import { nriData } from '@/data/nri';

export const metadata: Metadata = {
  title: 'NRI Property in Coimbatore | Flats & Villas for NRIs',
  description:
    'NRI desk for buying flats & villas in Coimbatore: transparent pricing, remote-friendly booking, paperwork guidance and regular construction updates.',
};

export default function NriPage() {
  const { hero, intro, why, contact, faq } = nriData;

  return (
    <main className="pt-15">
      <Hero {...hero} />
      <NriIntro data={intro} />
      <NriWhy data={why} />
      <NriFaq data={faq}/>
      <ContactSection data={contact} />
    </main>
  );
}