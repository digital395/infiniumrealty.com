import type { Metadata } from 'next';
import Hero from '@/components/common/InnerHero/hero';
import OurStory from '@/components/common/InnerAbout/main';
import TestimonialOverview from '@/components/section/home/testimonial';
import TestimonialsSection from '@/components/section/testimonials/TestimonialsSection';
import ContactSection from '@/components/common/cta';
import { pageContent } from '@/data/testimonials';

const { seo } = pageContent;

export const metadata: Metadata = {
  title: { absolute: seo.title },
  description: seo.description,
  alternates: { canonical: seo.url },
  openGraph: {
    type: 'website',
    locale: seo.locale,
    siteName: seo.siteName,
    url: seo.url,
    title: seo.title,
    description: seo.description,
    images: [{ ...seo.image }],
  },
  twitter: {
    card: 'summary_large_image',
    site: seo.twitterHandle || undefined,
    creator: seo.twitterHandle || undefined,
    title: seo.title,
    description: seo.description,
    images: [{ ...seo.image }],
  },
};

export default function TestimonialsPage() {
  const { hero, ourStory, testimonial, testimonials, contact } = pageContent;

  return (
    <main className="overflow-x-hidden">
      <Hero {...hero} />
      <OurStory data={ourStory} />
      <TestimonialOverview data={testimonial} />
      <TestimonialsSection {...testimonials} />
      <ContactSection data={contact} />
    </main>
  );
}