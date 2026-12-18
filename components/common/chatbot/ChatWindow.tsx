'use client';

import { FormEvent, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import type { ChatMessage } from '@/types/chatbot';
import { LeadForm } from './leadform';

type Props = {
  title: string;
  subtitle: string;
  mascot: string;
  placeholder: string;
  messages: ChatMessage[];
  typing: boolean;
  quickReplies: string[];
  showForm: boolean;
  submitting: boolean;
  inputDisabled: boolean;
  project: string;
  formError: string | null;
  onSubmitForm: (values: { name: string; phone: string }) => void;
  onChangeProject: () => void;
  onSend: (text: string) => void;
  onReset: () => void;
  onClose: () => void;
};

function BotAvatar({ mascot }: { mascot: string }) {
  return (
    <span className="border-border bg-brand-gold/15 relative mb-0.5 size-7 shrink-0 overflow-hidden rounded-full border">
      <Image
        src={mascot}
        alt=""
        fill
        sizes="28px"
        className="scale-125 object-contain object-bottom"
      />
    </span>
  );
}

export function ChatWindow({
  title,
  subtitle,
  mascot,
  placeholder,
  messages,
  typing,
  quickReplies,
  showForm,
  submitting,
  inputDisabled,
  project,
  formError,
  onSubmitForm,
  onChangeProject,
  onSend,
  onReset,
  onClose,
}: Props) {
  const [input, setInput] = useState('');
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Keep the newest message in view
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages, typing, quickReplies, showForm]);

  // Focus the input on desktop only (avoids popping the keyboard on phones)
  useEffect(() => {
    if (!window.matchMedia('(min-width: 640px)').matches) return;
    const t = window.setTimeout(() => inputRef.current?.focus(), 350);
    return () => window.clearTimeout(t);
  }, []);

  // Refocus after the bot replies (but never steal focus from the form)
  useEffect(() => {
    if (!typing && !inputDisabled && window.matchMedia('(min-width: 640px)').matches) {
      inputRef.current?.focus();
    }
  }, [typing, inputDisabled]);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!input.trim() || typing || inputDisabled) return;
    onSend(input);
    setInput('');
  };

  const showQuickReplies = quickReplies.length > 0 && !typing;

  return (
    <motion.div
      role="dialog"
      aria-label={title}
      aria-modal="false"
      initial={{ opacity: 0, y: 28, scale: 0.94 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 28, scale: 0.94 }}
      transition={{ type: 'spring', stiffness: 260, damping: 26 }}
      style={{ transformOrigin: 'bottom right' }}
      className="border-border bg-background font-secondary shadow-brand-navy/30 pointer-events-auto mb-2 flex h-[min(620px,calc(100svh-5.5rem))] w-full flex-col overflow-hidden rounded-3xl border shadow-2xl sm:h-[min(580px,calc(100svh-9rem))] sm:w-[min(390px,calc(100vw-1.5rem))]"
    >
      {/* Header */}
      <div className="bg-brand-navy relative shrink-0 overflow-hidden px-4 py-4">
        <div className="bg-brand-gold/25 pointer-events-none absolute -top-10 -right-8 size-32 rounded-full blur-2xl" />
        <div className="bg-brand-blue/40 pointer-events-none absolute -bottom-12 -left-6 size-28 rounded-full blur-2xl" />

        <div className="relative flex items-center gap-3">
          <div className="border-brand-gold bg-background/10 relative size-12 shrink-0 overflow-hidden rounded-full border-2">
            <Image
              src={mascot}
              alt="Chat assistant mascot"
              fill
              sizes="48px"
              className="scale-125 object-contain object-bottom"
            />
          </div>

          <div className="text-background min-w-0 flex-1 leading-tight">
            <p className="truncate text-lg">{title}</p>
            <p className="text-background/75 mt-1 flex items-center gap-1.5 text-[11px]">
              <span className="relative flex size-2">
                <span className="bg-brand-gold absolute inline-flex size-full animate-ping rounded-full opacity-70" />
                <span className="bg-brand-gold relative inline-flex size-2 rounded-full" />
              </span>
              {subtitle}
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            <motion.button
              type="button"
              onClick={onReset}
              aria-label="Restart conversation"
              whileHover={{ rotate: -90 }}
              whileTap={{ scale: 0.9 }}
              className="bg-background/10 text-background hover:bg-background/20 focus-visible:outline-brand-gold grid size-9 place-items-center rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              <svg
                viewBox="0 0 24 24"
                className="size-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
                <path d="M3 3v5h5" />
              </svg>
            </motion.button>

            <motion.button
              type="button"
              onClick={onClose}
              aria-label="Close chat"
              whileHover={{ rotate: 90 }}
              whileTap={{ scale: 0.9 }}
              className="bg-background/10 text-background hover:bg-background/20 focus-visible:outline-brand-gold grid size-9 place-items-center rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              <svg
                viewBox="0 0 24 24"
                className="size-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </motion.button>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div
        aria-live="polite"
        className="bg-brand-navy/4 min-h-0 flex-1 space-y-3 overflow-y-auto overscroll-contain px-3.5 py-4"
      >
        {messages.map((message) => {
          const isUser = message.role === 'user';
          return (
            <motion.div
              key={message.id}
              initial={{ opacity: 0, y: 14, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ type: 'spring', stiffness: 380, damping: 28 }}
              style={{ transformOrigin: isUser ? 'bottom right' : 'bottom left' }}
              className={`flex items-end gap-2 ${isUser ? 'justify-end' : 'justify-start'}`}
            >
              {!isUser && <BotAvatar mascot={mascot} />}
              <p
                className={`max-w-[80%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed whitespace-pre-wrap ${
                  isUser
                    ? 'bg-brand-navy text-background shadow-brand-navy/20 rounded-br-md shadow-md'
                    : 'border-border bg-background text-brand-navy rounded-bl-md border shadow-sm'
                }`}
              >
                {message.text}
              </p>
            </motion.div>
          );
        })}

        {/* Quick replies (categories / projects) */}
        {showQuickReplies && (
          <motion.div
            key="quick-replies"
            initial="hidden"
            animate="show"
            variants={{ show: { transition: { staggerChildren: 0.06, delayChildren: 0.15 } } }}
            className="flex flex-col items-start gap-2 pl-9"
          >
            {quickReplies.map((reply) => (
              <motion.button
                key={reply}
                type="button"
                onClick={() => onSend(reply)}
                variants={{
                  hidden: { opacity: 0, y: 10, scale: 0.9 },
                  show: { opacity: 1, y: 0, scale: 1 },
                }}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="border-brand-gold bg-background text-brand-navy hover:bg-brand-gold hover:text-background rounded-full border px-3 py-1.5 text-left text-[12px] font-medium transition-colors"
              >
                {reply}
              </motion.button>
            ))}
          </motion.div>
        )}

        {/* In-chat lead form */}
        {showForm && !typing && (
          <LeadForm
            project={project}
            submitting={submitting}
            serverError={formError}
            onSubmit={onSubmitForm}
            onChangeProject={onChangeProject}
          />
        )}

        {/* Typing indicator */}
        {typing && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-end gap-2"
          >
            <BotAvatar mascot={mascot} />
            <span className="border-border bg-background flex gap-1 rounded-2xl rounded-bl-md border px-3.5 py-3 shadow-sm">
              {[0, 1, 2].map((i) => (
                <motion.span
                  key={i}
                  className="bg-brand-gold size-1.5 rounded-full"
                  animate={{ y: [0, -5, 0], opacity: [0.4, 1, 0.4] }}
                  transition={{
                    duration: 0.9,
                    repeat: Infinity,
                    delay: i * 0.15,
                    ease: 'easeInOut',
                  }}
                />
              ))}
            </span>
          </motion.div>
        )}

        <div ref={endRef} />
      </div>

      {/* Input */}
      <form
        onSubmit={submit}
        className="border-border bg-background flex shrink-0 items-center gap-2 border-t p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]"
      >
        <input
          ref={inputRef}
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder={placeholder}
          aria-label="Type your message"
          disabled={typing || inputDisabled}
          enterKeyHint="send"
          autoComplete="off"
          className="border-border bg-brand-navy/4 text-foreground placeholder:text-text-secondary focus:border-brand-gold focus:ring-brand-gold/30 h-11 min-w-0 flex-1 rounded-full border px-4 text-[14px] transition outline-none focus:ring-2 disabled:opacity-60 sm:text-[13px]"
        />

        <motion.button
          type="submit"
          disabled={!input.trim() || typing || inputDisabled}
          aria-label="Send message"
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.9 }}
          className="bg-brand-gold text-background shadow-brand-gold/30 hover:bg-brand-blue grid size-11 shrink-0 place-items-center rounded-full shadow-md transition-colors disabled:opacity-40 disabled:shadow-none"
        >
          <svg
            viewBox="0 0 24 24"
            className="size-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </motion.button>
      </form>
    </motion.div>
  );
}
