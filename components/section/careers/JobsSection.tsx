import JobCard from './JobCard';
import type { Job } from '@/data/careers';

type Props = {
  heading: string;
  jobs: Job[];
  limit: number;
  moreLabel: string;
  moreHref: string;
  emptyText: string;
};

export default function JobsSection({
  heading,
  jobs,
  limit,
  moreLabel,
  moreHref,
  emptyText,
}: Props) {
  const visible = jobs.slice(0, limit);

  return (
    <section id="jobs" className="scroll-mt-24 px-4 py-12 md:py-16">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-center text-lg font-medium tracking-wide text-[#1b2150] uppercase sm:text-xl">
          {heading}
        </h2>

        {visible.length ? (
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((job) => (
              <JobCard key={job.id} {...job} />
            ))}
          </div>
        ) : (
          <p className="mx-auto mt-10 max-w-md text-center text-sm text-neutral-600">{emptyText}</p>
        )}

        <div className="mt-8 text-center">
          <a
            href={moreHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block border border-neutral-400 px-5 py-2 text-[11px] text-neutral-700 transition hover:bg-white"
          >
            {moreLabel}
          </a>
        </div>
      </div>
    </section>
  );
}
