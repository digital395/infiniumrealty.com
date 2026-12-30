import dynamic from 'next/dynamic';
import Hero from '@/components/section/home/hero/main';
import JsonLd from '@/components/JsonLd';
import { HomeData } from '@/data/home';
import { buildMetadata } from '@/lib/seo';

const CoreTransition = dynamic(
  () => import('@/components/section/home/coretransition')
);
const ProjectOverview = dynamic(
  () => import('@/components/section/home/project')
);
const Milestone = dynamic(
  () => import('@/components/section/home/milestone')
);
const VideoSection = dynamic(
  () => import('@/components/section/home/video')
);
const GroupOfCompanies = dynamic(
  () => import('@/components/section/home/company')
);
const TestimonialOverview = dynamic(
  () => import('@/components/section/home/testimonial')
);
const BlogOverview = dynamic(
  () => import('@/components/section/home/blog')
);
const FAQ = dynamic(() => import('@/components/section/home/faq'));
const CTA = dynamic(() => import('@/components/common/cta'));
const FloatingButtons = dynamic(
  () => import('@/components/common/floating')
);
const PromoOverlay = dynamic(
  () => import('@/components/common/promo')
);

export const metadata = buildMetadata(HomeData.seo);

export default function Home() {
  const {
    hero,
    heroLabels,
    about,
    core,
    projects,
    milestone,
    contact,
    testimonial,
  } = HomeData;

  return (
    <main>
      <JsonLd data={HomeData.schema} />

      <Hero slides={[...hero]} labels={heroLabels} />
      <CoreTransition about={about} core={core} />
      <ProjectOverview data={projects} />
      <FloatingButtons />
      <Milestone data={milestone} />
      <VideoSection />
      <GroupOfCompanies />
      <TestimonialOverview data={testimonial} />
      <BlogOverview />
      <FAQ />
      <CTA data={contact} />
      <PromoOverlay />
    </main>
  );
}