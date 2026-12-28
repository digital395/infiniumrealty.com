import type { Metadata } from 'next';
import Hero from '@/components/common/InnerHero/hero';
import ContactSection from '@/components/common/cta';
import ContactIntro from '@/components/section/contact/ContactIntro';
import ContactMethods from '@/components/section/contact/ContactMethod';
import OfficeMap from '@/components/section/contact/OfficeMap';
import { contactContent } from '@/data/contact';

const { seo } = contactContent;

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

export default function ContactUsPage() {
const { hero, intro, methods, office,contact } = contactContent;
  return (
    <main>
      <Hero {...hero} />
      <ContactIntro data={intro} />
<ContactMethods items={methods.items} />
      <ContactSection data={contact} />
<OfficeMap data={office} />
    </main>
  );
}