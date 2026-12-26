import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import CTA from '@/components/common/cta';
import Amenities from '@/components/section/project/details/amenities';
import Configurations from '@/components/section/project/details/configurations';
import FloorPlans from '@/components/section/project/details/floor-plans';
import Gallery from '@/components/section/project/details/gallery';
import Hero from '@/components/section/project/details/hero';
import Location from '@/components/section/project/details/location';
import Overview from '@/components/section/project/details/overview';
import Specifications from '@/components/section/project/details/specifications';
import { contact, getProjectBySlug, projects } from '@/data/project';

const DEFAULT_SEO_IMAGE = '/images/og-default.webp';

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) return {};

  const { title, description, image = DEFAULT_SEO_IMAGE } = project.seo;
  const url = `/projects/${slug}`;
  const images = [{ url: image, alt: title }];

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      images,
      siteName: 'Infinium Realty',
      locale: 'en_IN',
      type: 'website',
    },
    twitter: { card: 'summary_large_image', title, description, images },
  };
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
    <div className="pt-15">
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
