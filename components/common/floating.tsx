import Image from 'next/image';

const buttons = [
  {
    href: 'tel:+919787010000',
    label: 'Call us',
    alt: 'Call us',
    src: '/images/common/floating/call.png',
    external: false,
    delay: '0ms',
  },
  {
    href: 'https://api.whatsapp.com/send?phone=919787010000&text=I%20am%20interested%20in%20the%20project',
    label: 'Chat on WhatsApp',
    alt: 'Chat with us on WhatsApp',
    src: '/images/common/floating/whatsapp.png',
    external: true,
    delay: '150ms',
  },
];

export default function FloatingContactButtons() {
  return (
    <div className="fixed top-1/2 right-[max(clamp(0.75rem,0.4rem+1vw,2.5rem),env(safe-area-inset-right))] z-9999 flex -translate-y-1/2 flex-col items-center gap-[calc(var(--fc)*0.28)] transition-[opacity,translate] duration-500 ease-out [--fc:clamp(2.75rem,1.6rem+2vw,6rem)] motion-reduce:transition-none starting:translate-x-9 starting:opacity-0">
      {buttons.map(({ href, label, alt, src, external, delay }) => (
        <a
          key={label}
          href={href}
          aria-label={label}
          {...(external
            ? { target: '_blank', rel: 'noopener noreferrer' }
            : {})}
          style={{ transitionDelay: delay }}
          className="block aspect-square w-[max(2.5rem,min(var(--fc),14dvh))] rounded-[27%] drop-shadow-md transition-[filter,opacity] duration-300 outline-none hover:drop-shadow-xl focus-visible:ring-2 focus-visible:ring-[#191638] focus-visible:ring-offset-4 active:opacity-80 motion-reduce:transition-none"
        >
          <Image
            src={src}
            alt={alt}
            width={192}
            height={192}
            sizes="(min-width: 2560px) 96px, (min-width: 1920px) 72px, (min-width: 1280px) 56px, 44px"
            className="h-full w-full object-contain"
            draggable={false}
          />
        </a>
      ))}
    </div>
  );
}