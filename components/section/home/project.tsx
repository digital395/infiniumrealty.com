'use client';

import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, ArrowUpRight, MapPin } from 'lucide-react';
const loadPopup = () => import('@/components/common/popup');
const EnquiryModal = dynamic(loadPopup, { ssr: false });
import { isLeadValid } from '@/utils/LeadVerification';

const projects = [
  // ───────── ONGOING (6) ─────────
  {
    id: 1,
    category: 'ONGOING PROJECTS',
    name: 'INFINIUM ALTITUDE',
    price: '₹1.07 Cr onwards',
    tagline: 'Rise Above.Live Elevated.',
    description: 'Premium 2, 3, 3.5 & 4 BHK Apartments',
    location: 'Ganapathy – On Sathy Road',
    amenities: '50+ Lifestyle Amenities',
    status: 'ONGOING',
    image: '/images/home/overview/altitude.webp',
    brochure: '/brochure/altitude.pdf',
    link: '/projects/infinium-altitude-apartments',
        salesforceName: 'Infinium Altitude',

  },
  {
    id: 2,
    category: 'ONGOING PROJECTS',
    name: 'INFINIUM LOTUS MEADOWS',
    price: '₹99 Lacs onwards',
        salesforceName: 'Infinium Lotus Meadows - Apartment',

    tagline: 'Life & Serenity in Full Bloom.',
    description: '2 & 3 BHK Apartments',
    location: 'Saravanampatti',
    amenities: '50+ Lifestyle Amenities',
    status: 'ONGOING',
    image: '/images/home/overview/lotusmeadows.webp',
    brochure: '/brochure/lotusmeadows.pdf',
    link: '/projects/infinium-lotus-meadows',
  },
  {
    id: 3,
    category: 'ONGOING PROJECTS',
    name: 'INFINIUM CENTRAL 16',
    price: '₹5.5 Cr onwards',
        salesforceName: 'Infinium Central 16',

    tagline: 'A Privilege Called Home.',
    description: '4 BHK Luxury Villas',
    location: 'Ramanathapuram',
    amenities: null,
    status: 'ONGOING',
    image: '/images/home/overview/central16.webp',
    brochure: '/brochure/central16.pdf',
    link: '/projects/4bhk-villas-for-sale-coimbatore-central-16',
  },
  {
    id: 4,
    category: 'ONGOING PROJECTS',
    name: 'INFINIUM LOTUS MEADOWS VILLAS',
        salesforceName: 'Infinium Lotus Meadows - Villa',

    price: '₹2.59 Cr onwards',
    tagline: 'Life & Serenity in Full Bloom.',
    description: '3 & 4 BHK Villas',
    location: 'Saravanampatti',
    amenities: '50+ Lifestyle Amenities',
    status: 'ONGOING',
    image: '/images/home/overview/lotusmeadowsvilla.webp',
    brochure: '/brochure/lotusmeadows.pdf',
    link: '/projects/infinium-lotus-meadows',
  },
  {
    id: 5,
    category: 'ONGOING PROJECTS',
    name: 'INFINIUM HARMONY VILLAS',
    price: '₹2.40 Cr onwards',
        salesforceName: 'Infinium Harmony Villa',

    tagline: 'Where Life Finds Its Own Rhythm.',
    description: '3 & 4 BHK Villas',
    location: 'Off Avinashi Road, opp. Reeds World School',
    amenities: '50 Lifestyle Amenities',
    status: 'ONGOING',
    image: '/images/home/overview/harmony.webp',
    brochure: '/brochure/harmony.pdf',
    link: '/projects/infinium-harmony',
  },
  {
    id: 6,
    category: 'ONGOING PROJECTS',
    name: 'INFINIUM HARMONY APARTMENTS',
        salesforceName: 'Infinium Harmony Apartment',

    price: '₹1.10 Cr onwards',
    tagline: 'Where Life Finds Its Own Rhythm.',
    description: '3 BHK Apartments',
    location: 'Off Avinashi Road, opp. Reeds World School',
    amenities: '50 Lifestyle Amenities',
    status: 'ONGOING',
    image: '/images/home/overview/humming.webp',
    brochure: '/brochure/harmony.pdf',
    link: '/projects/infinium-harmony',
  },

  // ───────── COMPLETED (2) ─────────
  {
    id: 7,
    category: 'COMPLETED PROJECTS',
    name: 'INFINIUM CRIMSON CREST',
    // price: '₹1.25 Cr onwards',
    tagline: 'A Legacy of Elevated Living.',
    description: '2 & 3 BHK Apartments',
    location: 'Peelamedu, Coimbatore',
        salesforceName: 'Infinium Crimson Crest',

    amenities: '40+ Lifestyle Amenities',
    status: 'COMPLETED',
    image: '/images/home/overview/crimson.webp',
    brochure: '/brochure/crimson.pdf',
    link: '/projects/crimson-crest-2-3bhk-apartments-peelamedu-coimbatore',
  },
  {
    id: 8,
    category: 'COMPLETED PROJECTS',
    name: 'INFINIUM SKY 9',
    // price: '₹1.25 Cr onwards',
    tagline: 'A Higher Way of Living. A Lasting Legacy.',
    description: '2 & 3 BHK Apartments',
    location: 'Goldwins, Coimbatore',
    amenities: '35 Lifestyle Amenities',
    status: 'COMPLETED',
    image: '/images/home/overview/sky9.webp',
    brochure: '/brochure/sky-9.pdf',
    link: '/projects/infinium-sky-9-luxury-2-3bhk-apartments-coimbatore',
  },
];

