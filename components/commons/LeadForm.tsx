'use client';

import { FormEvent, useState } from 'react';
import { cn } from '@/lib/utils';

const field =
  'w-full border-0 border-b border-neutral-300 bg-transparent py-3 text-sm outline-none transition placeholder:text-neutral-400 focus:border-[#b9825a]';

const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'];

type Props = {
  source?: string; // for lead tracking, e.g. "header-popup"
  onSuccess?: () => void;
};

export default function EnquiryForm({ source = 'website', onSuccess }: Props) {
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'error'>('idle');
  const [error, setError] = useState('');

  async function handle(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = Object.fromEntries(new FormData(form)) as Record<string, string>;

    // Capture campaign tags from the URL, useful for lead tracking in a CRM
    const params = new URLSearchParams(window.location.search);
    const utm = Object.fromEntries(
      UTM_KEYS.filter((k) => params.get(k)).map((k) => [k, params.get(k)!]),
    );

    setStatus('sending');
    setError('');
    try {
      const res = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...fd, source, pageUrl: window.location.href, utm }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok) throw new Error(data?.message || 'Something went wrong. Please try again.');

      form.reset();
      setStatus('done');
      onSuccess?.();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
      setStatus('error');
    }
  }

  return (
    <form onSubmit={handle} className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
      <input
        className={field}
        name="name"
        placeholder="Your Name"
        required
        aria-label="Your name"
      />
      <input
        className={field}
        name="email"
        type="email"
        placeholder="Email Address"
        required
        aria-label="Email address"
      />
      <input
        className={field}
        name="phone"
        type="tel"
        inputMode="tel"
        autoComplete="tel"
        placeholder="Phone *"
        required
        maxLength={15}
        pattern="\+?[0-9]{10,14}"
        title="Enter a valid phone number (10 to 14 digits, optional + at the start)"
        aria-label="Phone"
        onInput={(e) => {
          const el = e.currentTarget;
          // keep only digits, and allow a single "+" at the very start
          el.value = el.value.replace(/[^\d+]/g, '').replace(/(?!^)\+/g, '');
        }}
      />
      <input
        className={field}
        name="subject"
        placeholder="Subject (Optional)"
        aria-label="Subject"
      />
      <textarea
        className={cn(field, 'sm:col-span-2')}
        name="message"
        rows={3}
        placeholder="Type Your Message"
        aria-label="Message"
      />

      {/* Honeypot: hidden from people, bots fill it */}
      <input
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />

      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <button
          type="submit"
          disabled={status === 'sending'}
          className="rounded-full bg-[#b9825a] px-6 py-2.5 text-sm text-white transition hover:bg-[#a37049] disabled:opacity-60"
        >
          {status === 'sending' ? 'Sending...' : 'Submit now'}
        </button>
        <p
          role="status"
          className={cn('text-sm', status === 'error' ? 'text-red-600' : 'text-neutral-600')}
        >
          {status === 'done' && "Thank you, we'll be in touch."}
          {status === 'error' && error}
        </p>
      </div>
    </form>
  );
}
