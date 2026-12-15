import Breadcrumbs, { Crumb } from './Breadcrumbs';
import PlaceholderImage from './PlaceholderImage';

type Props = { title: string; breadcrumbs: Crumb[]; image?: { src?: string; alt: string } };

export default function PageBanner({ title, breadcrumbs, image }: Props) {
  return (
    <section className="relative isolate overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <PlaceholderImage src={image?.src} alt={image?.alt ?? ''} label="Hero image" priority />
        <div className="absolute inset-0 bg-white/50" />
      </div>
      <div className="mx-auto flex min-h-[220px] max-w-7xl flex-col items-center justify-center gap-3 px-4 py-16 text-center sm:min-h-[300px] md:py-24">
        <h1 className="font-serif text-4xl text-[#1b2150] sm:text-5xl md:text-6xl">{title}</h1>
        <Breadcrumbs items={breadcrumbs} />
      </div>
    </section>
  );
}
