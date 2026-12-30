import { enquiryContent, footerContent } from '@/components/commons/site';

export type BreadcrumbItem = { label: string; href?: string };

export type ContactMethod = {
  id: string;
  icon: 'phone' | 'whatsapp' | 'mail' | 'support';
  title: string;
  value: string;
  cta: string;
  href: string;
  external?: boolean;
  links?: { label: string; href: string }[];
};

export type FaqItem = { q: string; a: string };

// Split any "a, b" or "a / b" entries into individual numbers
const numbers = footerContent.getInTouch.phones
  .flatMap((p) => p.split(/[\/,;|]/))
  .map((s) => s.trim())
  .filter(Boolean);

const digitsOf = (s: string) => s.replace(/\D/g, '');

// For tel: links, e.g. "0422-3524400" -> "+914223524400", "+91-97870-10000" -> "+919787010000"
function toTel(raw: string): string {
  const d = digitsOf(raw);
  if (d.startsWith('0')) return `+91${d.slice(1)}`; // landline written with its STD 0
  if (d.length === 10) return `+91${d}`;
  return `+${d}`;
}

// Readable text, e.g. "+91-97870-10000" -> "+91 97870 10000", "0422-3524400" -> "0422 3524400"
function toDisplay(raw: string): string {
  const d = digitsOf(raw);
  if (d.length === 12 && d.startsWith('91')) return `+91 ${d.slice(2, 7)} ${d.slice(7)}`;
  if (d.length === 10) return `+91 ${d.slice(0, 5)} ${d.slice(5)}`;
  if (d.length === 11 && d.startsWith('0')) return `${d.slice(0, 4)} ${d.slice(4)}`;
  return raw;
}

// WhatsApp needs a mobile: the first entry that is not a 0-prefixed landline
const mobile = numbers.find((n) => !digitsOf(n).startsWith('0')) ?? numbers[0] ?? '';
const dial = toTel(mobile).replace('+', ''); // "919787010000"

export const primaryTel = toTel(numbers[0] ?? ''); // for structured data
const supportEmail = 'wecare@infiniumrealty.com';
const mapQuery = encodeURIComponent(enquiryContent.address);

