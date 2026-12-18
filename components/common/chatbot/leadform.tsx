'use client';

import { FormEvent, useState } from 'react';
import { motion } from 'framer-motion';
import { NAME_RE, PHONE_RE, normalizePhone } from '@/lib/leadValidation';

type Props = {
  project: string;
  submitting: boolean;
  serverError: string | null;
  onSubmit: (values: { name: string; phone: string }) => void;
  onChangeProject: () => void;
};

const inputClass =
  'border-border bg-brand-navy/4 text-foreground placeholder:text-text-secondary focus:border-brand-gold focus:ring-brand-gold/30 h-11 w-full rounded-xl border px-3.5 text-[14px] transition outline-none focus:ring-2 disabled:opacity-60 sm:text-[13px]';

export function LeadForm({ project, submitting, serverError, onSubmit, onChangeProject }: Props) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting) return;

    const next: { name?: string; phone?: string } = {};
    if (!NAME_RE.test(name.trim())) next.name = 'Enter a valid name (letters and spaces only).';
    if (!PHONE_RE.test(normalizePhone(phone))) next.phone = 'Enter a valid 10-digit mobile number.';

    setErrors(next);
    if (next.name || next.phone) return;

    onSubmit({ name: name.trim(), phone });
  };

  return (
    <motion.form
      onSubmit={handleSubmit}
      noValidate
      initial={{ opacity: 0, y: 14, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ type: 'spring', stiffness: 320, damping: 28 }}
      className="border-border bg-background ml-9 space-y-3 rounded-2xl rounded-bl-md border p-3.5 shadow-sm"
    >
      <div>
        <p className="text-text-secondary text-[11px]">Selected project</p>
        <p className="text-brand-navy text-[13px] leading-snug font-medium">{project}</p>
        <button
          type="button"
          onClick={onChangeProject}
          disabled={submitting}
          className="text-brand-blue mt-1 text-[11px] underline disabled:opacity-50"
        >
          Change project
        </button>
      </div>

      <div>
        <label htmlFor="lead-name" className="text-brand-navy mb-1 block text-[12px] font-medium">
          Name
        </label>
        <input
          id="lead-name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your full name"
          autoComplete="name"
          disabled={submitting}
          aria-invalid={!!errors.name}
          className={inputClass}
        />
        {errors.name && <p className="mt-1 text-[11px] text-red-600">{errors.name}</p>}
      </div>

      <div>
        <label htmlFor="lead-phone" className="text-brand-navy mb-1 block text-[12px] font-medium">
          Mobile number
        </label>
        <input
          id="lead-phone"
          type="tel"
          inputMode="numeric"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="10-digit mobile number"
          autoComplete="tel"
          maxLength={15}
          disabled={submitting}
          aria-invalid={!!errors.phone}
          className={inputClass}
        />
        {errors.phone && <p className="mt-1 text-[11px] text-red-600">{errors.phone}</p>}
      </div>

      {serverError && (
        <p role="alert" className="text-[12px] text-red-600">
          {serverError}
        </p>
      )}

      <motion.button
        type="submit"
        disabled={submitting}
        whileTap={{ scale: 0.97 }}
        className="bg-brand-gold text-background hover:bg-brand-blue h-11 w-full rounded-xl text-[13px] font-medium transition-colors disabled:opacity-60"
      >
        {submitting ? 'Submitting...' : 'Submit'}
      </motion.button>
    </motion.form>
  );
}
