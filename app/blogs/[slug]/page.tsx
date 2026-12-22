import { Suspense } from 'react';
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

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return {};
  }

  return {
    title: post.seo.title,
    description: post.seo.description,
    alternates: {
      canonical: `${SITE_URL}/blogs/${post.slug}`,
    },
  };
}

export default function BlogArticlePage({ params }: Props) {
  return (
    <main className="overflow-x-hidden">
      <Suspense fallback={<div className="min-h-screen" />}>
        <BlogArticle params={params} />
      </Suspense>

      <ContactSection data={InfiniHomeData.contact} />
    </main>
  );
}

async function BlogArticle({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const hero = {
    title: 'Blogs',
    backgroundImage: '/images/common/hero.jpg',
    mobileBackgroundImage: '/images/common/hero.jpg',
    homeLabel: 'Home',
    homeHref: '/',
    breadcrumbs: [
      { label: 'Blogs', href: '/blogs' },
      { label: post.title, href: `/blogs/${post.slug}` },
    ],
  };

  return (
    <>
      <Hero {...hero} />

      <ArticleBody post={post} />

      <RelatedPosts
        label="Keep reading"
        heading="More from our blog"
        posts={getRelatedPosts(post.slug)}
      />
    </>
  );
}
