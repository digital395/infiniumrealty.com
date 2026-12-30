import type { Metadata } from 'next';
import Hero from '@/components/common/InnerHero/hero';
import ContactSection from '@/components/common/cta';
import ContactIntro from '@/components/section/contact/ContactIntro';
import ContactMethods from '@/components/section/contact/ContactMethod';
import OfficeMap from '@/components/section/contact/OfficeMap';
import { contactContent } from '@/data/contact';
import { buildMetadata } from '@/lib/seo';
import JsonLd from '@/components/JsonLd';

export const metadata = buildMetadata(contactContent.seo);

export default function ContactUsPage() {
  const { hero, intro, methods, office, contact } = contactContent;
  return (
    <main>
      <JsonLd data={contactContent.schema} />
      <Hero {...hero} />
      <ContactIntro data={intro} />
      <ContactMethods items={methods.items} />
      <ContactSection data={contact} />
      <OfficeMap data={office} />
    </main>
  );
}
