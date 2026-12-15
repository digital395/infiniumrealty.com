'use client';

import { ArrowUpRight, MessageCircle } from 'lucide-react';

const WHATSAPP_LINK =
  'https://api.whatsapp.com/send?phone=919787010000&text=I%20am%20an%20NRI%20interested%20in%20Infinium%20projects';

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

function Intro() {
  return (
    <section className="bg-[#292566] text-white">
      <div className="mx-auto grid max-w-360 grid-cols-1 gap-10 px-6 pb-16 sm:px-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20 lg:px-14.5 lg:py-24">
        <div>
          <Eyebrow>NRI Corner</Eyebrow>
          <h2 className="font-primary text-[40px] leading-[1.05] font-normal tracking-tight sm:text-[46px] lg:text-[50px] xl:text-[54px]">
            Your Home in Coimbatore, Wherever You Are
          </h2>
        </div>

        <div className="max-w-130 lg:ml-auto lg:pt-7.5">
          <p className="text-[12px] leading-[1.8] font-medium tracking-[0.075em] text-white/65 uppercase">
            Infinium is a new-age Coimbatore developer building sustainable, vibrant homes,
            specialising in villas. For our NRI customers we bring the same promise of quality,
            transparency and timely delivery, with a team that is just a call away.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 border border-white/70 px-6 py-3 text-[12px] font-medium tracking-[0.12em] text-white uppercase transition-colors hover:bg-white/10"
            >
              <MessageCircle size={15} strokeWidth={1.5} />
              WhatsApp Us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Intro;
