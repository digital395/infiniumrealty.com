'use client';

import { useState } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Plus } from 'lucide-react';

const EASE = [0.22, 1, 0.36, 1] as const;

/* ------------------------------------------------------------------ */
/* Glass text                                                          */
/* ------------------------------------------------------------------ */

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
  const reduceMotion = useReducedMotion();
  const shine = animateShine && !reduceMotion;

  return (
    <span className="relative isolate inline-block">
      <span
        className="relative inline-block pb-[0.1em]"
        style={{
          ...clip,
          backgroundColor: '#292566',
          backgroundImage:
            'linear-gradient(180deg, #3b3585 0%, #292566 45%, #1a1744 100%)',
          filter:
            'drop-shadow(0 1px 0 rgba(255,255,255,0.35)) drop-shadow(0 10px 20px rgba(41,37,102,0.22))',
        }}
      >
        {children}
      </span>

      {shine && (
        <motion.span
          aria-hidden
          className="pointer-events-none absolute inset-0 inline-block pb-[0.1em]"
          style={{
            ...clip,
            backgroundImage:
              'linear-gradient(105deg, transparent 0%, transparent 38%, rgba(187,135,83,0.15) 43%, rgba(187,135,83,0.9) 48%, rgba(255,226,170,1) 50%, rgba(187,135,83,0.8) 52%, rgba(187,135,83,0.15) 57%, transparent 62%, transparent 100%)',
            backgroundSize: '280% 100%',
            backgroundRepeat: 'no-repeat',
          }}
          initial={{ backgroundPosition: '120% 50%' }}
          animate={{ backgroundPosition: ['120% 50%', '-120% 50%'] }}
          transition={{ duration, repeat: Infinity, ease: 'linear' }}
        >
          {children}
        </motion.span>
      )}
    </span>
  );
}

function Eyebrow({ children, light = true }: { children: ReactNode; light?: boolean }) {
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

const faqs = [
  {
    question: 'Can NRIs buy property in Coimbatore?',
    answer:
      'Yes. NRIs can generally buy residential apartments and villas in India. Our team will explain the process for the project you choose, and we recommend confirming the latest regulations with your legal or financial advisor.',
  },
  {
    question: 'Can I buy a home without travelling to India?',
    answer:
      'Many NRIs complete the process with support from our team and, where required, a power of attorney for a trusted representative. Speak to us and we will outline the options for your situation.',
  },
  {
    question: 'Which documents do I need to book?',
    answer:
      'Typically a valid passport with visa or OCI/PIO card, PAN, overseas address proof, photographs and bank details. Our team will share the exact checklist when you enquire.',
  },
  {
    question: 'How can I make payments from abroad?',
    answer:
      'Payments are typically made through banking channels such as NRE / NRO accounts or inward remittance. Our team will share the payment schedule and details for your chosen project.',
  },
  {
    question: 'Is there a home suitable for my parents in Coimbatore?',
    answer:
      'Yes. Infinium Onelife is our active retirement community, designed for comfortable, community-oriented living for seniors. Ask our team for details.',
  },
  {
    question: 'How do I stay updated on construction progress?',
    answer:
      'We believe in open, transparent communication with our customers. Our team will keep you informed on project progress, and you can reach us anytime by phone, email or WhatsApp.',
  },
];

/* ------------------------------------------------------------------ */
/* Section                                                             */
/* ------------------------------------------------------------------ */

function NriFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-white text-[#292566]">
      <div className="mx-auto grid max-w-360 grid-cols-1 gap-10 px-6 py-16 sm:px-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20 lg:px-14.5 lg:py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, ease: EASE }}
        >
          <Eyebrow light={false}>NRI FAQs</Eyebrow>
          <h2 className="font-primary text-[34px] leading-[1.1] font-normal tracking-[-0.02em] sm:text-[42px] lg:text-[48px]">
            <GlassText duration={7}>Questions NRIs</GlassText>
            <br />
            <GlassText duration={7}>Often Ask</GlassText>
          </h2>
          <p className="mt-6 max-w-105 text-[12px] leading-[1.8] font-medium tracking-[0.075em] text-[#292566]/65 uppercase">
            General guidance only. Please consult your legal or financial advisor for the latest
            regulations and tax implications.
          </p>
        </motion.div>

        <div>
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <motion.div
                key={faq.question}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.6, delay: index * 0.06, ease: EASE }}
                className="group relative border-b border-[#292566]/40"
              >
                {/* Gold line draws in under the open question */}
                <span
                  aria-hidden
                  className={`absolute -bottom-px left-0 h-px w-full origin-left bg-brand-gold transition-transform duration-500 ease-out ${
                    isOpen ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />

                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${index}`}
                  className="flex w-full cursor-pointer items-center justify-between gap-6 py-5 text-left"
                >
                  <span
                    className={`font-primary text-[17px] leading-[1.4] font-normal transition-transform duration-300 ease-out group-hover:translate-x-1 sm:text-[18px] lg:text-[19px] ${
                      isOpen ? 'translate-x-1' : ''
                    }`}
                  >
                    {faq.question}
                  </span>
                  <span
                    className={`flex h-6 w-6 shrink-0 items-center justify-center transition-all duration-300 ease-out ${
                      isOpen ? 'rotate-45 text-brand-gold' : 'rotate-0'
                    }`}
                  >
                    <Plus size={17} strokeWidth={1.2} />
                  </span>
                </button>

                <div
                  id={`faq-panel-${index}`}
                  role="region"
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-150 pr-10 pb-6 text-[13px] leading-[1.8] text-[#292566]/70 sm:text-[14px]">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default NriFaq;