const categories = ['ALL PROJECTS', 'ONGOING PROJECTS', 'COMPLETED PROJECTS'];

export default function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState('ALL PROJECTS');
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [selectedBrochure, setSelectedBrochure] = useState<string | undefined>();
  const [selectedProjectName, setSelectedProjectName] = useState('');
  const closeEnquiry = () => {
    setEnquiryOpen(false);
  };

 const handleBrochureClick = (project: (typeof projects)[number]) => {
  if (isLeadValid()) {
    window.open(project.brochure, '_blank', 'noopener,noreferrer');
    return;
  }

  setSelectedBrochure(project.brochure);
  setSelectedProjectName(project.salesforceName ?? '');
  setEnquiryOpen(true);
};
  const [activeIndex, setActiveIndex] = useState(0);

  const filteredProjects =
    activeCategory === 'ALL PROJECTS'
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  const currentProject = filteredProjects[activeIndex];

  const previousProject = () => {
    setActiveIndex((prev) => (prev === 0 ? filteredProjects.length - 1 : prev - 1));
  };

  const nextProject = () => {
    setActiveIndex((prev) => (prev === filteredProjects.length - 1 ? 0 : prev + 1));
  };

  // Automatic carousel
  useEffect(() => {
    if (filteredProjects.length <= 1) return;

    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev === filteredProjects.length - 1 ? 0 : prev + 1));
    }, 5000);

    return () => clearInterval(interval);
  }, [filteredProjects.length]);

  const handleCategoryChange = (category: string) => {
    setActiveCategory(category);
    setActiveIndex(0);
  };

  if (!currentProject) return null;

  const progress = ((activeIndex + 1) / filteredProjects.length) * 100;

  return (
    <>
      <section className="w-full overflow-hidden bg-white px-3 py-10 sm:px-5 sm:py-12 lg:px-8 lg:py-16">
        {/* =====================================================
          MAIN CONTAINER
      ====================================================== */}

        <div className="relative mx-auto w-full max-w-375 overflow-hidden rounded-[18px] border border-[#27344b]/15 bg-white shadow-[0_25px_80px_-35px_rgba(39,52,75,0.32)] sm:rounded-[22px] lg:rounded-[28px]">
          {/* =====================================================
            PREMIUM OUTER FRAME
        ====================================================== */}

          <div className="pointer-events-none absolute inset-px rounded-[17px] border border-[#bb8753]/10 sm:rounded-[21px] lg:rounded-[27px]" />

          <div className="relative px-4 py-7 sm:px-7 sm:py-9 lg:px-10 lg:py-12 xl:px-12">
            {/* =====================================================
              HEADER
          ====================================================== */}

            <div className="flex flex-col justify-between gap-6 border-b border-[#27344b]/15 pb-6 sm:gap-8 md:flex-row md:items-end lg:pb-8">
              <div className="max-w-175">
                {/* Eyebrow */}

                <div className="mb-4 flex items-center gap-3">
                  <span className="relative flex items-center">
                    <span className="h-px w-10 bg-[#bb8753]" />
                    <span className="absolute left-0 h-1.25 w-1.25 rounded-full bg-[#bb8753]" />
                  </span>

                  <p className="text-[10px] font-medium tracking-[0.2em] text-[#27344b] uppercase sm:text-xs">
                    Our Projects
                  </p>

                  <span className="h-px w-5 bg-[#27344b]/20" />
                </div>

                {/* Heading */}

                <h2 className="text-[28px] leading-[1.12] tracking-[-0.8px] text-[#27344b] min-[400px]:text-[31px] sm:text-[38px] md:text-[42px] lg:text-[49px]">
                  A Legacy in
                  <br className="hidden sm:block" />
                  <span className="sm:hidden"> </span>
                  <span className="relative inline-block text-[#bb8753]">
                    Every Landmark.
                    <span className="bg-[#bb8753]/50] absolute -bottom-1 left-0 h-px w-[42%]" />
                  </span>
                </h2>
              </div>

              {/* Description */}

              <div className="relative max-w-97.5 pb-1 pl-4">
                <span className="absolute top-0 bottom-0 left-0 w-px bg-[#bb8753]/50" />

                <p className="text-[10px] leading-[1.9] tracking-[0.09em] text-[#27344b]/70 sm:text-xs">
                  EXPLORE A DISTINCT COLLECTION OF PREMIUM APARTMENTS AND VILLAS, CRAFTED FOR
                  ELEVATED LIVING ACROSS COIMBATORE.
                </p>
              </div>
            </div>

            {/* =====================================================
              CATEGORY TABS
          ====================================================== */}

            <div className="scrollbar-hide mt-6 flex w-full justify-start gap-2 overflow-x-auto pb-2 sm:mt-7">
              {categories.map((category) => {
                const isActive = activeCategory === category;

                return (
                  <button
                    key={category}
                    onClick={() => handleCategoryChange(category)}
                    aria-pressed={isActive}
                    className={`group relative min-h-8.5 flex-none overflow-hidden border px-5 py-1.5 text-[9px] font-medium tracking-[0.06em] whitespace-nowrap transition-all duration-300 sm:min-h-10 sm:px-5 lg:text-[16px] ${
                      isActive
                        ? `border-[#27344b] bg-[#27344b] text-white shadow-[0_6px_18px_-12px_rgba(39,52,75,0.7)]`
                        : `border-[#27344b]/15 bg-white text-[#27344b] hover:border-[#bb8753]/60 hover:text-[#bb8753] hover:shadow-[0_6px_18px_-12px_rgba(39,52,75,0.5)]`
                    } `}
                  >
                    <span
                      className={`absolute top-0 right-0 left-0 h-0.5 origin-left transition-transform duration-300 ${
                        isActive
                          ? 'scale-x-100 bg-[#bb8753]'
                          : 'scale-x-0 bg-[#bb8753] group-hover:scale-x-100'
                      } `}
                    />

                    {category}

                    {isActive && (
                      <span className="absolute right-2 bottom-0 left-2 h-0.5 bg-[#bb8753]" />
                    )}
                  </button>
                );
              })}
            </div>
            {/* =====================================================
              PROJECT SHOWCASE
          ====================================================== */}

            <div className="group/showcase relative mt-3 w-full overflow-hidden rounded-xl border border-[#27344b]/20 bg-[#27344b] shadow-[0_30px_70px_-30px_rgba(39,52,75,0.55)] sm:aspect-16/8 sm:min-h-0 md:aspect-16/7 lg:aspect-16/6 xl:aspect-16/5.5">
              {/* =================================================
      IMAGE
  ================================================== */}
              <div className="relative h-75 w-full overflow-hidden sm:absolute sm:inset-0 sm:h-full">
                {/* Inner frame - desktop only */}
                <div className="pointer-events-none absolute inset-2 z-10 rounded-lg border border-white/15" />

                <Image
                  key={currentProject.image}
                  src={currentProject.image}
                  alt={currentProject.name}
                  fill
                  priority
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 100vw, 1500px"
                  className="object-cover transition-transform duration-1200 ease-out group-hover/showcase:scale-[1.035]"
                />

                {/* Image Overlay */}
                <div className="absolute inset-0 bg-linear-to-t from-[#27344b]/95 via-[#27344b]/20 to-transparent sm:from-[#27344b]/75 sm:via-[#27344b]/5 lg:bg-linear-to-r lg:from-[#27344b]/20 lg:via-transparent lg:to-[#27344b]/60" />

                {/* Subtle gold wash */}
                <div className="pointer-events-none absolute inset-0 bg-linear-to-br from-[#bb8753]/10 via-transparent to-transparent" />

                {/* =================================================
        STATUS BADGE
    ================================================== */}
                <div className="absolute top-5 left-5 z-20 rounded-full border border-white/30 bg-white/40 px-4 py-2.5 shadow-[0_8px_25px_-10px_rgba(0,0,0,0.4)] backdrop-blur-md sm:top-6 sm:left-6 2xl:top-[26.9px] 2xl:left-[26.9px] 2xl:px-[17.9px] 2xl:py-[11.2px] min-[120rem]:top-[31.9px] min-[120rem]:left-[31.9px] min-[120rem]:px-[21.3px] min-[120rem]:py-[13.3px] min-[160rem]:top-[40.1px] min-[160rem]:left-[40.1px] min-[160rem]:px-[26.7px] min-[160rem]:py-[16.7px]">
                  <div className="flex items-center gap-2.5 2xl:gap-[11.2px] min-[120rem]:gap-[13.3px] min-[160rem]:gap-[16.7px]">
                    {currentProject.status === 'ONGOING' && (
                      <span className="relative flex h-1.5 w-1.5 2xl:h-[6.7px] 2xl:w-[6.7px] min-[120rem]:h-2.5 min-[120rem]:w-2.5 min-[160rem]:h-2.5 min-[160rem]:w-2.5">
                        <span className="bg-brand-gold absolute inline-flex h-full w-full animate-ping rounded-full opacity-60" />
                        <span className="bg-brand-gold relative inline-flex h-full w-full rounded-full" />
                      </span>
                    )}

                    <span className="text-brand-navy text-[9px] font-medium tracking-[0.14em] uppercase sm:text-[10px] 2xl:text-[11.2px] min-[120rem]:text-[13.3px] min-[160rem]:text-[16.7px]">
                      {currentProject.status}
                    </span>
                  </div>
                </div>
              </div>

              {/* =================================================
      PROJECT DETAILS CARD
      Mobile: separate section
      Desktop: overlay on image
  ================================================== */}
              <div className="relative z-20 w-full rounded-none border border-white/20 border-t-white/30 bg-white/12 p-3 text-white shadow-[0_20px_55px_-20px_rgba(0,0,0,0.7)] backdrop-blur-2xl sm:absolute sm:right-3 sm:bottom-3 sm:left-auto sm:w-[min(330px,45%)] sm:rounded-[7px] md:right-4 md:bottom-4 lg:w-[30%] lg:max-w-87.5">
                {/* Gold corner accent */}
                <span className="absolute top-0 right-0 h-0.5 w-10 bg-[#bb8753]" />
                <span className="absolute top-0 right-0 h-6 w-px bg-[#bb8753]/50" />

                {/* Project Name */}
                <div className="flex items-start justify-between gap-2">
                  <h3 className="min-w-0 text-[16px] leading-tight tracking-[-0.2px] text-white sm:text-[17px] md:text-[19px] lg:text-[16px]">
                    {currentProject.name}
                  </h3>
                  {(currentProject.status === 'COMPLETED' || currentProject.price) && (
                    <span className="bg-brand-gold shrink-0 rounded-[3px] px-2 py-0.5 text-[13px] leading-snug font-bold text-white md:text-[14px]">
                      {currentProject.status === 'COMPLETED' ? 'SOLD OUT' : currentProject.price}
                    </span>
                  )}
                </div>

                {/* Gold Divider */}
                <div className="mt-1.5 flex items-center gap-1">
                  <div className="h-px w-6 bg-[#bb8753]" />
                  <div className="h-0.75 w-0.75 rounded-full bg-[#bb8753]" />
                </div>

                {/* Tagline */}
                {/* <p className="mt-1.5 line-clamp-1 text-[12px] leading-snug text-white md:text-[13px]">
    {currentProject.tagline}
  </p> */}

                {/* Description */}
                <p className="mt-0.5 line-clamp-2 text-[12px] leading-snug tracking-wide text-white/80">
                  {currentProject.description}
                </p>

                {/* Location + Amenities */}
                <div className="mt-1.5 flex items-center gap-2 border-t border-b border-white/10 py-1.5 text-[11px] text-white/80 md:text-[12px]">
                  <span className="flex shrink-0 items-center gap-1">
                    <MapPin size={12} className="shrink-0 text-[#bb8753]" />
                    {currentProject.location}
                  </span>

                  {currentProject.amenities && (
                    <>
                      <span className="h-4 w-px shrink-0 bg-white/20" />
                      <span className="min-w-0 truncate">{currentProject.amenities}</span>
                    </>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="mt-2 grid grid-cols-2 gap-1.5">
                  <button
                    type="button"
                    onClick={() => handleBrochureClick(currentProject)}
                    className="group/button flex min-h-8 items-center justify-center gap-1 border border-[#bb8753] bg-transparent px-1 text-center text-[11px] tracking-wide text-white uppercase transition-all duration-300 hover:bg-[#bb8753]"
                  >
                    View Brochure
                    <ArrowUpRight
                      size={12}
                      className="shrink-0 transition-transform duration-300 group-hover/button:translate-x-0.5 group-hover/button:-translate-y-0.5"
                    />
                  </button>

                  <a
                    href={currentProject.link}
                    className="group/button flex min-h-8 items-center justify-center gap-1 border border-[#bb8753] bg-[#bb8753] px-1 text-center text-[11px] tracking-wide text-white uppercase transition-all duration-300 hover:border-white hover:bg-white hover:text-[#27344b] hover:shadow-[0_8px_20px_-12px_rgba(255,255,255,0.5)]"
                  >
                    Explore Project
                    <ArrowUpRight
                      size={12}
                      className="shrink-0 transition-transform duration-300 group-hover/button:translate-x-0.5 group-hover/button:-translate-y-0.5"
                    />
                  </a>
                </div>
              </div>
            </div>

            {/* =====================================================
              BOTTOM NAVIGATION
          ====================================================== */}

            <div className="mt-6 flex flex-col gap-5 sm:mt-7 sm:flex-row sm:items-center sm:justify-between">
              {/* =================================================
                PROGRESS
            ================================================== */}

              <div className="order-2 flex w-full items-center gap-3 sm:order-1 sm:max-w-[65%] sm:flex-1">
                <span className="text-[9px] font-medium tracking-widest text-[#27344b]">
                  {String(activeIndex + 1).padStart(2, '0')}
                </span>

                <div className="relative h-0.5 flex-1 overflow-hidden bg-[#27344b]/12">
                  <div
                    className="absolute top-0 left-0 h-full bg-[#bb8753] shadow-[0_0_12px_rgba(187,135,83,0.5)] transition-all duration-500"
                    style={{
                      width: `${progress}%`,
                    }}
                  />
                </div>

                <span className="text-[9px] tracking-widest text-[#27344b]/45">
                  {String(filteredProjects.length).padStart(2, '0')}
                </span>
              </div>

              {/* =================================================
                CONTROLS
            ================================================== */}

              <div className="order-1 flex items-center justify-between gap-3 sm:order-2 sm:justify-end">
                <div className="flex items-center gap-2">
                  {/* Previous */}

                  <button
                    onClick={previousProject}
                    aria-label="Previous project"
                    className="group flex h-10 w-10 items-center justify-center border border-[#27344b]/15 bg-white text-[#27344b] shadow-[0_8px_20px_-15px_rgba(39,52,75,0.5)] transition-all duration-300 hover:border-[#27344b] hover:bg-[#27344b] hover:text-white hover:shadow-[0_10px_25px_-12px_rgba(39,52,75,0.7)]"
                  >
                    <ChevronLeft
                      size={19}
                      className="transition-transform duration-300 group-hover:-translate-x-0.5"
                    />
                  </button>

                  {/* Counter */}

                  <div className="flex h-10 min-w-12 items-center justify-center border border-[#27344b]/15 bg-white px-2 text-sm font-medium tracking-wide text-[#27344b] shadow-[0_8px_20px_-15px_rgba(39,52,75,0.5)]">
                    {String(activeIndex + 1).padStart(2, '0')}
                  </div>

                  {/* Next */}

                  <button
                    onClick={nextProject}
                    aria-label="Next project"
                    className="group flex h-10 w-10 items-center justify-center border border-[#27344b]/15 bg-white text-[#27344b] shadow-[0_8px_20px_-15px_rgba(39,52,75,0.5)] transition-all duration-300 hover:border-[#27344b] hover:bg-[#27344b] hover:text-white hover:shadow-[0_10px_25px_-12px_rgba(39,52,75,0.7)]"
                  >
                    <ChevronRight
                      size={19}
                      className="transition-transform duration-300 group-hover:translate-x-0.5"
                    />
                  </button>
                </div>

                {/* View All */}

                <a
                  href="/projects"
                  className="group relative flex min-h-10 items-center justify-center gap-1.5 overflow-hidden border border-[#bb8753] bg-[#bb8753] px-4 text-[9px] font-medium tracking-[0.08em] text-white uppercase shadow-[0_10px_25px_-15px_rgba(187,135,83,0.8)] transition-all duration-300 hover:border-[#27344b] hover:bg-[#27344b] hover:shadow-[0_10px_25px_-12px_rgba(39,52,75,0.7)] sm:px-5 sm:text-[10px]"
                >
                  <span className="relative z-10">View All Projects</span>

                  <ArrowUpRight
                    size={14}
                    className="relative z-10 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />

                  {/* Gold highlight */}

                  <span className="absolute top-0 right-0 h-px w-8 bg-white/60" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
      <EnquiryModal
        open={enquiryOpen}
        onClose={closeEnquiry}
        isDownload
        brochureUrl={selectedBrochure}
        projectName={selectedProjectName}
      />{' '}
    </>
  );
}
