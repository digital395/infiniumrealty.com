'use client';

import { createContext, ReactNode, useCallback, useContext, useEffect, useState } from 'react';
import { X } from 'lucide-react';
import EnquiryForm from '@/components/commons/LeadForm';
import { enquiryContent } from '@/components/commons/site';

const EnquiryModalContext = createContext<{ open: () => void } | null>(null);

export function useEnquiryModal() {
  const ctx = useContext(EnquiryModalContext);
  if (!ctx) {
    throw new Error('Wrap your app in <EnquiryModalProvider> in app/layout.tsx');
  }
  return ctx;
}

export default function EnquiryModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);

  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);

  // Esc to close + lock page scroll while open
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [isOpen, close]);

  return (
    <EnquiryModalContext.Provider value={{ open }}>
      {children}

      {isOpen && (
        <div
          className="fixed inset-0 z-100 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
          onClick={close}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="enquiry-modal-title"
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl sm:p-10"
          >
            <button
              type="button"
              onClick={close}
              aria-label="Close enquiry form"
              className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full text-[#1b2150] transition hover:bg-neutral-100"
            >
              <X className="h-5 w-5" />
            </button>

            <h2
              id="enquiry-modal-title"
              className="pr-10 font-serif text-3xl leading-tight text-[#1b2150] sm:text-4xl"
            >
              {enquiryContent.heading}
            </h2>
            <p className="mt-3 text-sm text-neutral-500">{enquiryContent.description}</p>

            <div className="mt-8">
              <EnquiryForm source="header-popup" onSuccess={() => setTimeout(close, 1500)} />
            </div>
          </div>
        </div>
      )}
    </EnquiryModalContext.Provider>
  );
}
