import Hero from '@/components/common/InnerHero/hero';
import OurVision from '@/components/section/about/vision';
import ContactSection from '@/components/common/cta';
import OurStory from '@/components/section/about/about/story';
import LivingApproach from '@/components/section/about/about/about';
import { AboutData } from '@/data/about';

export default function AboutUs() {
  const { hero, contact } = AboutData;

  return (
    <main className="pt-15">
      <Hero {...hero} />

      <OurStory />
      <LivingApproach />
      <OurVision />

      <ContactSection data={contact} />
    </main>
  );
}
