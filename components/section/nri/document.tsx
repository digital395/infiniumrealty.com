'use client';

import { Globe } from 'lucide-react';

function Eyebrow({ children, light = true }: { children: React.ReactNode; light?: boolean }) {
  return (
    <div className="mb-3 flex items-center gap-3">
      <span className={`h-px w-4 ${light ? 'bg-white/40' : 'bg-[#292566]/40'}`} />
      <span
        className={`text-[11px] font-medium tracking-[0.16em] uppercase sm:text-[12px] ${
          light ? 'text-white/60' : 'text-[#292566]/60'
        }`}
      >
        {children}
      </span>
    </div>
  );
}

// CONFIRM: typical NRI documents - verify with Infinium legal team.
const documents = [
  'Valid passport and visa / OCI / PIO card',
  'PAN card',
  'Overseas address proof',
  'Recent passport-size photographs',
  'Overseas and Indian bank account details (NRE / NRO)',
  'Power of attorney, if a representative will sign on your behalf',
];

function Documents() {
  return (
    <section className="bg-[#292566] text-white">
      <div className="mx-auto grid max-w-360 grid-cols-1 gap-10 px-6 py-16 sm:px-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20 lg:px-14.5 lg:py-24">
        <div>
          <Eyebrow>Be Prepared</Eyebrow>
          <h2 className="font-primary text-[34px] leading-[1.1] font-normal tracking-[-0.02em] sm:text-[42px] lg:text-[48px]">
            Documents NRIs Typically Need
          </h2>
          <p className="mt-6 max-w-115 text-[12px] leading-[1.8] font-medium tracking-[0.075em] text-white/65 uppercase">
            Requirements can vary by project and individual situation. Our team will share the exact
            checklist when you enquire.
          </p>
        </div>

        <ul>
          {documents.map((d) => (
            <li
              key={d}
              className="flex items-start gap-4 border-b border-white/70 py-5 text-[16px] leading-normal sm:text-[17px]"
            >
              <Globe size={18} strokeWidth={1.2} className="mt-0.75 shrink-0 text-white/70" />
              {d}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default Documents;
