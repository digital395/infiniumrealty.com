/* Types for data/project.ts */

export type SpecRow = {
  label: string;
  /** Single value, or a list (rendered as bullets) */
  value?: string | string[];
  /** Comparison tables only: one value per column */
  values?: string[];
};

export type SpecCategory = {
  title: string;
  /** If set, renders as a comparison table, e.g. ['Villas', 'Town Houses'] */
  columns?: string[];
  rows: SpecRow[];
};

export type SpecGroup = {
  label: string;
  categories: SpecCategory[];
};

export type AmenitySlide = {
  name: string;
  image: string;
};

export type AmenityGroup = {
  title: string; // "Indoor" | "Outdoor" | "Services & Security"
  items: string[];
};

export type FloorPlan = {
  /** Shown in the rail + sheet title, e.g. "Type 4" or "Ground Floor" */
  title: string;
  image: string;
  /** Optional heading the rail groups plans under, e.g. "Villa 12 – 19" */
  set?: string;
  /** Small chips on the sheet */
  facing?: string;
  bhk?: string;
  area?: string;
};

export type FloorPlanGroup = {
  id: string;
  label: string;
  caption?: string;
  plans: FloorPlan[];
};

export type FloorPlansData = {
  eyebrow?: string;
  title?: string;
  description?: string;
  groups: FloorPlanGroup[];
};

export type GalleryImage = string | { src: string; title?: string };

export type GalleryCategory = {
  id: string;
  label: string; // "Exterior" | "Elevation" | "Amenities" | "Interior"
  images: GalleryImage[];
};

export type GalleryMonth = {
  id: string; // "sep-2026"
  label: string; // "September 2026"  (last word must be the year)
  images: GalleryImage[];
};

export type GalleryData = {
  eyebrow?: string;
  title?: string;
  description?: string;
  categories: GalleryCategory[];
  /** "Actual Site Images", shown as a month timeline */
  progress?: GalleryMonth[];
};
export type ProjectHome = {
  type: string;
  area: string;
  /** Central 16 only: land area per villa */
  landArea?: string;
  /** Shown as-is, e.g. "Rs.1.07 Crs Onwards*" */
  price?: string;
  /** Harmony only */
  launchPrice?: string;
  /** Harmony only */
  specialOffer?: string;
  /** Shows the red SOLD OUT badge instead of a price */
  soldOut?: boolean;
};

export type NeighbourhoodItem = {
  /** Place name, or a full sentence when the source gives one */
  text: string;
  /** Optional distance / drive time, shown on the right */
  distance?: string;
};

export type NeighbourhoodGroup = {
  title: string;
  /** Shared context for the whole group, e.g. "5–10 min drive" */
  note?: string;
  items: NeighbourhoodItem[];
};

export type NeighbourhoodFact = {
  value: string;
  label: string;
};

export type Project = {
  slug: string;
  seo: {
    title: string;
    description: string;
    keywords: string[];
    url: string;
    siteName: string;
    locale: string;
    image: { url: string; alt: string };
    twitterHandle?: string;
  };
  schema: object;

  hero?: {
    bannerImage: string;
    mobileBannerImage?: string;
    desktopBannerImage?: string;
    eyebrow?: string;
    title?: string;
    location?: string;
    // visualLabel?: string;
    bhkText?: string;
    logo?: string;
    reraNumber?: string;
    brochureUrl?: string;
    highlightsUrl?: string; // optional - anchor (#highlights), page link or PDF
    walkthroughVideoUrl?: string; // YouTube link
    topReasonsVideoUrl?: string; // YouTube link
    modelHouseVideoUrl?: string;
  };

  overview?: {
    logoSrc?: string;
    eyebrow?: string;
    title?: string;
    description?: string;

    stats?: {
      value: string;
      label: string;
    }[];

    reraNumber?: string;
  };

  configurations?: {
    eyebrow?: string;
    title?: string;
    image: string; // transparent colour render of THIS project
    imageAlt?: string;
    sketch: string; // pencil-line SVG of THIS project
    theme?: 'paper' | 'blueprint';
    imageWidth?: number;
    imageHeight?: number;
    configurations: ProjectHome[];
    brochureLabel?: string;
    brochureUrl?: string;
  };

  /** Spread straight into <ProjectSpecifications {...specifications} /> */
  specifications?: {
    eyebrow?: string;
    title?: string;
    groups: SpecGroup[];
  };

  amenities?: {
    eyebrow?: string;
    title?: string;
    /** e.g. "50 Amenities" */
    headline?: string;
    /** Photos shown in the gallery. Can be empty. */
    slides: AmenitySlide[];
    groups: AmenityGroup[];
  };

  location?: {
    eyebrow?: string;
    title?: string;
    description?: string;
    locationLabel?: string;
    /** Google Maps link (opens in a new tab) */
    locationHref?: string;

    /** Location map image from the project page */
    mapImage?: string;
    mapImageAlt?: string;
    /** Google Maps embed URL (iframe src) */
    mapEmbedUrl?: string;

    /** Headline distances, shown as a strip above the map */
    quickFacts?: NeighbourhoodFact[];
    /** Location advantages, grouped (schools, hospitals, connectivity...) */
    advantages?: NeighbourhoodGroup[];
  };
  floorPlans?: FloorPlansData;
  gallery?: GalleryData;
};

export type ContactData = {
  eyebrow: string;

  heading: {
    lineOne: string;
  };

  description: string;

  details: {
    id: number;
    icon: 'location' | 'email';
    title: string;
    subtitle?: string;
    value?: string;
    href?: string;
    lines?: string[];
  }[];

  form: {
    eyebrow: string;

    fields: {
      id: string;
      label: string;
      placeholder: string;
      type: string;
      required: boolean;
    }[];

    button: string;
  };
};
