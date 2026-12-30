import type { Metadata } from 'next';
import Hero from '@/components/common/InnerHero/hero';
import OurStory from '@/components/common/InnerAbout/main';
import TestimonialOverview from '@/components/section/home/testimonial';
import TestimonialsSection from '@/components/section/testimonials/TestimonialsSection';
import ContactSection from '@/components/common/cta';
import { pageContent } from '@/data/testimonials';
import { buildMetadata } from '@/lib/seo';
import JsonLd from '@/components/JsonLd';

export const metadata = buildMetadata(pageContent.seo);


export default function TestimonialsPage() {
  const { hero, ourStory, testimonial, testimonials, contact,schema } = pageContent;

  return (
    <main className="overflow-x-hidden">
            <JsonLd data={schema} />

      <Hero {...hero} />
      <OurStory data={ourStory} />
      <TestimonialOverview data={testimonial} />
      <TestimonialsSection {...testimonials} />
      <ContactSection data={contact} />
    </main>
  );
}