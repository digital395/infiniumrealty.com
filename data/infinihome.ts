export const InfiniHomeData = {
  seo: {
    title: 'Infinihome: Thoughtfully Designed Homes | Infinium',
    description:
      'Discover Infinihome, the Infinium approach to home design built on precision, purpose and possibility, for families in Coimbatore.',
    keywords: [
      'Infinihome',
      'thoughtfully designed homes Coimbatore',
      'premium homes in Coimbatore',
    ],
    url: 'https://infiniumrealty.com/infinihome',
    siteName: 'Infinium Realty',
    locale: 'en_IN',
    image: {
      url: 'https://infiniumrealty.com/infinihome.png',
      alt: 'Infinihome living space by Infinium',
    },
    twitterHandle: '@infinium_realty',
  },
  schema: {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        url: 'https://infiniumrealty.com/infinihome',
        name: 'Infinihome: Thoughtfully Designed Homes | Infinium',
        description:
          'Discover Infinihome, the Infinium approach to home design built on precision, purpose and possibility, for families in Coimbatore.',
        primaryImageOfPage: 'https://infiniumrealty.com/infinihome.png',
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
            name: 'Infinihome',
            item: 'https://infiniumrealty.com/infinihome',
          },
        ],
      },
    ],
  },
  hero: {
    title: 'Infinihome',

    backgroundImage: '/images/common/hero.jpg',
    mobileBackgroundImage: '/images/common/hero.jpg',

    homeLabel: 'Home',
    homeHref: '/',

    breadcrumbs: [
      {
        label: 'Infinihome',
        href: '/infinihome',
      },
    ],
  },
  about: {
    eyebrow: 'The Infinihome Philosophy',

    heading: {
      lineOne: 'Thoughtfully designed.',
      lineTwo: 'Mindfully built.',
      lineThree: 'Endlessly yours.',
    },

    // intro:
    //   "At Infinium Developers, we believe a home is more than a structure. It is a space where your life unfolds. That is why we don't just build homes. We craft Infinihomes.",

    image: '/infinihome.png',

    imageAlt: 'Infinihome living space designed by Infinium Developers',

    imageCaption: 'Designed for life in full bloom',

    content: {
      eyebrow: 'What makes it an Infinihome?',

      heading: {
        lineOne: 'More than a structure.',
        lineTwo: 'A space where',
        lineThree: 'your life unfolds.',
      },

      paragraphs: [
        'At Infinium Developers, we believe that a home is more than a structure. It is a space where your life unfolds. That’s why we don’t just build homes. We craft Infinihomes.',

        'Whether it’s the warmth of sunlight across your dining area, the wide, welcoming balcony that invites conversation, or the small design touches that make everyday tasks feel effortless, Infinihomes are crafted for life in full bloom.',

        'Each Infinihome is a reflection of our deeper vision to enrich lifestyles through precision, purpose, and detail. These are homes designed not just for today, but for every version of your tomorrow.',
      ],

      closingStatement: {
        lineOne: 'Crafted for life.',
        lineTwo: 'Designed for every tomorrow.',
      },
    },

    philosophy: [
      {
        number: '01',
        title: 'Precision',
        description: 'Every detail has purpose.',
      },
      {
        number: '02',
        title: 'Purpose',
        description: 'Every space has a story.',
      },
      {
        number: '03',
        title: 'Possibility',
        description: 'Every home holds tomorrow.',
      },
    ],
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
