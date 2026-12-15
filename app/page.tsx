import ContactSection from '@/components/common/cta';
import FloatingContactButtons from '@/components/commons/floating';
import BlogSection from '@/components/section/home/blog';
// import Hero from '@/components/section/home/hero';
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
      <HeroCoreTransition>
        <ProjectsSection />
      </HeroCoreTransition>
      <FloatingContactButtons />
      <AboutInfinium />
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
