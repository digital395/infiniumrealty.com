type Img = { src?: string; alt: string };

export const awardFrameSrc = '/images/awards/blue-frame.png';

export type Award = {
  id: string;
  title: string;
  description?: string;
  image: Img;
  logoTop?: Img;
  logoBottom?: Img;
};

export const awardsContent = {
    seo: {
    title: 'Awards & Recognition | Infinium Realty, Coimbatore',
    description: 'Infinium Realty awards: Luxury Project of the Year 2025, Real Estate Developer of the Year 2025, Top 10 Residential Projects and more.',
    keywords: [
      'Infinium Realty awards',
      'award winning developer Coimbatore',
    ],
    url: 'https://infiniumrealty.com/awards',
    siteName: 'Infinium Realty',
    locale: 'en_IN',
    image: {
      url: 'https://infiniumrealty.com/images/awards/real-estate.jpg',
      alt: 'Real Estate Developer of the Year 2025 award',
    },
    twitterHandle: '@infinium_realty',
  },
  schema: {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        url: 'https://infiniumrealty.com/awards',
        name: 'Awards & Recognition | Infinium Realty, Coimbatore',
        description: 'Infinium Realty awards: Luxury Project of the Year 2025, Real Estate Developer of the Year 2025, Top 10 Residential Projects and more.',
        primaryImageOfPage: 'https://infiniumrealty.com/images/awards/real-estate.jpg',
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
            name: 'Awards',
            item: 'https://infiniumrealty.com/awards',
          },
        ],
      },
    ],
  },
  title: 'Awards',
  hero: {
    title: 'Awards',

    backgroundImage: '/images/common/hero.jpg',
    mobileBackgroundImage: '/images/common/hero.jpg',

    homeLabel: 'Home',
    homeHref: '/',

    breadcrumbs: [
      {
        label: 'Awards',
        href: '/awards',
      },
    ],
  },
  
    ourStory: {
    eyebrow: 'Our Story',
    headingLines: ['A considered approach.', 'A richer way to live.'],
    subheading: 'Aspirational living. Sustainable thinking. Vibrant spaces.',
    paragraphs: [
      'At Infinium, thoughtful design and a customer-centric approach come together to create homes that enrich lifestyles.',
      'From natural light and ventilation to greenery and open space, we believe every detail can make daily life more meaningful.',
    ],
    image: {
      src: '/images/awards/Aspirational living.webp',
      alt: 'Aspirational living',
    },
  },
  awards: [
    {
      id: 'luxury-project-2025',
      title: 'Luxury Project of the Year 2025',
      image: { src: '/images/awards/award-c16.jpg', alt: 'Luxury Project of the Year 2025 award' },
      logoTop: { src: '/images/awards/c16-logo.png', alt: 'Infinium Central 16' },
      logoBottom: { src: '/images/awards/bussiness-award-icon.png', alt: 'Business award' },
    },
    {
      id: 'developer-2025',
      title: 'Real Estate Developer of the Year 2025',
      image: {
        src: '/images/awards/real-estate.jpg',
        alt: 'Real Estate Developer of the Year 2025 award',
      },
      logoTop: { src: '/images/awards/infin-logo.jpg', alt: 'Infinium' },
      logoBottom: { src: '/images/awards/bussiness-award-icon.png', alt: 'Business award' },
    },
    {
      id: 'top-10-residential-2025',
      title: 'Top 10 Residential Projects in Tamilnadu - 2025',
      image: {
        src: '/images/awards/infinium-crimson-crest-0001.jpg',
        alt: 'Top 10 Residential Projects award',
      },
      logoTop: { src: '/images/awards/cc-logo.jpg', alt: 'Infinium Crimson Crest' },
      logoBottom: {
        src: '/images/awards/silicon-logo1.jpg',
        alt: 'Silicon India Real Estate Award',
      },
    },
    {
      id: 'great-place-to-work',
      title: 'Great Place to Work Certification',
      description:
        "This certificate reflects the culture of trust, collaboration, and positivity we've built together. It's a testament to our amazing team and the great workplace we nurture every day.",
      image: { src: '/images/awards/great.jpg', alt: 'Great Place to Work certificate' },
      // no logos: the card simply renders without them
    },
  ] as Award[],
    showcase: {
    eyebrow: 'Our Recognitions',
    heading: 'Awards & Honours',
    imageFallback: 'Image coming soon',
    viewButton: 'View full size',
    viewAriaLabel: 'View {title} full screen', // {title} is replaced with the award name
    previousLabel: 'Previous award',
    nextLabel: 'Next award',
    closeButton: 'Close',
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