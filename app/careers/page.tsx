import type { Metadata } from 'next';
import PageBanner from '@/components/commons/PageBanner';
import PageIntro from '@/components/commons/PageIntro';
import EnquirySection from '@/components/commons/EnquirySection';
import LeadForm from '@/components/commons/LeadForm';
import JobsSection from '@/components/section/careers/JobsSection';
import FeaturedOpportunities from '@/components/section/careers/FeaturedOpportunities';
import GrowWithUs from '@/components/section/careers/GrowWithUs';
import { careersContent as c } from '@/data/careers';
import { getJobs } from '@/lib/jobs';
// import PageHero from '@/components/common/inner-hero/main';
import Hero from '@/components/common/innerhero';

// Re-fetch jobs at most every 30 minutes, so visitors never trigger a lookup
// export const revalidate = 1800;

// export const metadata: Metadata = {
//   title: "Careers | Infinium Developers, Coimbatore",
//   description: "Explore current openings and grow your career with Infinium, a real estate company in Coimbatore.",
//   openGraph: { images: c.hero.src ? [c.hero.src] : [] },
// };

export default async function CareersPage() {
  const jobs = await getJobs();

  return (
    <main className="overflow-x-hidden">
      <Hero {...c.hero} />
      <PageIntro {...c.intro} />
      <JobsSection {...c.jobs} jobs={jobs} />
      <FeaturedOpportunities {...c.featured} />
      <GrowWithUs {...c.grow} />
      <EnquirySection form={<LeadForm source="careers-page" />} />
    </main>
  );
}
