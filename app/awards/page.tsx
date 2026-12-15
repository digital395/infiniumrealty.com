import type { Metadata } from 'next';
// import PageBanner from '@/components/common/PageBanner';
import StorySection from '@/components/commons/StorySection';
import EnquirySection from '@/components/commons/EnquirySection';
import LeadForm from '@/components/commons/LeadForm';
import AwardsList from '@/components/section/awards/AwardsList';
import { awardsContent as c } from '@/data/awards';
// import PageHero from '@/components/common/inner-hero/main';
import Hero from '@/components/common/innerhero';
import ContactSection from '@/components/common/cta';
import { InfiniHomeData } from '@/data/infinihome';

// export const metadata: Metadata = {
//   title: "Awards | Infinium Realty",
//   description:
//     "Milestones and awards that highlight Infinium's pursuit of innovation in design and timely project delivery.",
//   openGraph: { images: c.hero.src ? [c.hero.src] : [] },
// };

export default function AwardsPage() {
  const { contact} = InfiniHomeData;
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
