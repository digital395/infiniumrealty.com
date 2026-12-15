'use client';

import { useState } from 'react';
import { Plus, X } from 'lucide-react';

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

function NriFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-white text-[#292566]">
      <div className="mx-auto grid max-w-360 grid-cols-1 gap-10 px-6 py-16 sm:px-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20 lg:px-14.5 lg:py-24">
        <div>
          <Eyebrow light={false}>NRI FAQs</Eyebrow>
          <h2 className="font-primary text-[34px] leading-[1.1] font-normal tracking-[-0.02em] sm:text-[42px] lg:text-[48px]">
            Questions NRIs Often Ask
          </h2>
          <p className="mt-6 max-w-105 text-[12px] leading-[1.8] font-medium tracking-[0.075em] text-[#292566]/65 uppercase">
            General guidance only. Please consult your legal or financial advisor for the latest
            regulations and tax implications.
          </p>
        </div>

        <div>
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={faq.question} className="border-b border-[#292566]/40">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-6 py-5 text-left transition-opacity duration-200 hover:opacity-80"
                >
                  <span className="font-primary text-[17px] leading-[1.4] font-normal sm:text-[18px] lg:text-[19px]">
                    {faq.question}
                  </span>
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center">
                    {isOpen ? (
                      <X size={17} strokeWidth={1.2} />
                    ) : (
                      <Plus size={17} strokeWidth={1.2} />
                    )}
                  </span>
                </button>

                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-150 pr-10 pb-6 text-[13px] leading-[1.8] text-[#292566]/70 sm:text-[14px]">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
export default NriFaq;