export const contactContent = {
  title: 'Contact Us',
  seo: {
    title: 'Contact Infinium Realty | Book a Site Visit, Coimbatore',
    description:
      'Call +91 97870 10000 or WhatsApp Infinium Realty to book a site visit. Office: Olympus, Trichy Road, Ramanathapuram, Coimbatore 641 045.',
    keywords: [
      'Infinium Realty contact number',
      'book site visit Coimbatore',
      'Infinium office Coimbatore',
    ],
    url: 'https://infiniumrealty.com/contact-us',
    siteName: 'Infinium Realty',
    locale: 'en_IN',
    image: {
      url: 'https://infiniumrealty.com/images/about/philosophy/vibrant.webp',
      alt: 'Contact Infinium Realty, Coimbatore',
    },
    twitterHandle: '@infinium_realty',
  },
  schema: {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ContactPage',
        url: 'https://infiniumrealty.com/contact-us',
        name: 'Contact Infinium Realty | Book a Site Visit, Coimbatore',
        description:
          'Call +91 97870 10000 or WhatsApp Infinium Realty to book a site visit. Office: Olympus, Trichy Road, Ramanathapuram, Coimbatore 641 045.',
        primaryImageOfPage: 'https://infiniumrealty.com/images/about/philosophy/vibrant.webp',
        about: {
          '@id': 'https://infiniumrealty.com/#organization',
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: 'https://infiniumrealty.com',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Contact',
            item: 'https://infiniumrealty.com/contact-us',
          },
        ],
      },
    ],
  },
  hero: {
    title: 'Contact Us',
    backgroundImage: '/images/common/hero.jpg',
    mobileBackgroundImage: '/images/common/hero.jpg',
    homeLabel: 'Home',
    homeHref: '/',
    breadcrumbs: [
      {
        label: 'Contact Us',
        href: '/contact-us',
      },
    ],
  },

  intro: {
    label: 'Contact Infinium',
    heading: ['Your next chapter', 'starts with a conversation.'],
    subheading: 'Endlessly yours. A home for every version of your tomorrow.',
  },

  methods: {
    items: [
      {
        id: 'call',
        icon: 'phone',
        title: 'Call us',
        value: '',
        links: numbers.map((n) => ({ label: toDisplay(n), href: `tel:${toTel(n)}` })),
        cta: 'Tap a number to call',
        href: `tel:${primaryTel}`, // fallback, unused while `links` is set
      },
      {
        id: 'whatsapp',
        icon: 'whatsapp',
        title: 'WhatsApp',
        value: 'Message our team directly',
        cta: 'Start chat',
        href: `https://wa.me/${dial}`,
        external: true,
      },
      {
        id: 'email',
        icon: 'mail',
        title: 'Email us',
        value: enquiryContent.email,
        cta: 'Send email',
        href: `mailto:${enquiryContent.email}`,
      },
      {
        id: 'support',
        icon: 'support',
        title: 'Customer Support',
        value: `For service requests or feedback, reach out to us at ${supportEmail}`,
        cta: 'Write to us',
        href: `mailto:${supportEmail}?subject=${encodeURIComponent('Service request / Feedback')}`,
      },
    ] as ContactMethod[],
  },

  office: {
    mapTitle: 'Infinium Realty office location map',
    label: 'Visit our office',
    heading: 'Find us in Ramanathapuram',
    address: enquiryContent.address,
    directionsLabel: 'Get directions',
    directionsHref: `https://www.google.com/maps/dir/?api=1&destination=${mapQuery}`,
    // Simple embed built from the address. For an exact pin, use Google Maps > Share > Embed a map
    // and paste that iframe's src here instead.
    mapEmbedSrc: `https://www.google.com/maps?q=${mapQuery}&output=embed`,
    // Add your real hours to show them, e.g. ["Mon to Sat: 9:30 AM to 6:30 PM"].
    // While empty, the hours block is hidden.
    hours: [] as string[],
  },

  faq: {
    label: 'Good to know',
    heading: 'Frequently asked questions',
    items: [
      {
        q: 'Which projects does Infinium currently offer?',
        a: 'Our portfolio includes Infinium Altitude, Infinium Lotus Meadows, Infinium Central 16, Infinium Crimson Crest and Infinium Sky 9. Send us an enquiry and our team will share details for the one that suits you.',
      },
      {
        q: 'Where are your projects located?',
        a: 'Across Coimbatore, including Ganapathy (Sathy Main Road), Saravanampatti, Ramanathapuram, Peelamedu and Goldwins.',
      },
      {
        q: 'How do I arrange a site visit?',
        a: 'Fill in the enquiry form above, call us or message us on WhatsApp, and tell us which project you would like to see. Our team will confirm a convenient time.',
      },
      {
        q: 'Do you help with home loans?',
        a: 'Yes. Our team provides documentation support to help buyers through bank approvals.',
      },
    ] as FaqItem[],
  },
  contact: {
    eyebrow: 'GET IN TOUCH',

    heading: {
      lineOne: "Let's Begin a Conversation.",
    },

    description:
      "Every great living experience begins with a conversation. Whether you're exploring a home, discovering our projects or seeking more information, our team is here to help you find the right possibilities.",

    details: [
      {
        id: 1,
        icon: 'location',
        title: 'Location',
        subtitle: 'INFINIUM Corporate Office',
        lines: ['No. 1733/1, 2nd Floor, Trichy Rd,Olympus, Ramanathapuram,Coimbatore - 641 045'],
      },
      {
        id: 2,
        icon: 'email',
        title: 'Email',
        value: 'sales@infiniumrealty.com',
        href: 'mailto:sales@infiniumrealty.com',
      },
    ],

    form: {
      eyebrow: 'Start a Conversation',

      fields: [
        {
          id: 'name',
          label: 'Name',
          placeholder: 'Your Name*',
          type: 'text',
          required: true,
        },
        {
          id: 'email',
          label: 'Email',
          placeholder: 'Email Address*',
          type: 'email',
          required: true,
        },
        {
          id: 'phone',
          label: 'Phone',
          placeholder: 'Phone Number*',
          type: 'tel',
          required: true,
        },
        {
          id: 'subject',
          label: 'Subject',
          placeholder: 'Subject (Optional)',
          type: 'text',
          required: false,
        },
        {
          id: 'message',
          label: 'Message',
          placeholder: "Tell Us What You're Looking For",
          type: 'textarea',
          required: false,
        },
      ],

      button: 'Send Enquiry',
    },
  },
} as const;
