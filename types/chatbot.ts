export type ChatRole = 'user' | 'bot';

export type ChatMessage = {
  id: number;
  role: ChatRole;
  text: string;
};

export type ChatApiResponse = {
  reply?: string;
};

export type ChatbotConfig = {
  mascot: string;
  teaser: string;
  title: string;
  subtitle: string;
  welcome: string;
  placeholder: string;
  quickReplies: string[];
  fallbackReply: string;
  errorReply: string;
};

export type ChatbotWidgetProps = Partial<ChatbotConfig> & {
  /** POST endpoint that receives { message, history } and returns { reply } */
  endpoint?: string;
};
