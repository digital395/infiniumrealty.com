'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import type { ChatApiResponse, ChatMessage } from '@/types/chatbot';

type Options = {
  welcome: string;
  endpoint?: string;
  fallbackReply: string;
  errorReply: string;
};

export function useChatbot({ welcome, endpoint, fallbackReply, errorReply }: Options) {
  const [messages, setMessages] = useState<ChatMessage[]>([{ id: 0, role: 'bot', text: welcome }]);
  const [typing, setTyping] = useState(false);

  const idRef = useRef(1);
  const historyRef = useRef(messages);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    historyRef.current = messages;
  }, [messages]);

  useEffect(() => () => abortRef.current?.abort(), []);

  const send = useCallback(
    async (raw: string) => {
      const text = raw.trim();
      if (!text || typing) return;

      const userMessage: ChatMessage = {
        id: idRef.current++,
        role: 'user',
        text,
      };
      const history = [...historyRef.current, userMessage];

      historyRef.current = history;
      setMessages(history);
      setTyping(true);

      let reply = fallbackReply;

      try {
        if (endpoint) {
          abortRef.current?.abort();
          const controller = new AbortController();
          abortRef.current = controller;

          const response = await fetch(endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ message: text, history }),
            signal: controller.signal,
          });

          if (!response.ok) {
            throw new Error(`Chat request failed with status ${response.status}`);
          }

          const data: ChatApiResponse = await response.json();
          if (typeof data.reply === 'string' && data.reply.trim()) {
            reply = data.reply;
          }
        } else {
          // No backend yet: short pause so the typing animation is visible
          await new Promise((resolve) => setTimeout(resolve, 800));
        }
      } catch (error) {
        if ((error as Error).name === 'AbortError') return;
        console.error('Chatbot error:', error);
        reply = errorReply;
      }

      setMessages((current) => [...current, { id: idRef.current++, role: 'bot', text: reply }]);
      setTyping(false);
    },
    [endpoint, typing, fallbackReply, errorReply],
  );

  const reset = useCallback(() => {
    abortRef.current?.abort();
    idRef.current = 1;
    setTyping(false);
    setMessages([{ id: 0, role: 'bot', text: welcome }]);
  }, [welcome]);

  return { messages, typing, send, reset };
}
