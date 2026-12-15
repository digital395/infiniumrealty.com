import type { Metadata } from 'next';
import PageBanner from '@/components/commons/PageBanner';
import EnquirySection from '@/components/commons/EnquirySection';
import LeadForm from '@/components/commons/LeadForm';
import ContactIntro from '@/components/section/contact/ContactIntro';
import ContactMethods from '@/components/section/contact/ContactMethod';
import OfficeMap from '@/components/section/contact/OfficeMap';
import ContactFaq from '@/components/section/contact/ContactFaq';
import { contactContent } from '@/data/contact';
import { enquiryContent, footerContent } from '@/components/commons/site';
// import PageHero from '@/components/common/inner-hero/main';
import Hero from '@/components/common/innerhero';
import ContactSection from '@/components/common/cta';
import { InfiniHomeData } from '@/data/infinihome';

// export const metadata: Metadata = {
//   title: contactContent.seo.title,
//   description: contactContent.seo.description,
// };

// Helps Google show your address and phone in search results
// const businessJsonLd = {
//   "@context": "https://schema.org",
//   "@type": "RealEstateAgent",
//   name: "Infinium Realty",
//   url: "https://infiniumrealty.com",
//   telephone: footerContent.getInTouch.phones[0],
//   email: enquiryContent.email,
//   address: {
//     "@type": "PostalAddress",
//     streetAddress: "No. 1733/1, 2nd Floor, Trichy Rd, Olympus, Ramanathapuram",
//     addressLocality: "Coimbatore",
//     addressRegion: "Tamil Nadu",
//     postalCode: "641045",
//     addressCountry: "IN",
//   },
// };

export default function ContactUsPage() {
  const { title, hero, breadcrumbs, enquiry } = contactContent;
  const { contact} = InfiniHomeData;

  return (
    <main>
      {/* <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(businessJsonLd).replace(/</g, "\\u003c") }}
      /> */}
      <Hero {...hero} />
      {/* <PageHero data={contactContent.hero} /> */}
      <ContactIntro />
      <ContactMethods />
      <ContactSection data={contact}  />
      <OfficeMap />
      <ContactFaq />
    </main>
  );
}
