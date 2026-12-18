import dynamic from 'next/dynamic';
import Hero from '@/components/section/home/hero/main';
import CoreTransition from '@/components/section/home/coretransition';
import { HomeData } from '@/data/home';

// Below-the-fold sections: split into their own chunks (still server-rendered, no layout shift)
const ProjectOverview = dynamic(() => import('@/components/section/home/project'));
const Milestone = dynamic(() => import('@/components/section/home/milestone'));
const VideoSection = dynamic(() => import('@/components/section/home/video'));
const GroupOfCompanies = dynamic(() => import('@/components/section/home/company'));
const TestimonialOverview = dynamic(() => import('@/components/section/home/testimonial'));
const BlogOverview = dynamic(() => import('@/components/section/home/blog'));
const FAQ = dynamic(() => import('@/components/section/home/faq'));
const CTA = dynamic(() => import('@/components/common/cta'));
const FloatingButtons = dynamic(() => import('@/components/common/floating'));
const PromoOverlay = dynamic(() => import('@/components/common/promo'));

export default function Home() {
  const { hero, milestone, contact, testimonial } = HomeData;

  return (
    <main className="mt-10">
      <Hero slides={[...hero]} />
      <CoreTransition />
      <ProjectOverview />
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
