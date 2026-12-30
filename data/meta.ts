import type { Metadata, Viewport } from 'next';

const SITE_URL = 'https://infiniumrealty.com';
const SITE_NAME = 'Infinium Realty';
const DEFAULT_TITLE = 'Infinium Realty | Premium Flats & Villas in Coimbatore';
const DEFAULT_DESCRIPTION =
  'Premium 2, 3, 3.5 & 4 BHK apartments and luxury villas in Coimbatore by Infinium Realty. RERA-registered projects in Ganapathy, Saravanampatti & more.';

export const siteMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: DEFAULT_TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: DEFAULT_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: [
    'Infinium Realty',
    'Infinium Developers',
    'flats for sale in Coimbatore',
    'apartments in Coimbatore',
    'villas for sale in Coimbatore',
    'luxury apartments Coimbatore',
    '3 BHK flats Coimbatore',
    '4 BHK villas Coimbatore',
    'builders in Coimbatore',
    'Infinium Altitude Ganapathy',
  ],
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: SITE_URL,
    siteName: SITE_NAME,
    title: DEFAULT_TITLE,
    description:
      'Premium apartments and luxury villas crafted for elevated living across Coimbatore.',
    images: [
      {
        url: '/images/og-default.webp', // create a 1200x630 image
        width: 1200,
        height: 630,
        alt: 'Infinium Realty - Premium Homes in Coimbatore',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@infinium_realty',
    creator: '@infinium_realty',
    title: DEFAULT_TITLE,
    description:
      'Premium apartments and luxury villas crafted for elevated living across Coimbatore.',
    images: ['/images/og-default.webp'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  formatDetection: { telephone: true, email: true, address: true },
  category: 'real estate',
};

export const siteViewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0B1F3A', // replace with your brand navy
};

export const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'RealEstateAgent',
  '@id': 'https://infiniumrealty.com/#organization',
  name: 'Infinium Realty',
  url: 'https://infiniumrealty.com',
  logo: 'https://infiniumrealty.com/logo/logo-white.png',
  telephone: '+91-97870-10000',
  email: 'sales@infiniumrealty.com',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'No. 1733/1, 2nd Floor, Olympus, Trichy Road, Ramanathapuram',
    addressLocality: 'Coimbatore',
    addressRegion: 'Tamil Nadu',
    postalCode: '641045',
    addressCountry: 'IN',
  },
  sameAs: [
    'https://www.facebook.com/InfiniumDevelopers',
    'https://www.instagram.com/infiniumdevelopers/',
    'https://www.linkedin.com/company/infinium-developers/',
    'https://www.youtube.com/@InfiniumDevelopers',
    'https://twitter.com/infinium_realty',
  ],
};
