'use client';

import { FormEvent, memo, useCallback, useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  LazyMotion,
  domAnimation,
  m,
  useReducedMotion,
  type Variants,
} from 'framer-motion';
import { ArrowRight, CheckCircle2, ChevronDown, Check } from 'lucide-react';
import { saveLeadVerification } from '@/utils/LeadVerification';

const ease = [0.22, 1, 0.36, 1] as const;

/* ---------- module-level constants (created once, never re-created per render) ---------- */

const fieldVariants: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease } },
};

const containerProps = {
  initial: 'hidden' as const,
  whileInView: 'visible' as const,
  viewport: { once: true, amount: 0.15 },
  variants: {
    hidden: {},
    visible: { transition: { staggerChildren: 0.09 } },
  } as Variants,
};

const projects = [
  { name: 'Infinium Altitude', location: 'Ganapathy' },
  { name: 'Infinium Central 16', location: 'Ramanathapuram' },
  { name: 'Infinium Harmony Apartment', location: 'Avinashi Road' },
  { name: 'Infinium Harmony Villa', location: 'Avinashi Road' },
  { name: 'Infinium Lotus Meadows - Apartment', location: 'Saravanampatti' },
  { name: 'Infinium Lotus Meadows - Villa', location: 'Saravanampatti' },
  { name: 'Infinium Onelife', location: 'Vedapatti' },
  { name: 'Infinium Crimson Crest', location: 'Peelamedu' },
].map((p) => ({
  ...p,
  label: p.location ? `${p.name} – ${p.location}` : p.name,
}));

const NAME_CHARS = /^[A-Za-z ]*$/;
const NAME_FULL = /^[A-Za-z ]+$/;
const PHONE_FULL = /^\d{10}$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/* ---------- shared responsive class strings (unchanged) ---------- */

// Row height for single-line fields
const rowH =
  'h-[56px] min-[30rem]:h-[58px] sm:h-[62px] 2xl:h-[66px] min-[120rem]:h-[82px] min-[160rem]:h-[112px]';

// Typed value text
const valueText =
  'text-[16px] min-[30rem]:text-[17px] sm:text-[18px] 2xl:text-[19px] min-[120rem]:text-[24px] min-[160rem]:text-[34px]';

// Placeholder text
const placeholderText =
  'placeholder:text-[14px] placeholder:text-[#aaa19b] sm:placeholder:text-[15px] min-[120rem]:placeholder:text-[19px] min-[160rem]:placeholder:text-[26px]';

// Floating label text
const labelText =
  'text-[13px] min-[30rem]:text-[14px] sm:text-[15px] 2xl:text-[16px] min-[120rem]:text-[19px] min-[160rem]:text-[26px]';

const labelPos = 'top-[5px] min-[120rem]:top-[6px] min-[160rem]:top-[8px]';

// PERF: `transition-all` -> `transition-colors`. Only border/background colour ever
// change on these inputs, so it looks identical but the browser stops watching
// every other property (cheaper style recalculation while typing).
const inputClass = `peer ${rowH} ${valueText} ${placeholderText} w-full border-0 border-b border-[#d9d2cc] bg-transparent px-0 pt-6 text-[#49382d] outline-none transition-colors duration-300 hover:border-[#b9854d] focus:border-[#b9854d] focus:bg-transparent min-[120rem]:pt-8 min-[160rem]:pt-12`;

const labelClass = `pointer-events-none absolute left-0 ${labelPos} ${labelText} tracking-[0.01em] text-[#9f9690] transition-colors duration-300 peer-focus:text-[#b9854d]`;

const staticLabelClass = `pointer-events-none absolute left-0 ${labelPos} ${labelText} tracking-[0.01em] text-[#9f9690]`;

const iconSm =
  'h-[13px] w-[13px] min-[120rem]:h-4 min-[120rem]:w-4 min-[160rem]:h-5 min-[160rem]:w-5';

/* ======================================================================
   Field components
   Each field is memoised, so typing in one field no longer re-renders the
   others (previously every keystroke re-rendered the whole form, including
   the dropdown and its AnimatePresence tree).
   ====================================================================== */

type TextFieldProps = {
  id: string;
  label: string;
  type: 'text' | 'email';
  autoComplete: string;
  required?: boolean;
  value: string;
  onChange: (value: string) => void;
};

const TextField = memo(function TextField({
  id,
  label,
  type,
  autoComplete,
  required,
  value,
  onChange,
}: TextFieldProps) {
  return (
    <m.div variants={fieldVariants} className="relative min-w-0">
      <label htmlFor={id} className={labelClass}>
        {label}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        required={required}
        autoComplete={autoComplete}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={inputClass}
      />
    </m.div>
  );
});

