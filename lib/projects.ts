export type ProjectCategory = {
  id: string;
  label: string;
  projects: string[];
};

// Labels must exactly match the keys of PROJECT_MAP in app/api/lead/route.ts
export const PROJECT_CATEGORIES: ProjectCategory[] = [
  {
    id: 'ongoing',
    label: 'Ongoing Projects',
    projects: [
      'Infinium Altitude – Ganapathy',
      'Infinium Central 16 – Ramanathapuram',
      'Infinium Harmony Apartment – Avinashi Road',
      'Infinium Harmony Villa – Avinashi Road',
      'Infinium Lotus Meadows - Apartment – Saravanampatti',
      'Infinium Lotus Meadows - Villa – Saravanampatti',
      'Infinium Onelife – Vedapatti',
    ],
  },
  {
    id: 'completed',
    label: 'Completed Projects',
    projects: ['Infinium Crimson Crest – Peelamedu', 'Infinium Sky 9 – Goldwins'],
  },
  {
    id: 'upcoming',
    label: 'Upcoming Projects',
    projects: [], // empty categories are hidden automatically
  },
];

export const BACK_LABEL = '← Back to categories';
