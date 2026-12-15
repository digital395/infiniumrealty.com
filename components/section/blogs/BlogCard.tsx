import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { CardBody, CardContainer, CardItem } from '@/components/ui/3d-card';
import PlaceholderImage from '@/components/commons/PlaceholderImage';
import type { BlogCardData } from '@/data/blogs/types';

type Props = { post: BlogCardData };

export default function BlogCard({ post }: Props) {
  return (
    <Link
      href={`/blogs/${post.slug}`}
      className="group block h-full rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b9825a]"
    >
      <CardContainer containerClassName="h-full py-0" className="h-full w-full">
        <CardBody className="relative flex h-full w-full flex-col rounded-xl border border-black/5 bg-[#f4f4f4] p-0 shadow-sm transition-shadow duration-300 group-hover:shadow-xl">
          <CardItem translateZ={40} className="relative aspect-[7/5] w-full">
            <div className="absolute inset-0 overflow-hidden rounded-t-xl bg-neutral-300">
              <PlaceholderImage
                src={post.cardImage.src}
                alt={post.cardImage.alt}
                label="Blog image"
                sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
              />
            </div>
          </CardItem>

          <div className="flex flex-1 flex-col px-5 pt-5 pb-5 sm:px-6">
            <CardItem
              as="h3"
              translateZ={30}
              className="line-clamp-3 w-full font-serif text-xl leading-snug text-[#1b2150]"
            >
              {post.title}
            </CardItem>

            <CardItem
              as="p"
              translateZ={20}
              className="mt-2 line-clamp-2 w-full text-xs leading-relaxed text-neutral-500"
            >
              {post.description}
            </CardItem>

            <CardItem translateZ={20} className="mt-auto w-full pt-4">
              <span className="inline-flex items-center gap-2 text-xs text-[#1b2150]">
                Read more
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white shadow-sm">
                  <ArrowUpRight className="h-3 w-3 text-[#b9825a]" aria-hidden />
                </span>
              </span>
            </CardItem>
          </div>
        </CardBody>
      </CardContainer>
    </Link>
  );
}
