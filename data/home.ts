export const HomeData = {
  hero: [
    {
      type: 'video',
      desktop: '/videos/hero-desk.mp4',
      mobile: '/images/home/hero/video.mp4',
    },
    {
      type: 'animation',
      backgroundDesktop: '/images/home/hero/bg.webp',
      backgroundMobile: '/images/home/hero/phone-bg.webp',
      building: '/images/home/hero/altitude.webp',
      eyebrow: "THE SKY ISN'T THE LIMIT",
      title: "IT'S THE SETTING",
      configuration: 'PREMIUM',
      bhk: '2, 3, 3.5 & 4 BHK',
      apartmentType: 'APARTMENTS',
      location: 'GANAPATHY | COIMBATORE',
      // rera: 'TNRERA/11/BLG/0060/2026',
      // reraUrl: 'https://www.rera.tn.gov.in/',
      // reraQr: '/images/home/hero/rera/altitude.webp',
      rera: '',
      reraUrl: '',
      reraQr: '',
    },

    {
      type: 'animation',
      backgroundDesktop: '/images/home/hero/bg.webp',
      backgroundMobile: '/images/home/hero/phone-bg.webp',
      building: '/images/home/hero/central16.webp',
      eyebrow: 'A RARER KIND OF ADDRESS.',
      title: 'A MORE PERSONAL KIND OF LIVING.',
      configuration: 'EXCLUSIVE',
      bhk: '4 BHK',
      apartmentType: 'MEDITERRANEAN-INSPIRED VILLAS',
      location: 'RAMANATHAPURAM | COIMBATORE',
      // rera: 'TN/11/building/00261/2023',
      // reraUrl: 'https://www.rera.tn.gov.in/',
      // reraQr: '/images/home/hero/rera/central16.webp',
      rera: '',
      reraUrl: '',
      reraQr: '',
    },

    {
      type: 'animation',
      backgroundDesktop: '/images/home/hero/bg.webp',
      backgroundMobile: '/images/home/hero/phone-bg.webp',
      building: '/images/home/hero/lotusmeadows.webp',
      eyebrow: 'MORE ROOM TO GROW.',
      title: 'MORE REASONS TO BELONG.',
      configuration: '',
      bhk: '3 & 4 BHK',
      apartmentType: 'LIFESTYLE VILLAS',
      location: 'SARAVANAMPATTI | COIMBATORE',
      // rera: 'TN/11/Building/0241/2025',
      // reraUrl: 'https://www.rera.tn.gov.in/',
      // reraQr: '/images/home/hero/rera/lotusmeadows.png',
      rera: '',
      reraUrl: '',
      reraQr: '',
    },

    {
      type: 'animation',
      backgroundDesktop: '/images/home/hero/bg.webp',
      backgroundMobile: '/images/home/hero/phone-bg.webp',
      building: '/images/home/hero/harmony.webp',
      eyebrow: 'TWO WAYS TO LIVE.',
      title: 'ONE BEAUTIFULLY BALANCED ADDRESS.',
      configuration: 'PREMIUM',
      bhk: '3 BHK APARTMENTS',
      apartmentType: '3 & 4 BHK VILLAS',
      location: 'OFF AVINASHI ROAD | COIMBATORE',
      // rera: 'TNRERA/11/BLG/0373/2026',
      // reraUrl: 'https://www.rera.tn.gov.in/',
      // reraQr: '/images/home/hero/rera/harmony.png',
      rera: '',
      reraUrl: '',
      reraQr: '',
    },

    /*
  Example image slide:

  {
    type: 'image',
    desktop: '/images/banner/desktop.webp',
    mobile: '/images/banner/mobile.webp',
    alt: 'Black Coffee Brands',
  },

  Example video slide:
 */
  ],

  testimonial: {
    eyebrow: 'Stories Behind Infinium',
    title: 'The Origin Collective of Infinium',
    items: [
      {
        id: '1',
        youtubeId: '_prSuuaMaa4',
        project: 'Sky 9 – Goldwins',
        // poster:'/logo/sky9.png'
      },
      {
        id: '2',
        youtubeId: 'oh1Wf3oLaIE',
        project: 'Crimson Crest – Peelamedu',
        // poster:'/logo/crimson.png'
      },
      {
        id: '3',
        youtubeId: 'XIFTprCYft0',
        project: 'Sky 9 – Goldwins',
        // poster:'/logo/sky9.png'
      },
      {
        id: '4',
        youtubeId: '0KSZ3cJO3hE',
        project: 'Crimson Crest – Peelamedu',
        // poster:'/logo/crimson.png'
      },
      {
        id: '5',
        youtubeId: 'zSz1MpK4xtU',
        project: 'Infinium Realty',
        // poster:'/logo/logo-color.png'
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
