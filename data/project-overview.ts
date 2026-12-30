export const projectOverviewData = {
  seo: {
    title: 'Apartment & Villa Projects in Coimbatore | Infinium Realty',
    description:
      'See Infinium apartment and villa projects in Coimbatore: Altitude, Harmony, Lotus Meadows, Central 16, Crimson Crest and Sky 9. Book a site visit.',
    keywords: [
      'residential projects in Coimbatore',
      'RERA approved apartments in Coimbatore',
      'new projects in Coimbatore',
    ],
    url: 'https://infiniumrealty.com/projects',
    siteName: 'Infinium Realty',
    locale: 'en_IN',
    image: {
      url: 'https://infiniumrealty.com/images/common/hero.jpg',
      alt: 'Infinium Realty residential projects in Coimbatore',
    },
    twitterHandle: '@infinium_realty',
  },
  schema: {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        url: 'https://infiniumrealty.com/projects',
        name: 'Apartment & Villa Projects in Coimbatore | Infinium Realty',
        description:
          'See Infinium apartment and villa projects in Coimbatore: Altitude, Harmony, Lotus Meadows, Central 16, Crimson Crest and Sky 9. Book a site visit.',
        primaryImageOfPage: 'https://infiniumrealty.com/images/common/hero.jpg',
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
            name: 'Projects',
            item: 'https://infiniumrealty.com/projects',
          },
        ],
      },
      {
        '@type': 'ItemList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Infinium Altitude',
            url: 'https://infiniumrealty.com/projects/infinium-altitude-apartments',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Infinium Central 16',
            url: 'https://infiniumrealty.com/projects/4bhk-villas-for-sale-coimbatore-central-16',
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'Infinium Lotus Meadows',
            url: 'https://infiniumrealty.com/projects/infinium-lotus-meadows',
          },
          {
            '@type': 'ListItem',
            position: 4,
            name: 'Infinium Harmony',
            url: 'https://infiniumrealty.com/projects/infinium-harmony',
          },
          {
            '@type': 'ListItem',
            position: 5,
            name: 'Crimson Crest',
            url: 'https://infiniumrealty.com/projects/crimson-crest-2-3bhk-apartments-peelamedu-coimbatore',
          },
          {
            '@type': 'ListItem',
            position: 6,
            name: 'Infinium Sky 9',
            url: 'https://infiniumrealty.com/projects/infinium-sky-9-luxury-2-3bhk-apartments-coimbatore',
          },
        ],
      },
    ],
  },
  hero: {
    title: 'Our Projects',
    homeLabel: 'Home',
    homeHref: '/',
    breadcrumbs: [
      {
        label: 'Projects',
        href: '/projects',
      },
    ],
  },
  projects: {
    eyebrow: 'The Infinium Collection',
    title: 'Find your kind of home.',
    description: 'Distinctive apartments and villas, thoughtfully located across Coimbatore.',

    tabs: {
      all: 'All Projects',
      ongoing: 'Ongoing Projects',
      upcoming: 'Upcoming Projects',
      completed: 'Completed Projects',
    },

    filter: {
      label: 'Filter',
      all: 'All Projects',
      ongoing: 'Ongoing',
      upcoming: 'Upcoming',
      completed: 'Completed',
    },

    emptyState: 'No projects found.',

    discoverLabel: 'Discover Project',

    items: [
      /* ---------------------------- ONGOING ---------------------------- */
      {
        id: 1,
        status: 'ONGOING',
        propertyType: 'APARTMENTS',
        location: 'Ganapathy',
        title: 'Infinium Altitude',
        specification: '2, 3, 3.5 & 4 BHK apartments',
        image: '/images/project/altitude.webp',
        href: '/projects/infinium-altitude-apartments',
      },
      {
        id: 2,
        status: 'ONGOING',
        propertyType: 'VILLAS',
        location: 'Ramanathapuram',
        title: 'Infinium Central 16',
        specification: '4 BHK Mediterranean-inspired villas',
        image: '/images/project/central16.webp',
        href: '/projects/4bhk-villas-for-sale-coimbatore-central-16',
      },
      {
        id: 3,
        status: 'ONGOING',
        propertyType: 'APARTMENTS',
        location: 'Saravanampatti',
        title: 'Infinium Lotus Meadows',
        specification: '2 & 3 BHK apartments',
        image: '/images/project/lotusmeadows-apartment.webp',
        href: '/projects/infinium-lotus-meadows',
      },
      {
        id: 4,
        status: 'ONGOING',
        propertyType: 'VILLAS',
        location: 'Saravanampatti',
        title: 'Infinium Lotus Meadows',
        specification: '3 & 4 BHK lifestyle villas',
        image: '/images/project/lotusmeadows-villa.webp',
        href: '/projects/infinium-lotus-meadows',
      },

      /* ---------------------------- UPCOMING --------------------------- */
      {
        id: 5,
        status: 'ONGOING',
        propertyType: 'VILLAS',
        location: 'Off Avinashi Road',
        title: 'Infinium Harmony Villas',
        specification: '3 & 4 BHK villas',
        image: '/images/project/harmony.webp',
        href: '/projects/infinium-harmony',
      },
      {
        id: 6,
        status: 'ONGOING',
        propertyType: 'APARTMENTS',
        location: 'Off Avinashi Road',
        title: 'Infinium Harmony Apartments',
        specification: '3 BHK apartments',
        image: '/images/project/humming.webp',
        href: '/projects/infinium-harmony',
      },

      /* --------------------------- COMPLETED --------------------------- */
      {
        id: 7,
        status: 'COMPLETED',
        propertyType: 'APARTMENTS',
        location: 'Peelamedu',
        title: 'Crimson Crest',
        specification: '2 & 3 BHK apartments',
        image: '/images/project/crimson-crest.webp',
        href: '/projects/crimson-crest-2-3bhk-apartments-peelamedu-coimbatore',
      },
      {
        id: 8,
        status: 'COMPLETED',
        propertyType: 'APARTMENTS',
        location: 'Goldwins',
        title: 'Infinium Sky 9',
        specification: '2 & 3 BHK apartments',
        image: '/images/project/sky-9.webp',
        href: '/projects/infinium-sky-9-luxury-2-3bhk-apartments-coimbatore',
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
