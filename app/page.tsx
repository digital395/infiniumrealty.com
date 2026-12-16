import ContactSection from '@/components/common/cta';
import FloatingContactButtons from '@/components/commons/floating';
import BlogSection from '@/components/section/home/blog';
import Hero from '@/components/section/home/hero/hero';
import VideoSection from '@/components/section/home/video';
import OriginCollective from '@/components/section/home/testimonial';
import GroupOfCompanies from '@/components/section/home/company';
import StatSection from '@/components/section/home/stat';
import AboutInfinium from '@/components/section/home/about';
import ProjectsSection from '@/components/section/home/project';
// import Core from '@/components/section/home/core';
import { HomeData } from '@/data/home';
import HeroCoreTransition from '@/components/section/home/coretransition';
// import ProjectsReveal from '@/components/section/home/projectreveal';
import FaqSection from '@/components/section/home/faq';
import PromoOverlay from '@/components/common/promo';
import Core from '@/components/section/home/core';
// import Hero from '@/components/common/hero2';

export default function Home() {
  const { contact, testimonial } = HomeData;

  return (
    <>
      {/* <Hero /> */}
      {/* <Hero
        slides={[
          {
            type: 'video',
            src: '/videos/hero.mp4',
          },

          // {
          //   type: 'banner',
          //   desktopSrc: '/banners/banner-01-desktop.webp',
          //   mobileSrc: '/banners/banner-01-mobile.webp',
          //   alt: 'Summer collection',
          // },

          // {
          //   type: 'video',
          //   src: '/videos/hero-02.mp4',
          // },

          // {
          //   type: 'banner',
          //   desktopSrc: '/banners/banner-02-desktop.webp',
          //   mobileSrc: '/banners/banner-02-mobile.webp',
          //   alt: 'New collection',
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
            reraQr: '/images/property/rera-qr.webp',
          },
        ]}
      /> */}
       <Hero
                slides={[
                  {
                    type: 'video',
                    src: '/videos/hero.mp4',
                  },
      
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

      {/* <HeroCoreTransition> */}
      {/* <Core /> */}
      <HeroCoreTransition />
       <ProjectsSection />
      <FloatingContactButtons />
      <StatSection />
      <VideoSection />
      <GroupOfCompanies />
      <OriginCollective data={testimonial} />
      <BlogSection />
      <FaqSection />
      <ContactSection data={contact} />
      <PromoOverlay />
    </>
  );
}
