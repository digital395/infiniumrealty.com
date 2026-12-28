import ContactSection from '@/components/common/cta';
import Hero from '@/components/common/InnerHero/hero';
import ProjectCollection from '@/components/section/project/main/overview/projectcollection';
import { projectOverviewData } from '@/data/project-overview';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata(projectOverviewData.seo);

export default function ProjectsPage() {
  const { hero, projects, contact } = projectOverviewData;

  return (
    <main>
      <Hero {...hero} />
      <ProjectCollection data={projects} />
      <ContactSection data={contact} />
    </main>
  );
}