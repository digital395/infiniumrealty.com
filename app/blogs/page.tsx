// import type { Metadata } from "next";
import EnquirySection from '@/components/commons/EnquirySection';
import LeadForm from '@/components/commons/LeadForm';
import BlogsSection from '@/components/section/blogs/BlogsSection';
import { blogCategories, blogsPageContent as c, getBlogCards } from '@/data/blogs';
// import PageHero from '@/components/common/inner-hero/main';
import Hero from '@/components/common/InnerHero/hero';
import ContactSection from '@/components/common/cta';
import { InfiniHomeData } from '@/data/infinihome';
import { buildMetadata } from '@/lib/seo';
import JsonLd from '@/components/JsonLd';

export const metadata = buildMetadata(c.seo);


export default function BlogsPage() {
  const { contact } = InfiniHomeData;
  const cards = getBlogCards();

  return (
    <main className="overflow-x-hidden">
      <JsonLd data={c.schema} />
      <Hero {...c.hero} />

      <BlogsSection
        label={c.intro.label}
        heading={c.intro.heading}
        cards={cards}
        categories={blogCategories}
        copy={c.toolbar}
      />
      <ContactSection data={contact} />
    </main>
  );
}
