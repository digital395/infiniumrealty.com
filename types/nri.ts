export type NriIntroIcon = 'shield' | 'eye' | 'clock';

export interface NriPromise {
  label: string;
  text: string;
  icon: NriIntroIcon;
}

export interface NriWhatsApp {
  href: string;
  eyebrow: string;
  text: string;
  ariaLabel: string;
}

export interface NriIntroData {
  eyebrow: string;
  headingLines: readonly string[];
  description: string;
  image: {
    src: string;
    alt: string;
  };
  promises: readonly NriPromise[];
  whatsapp: NriWhatsApp;
}

export type NriWhyIcon = 'eye' | 'shield' | 'clock' | 'heart' | 'gem' | 'sparkles';

export interface NriReason {
  icon: NriWhyIcon;
  title: string;
  text: string;
}

export interface NriWhyData {
  eyebrow: string;
  headingLines: readonly string[];
  reasons: readonly NriReason[];
}

export interface NriFaqItem {
  question: string;
  answer: string;
}

export interface NriFaqData {
  eyebrow: string;
  headingLines: readonly string[];
  disclaimer: string;
  items: readonly NriFaqItem[];
}
