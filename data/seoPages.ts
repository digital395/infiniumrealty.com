import type { FooterColumn, FooterLink, FooterRow } from '@/data/footer';
import { projectOverviewData } from '@/data/project-overview'; // adjust path
import type { Project } from '@/components/section/project/main/overview/projectcollection'; // adjust path

type Filter = {
  type?: 'APARTMENTS' | 'VILLAS';
  status?: Project['status'];
  area?: string; // must equal project.location
  bhk?: number;
  ids?: number[]; // hand-picked, for facts not in the project data
};

export type SeoPage = { slug: string; label: string; filter: Filter };

const slugify = (s: string) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export const seoPages: SeoPage[] = [];

/** Registers a slug page and returns its footer link */
function page(label: string, filter: Filter = {}): FooterLink {
  const slug = slugify(label);
  seoPages.push({ slug, label, filter });
  return { label, href: `/${slug}` };
}

const F: Filter = { type: 'APARTMENTS' };
const V: Filter = { type: 'VILLAS' };
const col = (title: string, items: FooterLink[]): FooterColumn => ({ title, items });
const link = (label: string, href: string): FooterLink => ({ label, href });
const ONELIFE = 'https://onelifehomes.com/';

const columns: FooterColumn[] = [
  col('Flats for Sale in Coimbatore', [
    page('Flats for Sale in Coimbatore', F),
    ...[2, 3, 4].map((bhk) => page(`${bhk} BHK Flats for Sale in Coimbatore`, { ...F, bhk })),
    page('Luxury Flats in Coimbatore', F),
    page('Premium Flats in Coimbatore', F),
    page('New Launch Flats in Coimbatore', { ...F, status: 'ONGOING' }),
  ]),
  col('Apartments for Sale in Coimbatore', [
    page('Apartments for Sale in Coimbatore', F),
    ...[2, 3, 3.5, 4].map((bhk) => page(`${bhk} BHK Apartments in Coimbatore`, { ...F, bhk })),
    page('Luxury Apartments in Coimbatore', F),
    page('High-Rise Apartments in Coimbatore', { ids: [1] }),
  ]),
  col('Villas for Sale in Coimbatore', [
    page('Villas for Sale in Coimbatore', V),
    ...[3, 4].map((bhk) => page(`${bhk} BHK Villas for Sale in Coimbatore`, { ...V, bhk })),
    page('Luxury Villas for Sale in Coimbatore', V),
    page('Premium Villas in Coimbatore', V),
    page('Independent Villas in Coimbatore', V),
    page('Mediterranean Style Villas in Coimbatore', { ids: [2] }),
  ]),
  col('Luxury & Gated Communities', [
    page('Luxury Homes in Coimbatore'),
    page('Ultra Luxury Villas in Coimbatore', { ids: [2] }),
    page('Gated Community Flats in Coimbatore', F),
    page('Gated Community Villas in Coimbatore', V),
    page('Flats with Clubhouse in Coimbatore', { ids: [1] }),
    page('Villas with Clubhouse in Coimbatore', { ids: [4] }),
    page('Vaastu Compliant Homes in Coimbatore', { ids: [1] }),
  ]),
  col(
    'Retirement Homes in Coimbatore',
    [
      'Retirement Homes in Coimbatore',
      'Active Retirement Community in Coimbatore',
      'Senior Living in Coimbatore',
      'Retirement Apartments in Coimbatore',
      '2 BHK Retirement Apartments',
      '3 BHK Retirement Apartments',
      'Retirement Community in Vedapatti',
    ].map((l) => link(l, ONELIFE)),
  ),
  col('Saravanampatti', [
    page('Flats for Sale in Saravanampatti', { ...F, area: 'Saravanampatti' }),
    page('2 BHK Flats in Saravanampatti', { ...F, area: 'Saravanampatti', bhk: 2 }),
    page('Apartments in Saravanampatti', { ...F, area: 'Saravanampatti' }),
    page('Villas for Sale in Saravanampatti', { ...V, area: 'Saravanampatti' }),
    page('Luxury Villas in Saravanampatti', { ...V, area: 'Saravanampatti' }),
    ...[3, 4].map((bhk) =>
      page(`${bhk} BHK Villas in Saravanampatti`, { ...V, area: 'Saravanampatti', bhk }),
    ),
  ]),
  col('Ganapathy & Sathy Road', [
    page('Flats for Sale in Ganapathy', { ...F, area: 'Ganapathy' }),
    ...[2, 3].map((bhk) => page(`${bhk} BHK Flats in Ganapathy`, { ...F, area: 'Ganapathy', bhk })),
    page('4 BHK Apartments in Ganapathy', { ...F, area: 'Ganapathy', bhk: 4 }),
    page('Luxury Apartments in Ganapathy', { ...F, area: 'Ganapathy' }),
    page('Apartments on Sathy Road', { ...F, area: 'Ganapathy' }),
    page('Flats on Sathy Main Road', { ...F, area: 'Ganapathy' }),
  ]),
  col('Avinashi Road', [
    page('Flats on Avinashi Road', { ...F, area: 'Off Avinashi Road' }),
    page('Apartments off Avinashi Road', { ...F, area: 'Off Avinashi Road' }),
    page('3 BHK Flats off Avinashi Road', { ...F, area: 'Off Avinashi Road', bhk: 3 }),
    page('Villas on Avinashi Road', { ...V, area: 'Off Avinashi Road' }),
    ...[3, 4].map((bhk) =>
      page(`${bhk} BHK Villas off Avinashi Road`, { ...V, area: 'Off Avinashi Road', bhk }),
    ),
  ]),
  col('Peelamedu & Goldwins', [
    page('Flats for Sale in Peelamedu', { ...F, area: 'Peelamedu' }),
    ...[2, 3].map((bhk) => page(`${bhk} BHK Flats in Peelamedu`, { ...F, area: 'Peelamedu', bhk })),
    page('Apartments in Peelamedu', { ...F, area: 'Peelamedu' }),
    page('Flats in Goldwins', { ...F, area: 'Goldwins' }),
    page('Apartments in Goldwins', { ...F, area: 'Goldwins' }),
  ]),
  col('Ramanathapuram & Trichy Road', [
    page('Villas for Sale in Ramanathapuram', { ...V, area: 'Ramanathapuram' }),
    page('Luxury Villas in Ramanathapuram', { ...V, area: 'Ramanathapuram' }),
    page('4 BHK Villas in Ramanathapuram', { ...V, area: 'Ramanathapuram', bhk: 4 }),
    page('Villas on Trichy Road', { ...V, area: 'Ramanathapuram' }),
    page('Luxury Villas on Trichy Road', { ...V, area: 'Ramanathapuram' }),
    page('Villas near Singanallur', { ids: [2] }),
  ]),
  col('Our Projects', [
    ...[
      ['Infinium Altitude', 1],
      ['Infinium Harmony', 5],
      ['Infinium Lotus Meadows', 3],
      ['Infinium Central 16', 2],
      ['Infinium Crimson Crest', 7],
      ['Infinium Sky 9', 8],
    ].map(([label, id]) =>
      link(label as string, projectOverviewData.projects.items.find((p) => p.id === id)!.href),
    ),
    link('Onelife Homes', ONELIFE),
  ]),
  col('Builders & Developers', [
    link('Best Builders in Coimbatore', '/about-us'),
    link('Top Real Estate Developers in Coimbatore', '/about-us'),
    page('Residential Builders in Coimbatore'),
    page('Apartment Builders in Coimbatore', F),
    page('Villa Builders in Coimbatore', V),
    page('Luxury Villa Builders in Coimbatore', V),
    link('Infinium Developers Coimbatore', '/'),
  ]),
  col('New Launch & RERA Approved', [
    page('New Launch Apartments in Coimbatore', { ...F, status: 'ONGOING' }),
    page('New Launch Villas in Coimbatore', { ...V, status: 'ONGOING' }),
    page('Upcoming Residential Projects in Coimbatore', { ids: [5, 6] }),
    page('Residential Projects in Coimbatore'),
    page('RERA Approved Apartments in Coimbatore', F),
    page('RERA Approved Villas in Coimbatore', V),
  ]),
  col('Near IT Parks & Key Hubs', [
    page('Flats near Tidel Park Coimbatore', { ids: [7] }),
    page('Flats near KMCH Hospital', { ids: [7] }),
    page('Villas near CHIL IT Park', { ids: [4] }),
    page('Homes near KGiSL Saravanampatti', { area: 'Saravanampatti' }),
    page('Homes near Kalapatti IT Corridor', { ids: [5, 6] }),
    page('Villas near Coimbatore Airport', { ids: [5] }),
  ]),
  col('Budget-Based Searches', [
    page('Flats under 1 Crore in Coimbatore', { ids: [3] }),
    page('2 BHK Flats under 1 Crore in Coimbatore', { ids: [3] }),
    page('3 BHK Flats under 1.5 Crore in Coimbatore', { ids: [6] }),
    page('Villas under 3 Crore in Coimbatore', { ids: [4] }),
    page('Villas under 5 Crore in Coimbatore', { ids: [5] }),
    page('Luxury Villas under 6 Crore in Coimbatore', { ids: [2] }),
  ]),
];

export const seoRows: FooterRow[] = [{ columns }];

/** "2, 3, 3.5 & 4 BHK apartments" -> [2, 3, 3.5, 4] */
const bhkList = (spec: string) =>
  (spec.split('BHK')[0].match(/\d+(\.\d+)?/g) ?? []).map(Number);

export function getProjects({ type, status, area, bhk, ids }: Filter): Project[] {
  const items: readonly Project[] = projectOverviewData.projects.items;
  return items.filter(
    (p) =>
      (!type || p.propertyType === type) &&
      (!status || p.status === status) &&
      (!area || p.location === area) &&
      (!bhk || bhkList(p.specification).includes(bhk)) &&
      (!ids || ids.includes(p.id)),
  );
}
