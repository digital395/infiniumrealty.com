export type ChatMessage = {
  id: string;
  role: 'user' | 'bot';
  text: string;
};

export type ChatbotWidgetProps = {
  mascot?: string;
  teaser?: string;
  title?: string;
  subtitle?: string;
  placeholder?: string;
};
