import type { Metadata } from 'next';
// import MasonryGallery from '@/components/section/testimonials/MasonryGallery';
import TestimonialsSection from '@/components/section/testimonials/TestimonialsSection';
import { pageContent as c } from '@/data/testimonials';
import Hero from '@/components/common/InnerHero/hero';
import ContactSection from '@/components/common/cta';
import { InfiniHomeData } from '@/data/infinihome';
import OurStory from '@/components/section/about/about/story';
import TestimonialOverview from '@/components/section/home/testimonial';

export const metadata: Metadata = {
  title: "Customer Reviews & Testimonials | Infinium Realty",
  description: "Hear from Infinium homeowners in Coimbatore: real stories on build quality, transparency and timely delivery, plus video testimonials.",
};

export default function TestimonialsPage() {
  const { contact } = InfiniHomeData;
  return (
    <main className="overflow-x-hidden">
      <Hero {...c.hero} />
      {/* <PageHero data={c.hero} /> */}
      <OurStory data={c.ourStory} />
            <TestimonialOverview data={c.testimonial} />

{/* \      <MasonryGallery
        title={c.gallery.title}
        description={c.gallery.description}
        images={c.gallery.images}
      /> */}
      <TestimonialsSection {...c.testimonials} />
      {/* <EnquirySection {...c.enquiry} form={<YourExistingEnquiryForm />} /> */}
      <ContactSection data={contact} />
    </main>
  );
}
