import Image from 'next/image';
import { cn } from '@/lib/utils';

type Props = {
  src?: string;
  alt: string;
  label?: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
};

/** Fills its parent (parent needs `relative` + a size/aspect ratio). */
export default function PlaceholderImage({
  src,
  alt,
  label,
  className,
  sizes = '100vw',
  priority,
}: Props) {
  if (!src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={cn(
          'absolute inset-0 flex items-center justify-center bg-neutral-200 text-xs font-medium tracking-widest text-neutral-500 uppercase',
          className,
        )}
      >
        {label ?? 'Image placeholder'}
      </div>
    );
  }
  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      className={cn('object-cover', className)}
    />
  );
}
