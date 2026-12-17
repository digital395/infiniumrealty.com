import type { BlogCategory } from './types';

type Keyword = readonly [term: string, weight: number];

/** Used when no keyword matches. */
export const DEFAULT_CATEGORY: BlogCategory = 'real-estate';

/** Order used when two categories tie. First wins. */
const TIE_BREAK: readonly BlogCategory[] = ['business', 'construction', 'real-estate'];

// w(3, "a", "b") -> [["a", 3], ["b", 3]]
const w = (weight: number, ...terms: string[]): Keyword[] =>
  terms.map((term) => [term, weight] as const);

/**
 * Keywords per category. Weight guide: 3 = strong signal, 2 = normal, 1 = weak or generic.
 * Write terms in plain lowercase. Hyphens and punctuation are handled for you,
 * plurals and -ed/-ing endings match automatically, and -y words also match -ies.
 * Because this is a Record over BlogCategory, TypeScript errors here
 * if you add a category in types.ts and forget its keywords.
 */
export const categoryKeywords: Record<BlogCategory, readonly Keyword[]> = {
  business: [
    ...w(
      3,
      'investment',
      'invest',
      'investor',
      'roi',
      'appreciation',
      'market trend',
      'market analysis',
    ),
    ...w(
      2,
      'return',
      'yield',
      'rental',
      'resale',
      'price',
      'pricing',
      'loan',
      'emi',
      'finance',
      'financial',
      'budget',
      'wealth',
      'profit',
      'growth',
      'economy',
      'tax',
      'stamp duty',
      'nri',
      'customer',
      'review',
      'testimonial',
      'award',
      'rera',
    ),
    ...w(1, 'long term'),
  ],
  construction: [
    ...w(
      3,
      'design',
      'layout',
      'floor plan',
      'vastu',
      'ventilation',
      'automation',
      'efficiency',
      'efficient',
      'solar',
      'material',
      'construction',
      'interior',
      'architecture',
      'architect',
      'multi functional',
      'future ready',
      'natural light',
      'green building',
      'structural',
    ),
    ...w(
      2,
      'smart',
      'energy',
      'build',
      'builder',
      'blueprint',
      'sustainable',
      'eco friendly',
      'renovation',
      'modular',
      'kitchen',
      'balcony',
      'wiring',
      'plumbing',
      'waterproofing',
      'foundation',
    ),
  ],
  'real-estate': [
    ...w(3, 'micro market'),
    ...w(
      2,
      'real estate',
      'apartment',
      'villa',
      'flat',
      'homebuyer',
      'buy',
      'amenity',
      'community',
      'gated',
      'high rise',
      'location',
      'neighborhood',
      'neighbourhood',
      'locality',
      'plot',
      'township',
      'ganapathy',
      'saravanampatti',
      'peelamedu',
      'goldwins',
      'ramanathapuram',
      'avinashi road',
      'sathy road',
    ),
    ...w(1.5, 'property'),
    ...w(1, 'home', 'house', 'buyer', 'living', 'lifestyle', 'luxury', 'premium'),
  ],
};

export type Classification = {
  category: BlogCategory;
  scores: Record<BlogCategory, number>;
  matched: Partial<Record<BlogCategory, string[]>>;
  /** "keyword" = clear winner, "tie" = resolved by TIE_BREAK, "default" = nothing matched */
  reason: 'keyword' | 'tie' | 'default';
};

function normalize(text: string): string {
  return text
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/['’‘`]s\b/g, '') // possessives: Infinium's -> infinium
    .replace(/['’‘`]/g, '') // other apostrophes
    .replace(/[^a-z0-9]+/g, ' ') // hyphens and punctuation -> spaces
    .trim();
}

function toRegex(term: string): RegExp {
  const t = normalize(term);
  const pattern = /[^aeiou]y$/.test(t)
    ? `${t.slice(0, -1)}(?:y|ies)` // property -> properties
    : `${t}(?:s|es|ed|ing)?`; // design -> designs / designed / designing
  return new RegExp(`\\b${pattern}\\b`);
}

type Compiled = { term: string; weight: number; re: RegExp };

const compiled = Object.fromEntries(
  Object.entries(categoryKeywords).map(([id, list]) => [
    id,
    list.map(([term, weight]): Compiled => ({ term, weight, re: toRegex(term) })),
  ]),
) as Record<BlogCategory, Compiled[]>;

const tieOrder = (id: BlogCategory) => {
  const i = TIE_BREAK.indexOf(id);
  return i === -1 ? Number.MAX_SAFE_INTEGER : i;
};

export function classifyTitle(title: string): Classification {
  const text = normalize(title);
  const ids = Object.keys(compiled) as BlogCategory[];
  const scores = {} as Record<BlogCategory, number>;
  const matched: Partial<Record<BlogCategory, string[]>> = {};

  for (const id of ids) {
    let score = 0;
    const hits: string[] = [];
    for (const k of compiled[id]) {
      if (k.re.test(text)) {
        score += k.weight; // each keyword counts once per title
        hits.push(k.term);
      }
    }
    scores[id] = score;
    if (hits.length) matched[id] = hits;
  }

  const best = Math.max(...ids.map((id) => scores[id]));
  if (best <= 0) return { category: DEFAULT_CATEGORY, scores, matched, reason: 'default' };

  const leaders = ids
    .filter((id) => Math.abs(scores[id] - best) < 1e-9)
    .sort((a, b) => tieOrder(a) - tieOrder(b));

  return {
    category: leaders[0],
    scores,
    matched,
    reason: leaders.length > 1 ? 'tie' : 'keyword',
  };
}
