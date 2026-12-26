import type { Metadata } from 'next';
// import AwardsList from '@/components/section/awards/AwardsList';
import Hero from '@/components/common/InnerHero/hero';
import ContactSection from '@/components/common/cta';
import OurStory from '@/components/section/about/about/story';
import { awardsContent as c } from '@/data/awards';
import { InfiniHomeData } from '@/data/infinihome';
import AwardsShowcase from '@/components/section/awards/details';

export const metadata: Metadata = {
  title: 'Awards & Recognition | Infinium Realty Coimbatore',
  description:
    "Infinium Realty's recognitions: Luxury Project of the Year 2025, Real Estate Developer of the Year 2025, Top 10 Residential Projects and Great Place to Work.",
};

export default function AwardsPage() {
  return (
    <main className="overflow-x-hidden">
      <Hero {...c.hero} />
      <OurStory data={c.ourStory} />
      <AwardsShowcase /> 
      {/* <AwardsList awards={c.awards} /> */}
      <ContactSection data={InfiniHomeData.contact} />
    </main>
  );
}