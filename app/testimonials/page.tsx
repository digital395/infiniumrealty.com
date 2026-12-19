import type { Metadata } from 'next';
import StorySection from '@/components/commons/StorySection';
import MasonryGallery from '@/components/section/testimonials/MasonryGallery';
import TestimonialsSection from '@/components/section/testimonials/TestimonialsSection';
import EnquirySection from '@/components/commons/EnquirySection';
import { pageContent as c } from '@/data/testimonials';
// import PageHero from '@/components/common/inner-hero/main';
import Hero from '@/components/common/InnerHero/hero';
import ContactSection from '@/components/common/cta';
import { InfiniHomeData } from '@/data/infinihome';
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
      <StorySection {...c.story} />
      <MasonryGallery
        title={c.gallery.title}
        description={c.gallery.description}
        images={c.gallery.images}
      />
      <TestimonialsSection {...c.testimonials} />
      {/* <EnquirySection {...c.enquiry} form={<YourExistingEnquiryForm />} /> */}
      <ContactSection data={contact} />
    </main>
  );
}
