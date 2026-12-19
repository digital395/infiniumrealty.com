import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import ProjectBanner from '@/components/section/project/details/hero';
import ProjectOverview from '@/components/section/project/details/overview';
import ProjectHomes from '@/components/section/project/details/config';
import ProjectAmenities from '@/components/section/project/details/amenities';
import ProjectNeighbourhood from '@/components/section/project/details/location';
import ProjectSpecifications from '@/components/section/project/details/specification';
import ProjectFloorPlans from '@/components/section/project/details/foorplan';
import ProjectGallery from '@/components/section/project/details/gallery';
import ContactSection from '@/components/common/cta';

import {
  getProjectBySlug,
  projects,
  contact,
} from '@/data/project';

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { slug } = await params;

  const project = getProjectBySlug(slug);

  if (!project) {
    return {};
  }

  return {
    title: project.seo.title,
    description: project.seo.description,
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;

  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="pt-15">
      {/* Hero */}
      {project.hero && (
        <ProjectBanner project={project} />
      )}

      {/* Overview */}
      {project.overview && (
        <ProjectOverview {...project.overview} />
      )}

      {/* Homes */}
      {project.homes && (
        <ProjectHomes {...project.homes} />
      )}

      {/* Amenities */}
      {project.amenities && (
        <ProjectAmenities {...project.amenities} />
      )}

      {/* Floor Plans */}
      {project.floorPlans && (
        <ProjectFloorPlans {...project.floorPlans} />
      )}

      {/* Gallery */}
      {project.gallery && (
        <ProjectGallery {...project.gallery} />
      )}

      {/* Specifications */}
      {project.specifications && (
        <ProjectSpecifications
          {...project.specifications}
        />
      )}

      {/* Neighbourhood */}
      {project.neighbourhood && (
        <ProjectNeighbourhood
          {...project.neighbourhood}
        />
      )}

      {/* Contact */}
      <ContactSection data={contact} />
    </main>
  );
}
