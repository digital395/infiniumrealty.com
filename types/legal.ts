export type LegalBlock =
  | { type: 'heading'; level: 2 | 3 | 4; text: string }
  | { type: 'paragraph'; text: string } // supports **bold**, [label](url), \n
  | { type: 'list'; items: string[] };

export interface LegalDoc {
  slug: string;
  title: string;
  lastUpdated?: string;
  blocks: LegalBlock[];
}

export interface LegalSubItem {
  id: string;
  title: string;
}

export interface LegalSection {
  id: string;
  number: string;
  label: string;
  subs: LegalSubItem[];
  blocks: LegalBlock[];
}
