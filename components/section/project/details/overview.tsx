interface ProjectOverviewProps {
  logoSrc?: string;
  eyebrow?: string;
  title?: string;
  description?: string;

  stats?: {
    value: string;
    label: string;
  }[];

  reraNumber?: string;
}

export default function ProjectOverview({
  logoSrc,
  eyebrow,
  title,
  description,
  stats,
  reraNumber,
}: ProjectOverviewProps) {
  return (
    <section className="w-full bg-white px-6 py-16 text-[#071a38] md:px-12 md:py-24 lg:px-11.5 lg:py-21.5">
      <div className="mx-auto grid w-full max-w-380 grid-cols-1 gap-14 md:grid-cols-[1.05fr_0.95fr] md:gap-16 lg:grid-cols-[1.08fr_0.92fr] lg:gap-20">
        {/* LEFT */}
        <div className="flex flex-col">
          {logoSrc && (
            <div className="mb-10 md:mb-12">
              <img
                src={logoSrc}
                alt="Project logo"
                className="h-auto w-auto max-w-40 object-contain"
              />
            </div>
          )}

          {eyebrow && (
            <p className="mb-8 text-[9px] font-medium tracking-[0.2em] text-[#071a38]/75 uppercase md:mb-10 md:text-[10px]">
              {eyebrow}
            </p>
          )}

          {title && (
            <h2 className="text-[42px] leading-[0.98] font-light tracking-[-0.045em] whitespace-pre-line sm:text-[48px] md:text-[54px] lg:text-[58px]">
              {title}
            </h2>
          )}

          {description && (
            <p className="mt-8 max-w-140 text-[13px] leading-[1.65] text-[#071a38]/85 md:mt-10 md:text-[14px]">
              {description}
            </p>
          )}

          {reraNumber && (
            <p className="mt-16 text-[8px] font-medium tracking-[0.08em] text-[#071a38]/80 uppercase md:mt-auto md:pt-25 md:text-[9px]">
              {reraNumber}
            </p>
          )}
        </div>

        {/* RIGHT */}
        {stats && stats.length > 0 && (
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:gap-y-0">
            {stats.map((stat, index) => (
              <div
                key={`${stat.label}-${index}`}
                className="border-t border-[#071a38]/20 pt-5 md:pt-6 md:pb-14"
              >
                <div className="text-[48px] leading-none font-light tracking-[-0.04em] sm:text-[54px] md:text-[58px] lg:text-[60px]">
                  {stat.value}
                </div>

                <p className="mt-5 text-[8px] font-medium tracking-[0.2em] text-[#071a38]/75 uppercase md:mt-6 md:text-[9px]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
