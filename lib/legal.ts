import type { LegalBlock, LegalSection } from '@/types/legal';

export const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

export function groupSections(blocks: LegalBlock[]) {
  const sectionLevel =
    ([2, 3, 4] as const).find((l) => blocks.some((b) => b.type === 'heading' && b.level === l)) ??
    2;

  const intro: LegalBlock[] = [];
  const sections: LegalSection[] = [];

  for (const b of blocks) {
    if (b.type === 'heading' && b.level === sectionLevel) {
      // "1. About the Website" → number "01", label "About the Website"
      const m = b.text.match(/^(\d+)\.\s+(.+)$/);
      sections.push({
        id: slugify(b.text),
        number: String(m ? Number(m[1]) : sections.length + 1).padStart(2, '0'),
        label: m ? m[2] : b.text,
        subs: [],
        blocks: [],
      });
    } else if (sections.length) {
      const current = sections[sections.length - 1];
      if (b.type === 'heading' && b.level === sectionLevel + 1) {
        current.subs.push({ id: slugify(b.text), title: b.text });
      }
      current.blocks.push(b);
    } else {
      intro.push(b);
    }
  }

  return { intro, sections, sectionLevel };
}
