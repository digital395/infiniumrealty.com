export type FooterLink = { label: string; href: string };
export type FooterColumn = { title: string; items: FooterLink[] };
export type FooterRow = { columns: FooterColumn[] };

const PROJECT = {
  altitude: '/projects/infinium-altitude-apartments',
  harmony: '/projects/infinium-harmony',
  lotusMeadows: '/projects/infinium-lotus-meadows',
  central16: '/projects/4bhk-villas-for-sale-coimbatore-central-16',
  crimsonCrest: '/projects/crimson-crest-2-3bhk-apartments-peelamedu-coimbatore',
  sky9: '/projects/infinium-sky-9-luxury-2-3bhk-apartments-coimbatore',
  onelife: 'https://onelifehomes.com/',
  onelifeVedapatti: 'https://onelifehomes.com/vedapatti',
  all: '/projects',
  about: '/about-us',
  home: '/',
};

const seoRows: FooterRow[] = [
  {
    columns: [
      {
        title: 'Flats for Sale in Coimbatore',
        items: [
          { label: 'Flats for Sale in Coimbatore', href: PROJECT.all },
          { label: '2 BHK Flats for Sale in Coimbatore', href: PROJECT.altitude },
          { label: '3 BHK Flats for Sale in Coimbatore', href: PROJECT.altitude },
          { label: '4 BHK Flats for Sale in Coimbatore', href: PROJECT.altitude },
          { label: 'Luxury Flats in Coimbatore', href: PROJECT.altitude },
          { label: 'Premium Flats in Coimbatore', href: PROJECT.all },
          { label: 'New Launch Flats in Coimbatore', href: PROJECT.altitude },
        ],
      },
      {
        title: 'Apartments for Sale in Coimbatore',
        items: [
          { label: 'Apartments for Sale in Coimbatore', href: PROJECT.all },
          { label: '2 BHK Apartments in Coimbatore', href: PROJECT.lotusMeadows },
          { label: '3 BHK Apartments in Coimbatore', href: PROJECT.harmony },
          { label: '3.5 BHK Apartments in Coimbatore', href: PROJECT.altitude },
          { label: '4 BHK Apartments in Coimbatore', href: PROJECT.altitude },
          { label: 'Luxury Apartments in Coimbatore', href: PROJECT.altitude },
          { label: 'High-Rise Apartments in Coimbatore', href: PROJECT.altitude },
        ],
      },
      {
        title: 'Villas for Sale in Coimbatore',
        items: [
          { label: 'Villas for Sale in Coimbatore', href: PROJECT.all },
          { label: '3 BHK Villas for Sale in Coimbatore', href: PROJECT.harmony },
          { label: '4 BHK Villas for Sale in Coimbatore', href: PROJECT.central16 },
          { label: 'Luxury Villas for Sale in Coimbatore', href: PROJECT.central16 },
          { label: 'Premium Villas in Coimbatore', href: PROJECT.lotusMeadows },
          { label: 'Independent Villas in Coimbatore', href: PROJECT.central16 },
          { label: 'Mediterranean Style Villas in Coimbatore', href: PROJECT.central16 },
        ],
      },
      {
        title: 'Luxury & Gated Communities',
        items: [
          { label: 'Luxury Homes in Coimbatore', href: PROJECT.central16 },
          { label: 'Ultra Luxury Villas in Coimbatore', href: PROJECT.central16 },
          { label: 'Gated Community Flats in Coimbatore', href: PROJECT.all },
          { label: 'Gated Community Villas in Coimbatore', href: PROJECT.all },
          { label: 'Flats with Clubhouse in Coimbatore', href: PROJECT.altitude },
          { label: 'Villas with Clubhouse in Coimbatore', href: PROJECT.lotusMeadows },
          { label: 'Vaastu Compliant Homes in Coimbatore', href: PROJECT.altitude },
        ],
      },
      {
        title: 'Retirement Homes in Coimbatore',
        items: [
          { label: 'Retirement Homes in Coimbatore', href: PROJECT.onelifeVedapatti },
          { label: 'Active Retirement Community in Coimbatore', href: PROJECT.onelife },
          { label: 'Senior Living in Coimbatore', href: PROJECT.onelifeVedapatti },
          { label: 'Retirement Apartments in Coimbatore', href: PROJECT.onelifeVedapatti },
          { label: '2 BHK Retirement Apartments', href: PROJECT.onelifeVedapatti },
          { label: '3 BHK Retirement Apartments', href: PROJECT.onelifeVedapatti },
          { label: 'Retirement Community in Vedapatti', href: PROJECT.onelifeVedapatti },
        ],
      },
    ],
  },

  {
    columns: [
      {
        title: 'Saravanampatti',
        items: [
          { label: 'Flats for Sale in Saravanampatti', href: PROJECT.lotusMeadows },
          { label: '2 BHK Flats in Saravanampatti', href: PROJECT.lotusMeadows },
          { label: 'Apartments in Saravanampatti', href: PROJECT.lotusMeadows },
          { label: 'Villas for Sale in Saravanampatti', href: PROJECT.lotusMeadows },
          { label: 'Luxury Villas in Saravanampatti', href: PROJECT.lotusMeadows },
          { label: '3 BHK Villas in Saravanampatti', href: PROJECT.lotusMeadows },
          { label: '4 BHK Villas in Saravanampatti', href: PROJECT.lotusMeadows },
        ],
      },
      {
        title: 'Ganapathy & Sathy Road',
        items: [
          { label: 'Flats for Sale in Ganapathy', href: PROJECT.altitude },
          { label: '2 BHK Flats in Ganapathy', href: PROJECT.altitude },
          { label: '3 BHK Flats in Ganapathy', href: PROJECT.altitude },
          { label: '4 BHK Apartments in Ganapathy', href: PROJECT.altitude },
          { label: 'Luxury Apartments in Ganapathy', href: PROJECT.altitude },
          { label: 'Apartments on Sathy Road', href: PROJECT.altitude },
          { label: 'Flats on Sathy Main Road', href: PROJECT.altitude },
        ],
      },
      {
        title: 'Avinashi Road',
        items: [
          { label: 'Flats on Avinashi Road', href: PROJECT.harmony },
          { label: 'Apartments off Avinashi Road', href: PROJECT.harmony },
          { label: '3 BHK Flats off Avinashi Road', href: PROJECT.harmony },
          { label: 'Villas on Avinashi Road', href: PROJECT.harmony },
          { label: '3 BHK Villas off Avinashi Road', href: PROJECT.harmony },
          { label: '4 BHK Villas off Avinashi Road', href: PROJECT.harmony },
        ],
      },
      {
        title: 'Peelamedu & Goldwins',
        items: [
          { label: 'Flats for Sale in Peelamedu', href: PROJECT.crimsonCrest },
          { label: '2 BHK Flats in Peelamedu', href: PROJECT.crimsonCrest },
          { label: '3 BHK Flats in Peelamedu', href: PROJECT.crimsonCrest },
          { label: 'Apartments in Peelamedu', href: PROJECT.crimsonCrest },
          { label: 'Flats in Goldwins', href: PROJECT.sky9 },
          { label: 'Apartments in Goldwins', href: PROJECT.sky9 },
        ],
      },
      {
        title: 'Ramanathapuram & Trichy Road',
        items: [
          { label: 'Villas for Sale in Ramanathapuram', href: PROJECT.central16 },
          { label: 'Luxury Villas in Ramanathapuram', href: PROJECT.central16 },
          { label: '4 BHK Villas in Ramanathapuram', href: PROJECT.central16 },
          { label: 'Villas on Trichy Road', href: PROJECT.central16 },
          { label: 'Luxury Villas on Trichy Road', href: PROJECT.central16 },
          { label: 'Villas near Singanallur', href: PROJECT.central16 },
        ],
      },
    ],
  },

  {
    columns: [
      {
        title: 'Our Projects',
        items: [
          { label: 'Infinium Altitude', href: PROJECT.altitude },
          { label: 'Infinium Harmony', href: PROJECT.harmony },
          { label: 'Infinium Lotus Meadows', href: PROJECT.lotusMeadows },
          { label: 'Infinium Central 16', href: PROJECT.central16 },
          { label: 'Infinium Crimson Crest', href: PROJECT.crimsonCrest },
          { label: 'Infinium Sky 9', href: PROJECT.sky9 },
          { label: 'Onelife Homes', href: PROJECT.onelife },
        ],
      },
      {
        title: 'Builders & Developers',
        items: [
          { label: 'Best Builders in Coimbatore', href: PROJECT.about },
          { label: 'Top Real Estate Developers in Coimbatore', href: PROJECT.about },
          { label: 'Residential Builders in Coimbatore', href: PROJECT.all },
          { label: 'Apartment Builders in Coimbatore', href: PROJECT.altitude },
          { label: 'Villa Builders in Coimbatore', href: PROJECT.lotusMeadows },
          { label: 'Luxury Villa Builders in Coimbatore', href: PROJECT.central16 },
          { label: 'Infinium Developers Coimbatore', href: PROJECT.home },
        ],
      },
      {
        title: 'New Launch & RERA Approved',
        items: [
          { label: 'New Launch Apartments in Coimbatore', href: PROJECT.altitude },
          { label: 'New Launch Villas in Coimbatore', href: PROJECT.harmony },
          { label: 'Upcoming Residential Projects in Coimbatore', href: PROJECT.harmony },
          { label: 'Residential Projects in Coimbatore', href: PROJECT.all },
          { label: 'RERA Approved Apartments in Coimbatore', href: PROJECT.all },
          { label: 'RERA Approved Villas in Coimbatore', href: PROJECT.all },
        ],
      },
      {
        title: 'Near IT Parks & Key Hubs',
        items: [
          { label: 'Flats near Tidel Park Coimbatore', href: PROJECT.crimsonCrest },
          { label: 'Flats near KMCH Hospital', href: PROJECT.crimsonCrest },
          { label: 'Villas near CHIL IT Park', href: PROJECT.lotusMeadows },
          { label: 'Homes near KGiSL Saravanampatti', href: PROJECT.lotusMeadows },
          { label: 'Homes near Kalapatti IT Corridor', href: PROJECT.harmony },
          { label: 'Villas near Coimbatore Airport', href: PROJECT.harmony },
        ],
      },
      {
        title: 'Budget-Based Searches',
        items: [
          { label: 'Flats under 1 Crore in Coimbatore', href: PROJECT.lotusMeadows },
          { label: '2 BHK Flats under 1 Crore in Coimbatore', href: PROJECT.lotusMeadows },
          { label: '3 BHK Flats under 1.5 Crore in Coimbatore', href: PROJECT.harmony },
          { label: 'Villas under 3 Crore in Coimbatore', href: PROJECT.lotusMeadows },
          { label: 'Villas under 5 Crore in Coimbatore', href: PROJECT.harmony },
          { label: 'Luxury Villas under 6 Crore in Coimbatore', href: PROJECT.central16 },
        ],
      },
    ],
  },
];

