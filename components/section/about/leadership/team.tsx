'use client';

import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';

type TeamMember = {
  name: string;
  role: string;
  description: string;
  image: string;
};

const teamMembers: TeamMember[] = [
  {
    name: 'D. Senthil Kumar',
    role: 'Managing Director',
    description:
      'An entrepreneur across technology, steel and real estate, bringing an engineering-led perspective to the creation of thoughtful homes.',
    image: '/images/about/team/senthil-kumar.png',
  },
  {
    name: 'Karthikeyan P K',
    role: 'Director',
    description:
      'Experience across global sales, operations and residential development, guiding projects from acquisition through delivery.',
    image: '/images/about/team/karthikeyan-p-k.png',
  },
  {
    name: 'P. G. Nagadevi',
    role: 'Director - Engineering',
    description:
      'A civil-engineering professional with over 20 years of experience, focused on precision, cost optimisation and timely execution.',
    image: '/images/about/team/pg-nagadevi.png',
  },
  {
    name: 'Adharsh Gukan',
    role: 'Vice President',
    description:
      'An IIM Ahmedabad alumnus with experience across Tata Administrative Services and startups, contributing strategic direction to Infinium.',
    image: '/images/about/team/adharsh-gukan.png',
  },
];

const ease = [0.22, 1, 0.36, 1] as const;

export default function PeopleBehindInfinium() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="w-full overflow-hidden bg-white px-5 py-12 sm:px-8 sm:py-16 lg:px-[2.7%] lg:py-13.5">
      <div className="mx-auto w-full max-w-360">
        {/* ============================================
            HEADER
        ============================================ */}
        <motion.div
          initial={
            shouldReduceMotion
              ? false
              : {
                  opacity: 0,
                  y: 18,
                }
          }
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.25,
          }}
          transition={{
            duration: 0.8,
            ease,
          }}
        >
          {/* Eyebrow */}
          <div className="flex items-center gap-3">
            <span className="h-px w-5 bg-[#777276] sm:w-6" />

            <p className="font-secondary text-[9px] font-medium tracking-[0.12em] text-[#30354a] uppercase sm:text-[10px]">
              The People Behind Infinium
            </p>
          </div>

          {/* Heading */}
          <h2 className="mt-2 max-w-170 text-[38px] leading-[1.08] font-normal tracking-[-0.8px] text-[#17223d] sm:text-[46px] md:text-[52px] lg:text-[56px]">
            Shared vision.
            <br />
            Individual perspectives.
          </h2>
        </motion.div>

        {/* ============================================
            TEAM
        ============================================ */}
        <div className="mt-8 sm:mt-10 lg:mt-6">
          <div className="-mx-5 scrollbar-none overflow-x-auto px-5 [-ms-overflow-style:none] sm:-mx-8 sm:px-8 lg:mx-0 lg:overflow-visible lg:px-0 [&::-webkit-scrollbar]:hidden">
            <div className="flex w-max gap-5 sm:gap-6 lg:grid lg:w-full lg:grid-cols-4 lg:gap-5">
              {teamMembers.map((member, index) => (
                <TeamCard
                  key={member.name}
                  member={member}
                  index={index}
                  shouldReduceMotion={shouldReduceMotion}
                />
              ))}
            </div>
          </div>
        </div>

        {/* ============================================
            BOTTOM CTA
        ============================================ */}
        <motion.div
          initial={
            shouldReduceMotion
              ? false
              : {
                  opacity: 0,
                  y: 15,
                }
          }
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.3,
          }}
          transition={{
            duration: 0.8,
            delay: 0.1,
            ease,
          }}
          className="mt-8 flex flex-col gap-5 border-t border-[#8f8b89] pt-5 sm:flex-row sm:items-center sm:justify-between sm:gap-6 lg:mt-7"
        >
          {/* CTA Text */}
          <h3 className="text-[25px] leading-none font-normal tracking-[-0.3px] text-[#4c4c52] sm:text-[28px] lg:text-[27px]">
            Build something meaningful with us.
          </h3>

          {/* CTA Button */}
          <a
            href="/careers"
            className="group font-secondary inline-flex w-fit items-center gap-3 bg-[#c4874b] px-5 py-3 text-[9px] font-medium tracking-[0.04em] text-white uppercase transition-all duration-300 hover:bg-[#ad713d] sm:px-6 sm:py-3.5"
          >
            <span>Explore Careers</span>

            <span
              className="text-[16px] leading-none transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden="true"
            >
              ↗
            </span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}

/* =====================================================
   TEAM CARD
===================================================== */

function TeamCard({
  member,
  index,
  shouldReduceMotion,
}: {
  member: TeamMember;
  index: number;
  shouldReduceMotion: boolean | null;
}) {
  return (
    <motion.article
      initial={
        shouldReduceMotion
          ? false
          : {
              opacity: 0,
              y: 30,
            }
      }
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        amount: 0.15,
      }}
      transition={{
        duration: 0.8,
        delay: index * 0.08,
        ease,
      }}
      className="w-[78vw] max-w-82.5 shrink-0 sm:w-[45vw] lg:w-auto lg:max-w-none"
    >
      {/* --------------------------------
          PHOTO
      --------------------------------- */}
      <div className="relative aspect-[0.84] w-full overflow-hidden bg-[#b7b3bd]">
        <Image
          src={member.image}
          alt={member.name}
          fill
          sizes="
            (max-width: 639px) 78vw,
            (max-width: 1023px) 45vw,
            24vw
          "
          className="object-cover object-center transition-transform duration-700 ease-out hover:scale-[1.02]"
        />
      </div>

      {/* --------------------------------
          NAME
      --------------------------------- */}
      <h3 className="mt-5 text-[21px] leading-none font-normal tracking-[-0.2px] text-[#253049] sm:text-[23px] lg:text-[22px]">
        {member.name}
      </h3>

      {/* --------------------------------
          ROLE
      --------------------------------- */}
      <p className="font-secondary mt-3 text-[7px] font-medium tracking-[0.18em] text-[#687080] uppercase sm:text-[8px]">
        {member.role}
      </p>

      {/* --------------------------------
          DESCRIPTION
      --------------------------------- */}
      <p className="font-secondary mt-5 max-w-75 text-[10px] leading-[1.55] font-normal text-[#354057] sm:text-[11px] lg:mt-6 lg:text-[10px] xl:text-[11px]">
        {member.description}
      </p>
    </motion.article>
  );
}
