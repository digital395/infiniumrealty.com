import type { LegalBlock, LegalDoc } from '@/types/legal';
import { groupSections, slugify } from '@/lib/legal';
import { LegalToc } from './legaltoc';
import { RichText } from './richtext';

function Block({ block, sectionLevel }: { block: LegalBlock; sectionLevel: number }) {
  if (block.type === 'paragraph') {
    return (
      <p className="text-foreground/80 mt-4 text-[15px] leading-7 sm:text-base sm:leading-8">
        <RichText text={block.text} />
      </p>
    );
  }

  if (block.type === 'list') {
    return (
      <ul className="mt-4 space-y-3">
        {block.items.map((item, i) => (
          <li
            key={i}
            className="text-foreground/80 flex gap-3 text-[15px] leading-7 sm:text-base sm:leading-8"
          >
            <span className="bg-brand-gold mt-3 size-1.5 shrink-0 rounded-full" />
            <span className="min-w-0">
              <RichText text={item} />
            </span>
          </li>
        ))}
      </ul>
    );
  }

  const depth = block.level - sectionLevel;
  if (depth <= 1) {
    return (
      <h3
        id={slugify(block.text)}
        className="font-primary text-brand-navy mt-10 scroll-mt-28 text-xl sm:text-2xl"
      >
        {block.text}
      </h3>
    );
  }
  return (
    <h4 className="text-brand-navy mt-8 flex items-center gap-3 text-sm font-semibold tracking-[0.15em] uppercase">
      <span className="bg-brand-gold h-px w-5 shrink-0" />
      {block.text}
    </h4>
  );
}

export function LegalPage({ doc }: { doc: LegalDoc }) {
  const { intro, sections, sectionLevel } = groupSections(doc.blocks);

  return (
    <main className="bg-background font-secondary text-foreground">
      {/* Hero */}
      <section className="bg-brand-navy relative isolate overflow-hidden text-white">
        <div className="bg-brand-gold/15 pointer-events-none absolute -top-24 -right-24 -z-10 size-72 rounded-full blur-3xl sm:size-96" />
        <div className="bg-brand-blue/20 pointer-events-none absolute -bottom-32 -left-24 -z-10 size-72 rounded-full blur-3xl" />

        <div className="mx-auto max-w-7xl px-5 pt-28 pb-12 sm:px-8 sm:pt-36 sm:pb-16 lg:px-12 lg:pt-44 lg:pb-20">
          <p className="text-brand-gold mb-4 flex items-center gap-3 text-xs tracking-[0.25em] uppercase">
            <span className="bg-brand-gold h-px w-8" />
            Legal
          </p>
          <h1 className="font-primary text-4xl leading-[1.1] sm:text-5xl lg:text-6xl">
            {doc.title}
          </h1>
          {doc.lastUpdated && (
            <p className="mt-5 text-sm text-white/70 sm:text-base">
              Last updated: {doc.lastUpdated}
            </p>
          )}
        </div>
      </section>

      {/* Body */}
      <div className="mx-auto grid max-w-7xl px-5 py-10 sm:px-8 sm:py-14 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-16 lg:px-12 lg:py-20 xl:grid-cols-[280px_minmax(0,1fr)] xl:gap-24">
        <aside>
          <LegalToc
            items={sections.map(({ id, number, label, subs }) => ({
              id,
              number,
              label,
              subs,
            }))}
          />
        </aside>

        <article className="max-w-3xl min-w-0">
          {intro.length > 0 && (
            <div className="border-brand-gold mb-10 border-l-2 pl-5 sm:pl-6">
              {intro.map((b, i) => (
                <div key={i} className="[&:not(:first-child)>p]:mt-4 [&>p]:mt-0">
                  <Block block={b} sectionLevel={sectionLevel} />
                </div>
              ))}
            </div>
          )}

          {sections.map((s) => (
            <section
              key={s.id}
              id={s.id}
              className="border-border scroll-mt-28 border-t py-8 first:border-t-0 first:pt-0 sm:py-10"
            >
              <span className="font-primary text-brand-gold text-sm">{s.number}</span>
              <h2 className="font-primary text-brand-navy mt-2 text-2xl leading-tight sm:text-3xl">
                {s.label}
              </h2>
              <div className="[&>*:first-child]:mt-5">
                {s.blocks.map((b, j) => (
                  <Block key={j} block={b} sectionLevel={sectionLevel} />
                ))}
              </div>
            </section>
          ))}
        </article>
      </div>
    </main>
  );
}
