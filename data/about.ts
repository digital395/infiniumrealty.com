export const AboutData = {
  seo: {
    title: 'About Infinium Realty | Real Estate Developers Coimbatore',
    description:
      'Meet Infinium Realty, a Coimbatore developer building sustainable, vibrant homes with transparency, quality and a customer-first approach.',
    keywords: [
      'real estate developers in Coimbatore',
      'best builders in Coimbatore',
      'residential builders in Coimbatore',
    ],
    url: 'https://infiniumrealty.com/about-us',
    siteName: 'Infinium Realty',
    locale: 'en_IN',
    image: {
      url: 'https://infiniumrealty.com/images/about/about.webp',
      alt: 'Sustainable living space designed by Infinium Realty',
    },
    twitterHandle: '@infinium_realty',
  },
  schema: {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'AboutPage',
        url: 'https://infiniumrealty.com/about-us',
        name: 'About Infinium Realty | Real Estate Developers Coimbatore',
        description:
          'Meet Infinium Realty, a Coimbatore developer building sustainable, vibrant homes with transparency, quality and a customer-first approach.',
        primaryImageOfPage: 'https://infiniumrealty.com/images/about/about.webp',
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
            name: 'About Us',
            item: 'https://infiniumrealty.com/about-us',
          },
        ],
      },
    ],
  },
  hero: {
    title: 'About Us',
    backgroundImage: '/images/common/hero.jpg',
    mobileBackgroundImage: '/images/common/hero.jpg',
    homeLabel: 'Home',
    homeHref: '/',
    breadcrumbs: [{ label: 'About Us', href: '/about-us' }],
  },
  ourStory: {
    eyebrow: 'Our Story',
    headingLines: ['Enriching lifestyles.', 'Creating vibrant spaces.'],
    subheading: 'Aspirational living. Sustainable thinking. Vibrant spaces.',
    paragraphs: [
      'At Infinium, we are more than a real estate company. We are passionate advocates of aspirational and sustainable living, creating vibrant and positive communities that reflect the dreams and aspirations of our customers.',
      'Through thoughtful design, innovation, and personalized service, we create homes and neighbourhoods that combine comfort, sustainability, and a strong sense of belonging.',
    ],
    image: {
      src: '/images/about/about.webp',
      alt: 'Infinium aspirational and sustainable living space',
    },
  },
  philosophy: [
    {
      id: 'aspirational',
      label: 'Aspirational Living',
      image: '/images/about/philosophy/aspirational.webp',
      text: 'As a forward-thinking company, we embrace the concept of aspirational living. We understand that a home is not merely a structure; it is a sanctuary where dreams are nurtured and passions thrive. With a keen eye for design and an understanding of modern lifestyles, we curate a diverse portfolio of properties that embody the essence of aspiration. From contemporary urban lofts to serene suburban retreats, our offerings cater to the varied desires and preferences of our discerning clientele.',
    },
    {
      id: 'sustainable',
      label: 'Sustainable Living',
      image: '/images/about/philosophy/sustainable.webp',
      text: 'We believe sustainable living is an essential part of creating meaningful homes. Thoughtful planning, responsible materials, natural light, ventilation and greener spaces come together to create environments that are comfortable today and considerate of tomorrow.',
    },
    {
      id: 'vibrant',
      label: 'Vibrant Spaces',
      image: '/images/about/philosophy/vibrant.webp',
      text: 'Our spaces are designed around the way people actually live. From thoughtful layouts to inviting interiors, every detail is considered to create vibrant homes that encourage connection, comfort and everyday experiences.',
    },
    {
      id: 'innovation',
      label: 'Innovation',
      image: '/images/about/philosophy/innovation.webp',
      text: 'Innovation guides the way we imagine and create living spaces. We continuously explore better ideas, smarter solutions and contemporary design approaches to deliver homes that evolve with modern lifestyles.',
    },
  ],
  contact: {
    eyebrow: 'GET IN TOUCH',
    heading: { lineOne: "Let's Begin a Conversation." },
    description:
      "Every great living experience begins with a conversation. Whether you're exploring a home, discovering our projects or seeking more information, our team is here to help you find the right possibilities.",
    details: [
      {
        id: 1,
        icon: 'location',
        title: 'Location',
        subtitle: 'INFINIUM Corporate Office',
        lines: ['No. 1733/1, 2nd Floor, Trichy Rd, Olympus, Ramanathapuram, Coimbatore - 641 045'],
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
