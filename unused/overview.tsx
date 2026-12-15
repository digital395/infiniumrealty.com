'use client';

import Image from 'next/image';
import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useMemo, useState } from 'react';

const ease = [0.22, 1, 0.36, 1] as const;

type ProjectStatus = 'ONGOING' | 'UPCOMING' | 'COMPLETED';
type FilterStatus = 'ALL' | ProjectStatus;
type Tab = 'ALL' | ProjectStatus;

interface Project {
  readonly id: number;
  readonly status: ProjectStatus;
  readonly propertyType: string;
  readonly location: string;
  readonly title: string;
  readonly specification: string;
  readonly description: string;
  readonly image: string;
  readonly href: string;
}

interface ProjectCollectionProps {
  data: {
    eyebrow: string;
    title: string;
    description: string;

    tabs: {
      all: string;
      ongoing: string;
      upcoming: string;
      completed: string;
    };

    filter: {
      label: string;
      all: string;
      ongoing: string;
      upcoming: string;
      completed: string;
    };

    emptyState: string;
    discoverLabel: string;
    items: readonly Project[];
  };
}

export default function ProjectCollection({ data }: ProjectCollectionProps) {
  const shouldReduceMotion = useReducedMotion();

  const [activeTab, setActiveTab] = useState<Tab>('ALL');
  const [filterOpen, setFilterOpen] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState<FilterStatus>('ALL');

  const [projectOpen, setProjectOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Tab>('ALL');
  const tabs = [
    { key: 'ALL' as const, label: data.tabs.all },
    { key: 'ONGOING' as const, label: data.tabs.ongoing },
    { key: 'UPCOMING' as const, label: data.tabs.upcoming },
    { key: 'COMPLETED' as const, label: data.tabs.completed },
  ].filter((tab) => {
    // Hide if label is empty
    if (!tab.label?.trim()) return false;

    // Always show ALL if there are projects
    if (tab.key === 'ALL') {
      return data.items.length > 0;
    }

    // Hide status if there are no projects with that status
    return data.items.some((project) => project.status === tab.key);
  });

  const filterOptions = [
    { value: 'ALL' as const, label: data.filter.all },
    { value: 'ONGOING' as const, label: data.filter.ongoing },
    { value: 'UPCOMING' as const, label: data.filter.upcoming },
    { value: 'COMPLETED' as const, label: data.filter.completed },
  ].filter((option) => {
    // Hide if label is empty
    if (!option.label?.trim()) return false;

    // Always show ALL if there are projects
    if (option.value === 'ALL') {
      return data.items.length > 0;
    }

    // Hide filter if there are no projects with that status
    return data.items.some((project) => project.status === option.value);
  });

  const filteredProjects = useMemo(() => {
    return data.items.filter((project) => {
      const matchesTab = activeTab === 'ALL' || project.status === activeTab;

      const matchesFilter = selectedStatus === 'ALL' || project.status === selectedStatus;

      return matchesTab && matchesFilter;
    });
  }, [activeTab, selectedStatus, data.items]);

  const handleTabChange = (tab: Tab) => {
    setActiveTab(tab);

    // Keep tab and filter synchronized.
    setSelectedStatus(tab === 'ALL' ? 'ALL' : tab);
    setFilterOpen(false);
  };

  const handleFilterChange = (status: FilterStatus) => {
    setSelectedStatus(status);

    // Keep tab and filter synchronized.
    setActiveTab(status === 'ALL' ? 'ALL' : status);

    setFilterOpen(false);
  };

  return (
    <section className="bg-background relative w-full overflow-hidden px-5 py-14 sm:px-8 sm:py-16 lg:px-[5vw] lg:py-[5vw]">
      {' '}
      {/* =========================================================
          SUBTLE BACKGROUND DETAIL
      ========================================================= */}
      <div
        aria-hidden="true"
        className="bg-brand-gold/[0.035] pointer-events-none absolute top-[100px] right-[-180px] h-[500px] w-[500px] rounded-full blur-3xl"
      />
      <div
        aria-hidden="true"
        className="bg-brand-navy/[0.025] pointer-events-none absolute top-[45%] left-[-200px] h-[450px] w-[450px] rounded-full blur-3xl"
      />
      <div className="relative mx-auto w-full max-w-[1680px]">
        {/* =======================================================
            INTRODUCTION
        ======================================================= */}

        <motion.header
          initial={
            shouldReduceMotion
              ? false
              : {
                  opacity: 0,
                  y: 35,
                }
          }
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.2,
          }}
          transition={{
            duration: 0.9,
            ease,
          }}
          className="max-w-[1050px]"
        >
          {/* Eyebrow */}

          <div className="flex items-center gap-4">
            <motion.span
              initial={
                shouldReduceMotion
                  ? false
                  : {
                      width: 0,
                      opacity: 0,
                    }
              }
              whileInView={{
                width: 44,
                opacity: 1,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                duration: 0.8,
                delay: 0.15,
                ease,
              }}
              className="bg-brand-gold h-px"
            />

            <span className="font-secondary text-brand-navy text-[10px] font-medium tracking-[0.18em] uppercase sm:text-[11px] lg:text-[12px]">
              {data.eyebrow}
            </span>
          </div>

          {/* Title */}

          <div className="relative mt-4">
            <h2 className="font-primary text-brand-navy max-w-[950px] text-[48px] leading-[0.98] font-normal tracking-[-1.8px] sm:text-[60px] md:text-[70px] lg:text-[5.5vw] xl:text-[82px]">
              {data.title}
            </h2>

            <motion.div
              initial={
                shouldReduceMotion
                  ? false
                  : {
                      scaleX: 0,
                    }
              }
              whileInView={{
                scaleX: 1,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                duration: 1,
                delay: 0.25,
                ease,
              }}
              className="bg-brand-gold mt-5 h-[2px] w-[70px] origin-left sm:w-[90px]"
            />
          </div>

          {/* Description */}

          <p className="font-secondary mt-5 max-w-[720px] text-[13px] leading-[1.8] text-[#4e5564] sm:text-[14px] lg:text-[15px] xl:text-[16px]">
            {data.description}
          </p>
        </motion.header>

        {/* =======================================================
            FILTER / TABS
        ======================================================= */}
        <motion.div
          initial={
            shouldReduceMotion
              ? false
              : {
                  opacity: 0,
                  y: 25,
                }
          }
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.2,
          }}
          transition={{
            duration: 0.8,
            delay: 0.15,
            ease,
          }}
          className="mt-10 lg:mt-[3.5vw]"
        >
          {/* ================= MOBILE ================= */}
          <div className="pt-10 lg:hidden">
            <div className="flex items-center justify-between gap-6 py-3">
              {/* Current Selection */}
              <div className="min-w-0 flex-1">
                <motion.div
                  key={activeTab}
                  initial={shouldReduceMotion ? undefined : { opacity: 0, y: 8 }}
                  animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.4,
                    ease,
                  }}
                  className="flex items-center gap-3"
                >
                  {/* Gold accent */}
                  <span className="bg-brand-gold block h-[2px] w-8" />

                  <span className="font-secondary text-brand-navy truncate text-[16px] font-medium tracking-[0.04em] uppercase">
                    {tabs.find((tab) => tab.key === activeTab)?.label ?? 'All Projects'}
                  </span>

                  {/* Gold detail */}
                  <span className="bg-brand-gold h-1.5 w-1.5 shrink-0 rounded-full" />
                </motion.div>
              </div>

              {/* Filter */}
              <div className="relative shrink-0">
                <motion.button
                  type="button"
                  onClick={() => setFilterOpen((open) => !open)}
                  aria-expanded={filterOpen}
                  whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
                  className={`font-secondary relative flex h-[44px] items-center gap-3 overflow-hidden px-4 text-[9px] font-medium tracking-[0.16em] uppercase transition-all duration-300 ${
                    filterOpen
                      ? 'bg-brand-navy text-white'
                      : 'text-brand-navy bg-[#f7f4f1] hover:bg-[#eee9e4]'
                  } `}
                >
                  {/* Gold accent */}
                  <span
                    className={`bg-brand-gold absolute bottom-0 left-0 h-[2px] transition-all duration-300 ${filterOpen ? 'w-full' : 'w-0'} `}
                  />

                  <span>{data.filter.label}</span>

                  <motion.span
                    animate={{
                      rotate: filterOpen ? 180 : 0,
                    }}
                    transition={{
                      duration: 0.3,
                      ease,
                    }}
                    className="text-brand-gold flex h-5 w-5 items-center justify-center text-[11px]"
                  >
                    ↓
                  </motion.span>
                </motion.button>

                <AnimatePresence>
                  {filterOpen && (
                    <motion.div
                      initial={{
                        opacity: 0,
                        y: -8,
                        scale: 0.96,
                      }}
                      animate={{
                        opacity: 1,
                        y: 0,
                        scale: 1,
                      }}
                      exit={{
                        opacity: 0,
                        y: -8,
                        scale: 0.96,
                      }}
                      transition={{
                        duration: 0.22,
                        ease,
                      }}
                      className="bg-background absolute right-0 z-50 mt-3 w-[185px] origin-top-right overflow-hidden border border-[#ded6cf] p-1.5 shadow-[0_18px_45px_rgba(23,29,75,0.16)]"
                    >
                      {/* Dropdown header */}
                      <div className="px-3 pt-2 pb-2">
                        <span className="font-secondary text-brand-gold text-[8px] font-medium tracking-[0.18em] uppercase">
                          Filter By
                        </span>
                      </div>

                      <div className="h-px bg-[#eee8e3]" />

                      {filterOptions.map((option, index) => (
                        <motion.div
                          key={option.value}
                          initial={{
                            opacity: 0,
                            x: -8,
                          }}
                          animate={{
                            opacity: 1,
                            x: 0,
                          }}
                          transition={{
                            delay: index * 0.04,
                            duration: 0.2,
                            ease,
                          }}
                        >
                          <FilterOption
                            label={option.label}
                            active={selectedStatus === option.value}
                            onClick={() => {
                              handleFilterChange(option.value);
                              setFilterOpen(false);
                            }}
                          />
                        </motion.div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* ================= DESKTOP ================= */}
          <div className="hidden lg:flex lg:items-center lg:justify-between lg:gap-4">
            {/* Tabs */}
            <div className="w-auto">
              <div className="flex min-w-max border border-[#d6ccc5]">
                {tabs.map((tab) => {
                  const isActive = activeTab === tab.key;

                  return (
                    <motion.button
                      key={tab.key}
                      type="button"
                      onClick={() => handleTabChange(tab.key)}
                      whileHover={
                        shouldReduceMotion
                          ? undefined
                          : {
                              y: -2,
                            }
                      }
                      whileTap={
                        shouldReduceMotion
                          ? undefined
                          : {
                              scale: 0.98,
                            }
                      }
                      className={`font-secondary relative h-[54px] min-w-[175px] overflow-hidden border-r border-[#d6ccc5] px-6 text-[11px] font-medium tracking-[0.09em] uppercase transition-all duration-500 last:border-r-0 ${
                        isActive
                          ? 'bg-brand-navy text-white'
                          : 'text-brand-navy bg-[#eee5de]/70 hover:bg-white'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="project-active-tab"
                          className="bg-brand-navy absolute inset-0"
                          transition={{
                            duration: 0.45,
                            ease,
                          }}
                        />
                      )}

                      {isActive && (
                        <motion.span
                          layoutId="project-active-line"
                          className="bg-brand-gold absolute bottom-0 left-0 z-20 h-[3px] w-full"
                          transition={{
                            duration: 0.45,
                            ease,
                          }}
                        />
                      )}

                      <span className="relative z-10">{tab.label}</span>
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* Desktop Filter */}
            <div className="relative">
              <motion.button
                type="button"
                onClick={() => setFilterOpen((open) => !open)}
                aria-expanded={filterOpen}
                whileHover={
                  shouldReduceMotion
                    ? undefined
                    : {
                        y: -2,
                      }
                }
                className="group border-brand-navy/25 font-secondary text-brand-navy hover:border-brand-navy hover:bg-brand-navy flex h-[54px] w-[190px] items-center justify-between gap-8 border bg-transparent px-7 text-[11px] font-medium tracking-[0.14em] uppercase transition-all duration-300 hover:text-white"
              >
                <span>{data.filter.label}</span>

                <motion.span
                  animate={{
                    rotate: filterOpen ? 180 : 0,
                  }}
                  transition={{
                    duration: 0.35,
                    ease,
                  }}
                  className="text-brand-gold text-[14px]"
                >
                  ↓
                </motion.span>
              </motion.button>

              <AnimatePresence>
                {filterOpen && (
                  <motion.div
                    initial={{
                      opacity: 0,
                      y: -10,
                      scaleY: 0.96,
                    }}
                    animate={{
                      opacity: 1,
                      y: 0,
                      scaleY: 1,
                    }}
                    exit={{
                      opacity: 0,
                      y: -10,
                      scaleY: 0.96,
                    }}
                    transition={{
                      duration: 0.25,
                      ease,
                    }}
                    className="bg-background absolute right-0 z-40 mt-3 w-[190px] origin-top border border-[#d6ccc5] p-2 shadow-[0_25px_70px_rgba(23,29,75,0.14)]"
                  >
                    {filterOptions.map((option, index) => (
                      <motion.div
                        key={option.value}
                        initial={{
                          opacity: 0,
                          x: -8,
                        }}
                        animate={{
                          opacity: 1,
                          x: 0,
                        }}
                        transition={{
                          delay: index * 0.045,
                          duration: 0.25,
                          ease,
                        }}
                      >
                        <FilterOption
                          label={option.label}
                          active={selectedStatus === option.value}
                          onClick={() => handleFilterChange(option.value)}
                        />
                      </motion.div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
        {/* ================= MOBILE ================= */}

        {/* =======================================================
            PROJECT GRID
        ======================================================= */}

        <motion.div
          layout
          className="mt-12 grid grid-cols-1 gap-x-10 gap-y-14 px-2 sm:mt-16 sm:grid-cols-2 sm:gap-y-16 md:px-10 lg:mt-[4.5vw] lg:gap-x-[5vw] lg:gap-y-[4.5vw] xl:gap-x-[5.5vw]"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                discoverLabel={data.discoverLabel}
                shouldReduceMotion={shouldReduceMotion}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty */}

        <AnimatePresence>
          {filteredProjects.length === 0 && (
            <motion.div
              initial={{
                opacity: 0,
              }}
              animate={{
                opacity: 1,
              }}
              exit={{
                opacity: 0,
              }}
              className="flex min-h-[300px] items-center justify-center"
            >
              <div className="text-center">
                <div className="bg-brand-gold mx-auto mb-5 h-px w-10" />

                <p className="font-secondary text-text-secondary text-[13px] sm:text-[14px]">
                  {data.emptyState}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

/* ===============================================================
   FILTER OPTION
================================================================ */

function FilterOption({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileHover={{
        x: 4,
      }}
      className={`font-secondary flex w-full items-center justify-between px-4 py-3.5 text-[10px] font-medium tracking-[0.09em] uppercase transition-all duration-300 sm:text-[11px] ${
        active ? 'bg-brand-navy text-white' : 'text-brand-navy hover:bg-white'
      }`}
    >
      <span>{label}</span>

      {active && (
        <motion.span
          initial={{
            opacity: 0,
            scale: 0,
          }}
          animate={{
            opacity: 1,
            scale: 1,
          }}
          className="text-brand-gold"
        >
          ✓
        </motion.span>
      )}
    </motion.button>
  );
}

/* ===============================================================
   PROJECT CARD
================================================================ */

function ProjectCard({
  project,
  index,
  discoverLabel,
  shouldReduceMotion,
}: {
  project: Project;
  index: number;
  discoverLabel: string;
  shouldReduceMotion: boolean | null;
}) {
  return (
    <motion.article
      layout
      initial={
        shouldReduceMotion
          ? false
          : {
              opacity: 0,
              y: 45,
            }
      }
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        amount: 0.12,
      }}
      transition={{
        duration: 0.85,
        delay: shouldReduceMotion ? 0 : index * 0.09,
        ease,
      }}
      className="group"
    >
      {/* =========================================================
          IMAGE
      ========================================================= */}

      <Link href={project.href} className="block" aria-label={project.title}>
        <motion.div
          whileHover={
            shouldReduceMotion
              ? undefined
              : {
                  y: -6,
                  transition: {
                    duration: 0.45,
                    ease,
                  },
                }
          }
          className="relative aspect-[1.48/1] overflow-hidden bg-[#ddd3ca] shadow-[0_8px_30px_rgba(23,29,75,0.06)] transition-shadow duration-700 group-hover:shadow-[0_30px_80px_rgba(23,29,75,0.14)]"
        >
          {/* Image */}

          <motion.div
            className="absolute inset-0"
            initial={shouldReduceMotion ? false : { scale: 1.03 }}
            whileInView={shouldReduceMotion ? undefined : { scale: 1 }}
            whileHover={
              shouldReduceMotion
                ? undefined
                : {
                    scale: 1.065,
                  }
            }
            viewport={{
              once: true,
              amount: 0.2,
            }}
            transition={{
              duration: 1.2,
              ease,
            }}
          >
            <Image
              src={project.image}
              alt={project.title}
              fill
              sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 46vw"
              className="object-cover object-center"
            />
          </motion.div>
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 -left-[120%] z-10 w-[70%] skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/20 to-transparent"
            initial={{ x: 0 }}
            whileHover={
              shouldReduceMotion
                ? undefined
                : {
                    x: '320%',
                  }
            }
            transition={{
              duration: 0.9,
              ease,
            }}
          />
          {/* Navy overlay */}

          <motion.div
            className="bg-brand-navy/[0.02] pointer-events-none absolute inset-0"
            whileHover={{
              backgroundColor: 'rgba(23,29,75,0.12)',
            }}
            transition={{
              duration: 0.5,
            }}
          />

          {/* Gold inner frame */}

          <motion.div
            initial={{
              opacity: 0,
              scale: 0.97,
            }}
            whileHover={{
              opacity: 1,
              scale: 1,
            }}
            transition={{
              duration: 0.55,
              ease,
            }}
            className="border-brand-gold/80 pointer-events-none absolute inset-5 border sm:inset-6"
          />

          {/* Status */}

          {/* Property Type */}

          <motion.div
            initial={
              shouldReduceMotion
                ? false
                : {
                    opacity: 0,
                    y: -14,
                    scale: 0.96,
                  }
            }
            whileInView={{
              opacity: 1,
              y: 0,
              scale: 1,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 0.6,
              delay: 0.15 + index * 0.08,
              ease,
            }}
            className="bg-background/95 absolute top-5 left-5 px-4 py-2.5 backdrop-blur-md sm:top-6 sm:left-6"
          >
            <div className="flex items-center gap-2.5">
              <span className="bg-brand-gold h-[6px] w-[6px] rounded-full" />

              <span className="font-secondary text-brand-navy text-[9px] font-medium tracking-[0.14em] uppercase sm:text-[10px]">
                {project.propertyType}
              </span>
            </div>
          </motion.div>

          {/* Discover hover indicator */}

          <motion.div
            initial={{
              opacity: 0,
              y: 10,
            }}
            whileHover={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.4,
              ease,
            }}
            className="bg-background text-brand-navy absolute right-5 bottom-5 flex h-11 w-11 items-center justify-center rounded-full shadow-lg sm:right-6 sm:bottom-6"
          >
            <span className="text-brand-gold text-[17px]">→</span>
          </motion.div>
        </motion.div>
      </Link>

      {/* =========================================================
          INFORMATION
      ========================================================= */}

      <div className="pt-5 sm:pt-6 lg:pt-7">
        {' '}
        {/* Location */}
        <div className="flex items-center gap-3">
          <span className="bg-brand-gold h-px w-5" />

          <p className="font-secondary text-[9px] font-medium tracking-[0.14em] text-[#737681] uppercase sm:text-[10px]">
            {project.location}
          </p>
        </div>
        {/* Title */}
        <Link href={project.href} className="inline-block">
          <motion.h3
            whileHover={
              shouldReduceMotion
                ? undefined
                : {
                    x: 4,
                  }
            }
            transition={{
              duration: 0.3,
              ease,
            }}
            className="font-primary text-brand-navy mt-2.5 text-[32px] leading-[1] font-normal tracking-[-0.7px] sm:text-[36px] lg:text-[40px] xl:text-[44px]"
          >
            {project.title}
          </motion.h3>
        </Link>
        {/* Specification */}
        <p className="font-secondary mt-3 text-[10px] font-medium tracking-[0.08em] text-[#5e6470] uppercase sm:text-[11px] lg:text-[12px]">
          {project.specification}
        </p>
        {/* Description */}
        <p className="font-secondary text-text-secondary mt-4 max-w-[590px] text-[12px] leading-[1.8] sm:text-[13px] lg:mt-6 lg:text-[14px] xl:text-[15px]">
          {project.description}
        </p>
        {/* Link */}
        <Link
          href={project.href}
          className="group/link font-secondary text-brand-navy mt-5 inline-flex items-center gap-3 text-[9px] font-medium tracking-[0.15em] uppercase sm:mt-8 sm:text-[10px]"
        >
          <span className="relative">
            {discoverLabel}

            <span className="bg-brand-gold absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 transition-transform duration-400 group-hover/link:scale-x-100" />
          </span>

          <motion.span className="text-brand-gold text-[16px] transition-transform duration-300 group-hover/link:translate-x-1.5">
            →
          </motion.span>
        </Link>
      </div>
    </motion.article>
  );
}
