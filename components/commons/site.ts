export type NavLink = {
  label: string;
  href: string;
  children?: { label: string; href: string }[]; // adds a dropdown
};

export const headerContent = {
  logo: { src: '/images/header-logo.png', alt: 'Infinium Realty' },
  links: [
    { label: 'Home', href: '/' },
    { label: 'Infinihome', href: '/infinihome' },
    {
      label: 'About',
      href: '/about-us',
      children: [
        { label: 'About Us', href: '/about-us' },
        { label: 'Leadership', href: '/leadership' },
      ],
    },
    { label: 'Projects', href: '/projects' },
    { label: 'Testimonials', href: '/testimonials' },
    { label: 'Blogs', href: '/blogs' },
    { label: 'Awards', href: '/awards' },
    { label: 'Careers', href: 'https://in.indeed.com/cmp/Infinium-Developers/jobs' },
    { label: 'Contact', href: '/contact-us' },
  ] as NavLink[],
  searchHref: '/search' as string | undefined,
  cta: { label: 'Enquire' },
};

export const enquiryContent = {
  heading: 'Let Our Team Help Plan Your Perfect Stay',
  description:
    'It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.',
  address: 'No. 1733/1, 2nd Floor, Trichy Rd, Olympus, Ramanathapuram, Coimbatore 641 045',
  email: 'sales@infiniumrealty.com',
};

export const footerContent = {
  logo: { src: '/images/footer-logo.png', alt: 'Infinium Realty' }, // swap in your logo
  topNav: [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    { label: 'Projects', href: '/projects' },
    { label: 'Contact', href: '/contact' },
  ],
  columns: [
    {
      title: 'Configuration',
      links: [
        { label: '2 BHK Apartments in Coimbatore', href: '#' },
        { label: '3 BHK Apartments in Coimbatore', href: '#' },
        { label: '4 BHK Apartments in Coimbatore', href: '#' },
        { label: '3 BHK Villas in Coimbatore', href: '#' },
        { label: '4 BHK Villas in Coimbatore', href: '#' },
        { label: 'Villa in Ramanathapuram', href: '#' },
      ],
    },
    {
      title: 'Apartments',
      links: [
        { label: 'Flats in Peelamedu', href: '#' },
        { label: 'Apartments in Peelamedu', href: '#' },
        { label: 'Apartments in Goldwins', href: '#' },
        { label: 'Flats in Avinashi Road', href: '#' },
        { label: 'Flats in Saravanampatti', href: '#' },
        { label: 'Apartments in Saravanampatti', href: '#' },
        { label: 'Apartment in Ramanathapuram', href: '#' },
      ],
    },
    {
      title: 'Villas',
      links: [
        { label: 'Villas in Ramanathapuram', href: '#' },
        { label: 'Luxury Villas in Ramanathapuram', href: '#' },
        { label: 'Villas in Saravanampatti', href: '#' },
        { label: 'Luxury Villas in Saravanampatti', href: '#' },
      ],
    },
    {
      title: 'Projects',
      links: [
        { label: 'Infinium Altitude', href: '#' },
        { label: 'Infinium Lotus Meadows', href: '#' },
        { label: 'Infinium Central 16', href: '#' },
        { label: 'Infinium Crimson Crest', href: '#' },
        { label: 'Infinium Sky 9', href: '#' },
      ],
    },
    {
      title: 'Price Range',
      links: [
        { label: 'Infinium Altitude ₹1.07 Cr onwards', href: '#' },
        { label: 'Infinium Lotus Meadows ₹99 Lakhs onwards (apartments)', href: '#' },
        { label: 'Infinium Lotus Meadows ₹2.59 Cr onwards (villas)', href: '#' },
      ],
    },
    {
      title: 'Quick Links',
      links: [
        { label: 'Home', href: '/' },
        { label: 'About Infinium', href: '#' },
        { label: 'Our Philosophy', href: '#' },
        { label: 'Our Projects', href: '#' },
        { label: 'Ongoing Projects', href: '#' },
        { label: 'Upcoming Projects', href: '#' },
        { label: 'Media & Updates', href: '#' },
        { label: 'Careers', href: '#' },
        { label: 'Contact Us', href: '#' },
      ],
    },
    {
      title: 'Community Links',
      links: [
        { label: 'Our Communities', href: '#' },
        { label: 'Lifestyle & Amenities', href: '#' },
        { label: 'Neighbourhood Guide', href: '#' },
        { label: 'Community Living', href: '#' },
        { label: 'Resident Benefits', href: '#' },
        { label: 'FAQs', href: '#' },
        { label: 'Customer Support', href: '#' },
        { label: 'Enquiry & Assistance', href: '#' },
      ],
    },
  ],
  getInTouch: {
    email: 'sales@infiniumrealty.com', // PDF value is masked; replace
    phones: ['+91-97870-10000, 0422-3524400'],
  },
  ongoingLabel: 'Ongoing Apartments',
  ongoingHref: '#',
  socials: [
    { label: 'Facebook', href: '#', icon: 'facebook' },
    { label: 'Instagram', href: '#', icon: 'instagram' },
    { label: 'LinkedIn', href: '#', icon: 'linkedin' },
    { label: 'YouTube', href: '#', icon: 'youtube' },
  ] as const,
  legal: [
    { label: 'Privacy Policy', href: '#' },
    { label: 'Terms & Conditions', href: '#' },
    { label: 'Disclaimer', href: '#' },
    { label: 'Cookies Policy', href: '#' },
  ],
  copyright: '©2026 INFINIUM REALTY. ALL RIGHTS RESERVED.',
  credit: { label: 'BCB', href: '#' },
};