export const footerData = {
  backgroundImage: '/images/common/footer-bg.jpg',

  logo: {
    src: '/logo/logo-white.png',
    alt: 'Infinium',
  },

  seoRows,

  contact: {
    title: 'GET IN TOUCH',
    address: [
      'No. 1733/1, 2nd Floor, Trichy Rd,',
      'Olympus, Ramanathapuram,',
      'Coimbatore - 641 045',
    ],
    details: [
      {
        label: 'Email',
        value: 'sales@infiniumrealty.com',
        href: 'mailto:sales@infiniumrealty.com',
      },
      {
        label: 'Contact',
        value: '+91-97870-10000',
        href: 'tel:+919787010000',
      },
      {
        label: 'Contact',
        value: '0422-3524400',
        href: 'tel:+914223524400',
      },
    ],
    whatsapp: {
      label: 'WhatsApp',
      href: 'https://api.whatsapp.com/send?phone=919787010000&text=I%20am%20interested%20in%20the%20project',
    },
  },

  ongoingLink: {
    label: 'ONGOING - APARTMENTS',
    href: '/projects',
  },

  socialLinks: [
    {
      name: 'Facebook',
      href: 'https://www.facebook.com/InfiniumDevelopers',
      icon: 'facebook',
    },
    {
      name: 'Instagram',
      href: 'https://www.instagram.com/infiniumdevelopers/',
      icon: 'instagram',
    },
    {
      name: 'LinkedIn',
      href: 'https://www.linkedin.com/company/infinium-developers/',
      icon: 'linkedin',
    },
    {
      name: 'YouTube',
      href: 'https://www.youtube.com/@InfiniumDevelopers',
      icon: 'youtube',
    },
    {
      name: 'X (Twitter)',
      href: 'https://twitter.com/infinium_realty',
      icon: 'twitter',
    },
  ],

  policies: [
    { label: 'Privacy Policy', href: '/privacy-policy' },
    { label: 'Terms & Conditions', href: '/terms-and-conditions' },
    // { label: 'Disclaimer', href: '/disclaimer' },
  ],

  copyright: `©${new Date().getFullYear()} INFINIUM REALTY. ALL RIGHTS RESERVED.`,
  // credit: 'Site by DCI',
};
