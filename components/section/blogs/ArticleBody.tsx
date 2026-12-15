import PlaceholderImage from '@/components/commons/PlaceholderImage';
import { blogCategories, type BlogPost } from '@/data/blogs/types';

export default function ArticleBody({ post }: { post: BlogPost }) {
  const categoryLabel = blogCategories.find((c) => c.id === post.category)?.label;

  return (
    <article className="px-4 pt-10 pb-12 md:pt-16 md:pb-20">
      <div className="mx-auto max-w-4xl">
        <header>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px] tracking-widest text-[#1b2150] uppercase">
            <span className="flex items-center gap-3">
              <span className="h-px w-5 bg-[#1b2150]" /> {categoryLabel}
            </span>
            {post.date && <time dateTime={post.isoDate}>{post.date}</time>}
            <span>By {post.author}</span>
          </div>
          <h1 className="mt-5 font-serif text-3xl leading-tight text-[#1b2150] sm:text-4xl lg:text-5xl">
            {post.title}
          </h1>
        </header>

        <div className="relative mt-8 aspect-[99/50] w-full overflow-hidden bg-neutral-300">
          <PlaceholderImage
            src={post.heroImage.src}
            alt={post.heroImage.alt}
            label="Hero image"
            priority
            sizes="(min-width:1024px) 896px, 100vw"
          />
        </div>

        <div className="mx-auto mt-10 max-w-3xl">
          <div className="space-y-5">
            {post.intro.map((text, i) => (
              <p key={i} className="text-lg leading-relaxed text-[#1b2150]">
                {text}
              </p>
            ))}
          </div>

          {post.sections.map((section, i) => (
            <section key={i} className="mt-10">
              {section.heading && (
                <h2 className="font-serif text-2xl leading-snug text-[#1b2150] sm:text-3xl">
                  {section.heading}
                </h2>
              )}
              <div className="mt-4 space-y-4">
                {section.paragraphs.map((text, j) => (
                  <p key={j} className="text-base leading-relaxed text-neutral-700">
                    {text}
                  </p>
                ))}
              </div>
            </section>
          ))}

          {!post.hasFullContent && (
            <p className="mt-10 text-sm text-neutral-500">The full article is coming soon.</p>
          )}
        </div>
      </div>
    </article>
  );
}
