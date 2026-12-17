export const AboutData = {
  hero: {
    title: 'About Us',

    backgroundImage: '/images/common/hero.jpg',
    mobileBackgroundImage: '/images/common/hero.jpg',

    homeLabel: 'Home',
    homeHref: '/',

    breadcrumbs: [
      {
        label: 'About Us',
        href: '/about',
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
