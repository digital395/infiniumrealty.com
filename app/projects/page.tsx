import ContactSection from '@/components/common/cta';
// import PageHero from '@/components/common/inner-hero/main';
import ProjectCollection from '@/components/section/project/main/overview/projectcollection';
import { projectOverviewData } from '@/data/project-overview';
import Hero from '@/components/common/InnerHero/hero';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Residential Projects in Coimbatore | Infinium Realty',
  description:'Browse Infinium\'s ongoing and completed apartments & villas in Coimbatore: Altitude, Harmony, Lotus Meadows, Central 16, Crimson Crest and Sky 9.',
};

export default function ProjectsPage() {
  const { hero, projects, contact } = projectOverviewData;

  return (
    <main className="pt-15">
      <Hero {...hero} />
      {/* <PageHero data={projectOverviewData.hero} /> */}
      <ProjectCollection data={projects} />
      <ContactSection data={contact} />
    </main>
  );
}
