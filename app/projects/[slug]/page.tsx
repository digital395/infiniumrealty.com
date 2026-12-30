import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import JsonLd from '@/components/JsonLd';
import CTA from '@/components/common/cta';
import Amenities from '@/components/section/project/details/amenities';
import Configurations from '@/components/section/project/details/configurations';
import FloorPlans from '@/components/section/project/details/floor-plans';
import Gallery from '@/components/section/project/details/gallery';
import Hero from '@/components/section/project/details/hero';
import Location from '@/components/section/project/details/location';
import Overview from '@/components/section/project/details/overview';
import Specifications from '@/components/section/project/details/specifications';
import { contact, getProjectBySlug, getProjectSeo, projects } from '@/data/project';
import { buildMetadata } from '@/lib/seo';

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  return project ? buildMetadata(getProjectSeo(project)) : {};
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) notFound();

  const {
    hero,
    overview,
    configurations,
    amenities,
    floorPlans,
    gallery,
    specifications,
    location,
  } = project;

  return (
    <div>
      <JsonLd data={project.schema} />
      {hero && <Hero project={project} />}
      {overview && <Overview {...overview} />}
      {configurations && <Configurations {...configurations} />}
      {amenities && <Amenities {...amenities} />}
      {floorPlans && <FloorPlans {...floorPlans} />}
      {gallery && <Gallery {...gallery} />}
      {specifications && <Specifications {...specifications} />}
      {location && <Location {...location} />}
      <CTA data={contact} />
    </div>
  );
}
