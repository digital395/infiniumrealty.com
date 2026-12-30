type Img = { src?: string; alt: string };

export type TeamMember = {
  id: string;
  name: string;
  role: string;
  bio: string;
  fullBio?: string;
  highlights?: { value: string; label: string }[];
  image: Img;
};

export type Value = {
  id: string;
  title: string;
  description: string;
  icon: Img;
};

export const leadershipContent = {
  title: 'Leadership',
  // hero: { src: "/images/page-banner.jpg" as string | undefined, alt: "Leadership banner" },
   seo: {
    title: 'Our Leadership Team | Infinium Realty, Coimbatore',
    description: 'Meet the leadership of Infinium, including Managing Director D. Senthil Kumar and Vice President Adharsh Gukan, shaping homes in Coimbatore.',
    keywords: [
      'Infinium Developers team',
      'Infinium Realty management',
    ],
    url: 'https://infiniumrealty.com/leadership',
    siteName: 'Infinium Realty',
    locale: 'en_IN',
    image: {
      url: 'https://infiniumrealty.com/images/about/philosophy/innovation.webp',
      alt: 'Leadership at Infinium Realty',
    },
    twitterHandle: '@infinium_realty',
  },
  schema: {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'AboutPage',
        url: 'https://infiniumrealty.com/leadership',
        name: 'Our Leadership Team | Infinium Realty, Coimbatore',
        description: 'Meet the leadership of Infinium, including Managing Director D. Senthil Kumar and Vice President Adharsh Gukan, shaping homes in Coimbatore.',
        primaryImageOfPage: 'https://infiniumrealty.com/images/about/philosophy/innovation.webp',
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
            name: 'Leadership',
            item: 'https://infiniumrealty.com/leadership',
          },
        ],
      },
    ],
  },
  hero: {
    title: 'Leadership',

    backgroundImage: '/images/common/hero.jpg',
    mobileBackgroundImage: '/images/common/hero.jpg',

    homeLabel: 'Home',
    homeHref: '/',

    breadcrumbs: [
      {
        label: 'Leadership',
        href: '/leadership',
      },
    ],
  },
  team: {
    label: 'The People Behind Infinium',
    heading: ['Shared vision.', 'Individual perspectives.'] as string[],
        members: [
      {
        id: 'senthil-kumar',
        name: 'D. Senthil Kumar',
        role: 'Managing Director',
        bio: 'Hailing from Pollachi, Mr. D. Senthil Kumar began his entrepreneurial journey soon after engineering. With successful ventures in leather, steel, IT and real estate, he built his IT firm into one of Wipro Infotech’s top partners in India. Over the last 15 years, he has delivered nearly 1,000 homes across 20 projects, covering 16.5 lakhs sq.ft. A visionary leader and an avid golfer, he brings versatility, innovation and focus to every Infinihome.',
        fullBio:
          'Hailing from Pollachi, Mr. D. Senthil Kumar began his entrepreneurial journey soon after engineering. With successful ventures in leather, steel, IT and real estate, he built his IT firm into one of Wipro Infotech’s top partners in India. Over the last 15 years, he has delivered nearly 1,000 homes across 20 projects, covering 16.5 lakhs sq.ft. A visionary leader and an avid golfer, he brings versatility, innovation and focus to every Infinihome.',
        image: { src: '/images/leadership/senthil-kumar.jpg', alt: 'D. Senthil Kumar' },
        highlights: [
          { value: '~1,000', label: 'Homes delivered' },
          { value: '20', label: 'Projects' },
          { value: '16.5 lakh', label: 'Sq.ft. built' },
        ],
      },
      {
        id: 'karthikeyan-pk',
        name: 'Karthikeyan P K',
        role: 'Director',
        bio: 'With over 8 years experience at Wipro Infotech in global sales and operations, Mr. P. K. Karthikeyan entered real estate 15 years ago. Since then, he has led 20+ projects right from acquisition, legal, liaison, operations until delivery and managing a team of over 200 people across departments. A passionate traveller, cinephile and foodie, he brings people and process together with ease.',
        fullBio:
          'With over 8 years experience at Wipro Infotech in global sales and operations, Mr. P. K. Karthikeyan entered real estate 15 years ago. Since then, he has led 20+ projects right from acquisition, legal, liaison, operations until delivery and managing a team of over 200 people across departments. A passionate traveller, cinephile and foodie, he brings people and process together with ease.',
        image: { src: '/images/leadership/karthikeyan-p-k.jpg', alt: 'Karthikeyan P K' },
        highlights: [
          { value: '15 yrs', label: 'In real estate' },
          { value: '20+', label: 'Projects led' },
          { value: '200+', label: 'Team members' },
        ],
      },
      {
        id: 'nagadevi',
        name: 'P. G. Nagadevi',
        role: 'Director – Engineering',
        bio: 'A Civil Engineering expert with over 20 years of experience, Mrs. P. G. Nagadevi has delivered 50+ lakh sq.ft. and over 4,000 homes for reputed developers. Her focus on precision, cost optimization and timely execution makes her the backbone of Infinium’s engineering excellence. She also consults on large-scale developments and enjoys cooking and gardening in her leisure time.',
        fullBio:
          'A Civil Engineering expert with over 20 years of experience, Mrs. P. G. Nagadevi has delivered 50+ lakh sq.ft. and over 4,000 homes for reputed developers. Her focus on precision, cost optimization and timely execution makes her the backbone of Infinium’s engineering excellence. She also consults on large-scale developments and enjoys cooking and gardening in her leisure time.',
        image: { src: '/images/leadership/nagadev.jpg', alt: 'P. G. Nagadevi' },
        highlights: [
          { value: '20+ yrs', label: 'Experience' },
          { value: '4,000+', label: 'Homes delivered' },
          { value: '50+ lakh', label: 'Sq.ft. delivered' },
        ],
      },
      {
        id: 'adharsh-gukan',
        name: 'Adharsh Gukan',
        role: 'Vice President',
        bio: 'An alumnus of IIM Ahmedabad, Mr. Adharsh Gukan began his career with Tata Administrative Services, working in startups across industries such as steel, retail, automotive and eCommerce. A marathoner and startup enthusiast, he brings fresh perspective and strategic vision to Infinium’s growth.',
        fullBio:
          'An alumnus of IIM Ahmedabad, Mr. Adharsh Gukan began his career with Tata Administrative Services, working in startups across industries such as steel, retail, automotive and eCommerce. A marathoner and startup enthusiast, he brings fresh perspective and strategic vision to Infinium’s growth.',
        image: { src: '/images/leadership/adharsh-gukan.jpg', alt: 'Adharsh Gukan' },
        highlights: [
          { value: 'IIM-A', label: 'Alumnus' },
          { value: 'Tata', label: 'Administrative Services' },
        ],
      },
    ] as TeamMember[],
  },

  careers: {
    text: 'Build something meaningful with us.',
    label: 'Explore Careers',
    href: 'https://in.indeed.com/cmp/Infinium-Developers/jobs',
  },

  vision: {
    label: 'Our Vision',
    statement:
      'To create value for all our customers and stakeholders, across our passionate journey of delivering vibrant living spaces, thereby enriching people’s lifestyles at every given opportunity.',
    values: [
      {
        id: 'transparency',
        title: 'Transparency',
        description: 'Open communication, built on trust.',
        icon: { src: '/images/leadership/transparancy.png', alt: 'Transparency icon' },
      },
      {
        id: 'customer-centricity',
        title: 'Customer Centricity',
        description: 'People at the centre of our decisions.',
        icon: { src: '/images/leadership/centrycity.png', alt: 'Customer centricity icon' },
      },
      {
        id: 'excellence',
        title: 'Excellence',
        description: 'Quality in every considered detail.',
        icon: { src: '/images/leadership/execellence.png', alt: 'Excellence icon' },
      },
      {
        id: 'team-work',
        title: 'Team Work',
        description: 'A shared commitment to better living.',
        icon: { src: '/images/leadership/teamwork.png', alt: 'Team work icon' },
      },
    ] as Value[],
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
}as const;
