'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import type { ChatMessage } from '@/types/chatbot';
import { PROJECT_CATEGORIES, BACK_LABEL } from '@/lib/projects';
import { normalizePhone } from '@/lib/leadValidation';

export type Step = 'category' | 'project' | 'form' | 'submitting' | 'done';

const BOT_DELAY = 600;
const BOT_ROLE = 'bot' as ChatMessage['role'];
const GREETING = 'Hi! 👋 Welcome. What are you looking for?';

const PLACEHOLDERS: Record<Step, string> = {
  category: 'Choose an option above...',
  project: 'Choose a project above...',
  form: 'Please fill the form above',
  submitting: 'Submitting...',
  done: 'Type your message...',
};

const CATEGORIES = PROJECT_CATEGORIES.filter((c) => c.projects.length > 0);

let idCounter = 0;
const makeMsg = (role: ChatMessage['role'], text: string): ChatMessage => ({
  id: ++idCounter,
  role,
  text,
});

export function useLeadChatbot() {
  const [messages, setMessages] = useState<ChatMessage[]>(() => [makeMsg(BOT_ROLE, GREETING)]);
  const [typing, setTyping] = useState(false);
  const [step, setStep] = useState<Step>('category');
  const [categoryId, setCategoryId] = useState<string | null>(null);
  const [project, setProject] = useState('');
  const [formError, setFormError] = useState<string | null>(null);

  const stepRef = useRef<Step>('category');
  const categoryRef = useRef<string | null>(null);
  const extras = useRef<string[]>([]);
  const timers = useRef<number[]>([]);
  const projectRef = useRef('');

  const goTo = (s: Step) => {
    stepRef.current = s;
    setStep(s);
  };

  const setCategory = (id: string | null) => {
    categoryRef.current = id;
    setCategoryId(id);
  };

  const chooseProject = (p: string) => {
    projectRef.current = p;
    setProject(p);
  };

  const botSay = useCallback((text: string, after?: () => void) => {
    setTyping(true);
    const t = window.setTimeout(() => {
      setMessages((prev) => [...prev, makeMsg(BOT_ROLE, text)]);
      setTyping(false);
      after?.();
    }, BOT_DELAY);
    timers.current.push(t);
  }, []);

  useEffect(() => {
    return () => timers.current.forEach((t) => window.clearTimeout(t));
  }, []);

  // Called by the in-chat form
  const submitForm = useCallback(
    async (values: { name: string; phone: string }) => {
      if (stepRef.current !== 'form') return;

      const name = values.name.trim();
      const phone = normalizePhone(values.phone);
      const extra = extras.current.length ? ` | Notes: ${extras.current.join(' ; ')}` : '';

      setFormError(null);
      goTo('submitting');

      try {
        const res = await fetch('/api/lead', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name,
            phone,
            project: projectRef.current,
            message: `Chatbot Lead${extra}`.slice(0, 2000),
          }),
        });

        const data = await res.json().catch(() => null);

        if (!res.ok || data?.error) {
          console.error('Lead API error:', res.status, data);
          // 400 = validation message from the API, safe to show
          throw new Error(res.status === 400 && data?.message ? data.message : '');
        }

        goTo('done');
        botSay(`Thank you, ${name.split(' ')[0]}! 🎉 Our team will contact you soon.`);
      } catch (e) {
        setFormError(
          (e as Error).message || 'Sorry, something went wrong. Please try again.',
        );
        goTo('form'); // form stays visible so the user can retry
      }
    },
    [botSay],
  );

  const send = useCallback(
    (raw: string) => {
      const text = raw.trim();
      if (!text) return;

      const current = stepRef.current;
      if (current === 'submitting' || current === 'form') return;

      setMessages((prev) => [...prev, makeMsg('user', text)]);
      const lower = text.toLowerCase();

      if (current === 'done') {
        botSay('Our team will contact you soon. Thank you! 🙏');
        return;
      }

      if (current === 'category') {
        const cat = CATEGORIES.find((c) => c.label.toLowerCase() === lower);
        if (cat) {
          setCategory(cat.id);
          goTo('project');
          botSay(`Please select a project from ${cat.label}.`);
        } else {
          extras.current.push(text);
          botSay('Please choose one of the options below.');
        }
        return;
      }

      if (current === 'project') {
        if (lower === BACK_LABEL.toLowerCase()) {
          setCategory(null);
          goTo('category');
          botSay('Sure! What are you looking for?');
          return;
        }

        const cat = CATEGORIES.find((c) => c.id === categoryRef.current);
        const match = cat?.projects.find((p) => p.toLowerCase() === lower);
        if (match) {
          chooseProject(match);
          setFormError(null);
          // form appears after the bot message
          botSay('Great choice! 🏡 Please fill in your details below.', () => goTo('form'));
        } else {
          extras.current.push(text);
          botSay('Please select a project from the options below.');
        }
      }
    },
    [botSay],
  );

  // "Change project" link inside the form
  const backToProjects = useCallback(() => {
    if (stepRef.current !== 'form') return;
    setFormError(null);
    goTo('project');
    botSay('No problem! Please select a project.');
  }, [botSay]);

  const reset = useCallback(() => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
    extras.current = [];
    projectRef.current = '';
    setProject('');
    setFormError(null);
    setTyping(false);
    setCategory(null);
    goTo('category');
    setMessages([makeMsg(BOT_ROLE, GREETING)]);
  }, []);

  let quickReplies: string[] = [];
  if (step === 'category') {
    quickReplies = CATEGORIES.map((c) => c.label);
  } else if (step === 'project') {
    const cat = CATEGORIES.find((c) => c.id === categoryId);
    quickReplies = [...(cat?.projects ?? []), BACK_LABEL];
  }

  return {
    messages,
    typing,
    send,
    reset,
    placeholder: PLACEHOLDERS[step],
    quickReplies,
    showForm: step === 'form' || step === 'submitting',
    submitting: step === 'submitting',
    inputDisabled: step === 'form' || step === 'submitting',
    project,
    formError,
    submitForm,
    backToProjects,
  };
}