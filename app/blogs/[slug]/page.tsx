import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import PageBanner from '@/components/commons/PageBanner';
import EnquirySection from '@/components/commons/EnquirySection';
import LeadForm from '@/components/commons/LeadForm';
import ArticleBody from '@/components/section/blogs/ArticleBody';
import RelatedPosts from '@/components/section/blogs/RelatedPosts';
import {
  SITE_URL,
  blogsPageContent,
  getAllPosts,
  getPostBySlug,
  getRelatedPosts,
} from '@/data/blogs';
// import PageHero from '@/components/common/inner-hero/main';
import Hero from '@/components/common/innerhero';
import ContactSection from '@/components/common/cta';
import { InfiniHomeData } from '@/data/infinihome';

type Props = { params: Promise<{ slug: string }> };

// export const dynamicParams = false; // unknown slugs return 404

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

// export async function generateMetadata({ params }: Props): Promise<Metadata> {
//   const { slug } = await params;
//   const post = getPostBySlug(slug);
//   if (!post) return {};

//   const url = `${SITE_URL}/blogs/${post.slug}`;
//   return {
//     title: post.seo.title,
//     description: post.seo.description,
//     alternates: { canonical: url },
//     openGraph: {
//       type: "article",
//       url,
//       title: post.seo.title,
//       description: post.seo.description,
//       publishedTime: post.isoDate,
//       authors: [post.author],
//       images: post.heroImage.src ? [post.heroImage.src] : [],
//     },
//   };
// }

export default async function BlogArticlePage({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();
  const { contact} = InfiniHomeData;

  // const jsonLd = {
  //   "@context": "https://schema.org",
  //   "@type": "BlogPosting",
  //   headline: post.title,
  //   description: post.seo.description,
  //   author: { "@type": "Organization", name: post.author },
  //   datePublished: post.isoDate,
  //   mainEntityOfPage: `${SITE_URL}/blogs/${post.slug}`,
  //   ...(post.heroImage.src ? { image: `${SITE_URL}${post.heroImage.src}` } : {}),
  // };

  const hero = {
    title: 'Blog',
    backgroundImage: '/images/common/hero.jpg',
    mobileBackgroundImage: '/images/common/hero.jpg',
    homeLabel: 'Home',
    homeHref: '/',
    breadcrumbs: [
      // { label: 'Home', href: '/' },
      { label: 'Blogs', href: '/blogs' },
      { label: post.title, href: `/blogs/${post.slug}` },
    ],
  };
  return (
    <main className="overflow-x-hidden">
      {/* <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      /> */}
      {/* <PageBanner
        title={blogsPageContent.title}
        image={blogsPageContent.hero}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Blogs", href: "/blogs" },
          { label: post.title },
        ]}
      /> */}
      <Hero {...hero} />
      <ArticleBody post={post} />
      <RelatedPosts
        label="Keep reading"
        heading="More from our blog"
        posts={getRelatedPosts(post.slug)}
      />
      <ContactSection data={contact} />
    </main>
  );
}