const PhoneField = memo(function PhoneField({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <m.div variants={fieldVariants} className="relative min-w-0">
      <label htmlFor="phone" className={staticLabelClass}>
        Phone *
      </label>

      <div
        className={`flex ${rowH} items-end border-b border-[#d9d2cc] transition-colors duration-300 focus-within:border-[#b9854d] hover:border-[#b9854d]`}
      >
        <span
          className={`flex items-center border-r border-[#ddd6d0] pr-3 text-[#7f756e] ${valueText} h-9 min-[120rem]:h-12 min-[120rem]:pr-4 min-[160rem]:h-16`}
        >
          +91
        </span>

        <input
          id="phone"
          name="phone"
          type="tel"
          required
          autoComplete="tel-national"
          inputMode="numeric"
          maxLength={10}
          value={value}
          onChange={(e) => onChange(e.target.value.replace(/\D/g, '').slice(0, 10))}
          className={`${valueText} ${placeholderText} h-9 min-w-0 flex-1 border-0 bg-transparent px-3 text-[#49382d] outline-none min-[120rem]:h-12 min-[120rem]:px-4 min-[160rem]:h-16`}
        />

        {value.length === 10 && (
          <span className="mr-1 mb-2 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#bd8b55]/10 text-[#bd8b55] min-[120rem]:mb-3 min-[120rem]:h-7 min-[120rem]:w-7 min-[160rem]:h-9 min-[160rem]:w-9">
            <Check strokeWidth={2} className={iconSm} />
          </span>
        )}
      </div>

      {value.length > 0 && value.length < 10 && (
        <p className="mt-1.5 text-[12px] text-[#b77e45] sm:text-[13px] 2xl:text-[14px] min-[120rem]:text-[16px] min-[160rem]:text-[21px]">
          {10 - value.length} digits remaining
        </p>
      )}
    </m.div>
  );
});

const ProjectSelect = memo(function ProjectSelect({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: string) => void;
}) {
  const shouldReduceMotion = useReducedMotion();

  // PERF: open/close state lives here, so opening the list re-renders only this
  // component, not the whole form.
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const onPointerDown = (event: PointerEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        // keep Escape from also closing the modal while the list is open
        event.stopPropagation();
        setOpen(false);
      }
    };

    document.addEventListener('pointerdown', onPointerDown, { passive: true });
    document.addEventListener('keydown', onKey, true);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKey, true);
    };
  }, [open]);

  return (
    <m.div variants={fieldVariants} className="relative min-w-0">
      <div className="relative z-30" ref={wrapRef}>
        <span id="project-label" className={`${staticLabelClass} z-10`}>
          Interested Project *
        </span>

        <button
          id="project"
          type="button"
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-labelledby="project-label project"
          onClick={() => setOpen((prev) => !prev)}
          className={`group flex ${rowH} ${valueText} w-full items-end justify-between border-0 border-b bg-transparent px-0 pt-5 pb-2 text-left transition-colors duration-300 outline-none min-[120rem]:pb-3 min-[160rem]:pb-4 ${
            open ? 'border-[#b9854d]' : 'border-[#d9d2cc] hover:border-[#b9854d]'
          }`}
        >
          <span
            className={`truncate text-[15px] sm:text-[15px] 2xl:text-[16px] min-[120rem]:text-[20px] min-[160rem]:text-[28px] ${
              value ? 'text-[#49382d]' : 'text-[#aaa19b]'
            }`}
          >
            {value || ''}
          </span>

          {/* PERF: chevron rotation is a plain CSS transform transition (GPU),
              no JS animation needed. Same 0.25s rotation as before. */}
          <span
            className={`ml-3 shrink-0 text-[#9f9690] transition-transform duration-250 ease-out ${
              open ? 'rotate-180' : 'rotate-0'
            }`}
          >
            <ChevronDown
              strokeWidth={1.5}
              className="h-4.75 w-4.75 min-[120rem]:h-6 min-[120rem]:w-6 min-[160rem]:h-8 min-[160rem]:w-8"
            />
          </span>
        </button>

        <AnimatePresence>
          {open && (
            <m.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.22, ease }}
              role="listbox"
              aria-label="Select interested project"
              className="absolute top-full right-0 left-0 z-50 mt-2 overflow-hidden rounded-lg border border-[#e4ddd7] bg-white p-2 shadow-[0_15px_40px_rgba(65,45,30,0.12)] min-[120rem]:rounded-xl min-[120rem]:p-3 min-[160rem]:p-4"
            >
              <div className="max-h-56 overflow-y-auto overscroll-contain sm:max-h-65 min-[120rem]:max-h-96 min-[160rem]:max-h-136">
                {projects.map((item, index) => {
                  const isSelected = value === item.label;

                  return (
                    <m.button
                      key={item.name}
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      initial={shouldReduceMotion ? false : { opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: 0.25,
                        delay: shouldReduceMotion ? 0 : index * 0.035,
                      }}
                      onClick={() => {
                        onChange(item.label);
                        setOpen(false);
                      }}
                      className={`flex w-full items-center justify-between gap-3 rounded-md px-3 py-3 text-left transition-colors sm:px-4 min-[120rem]:px-6 min-[120rem]:py-4 min-[160rem]:px-8 min-[160rem]:py-6 ${
                        isSelected ? 'bg-[#bd8b55]/10' : 'hover:bg-[#f8f2ec]'
                      }`}
                    >
                      <span className="flex min-w-0 flex-col">
                        <span className="text-[15px] text-[#49382d] sm:text-[16px] 2xl:text-[17px] min-[120rem]:text-[21px] min-[160rem]:text-[29px]">
                          {item.name}
                        </span>
                        <span className="mt-0.5 text-[13px] text-[#96877b] sm:text-[14px] 2xl:text-[15px] min-[120rem]:text-[18px] min-[160rem]:text-[25px]">
                          {item.location}
                        </span>
                      </span>

                      {isSelected && (
                        <Check className="h-4.25 w-4.25 shrink-0 text-[#bd8b55] min-[120rem]:h-5 min-[120rem]:w-5 min-[160rem]:h-7 min-[160rem]:w-7" />
                      )}
                    </m.button>
                  );
                })}
              </div>
            </m.div>
          )}
        </AnimatePresence>
      </div>
    </m.div>
  );
});

