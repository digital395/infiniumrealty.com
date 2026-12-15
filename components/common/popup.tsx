'use client';

import { useEffect, useId, useRef } from 'react';
import { AnimatePresence, LazyMotion, domAnimation, m, useReducedMotion } from 'framer-motion';
import { ArrowRight, Download, X } from 'lucide-react';

import ContactForm from './enquiry';

/*
 * Scale tiers (same as Footer):
 *   base → sm → lg → 2xl (1536px) → 120rem (1920px+) → 160rem (2560px+)
 */

const ease = [0.22, 1, 0.36, 1] as const;

const FOCUSABLE =
  'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';

type EnquiryModalProps = {
  open: boolean;
  onClose: () => void;
  isDownload?: boolean;
  brochureUrl?: string;
  projectName?: string;
};

export default function EnquiryModal({
  open,
  onClose,
  isDownload = false,
  brochureUrl,
  projectName = 'Infinium Realty',
}: EnquiryModalProps) {
  const reduce = useReducedMotion() ?? false;
  const titleId = useId();

  const dialogRef = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!open) return;

    const opener = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = 'hidden';

    const focusTimer = requestAnimationFrame(() => {
      dialogRef.current?.focus();
    });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onCloseRef.current();
        return;
      }

      if (event.key !== 'Tab' || !dialogRef.current) return;

      const items = Array.from(dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
        (el) => el.offsetParent !== null,
      );

      if (!items.length) return;

      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;

      if (event.shiftKey && (active === first || active === dialogRef.current)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);

    return () => {
      cancelAnimationFrame(focusTimer);
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
      opener?.focus?.();
    };
  }, [open]);

  const title = isDownload ? 'Get the Brochure' : 'Make an Enquiry';

  const description = isDownload
    ? 'Get complete project details, specifications and pricing.'
    : 'Share your details and our property specialist will contact you shortly.';

  return (
    <LazyMotion features={domAnimation}>
      <AnimatePresence>
        {open && (
          <>
            {/* Backdrop */}
            <m.div
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduce ? 0 : 0.25 }}
              className="fixed inset-0 z-200 bg-[#102d52]/60 backdrop-blur-md"
            />

            {/* Modal wrapper (respects notches / safe areas on phones) */}
            <div
              className="fixed inset-0 z-201 flex items-center justify-center overflow-y-auto p-3 pt-[max(0.75rem,env(safe-area-inset-top))] pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:p-5 lg:p-8 min-[120rem]:p-12"
              onMouseDown={(event) => {
                if (event.target === event.currentTarget) onClose();
              }}
            >
              <m.div
                ref={dialogRef}
                role="dialog"
                aria-modal="true"
                aria-labelledby={titleId}
                tabIndex={-1}
                initial={reduce ? false : { opacity: 0, y: 28, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={reduce ? undefined : { opacity: 0, y: 18, scale: 0.985 }}
                transition={{ duration: reduce ? 0 : 0.34, ease }}
                className="relative flex max-h-[calc(100dvh-24px)] w-full max-w-md overflow-hidden rounded-[18px] bg-white shadow-[0_30px_100px_rgba(16,45,82,0.28)] outline-none sm:max-h-[calc(100dvh-40px)] sm:max-w-xl sm:rounded-[22px] lg:max-w-4xl 2xl:max-w-5xl min-[120rem]:max-h-[calc(100dvh-96px)] min-[120rem]:max-w-6xl min-[120rem]:rounded-[28px] min-[160rem]:max-w-384 min-[160rem]:rounded-[36px]"
              >
                {/* Gold accent */}
                <div className="absolute inset-x-0 top-0 z-10 h-1 bg-[#bd8b55] min-[160rem]:h-1.5" />

                {/* LEFT — intro panel (desktop and up) */}
                <div className="bg-brand-navy relative hidden w-[38%] shrink-0 overflow-hidden p-9 lg:flex lg:flex-col lg:justify-between xl:p-11 min-[120rem]:p-14 min-[160rem]:p-20">
                  <div className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full border border-white/10 min-[120rem]:h-96 min-[120rem]:w-96" />
                  <div className="pointer-events-none absolute -bottom-32 -left-24 h-72 w-72 rounded-full border border-[#bd8b55]/20 min-[120rem]:h-112 min-[120rem]:w-md" />

                  <div className="relative z-10">
                    <div className="mb-8 flex h-11 w-11 items-center justify-center rounded-full border border-[#bd8b55]/40 bg-[#bd8b55]/10 min-[120rem]:mb-10 min-[120rem]:h-14 min-[120rem]:w-14 min-[160rem]:h-20 min-[160rem]:w-20">
                      {isDownload ? (
                        <Download
                          strokeWidth={1.7}
                          className="h-4.75 w-4.75 text-[#d4a16b] min-[120rem]:h-6 min-[120rem]:w-6 min-[160rem]:h-8 min-[160rem]:w-8"
                        />
                      ) : (
                        <ArrowRight
                          strokeWidth={1.7}
                          className="h-4.75 w-4.75 text-[#d4a16b] min-[120rem]:h-6 min-[120rem]:w-6 min-[160rem]:h-8 min-[160rem]:w-8"
                        />
                      )}
                    </div>

                    <p className="text-[10px] font-semibold tracking-[0.24em] text-[#d4a16b] uppercase 2xl:text-[11px] min-[120rem]:text-[13px] min-[160rem]:text-[17px]">
                      {projectName}
                    </p>

                    <h2 className="mt-4 max-w-xs text-3xl leading-[1.12] font-medium tracking-[-0.035em] text-balance text-white xl:text-[36px] min-[120rem]:max-w-md min-[120rem]:text-[46px] min-[160rem]:max-w-xl min-[160rem]:text-[64px]">
                      {isDownload
                        ? 'Your project brochure awaits.'
                        : 'Let’s find the right property for you.'}
                    </h2>

                    <p className="mt-5 max-w-xs text-sm leading-6 text-white/65 min-[120rem]:max-w-md min-[120rem]:text-[17px] min-[120rem]:leading-8 min-[160rem]:max-w-xl min-[160rem]:text-[22px] min-[160rem]:leading-10">
                      {isDownload
                        ? 'Leave your details and receive the latest project information directly from our team.'
                        : 'Tell us what you are looking for and our team will help you with availability, pricing and project details.'}
                    </p>
                  </div>

                  <div className="relative z-10 pt-8">
                    <div className="mb-4 h-px w-12 bg-[#bd8b55] min-[160rem]:w-20" />
                    <p className="text-xs leading-5 text-white/45 min-[120rem]:text-sm min-[120rem]:leading-6 min-[160rem]:text-lg min-[160rem]:leading-8">
                      Trusted property guidance
                      <br />
                      from the Infinium Realty team.
                    </p>
                  </div>
                </div>

                {/* RIGHT — Form */}
                <div className="flex min-w-0 flex-1 flex-col">
                  {/* Header */}
                  <div className="flex shrink-0 items-start justify-between border-b border-[#eee9e4] px-4 py-4 min-[30rem]:px-5 min-[30rem]:py-5 sm:px-7 sm:py-6 lg:px-9 min-[120rem]:px-12 min-[120rem]:py-8 min-[160rem]:px-16 min-[160rem]:py-11">
                    <div className="min-w-0 pr-3 sm:pr-4">
                      <div className="flex items-center gap-2 lg:hidden">
                        {isDownload && (
                          <Download
                            size={17}
                            strokeWidth={1.8}
                            className="shrink-0 text-[#bd8b55]"
                          />
                        )}
                        <p className="truncate text-[10px] font-semibold tracking-[0.18em] text-[#bd8b55] uppercase">
                          {projectName}
                        </p>
                      </div>

                      <p className="hidden text-[10px] font-semibold tracking-[0.2em] text-[#bd8b55] uppercase lg:block 2xl:text-[11px] min-[120rem]:text-[13px] min-[160rem]:text-[17px]">
                        {projectName}
                      </p>

                      <h2
                        id={titleId}
                        className="mt-1 text-[21px] leading-tight font-semibold tracking-tight text-[#173c70] min-[30rem]:text-[24px] sm:text-[27px] 2xl:text-[30px] min-[120rem]:text-[38px] min-[160rem]:text-[52px]"
                      >
                        {title}
                      </h2>

                      <p className="mt-1.5 max-w-lg text-[12.5px] leading-5 text-[#77716c] sm:text-[13px] 2xl:text-[14px] min-[120rem]:mt-2.5 min-[120rem]:max-w-2xl min-[120rem]:text-[17px] min-[120rem]:leading-7 min-[160rem]:text-[22px] min-[160rem]:leading-9">
                        {description}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={onClose}
                      aria-label="Close enquiry popup"
                      className="text-brand-navy flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#e8e2dc] bg-white transition-all duration-200 hover:border-[#bd8b55]/40 hover:bg-[#bd8b55]/5 hover:text-[#bd8b55] focus-visible:ring-2 focus-visible:ring-[#bd8b55] focus-visible:ring-offset-2 focus-visible:outline-none sm:h-9 sm:w-9 min-[120rem]:h-12 min-[120rem]:w-12 min-[160rem]:h-16 min-[160rem]:w-16"
                    >
                      <X
                        strokeWidth={1.8}
                        className="h-4.5 w-4.5 min-[120rem]:h-6 min-[120rem]:w-6 min-[160rem]:h-8 min-[160rem]:w-8"
                      />
                    </button>
                  </div>

                  {/* Form content */}
                  <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-4 min-[30rem]:px-5 min-[30rem]:py-5 sm:px-7 sm:py-6 lg:px-9 lg:py-7 min-[120rem]:px-12 min-[120rem]:py-10 min-[160rem]:px-16 min-[160rem]:py-14">
                    <ContactForm
                      isDownload={isDownload}
                      brochureUrl={brochureUrl}
                      onSuccess={onClose}
                    />
                  </div>

                  {/* Bottom accent */}
                  <div className="h-1 shrink-0 bg-[#bd8b55] min-[160rem]:h-1.5" />
                </div>
              </m.div>
            </div>
          </>
        )}
      </AnimatePresence>
    </LazyMotion>
  );
}
