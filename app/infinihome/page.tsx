import type { Metadata } from 'next';
import Hero from '@/components/common/InnerHero/hero';
import About from '@/components/section/infinihomes/about';
import VideoSection from '@/components/section/home/video';
import ContactSection from '@/components/common/cta';
import { InfiniHomeData } from '@/data/infinihome';
import { buildMetadata } from '@/lib/seo';
import JsonLd from '@/components/JsonLd'; 

export const metadata = buildMetadata(InfiniHomeData.seo);


export default function AboutUs() {
  const { hero, about, contact } = InfiniHomeData;

  return (
    <main>
      <JsonLd data={InfiniHomeData.schema} />
      <Hero {...hero} />
      <About data={about} />
      <VideoSection />
      <ContactSection data={contact} />
    </main>
  );
}