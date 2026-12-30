import type { ReactNode } from 'react';

export default function Eyebrow({
  children,
  light = false,
  className = '',
}: {
  children: ReactNode;
  light?: boolean;
  className?: string;
}) {
  return (
    <div className={`mb-2.5 flex items-center gap-3 ${className}`}>
      <span className={`h-px w-6 ${light ? 'bg-white/60' : 'bg-[#bb8753]'}`} />
      <span
        className={`text-[13px] font-semibold tracking-[0.16em] uppercase sm:text-[14px] ${
          light ? 'text-white' : 'text-[#292566]'
        }`}
      >
        {children}
      </span>
    </div>
  );
}
