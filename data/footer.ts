import { seoRows } from '@/data/seoPages';

export type FooterLink = { label: string; href: string };
export type FooterColumn = { title: string; items: FooterLink[] };
export type FooterRow = { columns: FooterColumn[] };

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
      { label: 'Email', value: 'sales@infiniumrealty.com', href: 'mailto:sales@infiniumrealty.com' },
      { label: 'Contact', value: '+91-97870-10000', href: 'tel:+919787010000' },
      { label: 'Contact', value: '0422-3524400', href: 'tel:+914223524400' },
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
    { name: 'Facebook', href: 'https://www.facebook.com/InfiniumDevelopers', icon: 'facebook' },
    { name: 'Instagram', href: 'https://www.instagram.com/infiniumdevelopers/', icon: 'instagram' },
    { name: 'LinkedIn', href: 'https://www.linkedin.com/company/infinium-developers/', icon: 'linkedin' },
    { name: 'YouTube', href: 'https://www.youtube.com/@InfiniumDevelopers', icon: 'youtube' },
    { name: 'X (Twitter)', href: 'https://twitter.com/infinium_realty', icon: 'twitter' },
  ],

  policies: [
    { label: 'Privacy Policy', href: '/privacy-policy' },
    { label: 'Terms & Conditions', href: '/terms-and-conditions' },
    // { label: 'Disclaimer', href: '/disclaimer' },
  ],

  copyright: `©${new Date().getFullYear()} Infinium Realty.All Rights Reserved.`,
  // credit: 'Site by DCI',
};
