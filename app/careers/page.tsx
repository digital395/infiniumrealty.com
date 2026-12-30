import type { Metadata } from 'next';
import PageIntro from '@/components/commons/PageIntro';
import EnquirySection from '@/components/commons/EnquirySection';
import LeadForm from '@/components/commons/LeadForm';
import JobsSection from '@/components/section/careers/JobsSection';
import FeaturedOpportunities from '@/components/section/careers/FeaturedOpportunities';
import GrowWithUs from '@/components/section/careers/GrowWithUs';
import { careersContent as c } from '@/data/careers';
import { getJobs } from '@/lib/jobs';
// import PageHero from '@/components/common/inner-hero/main';
import Hero from '@/components/common/InnerHero/hero';
import { buildMetadata } from '@/lib/seo';
import JsonLd from '@/components/JsonLd';
// Re-fetch jobs at most every 30 minutes, so visitors never trigger a lookup
// export const revalidate = 1800;

export const metadata = buildMetadata(c.seo);

export default async function CareersPage() {
  const jobs = await getJobs();

  return (
    
    <main className="overflow-x-hidden">
      <JsonLd data={c.schema} />
      <Hero {...c.hero} />
      <PageIntro {...c.intro} />
      <JobsSection {...c.jobs} jobs={jobs} />
      <FeaturedOpportunities {...c.featured} />
      <GrowWithUs {...c.grow} />
      <EnquirySection form={<LeadForm source="careers-page" />} />
    </main>
  );
}
