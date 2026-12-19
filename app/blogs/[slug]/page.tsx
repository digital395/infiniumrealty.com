import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import ArticleBody from '@/components/section/blogs/ArticleBody';
import RelatedPosts from '@/components/section/blogs/RelatedPosts';
import Hero from '@/components/common/InnerHero/hero';
import ContactSection from '@/components/common/cta';

import {
  SITE_URL,
  getAllPosts,
  getPostBySlug,
  getRelatedPosts,
} from '@/data/blogs';

import { InfiniHomeData } from '@/data/infinihome';

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getAllPosts().map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return {};
  }

  const url = `${SITE_URL}/blogs/${post.slug}`;

  return {
    title: post.seo.title,
    description: post.seo.description,

  };
}

export default async function BlogArticlePage({ params }: Props) {
  const { slug } = await params;

  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const { contact } = InfiniHomeData;

  const hero = {
    title: 'Blog',
    backgroundImage: '/images/common/hero.jpg',
    mobileBackgroundImage: '/images/common/hero.jpg',
    homeLabel: 'Home',
    homeHref: '/',
    breadcrumbs: [
      {
        label: 'Blogs',
        href: '/blogs',
      },
      {
        label: post.title,
        href: `/blogs/${post.slug}`,
      },
    ],
  };

  return (
    <main className="overflow-x-hidden">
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