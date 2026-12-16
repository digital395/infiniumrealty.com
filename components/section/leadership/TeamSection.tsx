'use client';

import TeamMemberCard from './TeamMemberCard';
import type { TeamMember } from '@/data/leadership';
import type { CSSProperties, ReactNode } from 'react';
import { motion } from 'framer-motion';

const clip: CSSProperties = {
  WebkitBackgroundClip: 'text',
  backgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
};

function GlassText({
  children,
  duration = 6,
  animateShine = true,
}: {
  children: ReactNode;
  duration?: number;
  animateShine?: boolean;
}) {
  return (
    <span className="relative isolate inline-block">
      <span
        className="relative inline-block pb-[0.1em]"
        style={{
          ...clip,
          backgroundImage:
            'linear-gradient(180deg, #304563 0%, #0B1F3A 45%, #07172C 100%)',
          filter:
            'drop-shadow(0 1px 0 rgba(255,255,255,0.2)) drop-shadow(0 8px 18px rgba(11,31,58,0.18))',
        }}
      >
        {children}
      </span>

      {animateShine && (
        <motion.span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 inline-block pb-[0.1em]"
          style={{
            ...clip,
            backgroundImage:
              'linear-gradient(105deg, transparent 0%, transparent 38%, rgba(187,135,83,0.15) 43%, rgba(187,135,83,0.9) 48%, rgba(255,226,170,1) 50%, rgba(187,135,83,0.8) 52%, rgba(187,135,83,0.15) 57%, transparent 62%, transparent 100%)',
            backgroundSize: '280% 100%',
            backgroundRepeat: 'no-repeat',
          }}
          initial={{ backgroundPosition: '120% 50%' }}
          animate={{
            backgroundPosition: ['120% 50%', '-120% 50%'],
          }}
          transition={{
            duration,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          {children}
        </motion.span>
      )}
    </span>
  );
}

type Props = {
  label: string;
  heading: string[];
  members: TeamMember[];
};

export default function TeamSection({
  label,
  heading,
  members,
}: Props) {
  if (!members.length) return null;

  return (
    <section className="px-4 pt-12 pb-10 md:pt-20">
      <div className="mx-auto max-w-7xl">
        <p className="mb-2 flex items-center gap-3 text-[11px] tracking-widest text-[#1b2150] uppercase">
          <span className="h-px w-5 bg-[#1b2150]" />
          {label}
        </p>

        <h2 className="text-3xl leading-tight sm:text-4xl lg:text-5xl">
          {heading.map((line, index) => (
            <span key={`${line}-${index}`} className="block">
              <GlassText duration={index === 0 ? 6 : 8}>
                {line}
              </GlassText>
            </span>
          ))}
        </h2>

        <div className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {members.map((member) => (
            <TeamMemberCard
              key={member.id}
              {...member}
            />
          ))}
        </div>
      </div>
    </section>
  );
}