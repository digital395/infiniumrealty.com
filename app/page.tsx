import CTA from '@/components/common/cta';
import FloatingButtons from '@/components/common/floating';
import BlogOverview from '@/components/section/home/blog';
import Hero from '@/components/section/home/hero/main';
import VideoSection from '@/components/section/home/video';
import TestimonialOverview from '@/components/section/home/testimonial';
import GroupOfCompanies from '@/components/section/home/company';
import Milestone from '@/components/section/home/stat';
import ProjectOverview from '@/components/section/home/project';
import { HomeData } from '@/data/home';
import CoreTransition from '@/components/section/home/coretransition';
import FAQ from '@/components/section/home/faq';
import PromoOverlay from '@/components/common/promo';

export default function Home() {
  const { contact, testimonial } = HomeData;

  return (
    <>
      <main className="mt-10">
        <Hero
          slides={[
            // {
            //   type: 'video',
            //   src: '/videos/hero-video.mp4',
            // },

            {
              type: 'property',

              backgroundImage: '/images/home/hero/bg.webp',

              mobileBackgroundImage: '/images/home/hero/phone-bg.webp',

              buildingImage: '/images/home/hero/altitude.webp',

              eyebrow: "THE SKY ISN'T THE LIMIT",

              title: "T'S THE SETTING",

              configuration: 'PREMIUM',

              bhk: '2, 3, 3.5 & 4 BHK',

              apartmentType: 'APARTMENTS',

              location: 'GANAPATHY',

              rera: 'TN/11/Building/0366/2024',

              reraUrl: 'www.rera.tn.gov.in',

              reraQr: '/images/home/hero/reraqr/altitude.webp',
            },

            {
              type: 'property',

              backgroundImage: '/images/home/hero/bg.webp',

              mobileBackgroundImage: '/images/home/hero/phone-bg.webp',

              buildingImage: '/images/home/hero/central16.webp',

              eyebrow: 'A RARER KIND OF ADDRESS.',

              title: 'A MORE PERSONAL KIND OF LIVING.',

              configuration: 'EXCLUSIVE',

              bhk: '4 BHK',

              apartmentType: 'MEDITERRANEAN-INSPIRED VILLAS',

              location: 'RAMANATHAPURAM | COIMBATORE',

              rera: 'TN/11/building/00261/2023',

              reraUrl: 'https://www.rera.tn.gov.in/',

              reraQr: '/images/home/hero/reraqr/central16.webp',
            },

            {
              type: 'property',

              backgroundImage: '/images/home/hero/bg.webp',

              mobileBackgroundImage: '/images/home/hero/phone-bg.webp',

              buildingImage: '/images/home/hero/lotusmeadows.webp',

              eyebrow: 'MORE ROOM TO GROW.',

              title: 'MORE REASONS TO BELONG.',

              configuration: '',

              bhk: '3 & 4 BHK',

              apartmentType: 'LIFESTYLE VILLAS',

              location: 'SARAVANAMPATTI | COIMBATORE',

              rera: 'TN/11/Building/0241/2025',

              reraUrl: 'https://www.rera.tn.gov.in/',

              reraQr: '/images/home/hero/reraqr/lotusmeadows.webp',
            },

            {
              type: 'property',

              backgroundImage: '/images/home/hero/bg.webp',

              mobileBackgroundImage: '/images/home/hero/phone-bg.webp',

              buildingImage: '/images/home/hero/harmony.webp',

              eyebrow: 'TWO WAYS TO LIVE.',

              title: 'ONE BEAUTIFULLY BALANCED ADDRESS.',

              configuration: 'PREMIUM',

              bhk: '3 BHK APARTMENTS',

              apartmentType: '3 & 4 BHK VILLAS',

              location: 'OFF AVINASHI ROAD | COIMBATORE',

              rera: 'TNRERA/11/BLG/0373/2026',

              reraUrl: 'https://www.rera.tn.gov.in/',

              reraQr: '/images/home/hero/reraqr/harmony.webp',
            },
          ]}
        />
        <CoreTransition />
        <ProjectOverview />
        <FloatingButtons />
        <Milestone />
        <VideoSection />
        <GroupOfCompanies />
        <TestimonialOverview data={testimonial} />
        <BlogOverview />
        <FAQ />
        <CTA data={contact} />
        <PromoOverlay />
      </main>
    </>
  );
}
