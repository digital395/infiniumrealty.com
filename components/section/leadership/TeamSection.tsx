import TeamMemberCard from './TeamMemberCard';
import type { TeamMember } from '@/data/leadership';

type Props = {
  label: string;
  heading: string[];
  members: TeamMember[];
};

export default function TeamSection({ label, heading, members }: Props) {
  if (!members.length) return null;

  return (
    <section className="px-4 pt-12 pb-10 md:pt-20">
      <div className="mx-auto max-w-7xl">
        <p className="mb-2 flex items-center gap-3 text-[11px] tracking-widest text-[#1b2150] uppercase">
          <span className="h-px w-5 bg-[#1b2150]" /> {label}
        </p>
        <h2 className="text-3xl leading-tight text-[#1b2150] sm:text-4xl lg:text-5xl">
          {heading.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </h2>

        <div className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {members.map((m) => (
            <TeamMemberCard key={m.id} {...m} />
          ))}
        </div>
      </div>
    </section>
  );
}
