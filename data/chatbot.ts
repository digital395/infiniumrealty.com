import type { ChatbotConfig } from '@/types/chatbot';

export const chatbotConfig: ChatbotConfig = {
  mascot: '/images/common/mascot.webp',
  teaser: 'May I help you?',
  title: 'Infinium Assistant',
  subtitle: 'Online · replies instantly',
  welcome:
    'Hi! 👋 I can help you with our projects, pricing, site visits and more. What are you looking for?',
  placeholder: 'Type your message...',
  quickReplies: [
    'View ongoing projects',
    'Book a site visit',
    'Pricing details',
    'Talk to our team',
  ],
  fallbackReply: 'Thanks! Our team will get back to you shortly.',
  errorReply: 'Sorry, something went wrong. Please try again.',
};