const MessageField = memo(function MessageField({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <m.div variants={fieldVariants} className="relative min-w-0 sm:col-span-2">
      <label htmlFor="message" className={labelClass}>
        Your Message
      </label>
      <textarea
        id="message"
        name="message"
        rows={3}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`${valueText} ${placeholderText} peer min-h-26.25 w-full resize-none border-0 border-b border-[#d9d2cc] bg-transparent px-0 pt-7 pb-3 leading-relaxed text-[#49382d] transition-colors duration-300 outline-none hover:border-[#b9854d] focus:border-[#b9854d] focus:bg-transparent sm:min-h-28.75 min-[120rem]:min-h-40 min-[120rem]:pt-10 min-[160rem]:min-h-56 min-[160rem]:pt-14`}
      />
    </m.div>
  );
});

const SubmitButton = memo(function SubmitButton({
  disabled,
  submitting,
  reduceMotion,
}: {
  disabled: boolean;
  submitting: boolean;
  reduceMotion: boolean;
}) {
  return (
    <m.div variants={fieldVariants} className="flex justify-center sm:col-span-2">
      <m.button
        type="submit"
        disabled={disabled}
        whileHover={reduceMotion || disabled ? undefined : { y: -2, scale: 1.02 }}
        whileTap={reduceMotion || disabled ? undefined : { scale: 0.97 }}
        className="group inline-flex h-12 w-full max-w-xs min-w-34 items-center justify-between gap-4 rounded-full bg-[#bd8b55] py-1.5 pr-1.5 pl-6 text-[15px] tracking-wide text-white shadow-[0_8px_20px_rgba(189,139,85,0.18)] transition-all duration-300 hover:bg-[#a97642] hover:shadow-[0_12px_25px_rgba(189,139,85,0.25)] disabled:cursor-not-allowed disabled:opacity-90 disabled:shadow-none min-[30rem]:w-auto min-[30rem]:max-w-none 2xl:h-14 2xl:text-[16px] min-[120rem]:h-18 min-[120rem]:min-w-52 min-[120rem]:gap-6 min-[120rem]:pr-2 min-[120rem]:pl-9 min-[120rem]:text-[21px] min-[160rem]:h-24 min-[160rem]:min-w-72 min-[160rem]:pr-3 min-[160rem]:pl-12 min-[160rem]:text-[29px]"
      >
        <span>{submitting ? 'Submitting...' : 'Submit Now'}</span>

        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#bd8b55] transition-transform duration-300 group-hover:translate-x-0.5 2xl:h-11 2xl:w-11 min-[120rem]:h-14 min-[120rem]:w-14 min-[160rem]:h-18 min-[160rem]:w-18">
          <ArrowRight
            strokeWidth={1.8}
            className="h-4.5 w-4.5 min-[120rem]:h-6 min-[120rem]:w-6 min-[160rem]:h-8 min-[160rem]:w-8"
          />
        </span>
      </m.button>
    </m.div>
  );
});

