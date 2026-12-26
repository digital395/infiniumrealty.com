import Hero from '@/components/common/InnerHero/hero';
import OurVision from '@/components/section/about/vision';
import ContactSection from '@/components/common/cta';
import OurStory from '@/components/section/about/about/story';
import LivingApproach from '@/components/section/about/about/about';
import { AboutData } from '@/data/about';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Infinium Realty | Builders in Coimbatore',
  description:
    'Know Infinium Realty, a Coimbatore developer creating vibrant, sustainable homes built on transparency, quality, customer-first service and thoughtful design.',
};

export default function AboutUs() {
  const { hero, ourStory, contact } = AboutData;

  return (
    <main>
      <Hero {...hero} />
      <OurStory data={ourStory} />
      <LivingApproach />
      <OurVision />
      <ContactSection data={contact} />
    </main>
  );
}
