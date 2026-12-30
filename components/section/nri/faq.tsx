'use client';

import { useId, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Plus } from 'lucide-react';

import Eyebrow from '@/utils/Eyebrow';
import GlassText from '@/utils/GlassText';
import { reveal } from '@/utils/reveal';
import type { NriFaqData, NriFaqItem } from '@/types/nri';

interface FaqItemProps {
  faq: NriFaqItem;
  index: number;
  baseId: string;
  isOpen: boolean;
  reduced: boolean;
  onToggle: (index: number) => void;
}

function FaqItem({ faq, index, baseId, isOpen, reduced, onToggle }: FaqItemProps) {
  const buttonId = `${baseId}-button-${index}`;
  const panelId = `${baseId}-panel-${index}`;

  return (
    <motion.div
      {...reveal(reduced, { y: 16, duration: 0.6, delay: index * 0.06 })}
      className="group relative border-b border-[#292566]/40"
    >
      {/* Gold line draws in under the open question */}
      <span
        aria-hidden
        className={`bg-brand-gold absolute -bottom-px left-0 h-px w-full origin-left transition-transform duration-500 ease-out ${
          isOpen ? 'scale-x-100' : 'scale-x-0'
        }`}
      />

      <button
        id={buttonId}
        type="button"
        onClick={() => onToggle(index)}
        aria-expanded={isOpen}
        aria-controls={panelId}
        className="flex w-full cursor-pointer items-center justify-between gap-5 py-4 text-left lg:py-4.5"
      >
        <span
          className={`font-primary text-[19px] leading-[1.35] font-normal transition-transform duration-300 ease-out group-hover:translate-x-1 sm:text-[20px] lg:text-[22px] 2xl:text-[24px] ${
            isOpen ? 'translate-x-1' : ''
          }`}
        >
          {faq.question}
        </span>
        <span
          aria-hidden
          className={`flex h-8 w-8 shrink-0 items-center justify-center transition-all duration-300 ease-out ${
            isOpen ? 'text-brand-gold rotate-45' : 'rotate-0'
          }`}
        >
          <Plus size={22} strokeWidth={1.3} />
        </span>
      </button>

      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        className={`grid transition-all duration-300 ease-in-out ${
          isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden">
          <p className="max-w-2xl pr-10 pb-5 text-[15px] leading-[1.7] text-[#292566]/80 sm:text-[16px] lg:text-[17px] 2xl:max-w-3xl 2xl:text-[18px]">
            {faq.answer}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

function NriFaq({ data }: { data: NriFaqData }) {
  const { eyebrow, headingLines, disclaimer, items } = data;
  const reduced = useReducedMotion() ?? false;
  const baseId = useId();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const handleToggle = (index: number) =>
    setOpenIndex((current) => (current === index ? null : index));

  return (
    <section className="bg-white text-[#292566]">
      <div className="mx-auto grid max-w-360 grid-cols-1 gap-6 px-5 py-10 sm:px-10 sm:py-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:px-14.5 lg:py-16">
        <motion.div {...reveal(reduced, { y: 20, duration: 0.7 })}>
          <Eyebrow>{eyebrow}</Eyebrow>

          <h2 className="font-primary text-[clamp(22px,6.6vw,42px)] leading-[1.15] font-normal tracking-[-0.02em] lg:text-[clamp(30px,3.3vw,50px)]">
            <GlassText duration={7}>
              {headingLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </GlassText>
          </h2>

          <p className="mt-4 max-w-md text-[13px] leading-[1.7] font-medium tracking-[0.06em] text-[#292566]/80 uppercase sm:text-[14px] 2xl:max-w-lg 2xl:text-[15px]">
            {disclaimer}
          </p>
        </motion.div>

        <div>
          {items.map((faq, index) => (
            <FaqItem
              key={faq.question}
              faq={faq}
              index={index}
              baseId={baseId}
              isOpen={openIndex === index}
              reduced={reduced}
              onToggle={handleToggle}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default NriFaq;
