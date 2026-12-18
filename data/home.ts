export const HomeData = {
  hero: [
    {
      type: 'property',
      backgroundImage: '/images/home/hero/bg.webp',
      mobileBackgroundImage: '/images/home/hero/phone-bg.webp',
      buildingImage: '/images/home/hero/altitude.webp',
      eyebrow: "THE SKY ISN'T THE LIMIT",
      title: "IT'S THE SETTING",
      configuration: 'PREMIUM',
      bhk: '2, 3, 3.5 & 4 BHK',
      apartmentType: 'APARTMENTS',
      location: 'GANAPATHY',
      rera: 'TN/11/Building/0366/2024',
      reraUrl: 'www.rera.tn.gov.in',
      reraQr: '/images/home/hero/reraqr/altitude.webp',
    },
    {
      type: 'property',
      backgroundImage: '/images/home/hero/bg.webp',
      mobileBackgroundImage: '/images/home/hero/phone-bg.webp',
      buildingImage: '/images/home/hero/central16.webp',
      eyebrow: 'A RARER KIND OF ADDRESS.',
      title: 'A MORE PERSONAL KIND OF LIVING.',
      configuration: 'EXCLUSIVE',
      bhk: '4 BHK',
      apartmentType: 'MEDITERRANEAN-INSPIRED VILLAS',
      location: 'RAMANATHAPURAM | COIMBATORE',
      rera: 'TN/11/building/00261/2023',
      reraUrl: 'https://www.rera.tn.gov.in/',
      reraQr: '/images/home/hero/reraqr/central16.webp',
    },
    {
      type: 'property',
      backgroundImage: '/images/home/hero/bg.webp',
      mobileBackgroundImage: '/images/home/hero/phone-bg.webp',
      buildingImage: '/images/home/hero/lotusmeadows.webp',
      eyebrow: 'MORE ROOM TO GROW.',
      title: 'MORE REASONS TO BELONG.',
      configuration: '',
      bhk: '3 & 4 BHK',
      apartmentType: 'LIFESTYLE VILLAS',
      location: 'SARAVANAMPATTI | COIMBATORE',
      rera: 'TN/11/Building/0241/2025',
      reraUrl: 'https://www.rera.tn.gov.in/',
      reraQr: '/images/home/hero/reraqr/lotusmeadows.webp',
    },
    {
      type: 'property',
      backgroundImage: '/images/home/hero/bg.webp',
      mobileBackgroundImage: '/images/home/hero/phone-bg.webp',
      buildingImage: '/images/home/hero/harmony.webp',
      eyebrow: 'TWO WAYS TO LIVE.',
      title: 'ONE BEAUTIFULLY BALANCED ADDRESS.',
      configuration: 'PREMIUM',
      bhk: '3 BHK APARTMENTS',
      apartmentType: '3 & 4 BHK VILLAS',
      location: 'OFF AVINASHI ROAD | COIMBATORE',
      rera: 'TNRERA/11/BLG/0373/2026',
      reraUrl: 'https://www.rera.tn.gov.in/',
      reraQr: '/images/home/hero/reraqr/harmony.webp',
    },

    /*
      Example video slide:
      { type: 'video', src: '/videos/hero-video.mp4' },

      Example image slide:
      {
        type: 'image',
        desktop: '/images/banner/desktop.webp',
        mobile: '/images/banner/mobile.webp',
        alt: 'Black Coffee Brands',
      },
    */
  ],
  core: {
    headline: {
      lineOne: 'The Possibilities Are Infinite.',
      lineTwoPrefix: 'The Signature Is',
      brand: 'INFINIUM.',
    },
    scrollLabel: 'SCROLL DOWN',
    buildings: [
      { src: '/images/home/core/altitude.webp', h: 92 },
      { src: '/images/home/core/central16.webp', h: 100 },
      { src: '/images/home/core/harmony.webp', h: 84 },
      { src: '/images/home/core/lotusmeadows.webp', h: 96 },
      { src: '/images/home/core/onelife.webp', h: 96 },
      { src: '/images/home/core/crimson.webp', h: 96 },
      { src: '/images/home/core/sky9.webp', h: 96 },
    ],
  },
  milestone: {
    backgroundImage: '/images/common/footer-bg.jpg',
    items: [
      { value: 10, suffix: '+', label: 'Years of Experience' },
      { value: 85, suffix: '+', label: 'Our Projects' },
      { value: 500, suffix: '+', label: 'Happy Customers' },
      { value: 1.0, suffix: 'M+', decimals: 1, label: 'Sqft Developed' },
    ],
  },
  about: {
    eyebrow: 'About Us',
    title: { prefix: 'The', highlight: 'INFINIUM', suffix: 'Story' },
    description:
      'At INFINIUM, we believe a space should do more than meet expectations. It should inspire possibilities, enrich everyday experiences and create a lasting sense of belonging. Guided by thoughtful design, purposeful innovation and an unwavering commitment to quality, we create spaces that bring greater meaning to the way people live.',
    image: {
      src: '/images/home/about/core.gif',
      alt: 'INFINIUM architectural vision',
      width: 760,
      height: 467,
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
