import Link from 'next/link';
import { footerData } from '@/data/footer';
import type { SeoPage } from '@/data/seoPages';
import {
  ProjectGrid,
  type Project,
} from '@/components/section/project/main/overview/projectcollection';

type Props = { page: SeoPage; items: Project[]; description: string };

export default function SeoListing({ page, items, description }: Props) {
  // Sibling searches: the other slug links in the same footer column
  const href = `/${page.slug}`;
  const column = footerData.seoRows
    .flatMap((row) => row.columns)
    .find((c) => c.items.some((i) => i.href === href));
  const related = column?.items.filter((i) => i.href !== href) ?? [];

  return (
    <>
      <header className="bg-brand-navy px-5 pt-32 pb-12 text-white sm:px-8 lg:px-[5vw] lg:pb-16">
        <nav aria-label="Breadcrumb" className="text-[13px] text-white/70">
          <Link href="/" className="hover:text-white">Home</Link>
          <span className="mx-2">/</span>
          <Link href="/projects" className="hover:text-white">Projects</Link>
        </nav>
        <div className="mt-8 grid gap-6 lg:grid-cols-[3fr_2fr] lg:items-end lg:gap-16">
          <h1 className="font-primary text-[40px] leading-[1.02] text-balance sm:text-[60px] xl:text-[76px]">
            {page.label}
          </h1>
          <div className="border-brand-gold border-l-2 pl-5">
            <p className="max-w-[55ch] text-[15px] leading-relaxed text-white/80">{description}</p>
           
          </div>
        </div>
      </header>

      <section aria-label="Matching projects" className="px-5 py-12 sm:px-8 lg:px-[5vw] lg:py-[5vw]">
        <ProjectGrid items={items} discoverLabel="Discover Project" />
      </section>

      {related.length > 0 && (
        <nav aria-labelledby="related" className="border-brand-navy/15 border-t px-5 py-12 sm:px-8 lg:px-[5vw] lg:py-16">
          <h2 id="related" className="font-primary text-brand-navy text-[28px] sm:text-[34px]">
            Related searches
          </h2>
          <ul className="mt-6 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <li key={item.label} className="border-brand-navy/15 border-b">
                <Link href={item.href} className="text-brand-navy hover:text-brand-gold block py-4 text-[15px]">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}

    </>
  );
}
