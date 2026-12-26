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
};
