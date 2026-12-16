'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import type { ChatbotWidgetProps } from '@/types/chatbot';
import { chatbotConfig } from '@/data/chatbot';
import { useChatbot } from '@/hooks/useChatbot';
import { ChatWindow } from './ChatWindow';
import { ChatLauncher } from './ChatLauncher';

export default function ChatbotWidget({
  endpoint,
  mascot = chatbotConfig.mascot,
  teaser = chatbotConfig.teaser,
  title = chatbotConfig.title,
  subtitle = chatbotConfig.subtitle,
  welcome = chatbotConfig.welcome,
  placeholder = chatbotConfig.placeholder,
  quickReplies = chatbotConfig.quickReplies,
  fallbackReply = chatbotConfig.fallbackReply,
  errorReply = chatbotConfig.errorReply,
}: ChatbotWidgetProps) {
  const [open, setOpen] = useState(false);
  const [showTeaser, setShowTeaser] = useState(false);
  const [isLarge, setIsLarge] = useState(true);
  const widgetRef = useRef<HTMLDivElement>(null);

  const { messages, typing, send, reset } = useChatbot({
    welcome,
    endpoint,
    fallbackReply,
    errorReply,
  });

  // Teaser appears after 1.2s.
  // At 15s the mascot shrinks and the teaser disappears.
  useEffect(() => {
    const show = window.setTimeout(() => setShowTeaser(true), 1200);

    const shrink = window.setTimeout(() => {
      setIsLarge(false);
      setShowTeaser(false);
    }, 15_000);

    return () => {
      window.clearTimeout(show);
      window.clearTimeout(shrink);
    };
  }, []);

  // Escape closes the chat
  useEffect(() => {
    if (!open) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
      }
    };

    window.addEventListener('keydown', onKey);

    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  // Click outside closes the chat
  useEffect(() => {
    if (!open) return;

    const onPointerDown = (e: PointerEvent) => {
      if (
        widgetRef.current &&
        !widgetRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };

    document.addEventListener('pointerdown', onPointerDown);

    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [open]);

  const toggle = () => {
    setOpen((o) => !o);
    setShowTeaser(false);
    setIsLarge(false);
  };

  return (
    <div
      ref={widgetRef}
      className="pointer-events-none fixed inset-x-0 bottom-0 z-9999 flex w-full flex-col items-end px-2 pb-0 sm:right-0 sm:left-auto sm:w-auto sm:px-3"
    >
      {/* Chat Window */}
      <AnimatePresence>
        {open && (
          <ChatWindow
            title={title}
            subtitle={subtitle}
            mascot={mascot}
            placeholder={placeholder}
            messages={messages}
            typing={typing}
            quickReplies={quickReplies}
            onSend={send}
            onReset={reset}
            onClose={() => setOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Launcher ONLY when chat is closed */}
      <AnimatePresence>
        {!open && (
          <ChatLauncher
            mascot={mascot}
            teaser={teaser}
            open={open}
            isLarge={isLarge}
            showTeaser={showTeaser}
            onToggle={toggle}
            onDismissTeaser={() => {
              setShowTeaser(false);
              setIsLarge(false);
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}