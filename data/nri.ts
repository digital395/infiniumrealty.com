import type { NriIntroData, NriWhyData, NriFaqData } from '@/types/nri';

const nriIntro: NriIntroData = {
  eyebrow: 'NRI Corner',
  headingLines: ['Your Home in Coimbatore,', 'Wherever You Are'],
  description:
    'Infinium is a new-age Coimbatore developer building sustainable, vibrant homes, specialising in villas. For our NRI customers we bring the same promise of quality, transparency and timely delivery, with a team that is just a message away.',
  image: {
    src: '/images/nri/about.webp',
    alt: 'Infinium home in Coimbatore',
  },
  promises: [
    {
      label: 'Quality',
      text: 'Premium materials and craftsmanship in every villa.',
      icon: 'shield',
    },
    {
      label: 'Transparency',
      text: 'Clear pricing and regular progress updates.',
      icon: 'eye',
    },
    {
      label: 'Timely delivery',
      text: 'Handover on schedule, as committed.',
      icon: 'clock',
    },
  ],
  whatsapp: {
    href: 'https://api.whatsapp.com/send?phone=919787010000&text=I%20am%20an%20NRI%20interested%20in%20Infinium%20projects',
    eyebrow: 'Dedicated NRI Desk',
    text: 'Message us on WhatsApp',
    ariaLabel: 'Message our NRI desk on WhatsApp',
  },
};

const nriWhy: NriWhyData = {
  eyebrow: 'The Infinium Promise',
  headingLines: ['Why NRIs Trust the', 'House of Infinium'],
  reasons: [
    {
      icon: 'eye',
      title: 'Transparent Engagement',
      text: 'Open communication with every customer, partner and investor, so you always know where your investment stands, even from another time zone.',
    },
    {
      icon: 'shield',
      title: 'Uncompromised Quality',
      text: 'From the foundation to the finishing touches, we hold the highest standards of craftsmanship, so you can trust what you cannot inspect every week.',
    },
    {
      icon: 'clock',
      title: 'Timely Project Delivery',
      text: 'We are committed to delivering on time, surpassing industry standards, for a hassle-free experience whether you live here or abroad.',
    },
    {
      icon: 'heart',
      title: 'Customer-Centric Approach',
      text: 'Your needs sit at the heart of everything we do. Our team is here to guide you at every step of the journey.',
    },
    {
      icon: 'gem',
      title: 'Exquisite Design Excellence',
      text: 'Best-in-class space planning with natural light, ventilation, lush greenery and open spaces.',
    },
    {
      icon: 'sparkles',
      title: 'Enriched Lifestyles',
      text: 'Lifestyle amenities and features that make your home an extension of the way you live, and great value for money.',
    },
  ],
};

const nriFaq: NriFaqData = {
  eyebrow: 'NRI FAQs',
  headingLines: ['Questions NRIs', 'Often Ask'],
  disclaimer:
    'General guidance only. Please consult your legal or financial advisor for the latest regulations and tax implications.',
  items: [
    {
      question: 'Can NRIs buy property in Coimbatore?',
      answer:
        'Yes. NRIs can generally buy residential apartments and villas in India. Our team will explain the process for the project you choose, and we recommend confirming the latest regulations with your legal or financial advisor.',
    },
    {
      question: 'Can I buy a home without travelling to India?',
      answer:
        'Many NRIs complete the process with support from our team and, where required, a power of attorney for a trusted representative. Speak to us and we will outline the options for your situation.',
    },
    {
      question: 'Which documents do I need to book?',
      answer:
        'Typically a valid passport with visa or OCI/PIO card, PAN, overseas address proof, photographs and bank details. Our team will share the exact checklist when you enquire.',
    },
    {
      question: 'How can I make payments from abroad?',
      answer:
        'Payments are typically made through banking channels such as NRE / NRO accounts or inward remittance. Our team will share the payment schedule and details for your chosen project.',
    },
    {
      question: 'Is there a home suitable for my parents in Coimbatore?',
      answer:
        'Yes. Infinium Onelife is our active retirement community, designed for comfortable, community-oriented living for seniors. Ask our team for details.',
    },
    {
      question: 'How do I stay updated on construction progress?',
      answer:
        'We believe in open, transparent communication with our customers. Our team will keep you informed on project progress, and you can reach us anytime by phone, email or WhatsApp.',
    },
  ],
};

export const nriData = {
  seo: {
    title: 'NRI Property in Coimbatore: Flats & Villas | Infinium',
    description:
      'Buy a home in Coimbatore from abroad. Infinium’s NRI desk helps with documents, NRE/NRO payments, remote booking and construction updates.',
    keywords: [
      'NRI property in Coimbatore',
      'NRI flats in Coimbatore',
      'buy property in Coimbatore from abroad',
    ],
    url: 'https://infiniumrealty.com/nri',
    siteName: 'Infinium Realty',
    locale: 'en_IN',
    image: {
      url: 'https://infiniumrealty.com/images/nri/about.webp',
      alt: 'Infinium home in Coimbatore for NRI buyers',
    },
    twitterHandle: '@infinium_realty',
  },
  schema: {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        url: 'https://infiniumrealty.com/nri',
        name: 'NRI Property in Coimbatore: Flats & Villas | Infinium',
        description:
          'Buy a home in Coimbatore from abroad. Infinium’s NRI desk helps with documents, NRE/NRO payments, remote booking and construction updates.',
        primaryImageOfPage: 'https://infiniumrealty.com/images/nri/about.webp',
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
            name: 'NRI',
            item: 'https://infiniumrealty.com/nri',
          },
        ],
      },
    ],
  },
  hero: {
    title: 'NRI',
    homeLabel: 'Home',
    homeHref: '/',
    breadcrumbs: [{ label: 'NRI', href: '/nri' }],
  },

  intro: nriIntro,

  why: nriWhy,

  faq: nriFaq,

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
        { id: 'name', label: 'Name', placeholder: 'Your Name*', type: 'text', required: true },
        {
          id: 'email',
          label: 'Email',
          placeholder: 'Email Address*',
          type: 'email',
          required: true,
        },
        { id: 'phone', label: 'Phone', placeholder: 'Phone Number*', type: 'tel', required: true },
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
