import ContactSection from '@/components/common/cta';
import About from '@/components/section/infinihomes/about';
import { InfiniHomeData } from '@/data/infinihome';
// import PageHero from '@/components/common/inner-hero/main';
import Hero from '@/components/common/InnerHero/hero';
import VideoSection from '@/components/section/home/video';
import InfiniteCarousel from '@/components/section/infinihomes/infinite';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Infinihome | Thoughtfully Designed Homes by Infinium",
  description: "Discover the Infinihome philosophy: homes designed with precision, purpose and possibility for every stage of life, crafted by Infinium Developers, Coimbatore.",
};

export default function AboutUs() {
  const { hero, contact, about } = InfiniHomeData;

  return (
    <main className="pt-15">
      <Hero {...hero} />
      {/* <PageHero data={InfiniHomeData.hero} /> */}
      <About data={about} />
      <VideoSection />
      {/* <InfiniteCarousel /> */}
      <ContactSection data={contact} />
    </main>
  );
}