/* ======================================================================
   Form
   ====================================================================== */

type ContactFormProps = {
  isDownload?: boolean;
  brochureUrl?: string;
  projectName?: string;
  onSuccess?: () => void;
};

export default function ContactForm({
  isDownload = false,
  brochureUrl,
  projectName,
  onSuccess,
}: ContactFormProps) {
  const shouldReduceMotion = !!useReducedMotion();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [project, setProject] = useState(projectName ?? '');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  // Hard guard against double submits (state updates are async, a ref is not)
  const submittingRef = useRef(false);

  // Stable handlers -> memoised fields skip re-rendering
  const handleName = useCallback((value: string) => {
    if (NAME_CHARS.test(value)) setName(value);
  }, []);
  const handleEmail = useCallback((value: string) => setEmail(value), []);
  const handlePhone = useCallback((value: string) => setPhone(value), []);
  const handleProject = useCallback((value: string) => setProject(value), []);
  const handleMessage = useCallback((value: string) => setMessage(value), []);
  useEffect(() => {
    if (isDownload && projectName) {
      setProject(projectName);
    }
  }, [isDownload, projectName]);
  // Validation (cheap, regexes are hoisted)
  const isNameValid = NAME_FULL.test(name.trim());
  const isPhoneValid = PHONE_FULL.test(phone);
  const isEmailValid = email.trim() === '' || EMAIL_RE.test(email.trim());
  const isProjectValid = project.length > 0;

  const isFormValid =
    isNameValid && isPhoneValid && isEmailValid && isProjectValid && !isSubmitting;

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!isFormValid || submittingRef.current) return;

    submittingRef.current = true;
    setIsSubmitting(true);
    setSuccess(false);

    try {
      const finalMessage = `I am interested in ${project}${
        message.trim() ? `\n\n${message.trim()}` : ''
      }`;

      const response = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone,
          project,
          message: message.trim(),
        }),
      });

      // don't blow up if the server answers with a non-JSON error page
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data?.message || 'Something went wrong');
      saveLeadVerification();

      setName('');
      setEmail('');
      setPhone('');
      setProject('');
      setMessage('');
      setSuccess(true);

      if (isDownload && brochureUrl) {
        const link = document.createElement('a');
        link.href = brochureUrl;
        link.download = '';
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      }

      onSuccess?.();
    } catch (error) {
      console.error('FORM SUBMIT ERROR:', error);
      alert('Unable to submit your enquiry. Please try again.');
    } finally {
      submittingRef.current = false;
      setIsSubmitting(false);
    }
  };

  return (
    // PERF: LazyMotion + `m` components ship only the DOM animation features
    // (~15kb) instead of the full `motion` bundle (~35kb+).
    <LazyMotion features={domAnimation} strict>
      <m.form
        onSubmit={handleSubmit}
        noValidate={false}
        {...(shouldReduceMotion ? {} : containerProps)}
        className="grid grid-cols-1 gap-x-5 gap-y-4 min-[30rem]:gap-y-5 sm:grid-cols-2 sm:gap-x-6 sm:gap-y-6 min-[120rem]:gap-x-10 min-[120rem]:gap-y-9 min-[160rem]:gap-x-14 min-[160rem]:gap-y-14"
      >
        <TextField
          id="name"
          label="Your Name *"
          type="text"
          autoComplete="name"
          required
          value={name}
          onChange={handleName}
        />

        <TextField
          id="email"
          label="Email Address"
          type="email"
          autoComplete="email"
          value={email}
          onChange={handleEmail}
        />

        <PhoneField value={phone} onChange={handlePhone} />

        <ProjectSelect value={project} onChange={handleProject} />

        <MessageField value={message} onChange={handleMessage} />

        <SubmitButton
          disabled={!isFormValid}
          submitting={isSubmitting}
          reduceMotion={shouldReduceMotion}
        />

        {/* Success Message */}
        {success && (
          <m.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-2 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-[14px] text-green-800 sm:col-span-2 sm:text-[15px] 2xl:text-[16px] min-[120rem]:gap-3 min-[120rem]:px-6 min-[120rem]:py-5 min-[120rem]:text-[20px] min-[160rem]:px-8 min-[160rem]:py-7 min-[160rem]:text-[27px]"
            role="status"
            aria-live="polite"
          >
            <CheckCircle2 className="h-5 w-5 shrink-0 min-[120rem]:h-7 min-[120rem]:w-7 min-[160rem]:h-9 min-[160rem]:w-9" />
            Thank you! Your enquiry has been submitted successfully.
          </m.div>
        )}
      </m.form>
    </LazyMotion>
  );
}
