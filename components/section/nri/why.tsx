'use client';

import { Clock, Eye, Gem, Heart, ShieldCheck, Sparkles } from 'lucide-react';

const reasons = [
  {
    icon: Eye,
    title: 'Transparent Engagement',
    text: 'Open communication with every customer, partner and investor, so you always know where your investment stands, even from another time zone.',
  },
  {
    icon: ShieldCheck,
    title: 'Uncompromised Quality',
    text: 'From the foundation to the finishing touches, we hold the highest standards of craftsmanship, so you can trust what you cannot inspect every week.',
  },
  {
    icon: Clock,
    title: 'Timely Project Delivery',
    text: 'We are committed to delivering on time, surpassing industry standards, for a hassle-free experience whether you live here or abroad.',
  },
  {
    icon: Heart,
    title: 'Customer-Centric Approach',
    text: 'Your needs sit at the heart of everything we do. Our team is here to guide you at every step of the journey.',
  },
  {
    icon: Gem,
    title: 'Exquisite Design Excellence',
    text: 'Best-in-class space planning with natural light, ventilation, lush greenery and open spaces.',
  },
  {
    icon: Sparkles,
    title: 'Enriched Lifestyles',
    text: 'Lifestyle amenities and features that make your home an extension of the way you live, and great value for money.',
  },
];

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

function WhyInfinium() {
  return (
    <section className="bg-white text-[#292566]">
      <div className="mx-auto max-w-360 px-6 py-16 sm:px-10 lg:px-14.5 lg:py-24">
        <Eyebrow light={false}>The Infinium Promise</Eyebrow>
        <h2 className="font-primary max-w-190 text-[34px] leading-[1.1] font-normal tracking-[-0.02em] sm:text-[42px] lg:text-[48px]">
          Why NRIs Trust the House of Infinium
        </h2>

        <div className="mt-12 grid grid-cols-1 gap-x-12 gap-y-0 md:grid-cols-2 lg:grid-cols-3">
          {reasons.map(({ icon: Icon, title, text }) => (
            <div key={title} className="border-t border-[#292566]/25 py-8 pr-4">
              <Icon size={26} strokeWidth={1.2} className="mb-5" />
              <h3 className="font-primary text-[20px] leading-[1.3] font-normal">{title}</h3>
              <p className="mt-3 text-[14px] leading-[1.8] text-[#292566]/70">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WhyInfinium;
