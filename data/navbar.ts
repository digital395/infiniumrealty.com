// data/navbar.ts
export type ProjectCategoryId = 'residential' | 'commercial' | 'upcoming' | 'all';

export type MenuProject = {
  readonly label: string;
  readonly location: string;
  readonly category: Exclude<ProjectCategoryId, 'all'>;
  readonly type?: 'Apartments' | 'Villas';
  readonly image: string;
  readonly href?: string;
  readonly comingSoon?: boolean; // shows the image + badge, not clickable
};

export type MenuFeatured = {
  readonly label: string;
  readonly tag: string;
  readonly meta: string;
  readonly image: string;
  readonly href: string;
};

export type NavItem = {
  readonly label: string;
  readonly href?: string;
  readonly children?: readonly NavItem[];
  readonly variant?: 'dropdown' | 'mega-menu';
};

export type FeaturedProject = {
  readonly label: string;
  readonly location: string;
  readonly image: string;
  readonly href: string;
};

export const navbarData = {
  logo: {
    src: '/logo/logo-color.png',
    alt: 'Infinium Realty',
    href: '/',
    width: 170,
    height: 58,
  },

  navigation: [
    {
      label: 'Home',
      href: '/',
    },

    {
      label: 'About',
      variant: 'dropdown',
      children: [
        {
          label: 'About Us',
          href: '/about-us',
        },
        {
          label: 'Leadership',
          href: '/leadership',
        },
      ],
    },

    {
      label: 'Infinihome',
      href: '/infinihome',
    },
      {
              label: 'Onelife – Vedapatti',
              href: 'https://onelifehomes.com/',
            },
    {
      label: 'Projects',
      href: '/projects',
      variant: 'mega-menu',
      children: [
        {
          label: 'Ongoing Projects',
          children: [
            {
              label: 'Harmony - Avinashi Road',
              href: '/projects/infinium-harmony',
            },
            // {
            //   label: 'Onelife – Vedapatti',
            //   href: 'https://onelifehomes.com/',
            // },
            {
              label: 'Altitude – Ganapathy',
              href: '/projects/infinium-altitude-apartments',
            },
            {
              label: 'Lotus Meadows – Saravanampatti',
              href: '/projects/infinium-lotus-meadows',
            },
            {
              label: 'Central 16 – Ramanathapuram',
              href: '/projects/4bhk-villas-for-sale-coimbatore-central-16',
            },
          ],
        },

        {
          label: 'Upcoming Projects',
          children: [
            {
              label: 'Infinium SIHS',
            },
          ],
        },

        {
          label: 'Completed Projects',
          children: [
            {
              label: 'Crimson Crest – Peelamedu',
              href: '/projects/crimson-crest-2-3bhk-apartments-peelamedu-coimbatore',
            },
            {
              label: 'Sky 9 – Goldwins',
              href: '/projects/infinium-sky-9-luxury-2-3bhk-apartments-coimbatore',
            },
          ],
        },
      ],
    },

    {
      label: 'NRI',
      href: '/nri',
    },
    {
      label: 'Contact',
      href: '/contact-us',
    },
  ] satisfies readonly NavItem[],

  menuNavigation: [
    {
      label: 'Testimonial',
      href: '/testimonials',
    },
    {
      label: 'Blog',
      href: '/blogs',
    },
    {
      label: 'Awards',
      href: '/awards',
    },
    {
      label: 'Careers',
      href: '/careers',
    },
    {
      label: 'Privacy Policy',
      href: '/privacy-policy',
    },
    {
      label: 'Terms & Conditions',
      href: '/terms-and-conditions',
    },
  ] satisfies readonly NavItem[],

  featuredProjects: [
    {
      label: 'Harmony',
      location: 'Avinashi Road, Coimbatore',
      image: '/images/common/navbar/harmony.webp',
      href: '/projects/infinium-harmony',
    },
    {
      label: 'Altitude',
      location: 'Ganapathy, Coimbatore',
      image: '/images/common/navbar/altitude.webp',
      href: '/projects/infinium-altitude-apartments',
    },
  ] satisfies readonly FeaturedProject[],

  enquiry: {
    label: 'Enquire',
    href: '/contact',
    ariaLabel: 'Enquire with Infinium Realty',
  },

  accessibility: {
    openMenu: 'Open navigation menu',
    closeMenu: 'Close navigation menu',
    openDropdown: 'Show navigation options',
    closeDropdown: 'Hide navigation options',
    visitItem: 'Visit navigation item',
  },
  projectsMenu: {
    title: 'Explore Our Projects',
    initialCount: 3,
    categories: [
      { id: 'all', label: 'All Projects' },
      {
        id: 'residential',
        label: 'Residential',
      },
      // { id: 'activeliving', label: 'Active Living' },
      { id: 'upcoming', label: 'Upcoming' },
      { id: 'commercial', label: 'Commercial' },
    ] as const satisfies readonly {
      id: ProjectCategoryId;
      label: string;
      subTypes?: readonly ('Apartments' | 'Villas')[];
    }[],

    // Commercial has no entries yet, so the menu shows "Coming soon" for it.
    projects: [
      {
        label: 'Altitude',
        location: 'Ganapathy',
        category: 'residential',
        type: 'Apartments',
        image: '/images/common/navbar/altitude.webp',
        href: '/projects/infinium-altitude-apartments',
      },
      {
        label: 'Harmony',
        location: 'Avinashi Road',
        category: 'residential',
        type: 'Apartments',
        image: '/images/common/navbar/harmony.webp',
        href: '/projects/infinium-harmony',
      },
      {
        label: 'Lotus Meadows',
        location: 'Saravanampatti',
        category: 'residential',
        type: 'Apartments',
        image: '/images/common/navbar/lotusmeadows.webp',
        href: '/projects/infinium-lotus-meadows',
      },
      {
        label: 'Central 16',
        location: 'Ramanathapuram',
        category: 'residential',
        type: 'Villas',
        image: '/images/common/navbar/central16.webp',
        href: '/projects/4bhk-villas-for-sale-coimbatore-central-16',
      },
      {
        label: 'Crimson Crest',
        location: 'Peelamedu',
        category: 'residential',
        type: 'Apartments',
        image: '/images/common/navbar/crimson.webp',
        href: '/projects/crimson-crest-2-3bhk-apartments-peelamedu-coimbatore',
      },
      {
        label: 'Sky 9',
        location: 'Goldwins',
        category: 'residential',
        type: 'Apartments',
        image: '/images/common/navbar/sky9.webp',
        href: '/projects/infinium-sky-9-luxury-2-3bhk-apartments-coimbatore',
      },
      // {
      //   label: 'Onelife',
      //   location: 'Vedapatti',
      //   category: 'activeliving',
      //   image: '/images/common/navbar/onelife.webp',
      //   href: 'https://onelifehomes.com/',
      // },
      {
        label: 'Infinium SIHS',
        location: 'SIHS Colony, Singanallur',
        category: 'upcoming',
        image: '/images/common/navbar/sihs.png',
        comingSoon: true, // no href on purpose
      },
    ] as readonly MenuProject[],

    discover: {
      title: 'Discover',
      subtitle: 'Our Projects',

      location: 'in Coimbatore',
      cta: 'Explore All Project',

      href: '/projects',
      image: '/images/common/navbar/overview.webp',
    },
  },
};
