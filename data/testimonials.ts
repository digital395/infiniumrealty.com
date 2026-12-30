export type Testimonial = {
  id: string;
  name: string;
  location: string;
  quote: string;
  avatar?: string;
};

export const pageContent = {
  title: 'Testimonials',
  seo: {
    title: 'Infinium Realty Reviews & Homeowner Testimonials',
    description:
      'Watch and read what Infinium homeowners in Coimbatore say about location, build quality, paperwork support and the team behind their homes.',
    keywords: [
      'Infinium Realty reviews',
      'Infinium Developers reviews',
      'builder reviews Coimbatore',
    ],
    url: 'https://infiniumrealty.com/testimonials',
    siteName: 'Infinium Realty',
    locale: 'en_IN',
    image: {
      url: 'https://infiniumrealty.com/images/testimonials/story.jpg',
      alt: 'Happy Infinium homeowner family at home',
    },
    twitterHandle: '@infinium_realty',
  },
  schema: {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        url: 'https://infiniumrealty.com/testimonials',
        name: 'Infinium Realty Reviews & Homeowner Testimonials',
        description:
          'Watch and read what Infinium homeowners in Coimbatore say about location, build quality, paperwork support and the team behind their homes.',
        primaryImageOfPage: 'https://infiniumrealty.com/images/testimonials/story.jpg',
        about: { '@id': 'https://infiniumrealty.com/#organization' },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://infiniumrealty.com' },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Testimonials',
            item: 'https://infiniumrealty.com/testimonials',
          },
        ],
      },
    ],
  },
  hero: {
    title: 'Testimonials',

    backgroundImage: '/images/common/hero.jpg',
    mobileBackgroundImage: '/images/common/hero.jpg',

    homeLabel: 'Home',
    homeHref: '/',

    breadcrumbs: [
      {
        label: 'Testimonials',
        href: '/testimonials',
      },
    ],
  },
  ourStory: {
    eyebrow: 'Our Story',
    headingLines: ['Every Home Has a Story.', 'Every Story Begins with Trust.'],
    subheading: 'Aspirational living. Sustainable thinking. Vibrant spaces.',
    paragraphs: [
      "At Infinium, we believe a home is more than just a structure. It's a place where aspirations find meaning, relationships grow, and lifelong memories are created.",
      'With thoughtfully designed spaces, quality craftsmanship, modern amenities, and a commitment to comfortable living, we create homes that bring lasting value to everyday life.',
      'Discover the experiences of our homeowners and hear what makes their journey with Infinium special.',
    ],
    image: {
      src: '/images/testimonials/story.jpeg',
      alt: 'Happy family at home',
    },
  },
  testimonial: {
    eyebrow: 'Stories Behind Infinium',
    title: 'The Origin Collective of Infinium',
    items: [
      { id: '1', youtubeId: '_prSuuaMaa4', project: 'Sky 9 – Goldwins' },
      { id: '2', youtubeId: 'oh1Wf3oLaIE', project: 'Crimson Crest – Peelamedu' },
      { id: '3', youtubeId: 'XIFTprCYft0', project: 'Sky 9 – Goldwins' },
      { id: '4', youtubeId: '0KSZ3cJO3hE', project: 'Crimson Crest – Peelamedu' },
      { id: '5', youtubeId: 'zSz1MpK4xtU', project: 'Infinium Realty' },
    ],
  },
  gallery: {
    title: 'LIFE AT INFINIUM',
    description:
      'Take a glimpse into the lives and moments of the families who have made Infinium their home.',
    // ratio = width / height
    images: [
      {
        id: 'v1',
        src: 'https://img.youtube.com/vi/_prSuuaMaa4/maxresdefault.jpg',
        alt: 'Infinium homeowner testimonial video 1',
        ratio: 0.5625,
        videoUrl: 'https://www.youtube.com/shorts/_prSuuaMaa4',
      },
      {
        id: 'v2',
        src: 'https://img.youtube.com/vi/oh1Wf3oLaIE/maxresdefault.jpg',
        alt: 'Infinium homeowner testimonial video 2',
        ratio: 0.5625,
        videoUrl: 'https://www.youtube.com/shorts/oh1Wf3oLaIE',
      },
      {
        id: 'v3',
        src: 'https://img.youtube.com/vi/XIFTprCYft0/maxresdefault.jpg',
        alt: 'Infinium homeowner testimonial video 3',
        ratio: 0.5625,
        videoUrl: 'https://www.youtube.com/shorts/XIFTprCYft0',
      },
      {
        id: 'v4',
        src: 'https://img.youtube.com/vi/0KSZ3cJO3hE/maxresdefault.jpg',
        alt: 'Infinium homeowner testimonial video 4',
        ratio: 0.5625,
        videoUrl: 'https://www.youtube.com/shorts/0KSZ3cJO3hE',
      },
      {
        id: 'v5',
        src: 'https://img.youtube.com/vi/zSz1MpK4xtU/maxresdefault.jpg',
        alt: 'Infinium homeowner testimonial video 5',
        ratio: 0.5625,
        videoUrl: 'https://www.youtube.com/shorts/zSz1MpK4xtU',
      },
    ],
  },
  testimonials: {
    label: 'Our Story',
    heading: ['WORDS FROM OUR HOMEOWNERS'] as string[],
    items: [
      {
        id: 't1',
        name: 'Vignesh Manickam',
        location: 'Homeowner',
        avatar: undefined as string | undefined,
        quote:
          'As an avid real estate enthusiast, this project, particularly its location, is fantastic. The people at the site office are quite pleasant.',
      },
      {
        id: 't2',
        name: 'Ravichandran Aravind',
        location: 'Homeowner',
        avatar: undefined as string | undefined,
        quote:
          'Infinium Central 16 is a gated community area with all premium individual villas, with all nearby amenities.',
      },
      {
        id: 't3',
        name: 'Aarti Vijay Kumar',
        location: 'Homeowner',
        avatar: undefined as string | undefined,
        quote:
          'One of its best. People with great knowledge worked by understanding our preferences, and the paperwork was easy. They made our dream home easier to achieve.',
      },
      {
        id: 't4',
        name: 'Shanthi Jayaraj',
        location: 'Homeowner',
        avatar: undefined as string | undefined,
        quote:
          'Great location and the building is near Nehru Nagar residential area. KMCH Hospital, Broadway Mall, Terns Restaurant, and Chaitanya School are in close proximity.',
      },
      {
        id: 't5',
        name: 'Kiruba Nandam',
        location: 'Homeowner',
        avatar: undefined as string | undefined,
        quote:
          'The finishing touches show their dedication to quality. The team worked diligently to meet our standards. The crew was on time, hardworking, and professional. The work quality exceeded our expectations.',
      },
    ] as Testimonial[],
  },
  enquiry: {
    heading: 'Let Our Team Help Plan Your Perfect Stay',
    description:
      'It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.',
    address: 'No. 1733/1, 2nd Floor, Trichy Rd, Olympus, Ramanathapuram, Coimbatore 641 045',
    email: 'sales@infiniumrealty.com',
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
