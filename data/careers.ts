type Img = { src?: string; alt: string };

export type Job = {
  id: string;
  title: string;
  location: string;
  category: string;
  description: string;
  url: string; // where the card links to (Indeed listing or your own apply page)
};

export type FeaturedItem = { id: string; label: string; image: Img };

const INDEED_COMPANY_URL = 'https://in.indeed.com/cmp/Infinium-Developers/jobs';

export const careersContent = {
  title: 'Careers',
  hero: {
    title: 'Careers',

    backgroundImage: '/images/common/hero.jpg',
    mobileBackgroundImage: '/images/common/hero.jpg',

    homeLabel: 'Home',
    homeHref: '/',

    breadcrumbs: [
      {
        label: 'Careers',
        href: '/careers',
      },
    ],
  },

  indeedCompanyUrl: INDEED_COMPANY_URL,
  defaultCategory: 'Real Estate',

  intro: {
    label: 'Introducing the Infinihome',
    heading: ['Thoughtfully designed.', 'Mindfully built.'],
    subtext: 'Endlessly yours. A home for every version of your tomorrow.',
  },

  jobs: {
    heading: 'Current Openings', // the PDF says "Recommended jobs based on your profile"
    limit: 3,
    moreLabel: 'More Jobs',
    moreHref: INDEED_COMPANY_URL,
    emptyText: 'No openings are listed right now. Check back soon, or see all roles on Indeed.',
  },

  // Shown only when neither APIFY_TOKEN nor JOBS_API_URL is set. SAMPLE DATA: replace or ignore.
  fallbackJobs: [
    {
      id: 'sample-1',
      title: 'Sales Executive (Sample)',
      location: 'Coimbatore, Tamil Nadu',
      category: 'Sales',
      description:
        'Sample listing. Connect a jobs source to replace these cards with your real openings.',
      url: INDEED_COMPANY_URL,
    },
    {
      id: 'sample-2',
      title: 'Site Engineer (Sample)',
      location: 'Coimbatore, Tamil Nadu',
      category: 'Engineering',
      description:
        'Sample listing. Connect a jobs source to replace these cards with your real openings.',
      url: INDEED_COMPANY_URL,
    },
    {
      id: 'sample-3',
      title: 'Customer Relationship Executive (Sample)',
      location: 'Coimbatore, Tamil Nadu',
      category: 'Customer Service',
      description:
        'Sample listing. Connect a jobs source to replace these cards with your real openings.',
      url: INDEED_COMPANY_URL,
    },
  ] as Job[],

  // Labels are stand-ins (the PDF's are from another industry). Edit freely.
  featured: {
    heading: 'Featured Opportunities',
    items: [
      { id: 'sales', label: 'Sales', image: { src: undefined, alt: 'Sales team' } },
      {
        id: 'engineering',
        label: 'Engineering',
        image: { src: undefined, alt: 'Engineering team' },
      },
      { id: 'marketing', label: 'Marketing', image: { src: undefined, alt: 'Marketing team' } },
      { id: 'operations', label: 'Operations', image: { src: undefined, alt: 'Operations team' } },
      {
        id: 'customer-service',
        label: 'Customer Service',
        image: { src: undefined, alt: 'Customer service team' },
      },
    ] as FeaturedItem[],
  },

  // Text is the PDF's placeholder copy. Replace with your own.
  grow: {
    heading: 'Grow With Us',
    text: 'Bring your passion to succeed and you’ll quickly discover that great opportunities and people are all around you. We operate a highly decentralized structure, so we look for energetic individuals who can demonstrate individual initiative and creativity and prefer a work hard/play hard team environment and culture.',
    cta: { label: 'Learn more', href: INDEED_COMPANY_URL },
    image: { src: undefined as string | undefined, alt: 'The Infinium team' },
  },
};
