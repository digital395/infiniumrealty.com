import type { Metadata } from 'next';
import StorySection from '@/components/commons/StorySection';
import EnquirySection from '@/components/commons/EnquirySection';
import LeadForm from '@/components/commons/LeadForm';
import AwardsList from '@/components/section/awards/AwardsList';
import { awardsContent as c } from '@/data/awards';
// import PageHero from '@/components/common/inner-hero/main';
import Hero from '@/components/common/InnerHero/hero';
import ContactSection from '@/components/common/cta';
import { InfiniHomeData } from '@/data/infinihome';

export const metadata: Metadata = {
  title: "Awards & Recognition | Infinium Realty Coimbatore",
  description:
    "Infinium Realty's recognitions: Luxury Project of the Year 2025, Real Estate Developer of the Year 2025, Top 10 Residential Projects and Great Place to Work.",
};

export default function AwardsPage() {
  const { contact } = InfiniHomeData;
  return (
    <main className="overflow-x-hidden">
      <Hero {...c.hero} />

      {/* <PageHero data={c.hero} /> */}
      <StorySection {...c.story} />
      <AwardsList awards={c.awards} />
      <ContactSection data={contact} />
    </main>
  );
}
