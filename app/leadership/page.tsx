import type { Metadata } from 'next';
// import EnquirySection from '@/components/commons/EnquirySection';
// import LeadForm from '@/components/commons/LeadForm';
import TeamSection from '@/components/section/leadership/TeamSection';
import CareersBar from '@/components/section/leadership/CareersBar';
// import VisionSection from '@/components/section/leadership/VisionSection';
import { leadershipContent as c } from '@/data/leadership';
// import PageHero from '@/components/common/inner-hero/main';
import Hero from '@/components/common/InnerHero/hero';
import { InfiniHomeData } from '@/data/infinihome';
import ContactSection from '@/components/common/cta';
import OurVision from '@/components/section/about/vision';

export const metadata: Metadata = {
  title: "Leadership Team | Infinium Realty, Coimbatore",
  description: "Meet the leadership behind Infinium: MD D. Senthil Kumar, Directors P. K. Karthikeyan and P. G. Nagadevi, and Vice President Adharsh Gukan.",
};

export default function LeadershipPage() {
  const { contact } = InfiniHomeData;
  return (
    <main className="overflow-x-hidden">
      <Hero {...c.hero} />
      <TeamSection {...c.team} />
      <CareersBar {...c.careers} />
      <OurVision />
      {/* <VisionSection {...c.vision} /> */}
      <ContactSection data={contact} />
    </main>
  );
}
