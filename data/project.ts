import type { ContactData, Project, SpecRow } from '@/types/project';

export type * from '@/types/project';

/** normal row */
const r = (label: string, value: string | string[]): SpecRow => ({ label, value });
/** comparison row (one value per column) */
const c = (label: string, ...values: string[]): SpecRow => ({ label, values });

export const projects: Project[] = [
  /* ------------------------------ ONGOING ------------------------------ */
  {
    slug: 'infinium-harmony',
    seo: {
      title: 'Villas & 3 BHK Flats off Avinashi Road | Infinium Harmony',
      description:
        'Infinium Harmony: 3 BHK apartments and 3 & 4 BHK villas off Avinashi Road, opposite Reeds World School. From ₹1.10 Cr*. TNRERA registered.',
      keywords: [
        'villas on Avinashi Road',
        '3 BHK flats off Avinashi Road',
        '3 BHK villas in Coimbatore',
        '4 BHK villas in Coimbatore',
        '3 BHK flats near Coimbatore airport',
        'villas near Kalapatti',
        'gated community villas Coimbatore',
        'Infinium Harmony',
      ],
      url: 'https://infiniumrealty.com/projects/infinium-harmony',
      siteName: 'Infinium Realty',
      locale: 'en_IN',
      image: {
        url: 'https://infiniumrealty.com/images/project/harmony.webp',
        alt: 'Infinium Harmony villas off Avinashi Road',
      },
      twitterHandle: '@infinium_realty',
    },
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebPage',
          url: 'https://infiniumrealty.com/projects/infinium-harmony',
          name: 'Villas & 3 BHK Flats off Avinashi Road | Infinium Harmony',
          description:
            'Infinium Harmony: 3 BHK apartments and 3 & 4 BHK villas off Avinashi Road, opposite Reeds World School. From ₹1.10 Cr*. TNRERA registered.',
          primaryImageOfPage: 'https://infiniumrealty.com/images/project/harmony.webp',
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
              name: 'Projects',
              item: 'https://infiniumrealty.com/projects',
            },
            {
              '@type': 'ListItem',
              position: 3,
              name: 'Infinium Harmony',
              item: 'https://infiniumrealty.com/projects/infinium-harmony',
            },
          ],
        },
        {
          '@type': 'GatedResidenceCommunity',
          name: 'Infinium Harmony',
          url: 'https://infiniumrealty.com/projects/infinium-harmony',
          image: 'https://infiniumrealty.com/images/project/harmony.webp',
          description:
            'Infinium Harmony: 3 BHK apartments and 3 & 4 BHK villas off Avinashi Road, opposite Reeds World School. From ₹1.10 Cr*. TNRERA registered.',
          address: {
            '@type': 'PostalAddress',
            streetAddress: 'Off Avinashi Road',
            addressLocality: 'Coimbatore',
            addressRegion: 'Tamil Nadu',
            addressCountry: 'IN',
          },
        },
      ],
    },
    hero: {
      bannerImage: '/images/project/harmony/hero/hero.webp',
      desktopBannerImage: '/images/project/harmony/hero/hero.webp',
      mobileBannerImage: '/images/project/harmony/hero/hero-phone.png',
      eyebrow: 'INFINIUM HARMONY / ONGOING',
      title: 'Where life finds\nits own rhythm.',
      location: 'OFF AVINASHI ROAD · COIMBATORE',
      // visualLabel: 'OFFICIAL PROJECT VISUAL',
      bhkText: '3 BHK apartments & 3, 4 BHK villas',
      logo: '/logo/harmony.png',
      brochureUrl: '/brochure/harmony.pdf',
      reraNumber: 'TNRERA/11/BLG/0373/2026',
    },

    overview: {
      logoSrc: '/logo/harmony.png',
      eyebrow: 'THE RESIDENCES / HARMONY',
      title: 'A symphony of space,\ncomfort & community.',
      description:
        'Apartments and villas in one thoughtfully planned community, opposite Reeds World School off Avinashi Road. A choice of homes, close to the airport and the Kalapatti IT corridor, within a secured gated community.',
      stats: [
        { value: '3.22', label: 'ACRES' },
        { value: '90', label: 'RESIDENCES' },
        { value: '50', label: 'AMENITIES' },
        { value: '55 + 35', label: 'APARTMENTS + VILLAS' },
      ],
      reraNumber: 'RERA: TNRERA/11/BLG/0373/2026',
    },

    configurations: {
      eyebrow: 'THE HOMES',
      title: 'Villas and apartments,\nside by side.',
      imageAlt: 'Infinium Harmony villas and apartments',
      image: '/images/project/harmony/configuration/building.webp',
      sketch: '/images/project/harmony/configuration/building-lines.svg',
      configurations: [
        { type: '3 BHK · Executive Villa', area: '2,316 sq.ft.', price: '2.37 Crs' },
        { type: '3 BHK · Signature Villa', area: '2,681 sq.ft.', price: '3.12 Crs' },
        { type: '4 BHK · Signature Villa', area: '3,716 sq.ft.', price: '4.33 Crs' },
        { type: '3 BHK · Apartment', area: '1,481 sq.ft.', price: '1.10 Crs' },
        { type: '3 BHK · Apartment Grande', area: '1,764 sq.ft.', price: '1.37 Crs' },
      ],
      brochureLabel: 'DOWNLOAD PROJECT BROCHURE ↗',
      brochureUrl: '/brochure/harmony.pdf',
    },

    specifications: {
      eyebrow: 'SPECIFICATIONS',
      title: 'Every detail,\nspecified.',
      groups: [
        {
          label: 'Villas & Town Houses',
          categories: [
            {
              title: 'Key Features',
              columns: ['Villas', 'Town Houses'],
              rows: [
                c('Living & Dining', 'Marble flooring', 'Vitrified tiles (1800 × 1200 mm)'),
                c('Master Bedroom', 'Wooden flooring', 'Vitrified tiles (1200 × 600 mm)'),
                c(
                  'Other Bedrooms, Kitchen & Utility',
                  'Vitrified tiles (1200 × 600 mm)',
                  'Vitrified tiles (1200 × 600 mm)',
                ),
                c(
                  'Bathroom Flooring',
                  'Anti-skid ceramic tiles (1200 × 600 mm)',
                  'Anti-skid ceramic tiles (600 × 600 mm)',
                ),
                c('Staircase', 'Marble flooring', 'Granite flooring'),
                c(
                  'Balcony Flooring',
                  'Anti-skid ceramic tiles (200 × 1200 mm)',
                  'Anti-skid ceramic tiles (400 × 400 mm)',
                ),
                c(
                  'Main Door',
                  'Teak wooden frame with veneer shutter of size 1200 × 2400 mm, with polish.',
                  'Teak wooden frame with veneer shutter of size 1050 × 2400 mm, with polish.',
                ),
                c(
                  'Bedroom Doors',
                  'Seasoned wooden frame with laminated door of size 900 × 2400 mm',
                  'Seasoned wooden frame with laminated door of size 900 × 2100 mm',
                ),
                c(
                  'Bathroom Doors',
                  'Good-quality WPC frame with laminated door of size 750 × 2400 mm',
                  'Good-quality WPC frame with laminated door of size 750 × 2100 mm',
                ),
                c(
                  'Smart Features',
                  'Digital door lock with 6-options (Key, Card, Fingerprint, PIN, Camera and App Control)',
                  'Digital door lock with 4-options (Key, Card, Fingerprint and PIN)',
                ),
                c('Windows', 'UPVC / Aluminium with SS mosquito mesh', 'UPVC / Aluminium'),
                c(
                  'Bathroom Wall Finish',
                  'Glazed/matte ceramic wall tile (1200 × 600 mm) for a height of 2400 mm',
                  'Glazed/matte ceramic wall tile (1200 × 600 mm) for a height of 2100 mm',
                ),
                c(
                  'CP & Sanitary Fittings',
                  'Kohler/American Standard/equivalent',
                  'ROCA/Jaguar/equivalent',
                ),
                c(
                  'Master Bedroom Bathroom',
                  'Wall-mounted WC with cistern, health faucet, single-lever diverter, hand shower, overhead rain shower with glass partition and countertop wash basin',
                  'Wall-mounted WC with cistern, health faucet, single-lever diverter, rain shower and countertop wash basin',
                ),
                c(
                  'Other Bathrooms',
                  'Wall-mounted WC with cistern, health faucet, single-lever diverter, overhead shower with a countertop wash basin',
                  'Wall-mounted WC with cistern, health faucet, single-lever diverter, overhead shower with a semi-pedestal wash basin',
                ),
                c('Bathroom Lights', 'Sensor provision for toilet lights', '-'),
              ],
            },
            {
              title: 'Structure',
              rows: [
                r('Floors', 'Ground + 1st floor'),
                r(
                  'Structural System',
                  'RCC framed structure designed for seismic compliance (Zone 3)',
                ),
                r('Masonry', '200 mm for external walls and 100 mm for internal walls'),
                r('Floor-to-floor Height (including slab)', 'Will be maintained at 3150 mm'),
                r('ATT', 'Anti-termite treatment will be done'),
              ],
            },
            {
              title: 'Wall Finish',
              rows: [
                r(
                  'Internal Walls',
                  'Finished with 2 coats of putty, 1 coat of primer and 2 coats of emulsion',
                ),
                r(
                  'Ceiling',
                  'Finished with 2 coats of putty, 1 coat of primer and 2 coats of emulsion',
                ),
                r(
                  'Exterior Walls',
                  'Finished with 1 coat of primer and 2 coats of emulsion paint, with colour as per architect design',
                ),
                r('Kitchen', 'Open kitchen'),
              ],
            },
            {
              title: 'Floor Finish',
              rows: [
                r('Private Open Terrace (if applicable)', 'Pressed clay tile finish'),
                r('Car Parking', 'Durable parking tiles'),
              ],
            },
            {
              title: 'Kitchen, Utility & Dining',
              rows: [
                r(
                  'Kitchen / Utility',
                  'Open kitchen/utility (plumbing and electrical provision will be provided)',
                ),
                r('Electrical points', 'Chimney, washing machine, dishwasher and water purifier'),
                r('Dining Washbasin', 'Countertop wash basin'),
              ],
            },
            {
              title: 'Joinery',
              rows: [r('Terrace Doors', 'Steel doors')],
            },
            {
              title: 'Electrical Points',
              rows: [
                r('Power Supply', '3-phase power supply connection'),
                r('Safety Device', 'MCB and RCCB protection'),
                r(
                  'Switches & Sockets',
                  'Legrand / equivalent modular box, modular switches and sockets',
                ),
                r(
                  'Wires',
                  'Fire Retardant Low Smoke (FRLS) copper wire of a good-quality IS brand',
                ),
                r('Hob Point', 'Point provided in the kitchen'),
                r('DTH/TV Points', 'DTH point will be given in Living and all Bedrooms'),
                r('Internet / FTTH', 'Provision will be given in Living'),
                r('Split Air Conditioner', 'Point in living and all Bedrooms'),
                r('Home Automation', 'Lighting and fans'),
                r('Exhaust Fan', 'Point will be given in all bathrooms'),
                r('Solar Water Heater', '100 L solar water heater will be provided'),
                r('Back-up', 'UPS provision for lighting loads'),
              ],
            },
          ],
        },
        {
          label: 'Apartments',
          categories: [
            {
              title: 'Structure',
              rows: [
                r(
                  'Structural System',
                  'RCC Framed Structure designed for seismic compliant (Zone 3)',
                ),
                r('Masonry', '200mm for external walls & 100mm for internal walls'),
                r('Floor-Floor Height (incl. slab)', 'Will be maintained at 2950 mm'),
                r('ATT', 'Anti-termite treatment will be done'),
              ],
            },
            {
              title: 'Wall Finish',
              rows: [
                r(
                  'Internal Walls',
                  'Finished with 2 coats of putty, 1 coat of primer & 2 coats of Emulsion',
                ),
                r(
                  'Ceiling',
                  'Finished with 2 coats of putty, 1 coat of primer & 2 coats of Emulsion',
                ),
                r(
                  'Exterior Walls',
                  'Finished with 1 coat of primer and 2 coats of emulsion paint, with colour as per architect design',
                ),
                r(
                  'Bathroom',
                  'Glazed/Matte ceramic wall tile of size 1200 x 600mm for a height of 2100mm & above false ceiling will be finished with a coat of primer',
                ),
                r('Kitchen', 'Open Kitchen'),
              ],
            },
            {
              title: 'Floor Finish',
              rows: [
                r('Living, Dining, Bedrooms & Kitchen', 'Vitrified tiles of size 1200mm x 600mm'),
                r('Bathroom', 'Anti-skid ceramic tiles of size 600mm x 600mm'),
                r('Balcony / Utility', 'Anti-skid ceramic tiles of size 200mm x 1200mm'),
                r('Private Open Terrace (if applicable)', 'Pressed clay tile finish'),
                r('Corridor', 'Vitrified tiles'),
              ],
            },
            {
              title: 'Kitchen, Utility & Dining',
              rows: [
                r(
                  'Kitchen / Utility',
                  'Open kitchen/utility (plumbing and electrical provision will be provided)',
                ),
                r('Electrical Points', 'For chimney, washing machine, dishwasher & water purifier'),
                r('CP Fittings', 'Jaquar/equivalent'),
                r('Dining Washbasin', 'Countertop wash basin'),
              ],
            },
            {
              title: 'Bathrooms',
              rows: [
                r('Sanitary Fixture', 'Jaquar/equivalent'),
                r('CP Fittings', 'Jaquar/equivalent'),
                r(
                  'Bathrooms',
                  'Wall-mounted WC with cistern, health faucet, single-lever diverter, overhead rain shower with a semi-pedestal wash basin',
                ),
              ],
            },
            {
              title: 'Joinery',
              rows: [
                r(
                  'Main Door',
                  'Teakwood frame with veneer polished shutter of size 1050 x 2100 mm with digital lock (Keycard/fingerprint/PIN access)',
                ),
                r(
                  'Bedroom Doors',
                  'Good quality wooden frame with laminated door of size 900 x 2100mm',
                ),
                r(
                  'Bathroom Doors',
                  'Good-quality WPC frame with laminated door of size 750 x 2100 mm',
                ),
              ],
            },
            {
              title: 'Windows',
              rows: [
                r('Windows', 'UPVC / aluminium sliding windows, plain glass and grills'),
                r('French Doors', 'UPVC / aluminium frame and doors with plain glass'),
              ],
            },
            {
              title: 'Electrical Points',
              rows: [
                r('Power Supply', '3-phase power supply connection'),
                r('Safety Device', 'MCBs and RCCBs'),
                r(
                  'Switches & Sockets',
                  'Legrand / equivalent modular box, modular switches and sockets',
                ),
                r(
                  'Wires',
                  'Fire Retardant Low Smoke (FRLS) copper wire of a good-quality IS brand',
                ),
                r('Hob Point', 'Point provided in the kitchen'),
                r('DTH/TV Points', 'Point in living and all bedrooms'),
                r('Internet/FTTH', 'Point in living'),
                r('Split Air Conditioner', 'Point in living and all bedrooms'),
                r('Exhaust Fan (living & bathrooms)', 'Point in living and all bathrooms'),
                r('Geyser', 'Geyser point will be provided in all bathrooms'),
                r('Back-up', '2BHK – 500W and 3BHK – 750W'),
                r('Home Automation', 'Lighting and fans'),
                r('Exhaust Fan (bathrooms)', 'Point will be given in all bathrooms'),
                r('EV Provision', 'Provided in car parking'),
              ],
            },
          ],
        },
      ],
    },

    amenities: {
      eyebrow: 'LIFESTYLE & AMENITIES',
      title: 'Room to breathe.',
      headline: '50 Amenities',
      slides: [
        {
          name: 'Entry Feature Wall / Project Entry',
          image: '/images/project/harmony/amenities/1.webp',
        },
        { name: 'Entry Water Feature', image: '/images/project/harmony/amenities/2.webp' },
        { name: 'Tree / Palm Court Plaza', image: '/images/project/harmony/amenities/3.webp' },
        { name: "Senior Citizen's Alcove", image: '/images/project/harmony/amenities/4.webp' },
        { name: 'Seating Alcove', image: '/images/project/harmony/amenities/6.webp' },
        {
          name: 'Multi-Play / Pickle Ball Court',
          image: '/images/project/harmony/amenities/7.webp',
        },
        { name: 'Multipurpose Court', image: '/images/project/harmony/amenities/8.webp' },
        { name: 'Outdoor Gym', image: '/images/project/harmony/amenities/9.webp' },
        { name: 'Aroma Garden', image: '/images/project/harmony/amenities/10.webp' },
        { name: 'Yoga Deck', image: '/images/project/harmony/amenities/11.webp' },
        { name: "Kid's Play Area", image: '/images/project/harmony/amenities/16.webp' },
        { name: 'Yoga / Meditation Room', image: '/images/project/harmony/amenities/29.webp' },
        { name: 'Gym', image: '/images/project/harmony/amenities/30.webp' },
        { name: 'Indoor Games', image: '/images/project/harmony/amenities/33.webp' },
      ],
      groups: [
        {
          title: 'Indoor',
          items: [
            'Indoor Gym',
            'Party Hall',
            'Sauna',
            'Steam Room',
            'Indoor Games Room',
            'Meeting Room',
            'Yoga/Meditation Room',
            'Clubhouse with Double Height Reception & Lobby',
          ],
        },
        {
          title: 'Outdoor',
          items: [
            'Social Plaza',
            'Fitness Zone',
            'Pet’s Play Zone',
            'Viewing Deck',
            'BBQ Plaza',
            'Pickle Ball Court',
            'Multipurpose Turf',
            'Outdoor Gym',
            "Kid's Play Area",
            'Adventure Park',
            'Tot - Lot Play Area',
            "Senior Citizen's Alcove",
            'Seating Alcove',
            'Yoga Deck',
            'Meditation Garden',
            'Multipurpose / Party Lawn',
            'Stepped Seating',
            'Floor Play - Hopscotch',
            'Sensory Path / Reflexology Pathway',
            'Tree / Palm Court Plaza',
            'Leisure Pathway',
            'Aroma Garden',
            'Garden Of Time / Seasonal Garden',
            'Butterfly / Pollinator Garden',
            'Entry Feature Wall',
            'Entry Water Feature',
            'Entry Plaza',
          ],
        },
        {
          title: 'Services & Security',
          items: [
            'Well Defined Driveway',
            'Featured Lighting For Elevation',
            'Security Room',
            'Maid’s Room & Toilet',
            'Driver’s Room & Toilet',
            'Rain Water Harvesting',
            'Water Treatment Plant',
            'Sewage Treatment Plant',
            'CCTV Surveillance',
            '24×7 Security',
            'Intercom Provision',
            'App Based Entry/Exit Controls',
            'Power Backup For Common Areas',
            'Visitor’s Parking',
            'EV Charging Provision',
          ],
        },
      ],
    },

    location: {
      eyebrow: 'THE NEIGHBOURHOOD',
      title: 'Off Avinashi Road,\nopposite Reeds World School',
      description:
        'Convenient access to Coimbatore International Airport, the Kalapatti IT corridor, reputed schools, colleges, malls and multi-speciality hospitals.',
      locationLabel: 'COIMBATORE, TAMIL NADU',
      locationHref: 'https://www.google.com/maps/search/?api=1&query=Infinium+Harmony+Coimbatore',
      // Source: infiniumrealty.com/images/projects/harmony/map.webp
      mapImage: '/images/project/harmony/location/map.webp',
      mapImageAlt: 'Location map of Infinium Harmony, off Avinashi Road, Coimbatore',
      mapEmbedUrl:
        'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3721.8204562968735!2d77.0534824!3d11.071648800000002!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba8f9c1b0dc8787%3A0xee465f0e785c86!2sInfinium%20Harmony!5e1!3m2!1sen!2sin!4v1793438234202!5m2!1sen!2sin',
      quickFacts: [
        { value: '250 m', label: 'REEDS WORLD SCHOOL (CBSE)' },
        { value: '3 km', label: 'AVINASHI ROAD & GLOBAL TECH PARK' },
        { value: '4.7 km', label: 'KOVAI MEDICAL CENTER & HOSPITAL' },
        { value: '6 km', label: 'COIMBATORE INTERNATIONAL AIRPORT' },
      ],
      advantages: [
        {
          title: 'Top Schools',
          items: [
            { text: 'Reeds World School (CBSE)', distance: '250 m' },
            { text: 'Amrita Vidyalayam (CBSE)', distance: '500 m' },
            { text: 'The NGP School (CBSE)', distance: '2.5 km' },
            { text: 'Anan International School (CBSE)', distance: '3 km' },
            { text: 'Chandramari International School (CBSE)', distance: '3.5 km' },
          ],
        },
        {
          title: 'Top Colleges',
          items: [
            { text: 'PSG College of Arts and Science', distance: '5.7 km' },
            { text: 'GRD College of Arts and Science', distance: '6.9 km' },
            { text: 'Coimbatore Institute of Technology', distance: '7 km' },
            { text: 'Coimbatore Medical College', distance: '7.5 km' },
          ],
        },
        {
          title: 'Top Hospitals',
          items: [
            { text: 'Kovai Medical Center & Hospital', distance: '4.7 km' },
            { text: 'Aravind Eye Hospital', distance: '7.3 km' },
            { text: 'Lotus Eye Hospital', distance: '8.1 km' },
            { text: 'Royal Care Hospital', distance: '12.9 km' },
          ],
        },
        {
          title: 'IT Parks & Shopping',
          items: [
            { text: 'Global Tech Park', distance: '3 km' },
            { text: 'SVB Tech Park', distance: '5 km' },
            { text: 'TIDEL Park Coimbatore', distance: '8 km' },
            { text: 'Fun Republic Mall', distance: '11 km' },
          ],
        },
        {
          title: 'Connectivity',
          items: [
            { text: 'Avinashi Road', distance: '3 km' },
            { text: 'Kalapatti Main Road', distance: '3 km' },
            { text: 'Coimbatore International Airport', distance: '6 km' },
          ],
        },
      ],
    },

    floorPlans: {
      eyebrow: 'FLOOR PLANS',
      title: 'Every plan,\ndrawn to scale.',
      description:
        'Browse villa and apartment layouts. Tap a sheet to open it full screen and zoom in.',

      groups: [
        {
          id: 'villa',
          label: 'Villas',
          caption: '3 & 4 BHK villas',
          plans: [
            {
              title: 'Villa Plan 01',
              image: '/images/project/harmony/floorplan/villa/1.webp',
            },
            {
              title: 'Villa Plan 02',
              image: '/images/project/harmony/floorplan/villa/2.webp',
            },
            {
              title: 'Villa Plan 03',
              image: '/images/project/harmony/floorplan/villa/3.webp',
            },
            {
              title: 'Villa Plan 04',
              image: '/images/project/harmony/floorplan/villa/4.webp',
            },
            {
              title: 'Villa Plan 05',
              image: '/images/project/harmony/floorplan/villa/5.webp',
            },
            {
              title: 'Villa Plan 06',
              image: '/images/project/harmony/floorplan/villa/6.webp',
            },
            {
              title: 'Villa Plan 07',
              image: '/images/project/harmony/floorplan/villa/7.webp',
            },
            {
              title: 'Villa Plan 08',
              image: '/images/project/harmony/floorplan/villa/8.webp',
            },
            {
              title: 'Villa Plan 09',
              image: '/images/project/harmony/floorplan/villa/9.webp',
            },
            {
              title: 'Villa Plan 10',
              image: '/images/project/harmony/floorplan/villa/10.webp',
            },
            {
              title: 'Villa Plan 11',
              image: '/images/project/harmony/floorplan/villa/11.webp',
            },
            {
              title: 'Villa Plan 12',
              image: '/images/project/harmony/floorplan/villa/12.webp',
            },
            {
              title: 'Villa Plan 13',
              image: '/images/project/harmony/floorplan/villa/13.webp',
            },
            {
              title: 'Villa Plan 14',
              image: '/images/project/harmony/floorplan/villa/14.webp',
            },
            {
              title: 'Villa Plan 15',
              image: '/images/project/harmony/floorplan/villa/15.webp',
            },
            {
              title: 'Villa Plan 16',
              image: '/images/project/harmony/floorplan/villa/16.webp',
            },
            {
              title: 'Villa Plan 17',
              image: '/images/project/harmony/floorplan/villa/17.webp',
            },
            {
              title: 'Villa Plan 18',
              image: '/images/project/harmony/floorplan/villa/18.webp',
            },
            {
              title: 'Villa Plan 19',
              image: '/images/project/harmony/floorplan/villa/19.webp',
            },
            {
              title: 'Villa Plan 20',
              image: '/images/project/harmony/floorplan/villa/20.webp',
            },
            {
              title: 'Villa Plan 21',
              image: '/images/project/harmony/floorplan/villa/21.webp',
            },
            {
              title: 'Villa Plan 22',
              image: '/images/project/harmony/floorplan/villa/22.webp',
            },
            {
              title: 'Villa Plan 23',
              image: '/images/project/harmony/floorplan/villa/23.webp',
            },
            {
              title: 'Villa Plan 24',
              image: '/images/project/harmony/floorplan/villa/24.webp',
            },
            {
              title: 'Villa Plan 25',
              image: '/images/project/harmony/floorplan/villa/25.webp',
            },
            {
              title: 'Villa Plan 26',
              image: '/images/project/harmony/floorplan/villa/26.webp',
            },
            {
              title: 'Villa Plan 27',
              image: '/images/project/harmony/floorplan/villa/27.webp',
            },
            {
              title: 'Villa Plan 28',
              image: '/images/project/harmony/floorplan/villa/28.webp',
            },
          ],
        },

        {
          id: 'apartment',
          label: 'Apartments',
          caption: '3 BHK apartments',
          plans: [
            {
              title: 'Apartment Type 1',
              image: '/images/project/harmony/floorplan/apartment/1.webp',
            },
            {
              title: 'Apartment Type 2',
              image: '/images/project/harmony/floorplan/apartment/2.webp',
            },
            {
              title: 'Apartment Type 3',
              image: '/images/project/harmony/floorplan/apartment/3.webp',
            },
            {
              title: 'Apartment Type 4',
              image: '/images/project/harmony/floorplan/apartment/4.webp',
            },
            {
              title: 'Apartment Type 5',
              image: '/images/project/harmony/floorplan/apartment/5.webp',
            },
          ],
        },
      ],
    },

    gallery: {
      eyebrow: 'GALLERY',
      title: 'A closer look.',
      description: 'Exteriors, elevations and amenities of Infinium Harmony.',
      categories: [
        {
          id: 'exterior',
          label: 'Exterior',
          images: [
            '/images/project/harmony/gallery/exterior/1.webp',
            '/images/project/harmony/gallery/exterior/2.webp',
            '/images/project/harmony/gallery/exterior/3.webp',
            '/images/project/harmony/gallery/exterior/4.webp',
            '/images/project/harmony/gallery/exterior/5.webp',
            '/images/project/harmony/gallery/exterior/6.webp',
            '/images/project/harmony/gallery/exterior/7.webp',
            '/images/project/harmony/gallery/exterior/8.webp',
            '/images/project/harmony/gallery/exterior/9.webp',
            '/images/project/harmony/gallery/exterior/10.webp',
            '/images/project/harmony/gallery/exterior/13.webp',
            '/images/project/harmony/gallery/exterior/16.webp',
            '/images/project/harmony/gallery/exterior/17.webp',
            '/images/project/harmony/gallery/exterior/18.webp',
            '/images/project/harmony/gallery/exterior/19.webp',
            '/images/project/harmony/gallery/exterior/20.webp',
            '/images/project/harmony/gallery/exterior/21.webp',
            '/images/project/harmony/gallery/exterior/22.webp',
            '/images/project/harmony/gallery/exterior/23.webp',
            '/images/project/harmony/gallery/exterior/24.webp',
          ],
        },
        {
          id: 'elevation',
          label: 'Elevation',
          images: [
            '/images/project/harmony/gallery/elevations/1.webp',
            '/images/project/harmony/gallery/elevations/2.webp',
            '/images/project/harmony/gallery/elevations/3.webp',
            '/images/project/harmony/gallery/elevations/4.webp',
            '/images/project/harmony/gallery/elevations/5.webp',
          ],
        },
        {
          id: 'amenities',
          label: 'Amenities',
          images: [
            '/images/project/harmony/gallery/amenities/1.webp',
            '/images/project/harmony/gallery/amenities/2.webp',
            '/images/project/harmony/gallery/amenities/3.webp',
            '/images/project/harmony/gallery/amenities/4.webp',
            '/images/project/harmony/gallery/amenities/5.webp',
            '/images/project/harmony/gallery/amenities/6.webp',
            '/images/project/harmony/gallery/amenities/7.webp',
            '/images/project/harmony/gallery/amenities/8.webp',
            '/images/project/harmony/gallery/amenities/9.webp',
            '/images/project/harmony/gallery/amenities/10.webp',
            '/images/project/harmony/gallery/amenities/11.webp',
            '/images/project/harmony/gallery/amenities/12.webp',
            '/images/project/harmony/gallery/amenities/13.webp',
            '/images/project/harmony/gallery/amenities/14.webp',
            '/images/project/harmony/gallery/amenities/15.webp',
            '/images/project/harmony/gallery/amenities/16.webp',
            '/images/project/harmony/gallery/amenities/17.webp',
            '/images/project/harmony/gallery/amenities/18.webp',
            '/images/project/harmony/gallery/amenities/19.webp',
            '/images/project/harmony/gallery/amenities/20.webp',
            '/images/project/harmony/gallery/amenities/21.webp',
            '/images/project/harmony/gallery/amenities/22.webp',
            '/images/project/harmony/gallery/amenities/23.webp',
            '/images/project/harmony/gallery/amenities/24.webp',
            '/images/project/harmony/gallery/amenities/25.webp',
            '/images/project/harmony/gallery/amenities/26.webp',
            '/images/project/harmony/gallery/amenities/27.webp',
            '/images/project/harmony/gallery/amenities/28.webp',
            '/images/project/harmony/gallery/amenities/29.webp',
            '/images/project/harmony/gallery/amenities/30.webp',
            '/images/project/harmony/gallery/amenities/31.webp',
            '/images/project/harmony/gallery/amenities/32.webp',
            '/images/project/harmony/gallery/amenities/33.webp',
            '/images/project/harmony/gallery/amenities/34.webp',
            '/images/project/harmony/gallery/amenities/35.webp',
            '/images/project/harmony/gallery/amenities/36.webp',
            '/images/project/harmony/gallery/amenities/37.webp',
            '/images/project/harmony/gallery/amenities/38.webp',
            '/images/project/harmony/gallery/amenities/39.webp',
            '/images/project/harmony/gallery/amenities/40.webp',
            '/images/project/harmony/gallery/amenities/41.webp',
            '/images/project/harmony/gallery/amenities/42.webp',
            '/images/project/harmony/gallery/amenities/43.webp',
            '/images/project/harmony/gallery/amenities/44.webp',
            '/images/project/harmony/gallery/amenities/45.webp',
            '/images/project/harmony/gallery/amenities/46.webp',
            '/images/project/harmony/gallery/amenities/47.webp',
            '/images/project/harmony/gallery/amenities/48.webp',
          ],
        },
      ],
    },
  },

  /* ------------------------------ ONGOING ------------------------------- */
  {
    slug: 'infinium-altitude-apartments',
    seo: {
      title: '2, 3 & 4 BHK Flats in Ganapathy | Infinium Altitude',
      description:
        'Infinium Altitude on Sathy Road, Ganapathy: 232 apartments on 4.13 acres, 2 to 4 BHK, 50+ amenities, from ₹1.07 Cr*. TNRERA registered.',
      keywords: [
        'flats for sale in Ganapathy',
        '2 BHK flats in Ganapathy',
        '3 BHK flats in Ganapathy',
        '4 BHK apartments in Coimbatore',
        'apartments on Sathy Road',
        'luxury apartments in Coimbatore',
        'gated community apartments Ganapathy',
        'Infinium Altitude',
      ],
      url: 'https://infiniumrealty.com/projects/infinium-altitude-apartments',
      siteName: 'Infinium Realty',
      locale: 'en_IN',
      image: {
        url: 'https://infiniumrealty.com/images/project/altitude.webp',
        alt: 'Infinium Altitude apartments in Ganapathy',
      },
      twitterHandle: '@infinium_realty',
    },
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebPage',
          url: 'https://infiniumrealty.com/projects/infinium-altitude-apartments',
          name: '2, 3 & 4 BHK Flats in Ganapathy | Infinium Altitude',
          description:
            'Infinium Altitude on Sathy Road, Ganapathy: 232 apartments on 4.13 acres, 2 to 4 BHK, 50+ amenities, from ₹1.07 Cr*. TNRERA registered.',
          primaryImageOfPage: 'https://infiniumrealty.com/images/project/altitude.webp',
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
              name: 'Projects',
              item: 'https://infiniumrealty.com/projects',
            },
            {
              '@type': 'ListItem',
              position: 3,
              name: 'Infinium Altitude',
              item: 'https://infiniumrealty.com/projects/infinium-altitude-apartments',
            },
          ],
        },
        {
          '@type': 'ApartmentComplex',
          name: 'Infinium Altitude',
          url: 'https://infiniumrealty.com/projects/infinium-altitude-apartments',
          image: 'https://infiniumrealty.com/images/project/altitude.webp',
          description:
            'Infinium Altitude on Sathy Road, Ganapathy: 232 apartments on 4.13 acres, 2 to 4 BHK, 50+ amenities, from ₹1.07 Cr*. TNRERA registered.',
          address: {
            '@type': 'PostalAddress',
            streetAddress: 'Ganapathy',
            addressLocality: 'Coimbatore',
            addressRegion: 'Tamil Nadu',
            addressCountry: 'IN',
          },
        },
      ],
    },
    hero: {
      bannerImage: '/images/project/altitude/hero/hero.webp',
      desktopBannerImage: '/images/project/altitude/hero/hero.webp',
      mobileBannerImage: '/images/project/altitude/hero/hero-mobile.png',
      eyebrow: 'INFINIUM ALTITUDE / ONGOING',
      title: 'Rise above.\nLive elevated.',
      location: 'GANAPATHY · SATHY ROAD',
      // visualLabel: 'OFFICIAL PROJECT VISUAL',
      bhkText: '2, 3, 3.5 & 4 BHK apartments',
      logo: '/logo/altitude.png',
      brochureUrl: '/brochure/altitude.pdf',
      reraNumber: 'TNRERA/11/BLG/0060/2026',
      walkthroughVideoUrl: 'https://youtu.be/RTPme1XSwyc',
    },

    overview: {
      logoSrc: '/logo/altitude.png',
      eyebrow: 'THE RESIDENCES / ALTITUDE',
      title: 'Designed for a\nlife well lived.',
      description:
        'Contemporary apartments in Ganapathy, with thoughtful home layouts and shared spaces for a fuller everyday life. Signature and Executive towers bring together privacy, comfort and community.',
      stats: [
        { value: '4.13', label: 'ACRES' },
        { value: '232', label: 'APARTMENTS' },
        { value: '50+', label: 'AMENITIES' },
        { value: '2', label: 'RESIDENTIAL TOWERS' },
      ],
      reraNumber: 'RERA: TNRERA/11/BLG/0060/2026',
    },

    configurations: {
      eyebrow: 'THE HOMES',
      title: 'A home, considered.',
      image: '/images/project/altitude/configuration/building.webp',
      sketch: '/images/project/altitude/configuration/building-lines.svg',
      imageAlt: 'Infinium Altitude residences',
      configurations: [
        { type: '2 BHK · Executive', area: '1,377 sq.ft.', price: '₹1.07 Cr onwards*' },
        { type: '3 BHK · Executive', area: '2,137 sq.ft.', price: '₹1.5 Cr onwards*' },
        { type: '3.5 BHK · Signature', area: '2,537 sq.ft.', price: '₹2.02 Crs onwards*' },
        { type: '4 BHK · Signature', area: '3,332 sq.ft.', price: '₹2.83 Cr onwards*' },
      ],
      brochureLabel: 'DOWNLOAD PROJECT BROCHURE ↗',
      brochureUrl: '/brochure/altitude.pdf',
    },

    amenities: {
      eyebrow: 'LIFESTYLE & AMENITIES',
      title: 'More room for life.',
      headline: '50+ Amenities',
      slides: [], // no photos supplied yet: the list shows full width until you add some
      groups: [
        {
          title: 'Indoor',
          items: [
            'Mini Theatre',
            'Party Hall',
            'Gym',
            'Badminton Court',
            'Steam Room',
            'Sauna',
            'Learning Centre',
            'Business Centre',
            'Meeting Room',
            'Visitor’s Lounge Room & Reception',
            'Yoga Room',
            'Aerobics Room',
          ],
        },
        {
          title: 'Outdoor',
          items: [
            'Swimming Pool',
            'Stepped Reflective Pool',
            'Jacuzzi',
            'Social Plaza',
            'Multipurpose Turf',
            'Pickle Ball Court',
            'Amphitheatre',
            'Feature Wall Garden',
            'Aroma Garden',
            'Garden of Time',
            'Lawn Mound',
            'Reflexology Pathway',
            'Vine Walk',
            'Nexus Trail',
            'Nomad Hub',
            'Seating Alcove',
            'Elder’s Alcove',
            'Outdoor Gym',
            'Jogging Track',
            'Bus Bay',
            'Outdoor Raised Deck',
            'Stepping Pods',
            'Play Tunnel',
            'Outdoor Chess',
            'Play Lawn',
            'Outdoor Kids Play Area',
            'Tot Lot',
            'Tire Climbing',
            'Rock Climbing',
            'Rope Climbing',
            'EV Charging Provision',
          ],
        },
        {
          title: 'Services & Security',
          items: [
            'Security Room',
            'Maid’s Room',
            'Driver’s Room',
            'Rain Water Harvesting',
            'Water Softening Plant',
            'Sewage Treatment Plant',
            'CCTV Surveillance',
            '24×7 Security',
            'Intercom Provision',
            'Outdoor Landscape',
            'Well-defined Driveway',
            'App Based Entry/Exit Controls',
            'Featured Lighting for Elevation',
            'Power Backup',
            'Visitor’s Parking',
          ],
        },
      ],
    },

    location: {
      eyebrow: 'THE NEIGHBOURHOOD',
      title: 'Ganapathy, on Sathy\nRoad, Coimbatore',
      description:
        'A residential address on Sathy Road, with apartments in the Signature and Executive towers.',
      locationLabel: 'COIMBATORE, TAMIL NADU',
      locationHref:
        'https://www.google.com/maps/search/?api=1&query=Infinium+Altitude+Ganapathy+Coimbatore',
      // Source: infiniumrealty.com/images/projects/altitude/Shot_04_RK Mills.jpg
      mapImage: '/images/project/altitude/location/map.jpg',
      mapImageAlt: 'Infinium Altitude location, Ganapathy, Sathy Road, Coimbatore',
      mapEmbedUrl:
        'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3767.9656141240225!2d76.9914787!3d11.0514481!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba85947553add09%3A0x5b746d547b34e069!2sInfinium%20Altitude!5e1!3m2!1sen!2sin!4v1770877882446!5m2!1sen!2sin',
      quickFacts: [{ value: '5 km', label: 'DRIVE TO SCHOOLS, COLLEGES & HOSPITALS' }],
      advantages: [
        {
          title: 'Schools',
          note: 'Within 5 km drive',
          items: [
            { text: 'The Camford International School' },
            { text: 'K’sirs International School' },
            { text: 'C.M.S Matriculation Higher Secondary School' },
            { text: 'Narayana eTechno School' },
            { text: 'Lisieux CMS School' },
            { text: 'Sri Chaitanya Techno School' },
          ],
        },
        {
          title: 'Colleges',
          note: 'Within 5 km drive',
          items: [
            { text: 'Kumaraguru College (KCT)' },
            { text: 'PSG College Of Technology' },
            { text: 'CMS College' },
            { text: 'SNS College of Engineering' },
          ],
        },
        {
          title: 'Hospitals',
          note: 'Within 5 km drive',
          items: [
            { text: 'KG Speciality Centre' },
            { text: 'Sri Ramakrishna Hospital' },
            { text: 'Kongunadu Hospital, Sathy Road (Upcoming)' },
            { text: 'Surya Hospital' },
          ],
        },
        {
          title: 'Shopping & IT Parks',
          items: [
            { text: 'Prozone Mall' },
            { text: 'CHIL SEZ - KGISL' },
            { text: 'KCT Tech Park' },
            { text: 'Adithya Tech Park' },
          ],
        },
      ],
    },

    floorPlans: {
      eyebrow: 'FLOOR PLANS',
      title: 'Every floor,\nwell considered.',
      description:
        'Typical floors, tower-wise unit plans and the podium and stilt level master plans.',

      groups: [
        {
          id: 'master',
          label: 'Master Plan',
          plans: [
            {
              title: 'Stilt Floor',
              image: '/images/project/altitude/floor-plan/master/stilt-floor-plan1.webp',
            },
            {
              title: 'Podium Floor',
              image: '/images/project/altitude/floor-plan/master/podium-floor-plan1.webp',
            },
          ],
        },

        {
          id: 'typical',
          label: 'Typical Plan',
          plans: [
            {
              title: 'Typical Floor',
              image: '/images/project/altitude/floor-plan/typical/typical-floor-plan-1.webp',
            },
            {
              title: '12th & 13th Floor',
              image: '/images/project/altitude/floor-plan/typical/typical-12th-13thfloor.webp',
            },
          ],
        },

        {
          id: 'signature',
          label: 'Signature Tower',
          caption: '3.5 & 4 BHK',
          plans: [
            {
              set: 'Signature Tower',
              title: 'Unit A',
              image: '/images/project/altitude/floor-plan/signature/a.jpg',
            },
            {
              set: 'Signature Tower',
              title: 'Unit B',
              image: '/images/project/altitude/floor-plan/signature/b.jpg',
            },
            {
              set: 'Signature Tower',
              title: 'Unit C',
              image: '/images/project/altitude/floor-plan/signature/c.jpg',
            },
            {
              set: 'Signature Tower',
              title: 'Unit D',
              image: '/images/project/altitude/floor-plan/signature/d.jpg',
            },
            {
              set: 'Signature Tower',
              title: 'Unit E',
              image: '/images/project/altitude/floor-plan/signature/e.jpg',
            },
            {
              set: 'Signature Tower',
              title: 'Unit F',
              image: '/images/project/altitude/floor-plan/signature/f.jpg',
            },
          ],
        },
        {
          id: 'executive',
          label: 'Executive Tower',
          caption: '2 & 3 BHK',
          plans: [
            {
              set: 'Executive Tower',
              title: 'Unit G',
              image: '/images/project/altitude/floor-plan/executive/g.jpg',
            },
            {
              set: 'Executive Tower',
              title: 'Unit H',
              image: '/images/project/altitude/floor-plan/executive/h.jpg',
            },
            {
              set: 'Executive Tower',
              title: 'Unit J',
              image: '/images/project/altitude/floor-plan/executive/J.jpg',
            },
            {
              set: 'Executive Tower',
              title: 'Units K · L · M · N',
              image: '/images/project/altitude/floor-plan/executive/klmn.jpg',
            },
            {
              set: 'Executive Tower',
              title: 'Unit P',
              image: '/images/project/altitude/floor-plan/executive/p.jpg',
            },
            {
              set: 'Executive Tower',
              title: 'Unit Q1',
              image: '/images/project/altitude/floor-plan/executive/q1.jpg',
            },
            {
              set: 'Executive Tower',
              title: 'Unit Q2',
              image: '/images/project/altitude/floor-plan/executive/q2.jpg',
            },
            {
              set: 'Executive Tower',
              title: 'Unit R',
              image: '/images/project/altitude/floor-plan/executive/r.jpg',
            },
            {
              set: 'Executive Tower',
              title: 'Unit S',
              image: '/images/project/altitude/floor-plan/executive/s.jpg',
            },
          ],
        },
      ],
    },

    gallery: {
      eyebrow: 'GALLERY',
      title: 'A closer look.',
      description:
        'Exteriors, elevations, amenities and month-by-month site progress at Infinium Altitude.',
      categories: [
        {
          id: 'exterior',
          label: 'Exterior',
          images: [
            {
              src: '/images/project/altitude/gallery/Exterior/amphitheatre-viewpoint.jpg',
              title: 'Amphitheatre Viewpoint',
            },
            { src: '/images/project/altitude/gallery/Exterior/drive-way.jpg', title: 'Drive Way' },
            {
              src: '/images/project/altitude/gallery/Exterior/entrence-view.jpeg',
              title: 'Entrance View',
            },
          ],
        },
        {
          id: 'elevation',
          label: 'Elevation',
          images: [
            {
              src: '/images/project/altitude/gallery/elevation/aerial-view.jpg',
              title: 'Aerial View',
            },
            {
              src: '/images/project/altitude/gallery/elevation/apartment-day-view.jpeg',
              title: 'Apartment Day View',
            },
            {
              src: '/images/project/altitude/gallery/elevation/apartment1-day-view.jpg',
              title: 'Apartment Day View 2',
            },
            {
              src: '/images/project/altitude/gallery/elevation/apartment-dusk-view.jpg',
              title: 'Apartment Dusk View',
            },
            {
              src: '/images/project/altitude/gallery/elevation/swimming-pool-view.jpg',
              title: 'Swimming Pool View',
            },
          ],
        },
        {
          id: 'amenities',
          label: 'Amenities',
          images: [
            // { src: '/images/project/altitude/gallery/amenities/amenities.jpg', title: 'Amenities' },
            {
              src: '/images/project/altitude/gallery/amenities/lobby-entrance.jpeg',
              title: 'Lobby Entrance',
            },
            {
              src: '/images/project/altitude/gallery/amenities/mini-theatre.jpeg',
              title: 'Mini Theatre',
            },
          ],
        },
      ],
      progress: [
        {
          id: 'sep-2026',
          label: 'September 2026',
          images: [
            '/images/project/altitude/gallery/progress/sep26/1.jpg',
            '/images/project/altitude/gallery/progress/sep26/2.jpg',
            '/images/project/altitude/gallery/progress/sep26/3.jpg',
          ],
        },
        {
          id: 'aug-2026',
          label: 'August 2026',
          images: [
            '/images/project/altitude/gallery/progress/aug26/1.jpeg',
            '/images/project/altitude/gallery/progress/aug26/2.jpeg',
            '/images/project/altitude/gallery/progress/aug26/3.jpeg',
          ],
        },
        {
          id: 'jul-2026',
          label: 'July 2026',
          images: [
            '/images/project/altitude/gallery/progress/july26/1.jpeg',
            '/images/project/altitude/gallery/progress/july26/2.jpeg',
            '/images/project/altitude/gallery/progress/july26/3.jpeg',
          ],
        },
        {
          id: 'jun-2026',
          label: 'June 2026',
          images: [
            '/images/project/altitude/gallery/progress/june26/1.jpg',
            '/images/project/altitude/gallery/progress/june26/2.jpg',
            '/images/project/altitude/gallery/progress/june26/3.jpg',
          ],
        },
      ],
    },
  },

  {
    slug: 'infinium-lotus-meadows',
    seo: {
      title: 'Villas & Flats in Saravanampatti | Infinium Lotus Meadows',
      description:
        'Infinium Lotus Meadows, Saravanampatti: 2 BHK flats from ₹99 Lacs* and 3 & 4 BHK villas near CHIL IT Park, with 60% open space and a clubhouse.',
      keywords: [
        'villas for sale in Saravanampatti',
        '2 BHK flats in Saravanampatti',
        '3 BHK villas in Saravanampatti',
        '4 BHK villas in Saravanampatti',
        'villas near CHIL IT Park',
        'homes near KGiSL',
        'gated community in Saravanampatti',
        'Infinium Lotus Meadows',
      ],
      url: 'https://infiniumrealty.com/projects/infinium-lotus-meadows',
      siteName: 'Infinium Realty',
      locale: 'en_IN',
      image: {
        url: 'https://infiniumrealty.com/images/project/lotusmeadows-villa.webp',
        alt: 'Infinium Lotus Meadows villas in Saravanampatti',
      },
      twitterHandle: '@infinium_realty',
    },
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebPage',
          url: 'https://infiniumrealty.com/projects/infinium-lotus-meadows',
          name: 'Villas & Flats in Saravanampatti | Infinium Lotus Meadows',
          description:
            'Infinium Lotus Meadows, Saravanampatti: 2 BHK flats from ₹99 Lacs* and 3 & 4 BHK villas near CHIL IT Park, with 60% open space and a clubhouse.',
          primaryImageOfPage: 'https://infiniumrealty.com/images/project/lotusmeadows-villa.webp',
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
              name: 'Projects',
              item: 'https://infiniumrealty.com/projects',
            },
            {
              '@type': 'ListItem',
              position: 3,
              name: 'Infinium Lotus Meadows',
              item: 'https://infiniumrealty.com/projects/infinium-lotus-meadows',
            },
          ],
        },
        {
          '@type': 'GatedResidenceCommunity',
          name: 'Infinium Lotus Meadows',
          url: 'https://infiniumrealty.com/projects/infinium-lotus-meadows',
          image: 'https://infiniumrealty.com/images/project/lotusmeadows-villa.webp',
          description:
            'Infinium Lotus Meadows, Saravanampatti: 2 BHK flats from ₹99 Lacs* and 3 & 4 BHK villas near CHIL IT Park, with 60% open space and a clubhouse.',
          address: {
            '@type': 'PostalAddress',
            streetAddress: 'Saravanampatti',
            addressLocality: 'Coimbatore',
            addressRegion: 'Tamil Nadu',
            addressCountry: 'IN',
          },
        },
      ],
    },
    hero: {
      bannerImage: '/images/project/lotusmeadows/hero/hero.webp',
      desktopBannerImage: '/images/project/lotusmeadows/hero/hero.webp',
      mobileBannerImage: '/images/project/lotusmeadows/hero/hero-mobile.png',
      eyebrow: 'INFINIUM LOTUS MEADOWS / ONGOING',
      title: 'Life & serenity\nin full bloom.',
      location: 'SARAVANAMPATTI · COIMBATORE',
      // visualLabel: 'OFFICIAL PROJECT VISUAL',
      bhkText: '2 & 3 BHK apartments · 3 & 4 BHK villas',
      logo: '/logo/lotusmeadows.png',
      reraNumber: 'TN/11/Building/0241/2025',
      walkthroughVideoUrl: 'https://youtu.be/GHRNjkMfec0?si=lH6MbS7p2-d4BC8a',
      brochureUrl: '/brochure/lotusmeadows.pdf',
      topReasonsVideoUrl: 'https://youtu.be/AV05jyE_8PU',
      modelHouseVideoUrl: 'https://youtu.be/XoAAWNjV8gU',
    },

    overview: {
      logoSrc: '/logo/lotusmeadows.png',
      eyebrow: 'THE RESIDENCES / LOTUS MEADOWS',
      title: 'A blossom of\nbeauty & comfort.',
      description:
        'A calm, serene retreat near CHIL IT Park with 39 villas and 65 apartments around a landscaped heart. Vaastu-friendly homes, 60% open space and a 10,000 sq.ft. clubhouse.',
      stats: [
        { value: '4.21', label: 'ACRES' },
        { value: '104', label: 'VILLAS & APARTMENTS' },
        { value: '50+', label: 'AMENITIES' },
        { value: '60%', label: 'OPEN SPACE' },
      ],
      reraNumber: 'RERA: TN/11/Building/0241/2025',
    },

    configurations: {
      eyebrow: 'THE HOMES',
      title: 'Villas & apartments,\nthoughtfully planned.',
      image: '/images/project/lotusmeadows/configuration/building.webp',
      sketch: '/images/project/lotusmeadows/configuration/building-lines.svg',
      imageAlt: 'Infinium Lotus Meadows villas and apartments',
      configurations: [
        { type: '3 BHK · Villa', area: '2,247 sq.ft.', price: '₹2.59 Crs onwards*' },
        { type: '4 BHK · Villa', area: '3,363 sq.ft.', price: '₹2.75 Crs onwards*' },
        { type: '2 BHK · Apartment', area: '1,380 sq.ft.', price: '₹99 Lacs onwards*' },
        { type: '3 BHK · Apartment', area: '2,431 sq.ft.', soldOut: true },
      ],
      brochureLabel: 'DOWNLOAD PROJECT BROCHURE ↗',
      brochureUrl: '/brochure/lotusmeadows.pdf',
    },

    specifications: {
      eyebrow: 'SPECIFICATIONS',
      title: 'Every detail,\nspecified.',
      groups: [
        {
          label: 'Villas',
          categories: [
            {
              title: 'Structure',
              rows: [
                r('Floors', 'Ground + 1st floor'),
                r(
                  'Structure system',
                  'RCC Framed Structure – Earthquake resistant (seismic compliant – Zone 3)',
                ),
                r('Masonry', '200mm external walls & 100mm internal walls with solid blocks'),
                r('Floor to Floor Height', '3150 mm'),
                r('ATT', 'Anti-termite treatment will be provided'),
              ],
            },
            {
              title: 'Floor Finishes',
              rows: [
                r('Living & Dining', 'Premium range 1800mm x 1200mm vitrified tiles'),
                r('Bedrooms & Kitchen', 'Premium range 1200mm x 600mm vitrified tiles'),
                r('Outdoor Deck Area', 'Wood finish deck tiles'),
                r('Balconies, Toilets & Utility', 'Anti-skid tiles'),
                r('Car Park', 'Durable parking tiles'),
                r('Open Terrace', 'Weather resistant pressed clay tiles'),
              ],
            },
            {
              title: 'Wall & Ceiling Finishes',
              rows: [
                r(
                  'Internal Walls & Ceilings',
                  '2 coats of putty, 1 coat of primer & 2 coats of premium emulsion paint',
                ),
                r('Exterior & Elevation', 'Weather resistant texture finish'),
                r('Bathrooms', 'Wall dado – upto 2100mm from FFL'),
              ],
            },
            {
              title: 'Kitchen',
              rows: [
                r(
                  'Electrical Provision',
                  'For mixer / grinder, refrigerator, chimney, hob and oven',
                ),
                r('Others', 'Open kitchen only walls & electrical/plumbing provisions'),
              ],
            },
            {
              title: 'Utility',
              rows: [
                r(
                  'Sink Area',
                  'Polished granite slab with wall dado, SS sink with drain board and sink faucet of reputed brands',
                ),
                r('Electrical Provision', 'For dishwasher, RO purifier and washing machine'),
                r(
                  'Plumbing Provision',
                  'For sink faucet, dish washer, RO purifier and washing machine',
                ),
              ],
            },
            {
              title: 'Staircase',
              rows: [r('Staircase', 'Granite flooring, MS handrails with wooden top')],
            },
            {
              title: 'Bathroom',
              rows: [
                r(
                  'CP & Sanitary Fixtures',
                  'Premium brands – American Standard / Jaquar / equivalent',
                ),
                r('Master Bathroom', 'Rain shower, countertop washbasin'),
                r('Cistern', 'GEBERIT Tanks & Concealed Cisterns'),
              ],
            },
            {
              title: 'Doors',
              rows: [
                r(
                  'Main Door',
                  'Teak wood frame with designer veneer shutter. Secure digital door lock with 4 operation modes',
                ),
                r(
                  'Bedroom Doors',
                  'Seasoned wood frame with designer shutters. Yale / equivalent door hardware',
                ),
                r('Bathroom Doors', 'Water proof doors'),
                r('External Doors', 'Weather proof & secure doors'),
              ],
            },
            {
              title: 'Windows & French Doors',
              rows: [
                r('Windows', 'UPVC windows'),
                r('French Doors', 'UPVC frame & shutters'),
                r('Ventilators', 'UPVC with louvered glass panes'),
              ],
            },
            {
              title: 'Electrical Fixtures & Fittings',
              rows: [
                r('Power Supply', '3 phase power supply'),
                r('Safety Devices', 'MCB, ELCB & DB (ABB / Legrand or equivalent)'),
                r(
                  'Cables / Wires',
                  'Fire retardant low smoke (FRLS) Copper wires – Polycab / Havells / equivalent brands',
                ),
                r('Switches & Sockets', 'APP / legrand / equivalent'),
                r('Air Conditioner Points', 'Split AC electrical points for living & bedrooms'),
                r('DTH / TV Points', 'DTH point in living & master bedroom'),
                r('Power Backup', 'UPS provision will be provided'),
              ],
            },
            {
              title: 'Additional Features',
              rows: [
                r('Internet Fiber to Home', 'Provision in living room'),
                r(
                  'External Gas Provision',
                  'Piped Gas – External gas storage with concealed pipe line into kitchen',
                ),
                r('Solar Water Heater', 'Solar water heater for all villas (100L)'),
                r('Landscaping', 'External hard / soft landscaping'),
              ],
            },
          ],
        },
        {
          label: 'Apartments',
          categories: [
            {
              title: 'Structure',
              rows: [
                r('Floors', 'Stilt + 5 floors'),
                r(
                  'Structure System',
                  'RCC Framed Structure – Earthquake resistant (Seismic compliant – Zone 3)',
                ),
                r('Masonry', '200mm external walls & 100mm internal walls with AAC blocks'),
                r('Floor to Floor Height', '3000mm'),
                r('ATT', 'Anti-Termite Treatment Will be provided'),
              ],
            },
            {
              title: 'Floor Finishes',
              rows: [
                r(
                  'Living, Dining, Kitchen & Bedrooms',
                  'Premium range 1200mm x 600mm vitrified tiles',
                ),
                r('Toilets, Balcony & Utility', 'Anti-skid tiles'),
                r('Common Areas / Corridor', 'Granite & anti-skid tiles'),
                r('Staircase', 'Granite flooring with MS handrails'),
                r('Terrace', 'Weather resistant pressed clay tile'),
              ],
            },
            {
              title: 'Wall & Ceiling Finishes',
              rows: [
                r(
                  'Internal Walls & Ceiling',
                  '2 coats of putty, 1 coat of primer & 2 coats of premium emulsion paint',
                ),
                r('Exterior & Elevation', 'Weather resistant texture finish'),
              ],
            },
            {
              title: 'Kitchen',
              rows: [
                r('Electrical Provision', 'For mixer/grinder, refrigerator, chimney, hob and oven'),
                r('Others', 'Open kitchen only walls & electrical/plumbing provisions'),
              ],
            },
            {
              title: 'Utility',
              rows: [
                r(
                  'Sink Area',
                  'Polished granite slab with wall dado, SS sink with drain board and sink faucet of reputed brands',
                ),
                r('Electrical Provision', 'For dishwasher, RO purifier, and washing machine'),
                r(
                  'Plumbing Provision',
                  'For sink faucet, dish washer, RO purifier and washing machine',
                ),
              ],
            },
            {
              title: 'Bathroom',
              rows: [
                r(
                  'Sanitary Fixtures & CP Fittings',
                  'Premium brands – Jaquar / American Standard / Equivalent',
                ),
                r('Inner Pipelines', [
                  'Concealed CPVC pipe lines',
                  'UPVC for other plumbing lines',
                  'PVC line for underground drainage',
                ]),
                r('Wall Dado', 'Up to 2100mm from finished floor level'),
                r('Others', 'Geyser and exhaust provisions'),
              ],
            },
            {
              title: 'Doors',
              rows: [
                r(
                  'Main Door',
                  'Teak wood frame with designer veneer shutter. Secure digital door lock with 4 operation modes',
                ),
                r('Bedroom Doors', 'Seasoned wood frame with designer shutters'),
                r('Bathroom Doors', 'Waterproof doors'),
              ],
            },
            {
              title: 'Windows & French Doors',
              rows: [
                r('Windows', 'UPVC windows with toughened glass'),
                r('French Doors', 'UPVC frame & shutters with toughened glass'),
                r('Ventilators', 'UPVC frames with louvered glass panes'),
              ],
            },
            {
              title: 'Electrical Fixtures & Fittings',
              rows: [
                r('Power Supply', '3 phase power supply'),
                r('Safety Devices', 'MCB, ELCB & DB (ABB / Legrand or equivalent)'),
                r(
                  'Cables / Wires',
                  'Fire Retardant Low Smoke (FRLS) copper wires – Polycab / Havells / equivalent',
                ),
                r('Switches & Sockets', 'ABB / Legrand / equivalent'),
                r('Air Conditioner', 'Split AC electrical points for living & bedrooms'),
                r('DTH / TV Points', 'DTH point in living & master bedroom'),
                r('Power Backup', 'Complete power backup for lighting & fans'),
              ],
            },
            {
              title: 'Additional Features',
              rows: [
                r('Internet Fiber to Home', 'Provision in living room'),
                r('Drinking Water', 'Water treatment plant provided'),
                r('Sewage Treatment', 'Sewage Treatment Plant with ultra filters'),
                r('Safety & Security', [
                  '24×7 surveillance with CCTV in all common areas',
                  'Automated secure boom barriers with tag/App-based controls',
                  'Secure site compound with gate',
                ]),
                r('Driveway', 'Interlocking paver blocks'),
                r('Power Back-up', '100% power backup for all common areas'),
                r('Lifts', 'Automatic lifts – Johnson / equivalent'),
              ],
            },
          ],
        },
      ],
    },

    amenities: {
      eyebrow: 'LIFESTYLE & AMENITIES',
      title: 'Made for every moment.',
      headline: '50+ Amenities',
      slides: [
        { name: 'Gym', image: '/images/project/lotusmeadows/amenities/4gym.jpg' },
        { name: 'Indoor Games', image: '/images/project/lotusmeadows/amenities/7indoor-game.jpg' },
        {
          name: 'Kids Play Area',
          image: '/images/project/lotusmeadows/amenities/10kids-play-area.jpg',
        },
        { name: 'AV Room', image: '/images/project/lotusmeadows/amenities/1av-room.jpg' },
        {
          name: 'Multipurpose Hall',
          image: '/images/project/lotusmeadows/amenities/2multipurpose-hall.jpg',
        },
        { name: 'Outdoor Gym', image: '/images/project/lotusmeadows/amenities/6outer-gym.jpg' },
        {
          name: 'Herbal Garden',
          image: '/images/project/lotusmeadows/amenities/16herbal-garden.jpg',
        },
        { name: 'Party Lawn', image: '/images/project/lotusmeadows/amenities/12party-lawn.jpg' },
        { name: 'Mini Soccer', image: '/images/project/lotusmeadows/amenities/11minisoccer.jpg' },
        { name: 'Yoga Room', image: '/images/project/lotusmeadows/amenities/5yoga-room.jpg' },
      ],
      groups: [
        {
          title: 'Indoor',
          items: [
            'Indoor Gym',
            'Multipurpose Hall',
            'Mini Theatre',
            'Indoor Games Room',
            'Aerobics Lounge',
            'Business Centre',
            'Laundry Room',
            'Grocery Room',
          ],
        },
        {
          title: 'Outdoor',
          items: [
            'Arrival Plaza with Shade Structure',
            'Bus Pickup Zone',
            'KOI Pond',
            'Lotus Leaf Structure',
            'Pedestrian Pathway',
            'Outdoor Gym',
            'Sculpture Court',
            "Kid's Play Area",
            'Outdoor Board Games',
            'Rock Climbing Wall',
            'Herb Garden',
            "Elder's Court",
            'Mini Soccer',
            'Cricket Turf',
            'Badminton Court',
            'Pickle Ball Court',
            'Stage with Feature Wall',
            'Lotus Plaza',
            'Multi-Level Deck',
            'Thematic Garden',
            'Reflexology Path',
            'Stepped Seating',
            'Screen Wall',
            'Floor Games',
            'Party Lawn',
            'BBQ Area',
            'Clubhouse Plaza',
            'Outdoor Dining Deck',
            'Party Terrace',
            'Mound with Sculpture',
            'Trampoline',
          ],
        },
        {
          title: 'Services & Security',
          items: [
            'EV Charging point',
            'Rest Room for maids and drivers',
            'Rainwater harvesting',
            'Water softening plant',
            'Sewage treatment plant',
            'CCTV surveillance',
            '24×7 security',
            'Intercom',
            'Outdoor landscape',
            'Well defined driveway',
            'App based entry/exit controls',
            'Featured Lighting for Elevation',
            'Power Backup for common areas',
            'Visitors’ Parking',
          ],
        },
      ],
    },

    location: {
      eyebrow: 'THE NEIGHBOURHOOD',
      title: 'Saravanampatti,\nnear CHIL IT Park',
      description:
        'About 2 km from CHIL IT Park off Sathy Main Road, close to KGiSL, KCT Tech Park, reputed schools, hospitals and Prozone Mall.',
      locationLabel: 'COIMBATORE, TAMIL NADU',
      locationHref:
        'https://www.google.com/maps/search/?api=1&query=Infinium+Lotus+Meadows+Coimbatore',
      // Source: infiniumrealty.com/images/projects/lotus-meadows/location.jpg
      mapImage: '/images/project/lotusmeadows/location/map.jpeg',
      mapImageAlt: 'Location map of Infinium Lotus Meadows, Saravanampatti, Coimbatore',
      mapEmbedUrl:
        'https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3915.207211762496!2d76.9827986!3d11.0979289!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba8f7cd489f7353%3A0xc4b4439b9a84db70!2sInfinium%20Lotus%20Meadows!5e0!3m2!1sen!2sin!4v1752144951133!5m2!1sen!2sin',
      quickFacts: [
        { value: '2 km', label: 'CHIL IT PARK, OFF SATHY MAIN ROAD' },
        { value: '3.7 km', label: 'KGISL, KCT TECH PARK & ADITHYA TECH PARK' },
        { value: '4 km', label: 'PROPOSED SARAVANAMPATTI METRO STATION' },
        { value: '7 km', label: 'PROZONE MALL' },
      ],
      advantages: [
        {
          title: 'Connectivity',
          items: [
            { text: 'CHIL IT Park, off Sathy Main Road', distance: '2 km' },
            { text: 'KGiSL, KCT Tech Park & Adithya Tech Park', distance: '3.7 km' },
            { text: 'Sathy Main Road', distance: '4 km' },
            { text: 'Proposed Saravanampatti Metro Station', distance: '4 km' },
            { text: 'Mettupalayam Main Road', distance: '7 km' },
          ],
        },
        {
          title: 'Schools & Colleges',
          items: [
            { text: 'Lisieux CMI Public School' },
            { text: 'Camford International School' },
            { text: 'K’sirs School' },
            { text: 'KCT College' },
            { text: 'KGiSL' },
            { text: 'SNS & PPG Institutions' },
          ],
        },
        {
          title: 'Hospitals',
          items: [
            { text: 'KG Eye Hospital' },
            { text: 'Vimal Jyothi Hospital' },
            { text: 'Kumaran Hospital Center' },
            { text: 'Lotus Eye Hospital' },
            { text: 'KG Specialty Medical Centre' },
            { text: 'Surya Hospital' },
          ],
        },
        {
          title: 'Shopping & Dining',
          items: [
            { text: 'Prozone Mall', distance: '7 km' },
            { text: 'Educational institutions, hospitals, malls and restaurants close by' },
          ],
        },
      ],
    },

    floorPlans: {
      eyebrow: 'FLOOR PLANS',
      title: 'Villas, apartments\nand the clubhouse.',
      description:
        'Plans for every villa type, every apartment type, the clubhouse and the master plan.',

      groups: [
        {
          id: 'master',
          label: 'Master Plan',
          plans: [
            {
              title: 'Site Master Plan',
              image: '/images/project/lotusmeadows/floorplan/Master-Plan/master-plan.jpg',
            },
          ],
        },

        {
          id: 'villa',
          label: 'Villas',
          caption: '39 villas · 3 & 4 BHK',
          plans: [
            {
              set: 'Villa 01',
              title: 'First Floor & Terrace',
              image: '/images/project/lotusmeadows/floorplan/Villa/01-FIRST-TERRACE-copy.jpg',
            },
            {
              set: 'Villa 01',
              title: 'Ground Floor',
              image: '/images/project/lotusmeadows/floorplan/Villa/01-GROUND-FLOOR-copy.jpg',
            },

            {
              set: 'Villa 02 – 09',
              title: 'Ground Floor',
              image: '/images/project/lotusmeadows/floorplan/Villa/02-09-GROUND-FLOOR-copy.jpg',
            },
            {
              set: 'Villa 02 – 09',
              title: 'First Floor & Terrace',
              image: '/images/project/lotusmeadows/floorplan/Villa/02-09-FIRST-TERRACE-copy.jpg',
            },

            {
              set: 'Villa 11',
              title: 'First Floor & Terrace',
              image: '/images/project/lotusmeadows/floorplan/Villa/11-FIRST-TERRACE-copy.jpg',
            },
            {
              set: 'Villa 11',
              title: 'Ground Floor',
              image: '/images/project/lotusmeadows/floorplan/Villa/11-GROUND-FLOOR-copy.jpg',
            },

            {
              set: 'Villa 12 – 19',
              title: 'First Floor & Terrace',
              image: '/images/project/lotusmeadows/floorplan/Villa/12-19-FIRST-TERRACE-copy.jpg',
            },
            {
              set: 'Villa 12 – 19',
              title: 'Ground Floor',
              image: '/images/project/lotusmeadows/floorplan/Villa/12-19-GROUND-FLOOR-copy-(1).jpg',
            },

            {
              set: 'Villa 20',
              title: 'First Floor & Terrace',
              image: '/images/project/lotusmeadows/floorplan/Villa/20-FIRST-TERRACE-copy.jpg',
            },
            {
              set: 'Villa 20',
              title: 'Ground Floor',
              image: '/images/project/lotusmeadows/floorplan/Villa/20-GROUND-FLOOR-copy.jpg',
            },

            {
              set: 'Villa 21',
              title: 'First Floor & Terrace',
              image: '/images/project/lotusmeadows/floorplan/Villa/21-FIRST-TERRACE-copy.jpg',
            },
            {
              set: 'Villa 21',
              title: 'Ground Floor',
              image: '/images/project/lotusmeadows/floorplan/Villa/21-GROUND-FLOOR-copy-(1).jpg',
            },

            {
              set: 'Villa 22 – 29',
              title: 'Ground Floor',
              image: '/images/project/lotusmeadows/floorplan/Villa/22-29-GROUND-FLOOR-copy.jpg',
            },
            {
              set: 'Villa 22 – 29',
              title: 'First Floor & Terrace',
              image: '/images/project/lotusmeadows/floorplan/Villa/22-29-FIRST-TERRACE-copy.jpg',
            },

            {
              set: 'Villa 30',
              title: 'First Floor & Terrace',
              image: '/images/project/lotusmeadows/floorplan/Villa/30-FIRST-TERRACE-copy.jpg',
            },
            {
              set: 'Villa 30',
              title: 'Ground Floor',
              image: '/images/project/lotusmeadows/floorplan/Villa/30-GROUND-FLOOR-copy.jpg',
            },

            {
              set: 'Villa 31',
              title: 'First Floor & Terrace',
              image: '/images/project/lotusmeadows/floorplan/Villa/31-FIRST-TERRACE-copy.jpg',
            },
            {
              set: 'Villa 31',
              title: 'Ground Floor',
              image: '/images/project/lotusmeadows/floorplan/Villa/31-GROUND-FLOOR-copy.jpg',
            },

            {
              set: 'Villa 32 – 38',
              title: 'Ground Floor',
              image: '/images/project/lotusmeadows/floorplan/Villa/32-38-GROUND-FLOOR-copy.jpg',
            },
            {
              set: 'Villa 32 – 38',
              title: 'First Floor & Terrace',
              image: '/images/project/lotusmeadows/floorplan/Villa/32-38-FIRST-TERRACE-copy.jpg',
            },

            {
              set: 'Villa 39',
              title: 'First Floor & Terrace',
              image: '/images/project/lotusmeadows/floorplan/Villa/39-FIRST-TERRACE-copy.jpg',
            },
            {
              set: 'Villa 39',
              title: 'Ground Floor',
              image: '/images/project/lotusmeadows/floorplan/Villa/39-GROUND-FLOOR-copy.jpg',
            },

            {
              set: 'Villa 40',
              title: 'First Floor & Terrace',
              image: '/images/project/lotusmeadows/floorplan/Villa/40-FIRST-TERRACE-copy.jpg',
            },
            {
              set: 'Villa 40',
              title: 'Ground Floor',
              image: '/images/project/lotusmeadows/floorplan/Villa/40-GROUND-FLOOR-copy.jpg',
            },

            {
              set: 'Villa 41 – 42',
              title: 'First Floor & Terrace',
              image: '/images/project/lotusmeadows/floorplan/Villa/41-42-FIRST-TERRACE-copy.jpg',
            },
            {
              set: 'Villa 41 – 42',
              title: 'Ground Floor',
              image: '/images/project/lotusmeadows/floorplan/Villa/41-GROUND-FLOOR-copy.jpg',
            },
          ],
        },

        {
          id: 'apartment',
          label: 'Apartments',
          caption: '2 & 3 BHK',
          plans: [
            {
              title: 'Apartment Type 1',
              image: '/images/project/lotusmeadows/floorplan/Apartment/Type-1.jpg',
            },
            {
              title: 'Apartment Type 2',
              image: '/images/project/lotusmeadows/floorplan/Apartment/Type-2.jpg',
            },
            {
              title: 'Apartment Type 3',
              image: '/images/project/lotusmeadows/floorplan/Apartment/Type-3.jpg',
            },
            {
              title: 'Apartment Type 4',
              image: '/images/project/lotusmeadows/floorplan/Apartment/Type-4.jpg',
            },
            {
              title: 'Apartment Type 5',
              image: '/images/project/lotusmeadows/floorplan/Apartment/Type-5.jpg',
            },
          ],
        },

        {
          id: 'clubhouse',
          label: 'Clubhouse',
          caption: '10,000 sq.ft.',
          plans: [
            {
              title: 'Ground Floor',
              image: '/images/project/lotusmeadows/floorplan/Club-House/Ground_Floor1.jpg',
            },
            {
              title: 'First Floor',
              image: '/images/project/lotusmeadows/floorplan/Club-House/First_Floor2.jpg',
            },
            {
              title: 'Second Floor',
              image: '/images/project/lotusmeadows/floorplan/Club-House/Second_Floor3.jpg',
            },
            {
              title: 'Terrace',
              image:
                '/images/project/lotusmeadows/floorplan/Club-House/Club_House_Terrace_Floor4.jpg',
            },
          ],
        },
      ],
    },

    gallery: {
      eyebrow: 'GALLERY',
      title: 'A closer look.',
      description:
        'Exteriors, elevations, amenities and month-by-month site progress at Infinium Lotus Meadows.',
      categories: [
        {
          id: 'exterior',
          label: 'Exterior',
          images: [
            {
              src: '/images/project/lotusmeadows/gallery/Exterior/1-entrance.jpg',
              title: 'Entrance',
            },
            {
              src: '/images/project/lotusmeadows/gallery/Exterior/2entry-driveway.jpg',
              title: 'Entry Driveway',
            },
            {
              src: '/images/project/lotusmeadows/gallery/Exterior/3-entry-driveway-dusk.jpg',
              title: 'Entry Driveway Dusk',
            },
            {
              src: '/images/project/lotusmeadows/gallery/Exterior/4balcony-street-view.jpg',
              title: 'Balcony to Street View',
            },
            {
              src: '/images/project/lotusmeadows/gallery/Exterior/5villa-backyard.jpg',
              title: 'Villa Backyard',
            },
            {
              src: '/images/project/lotusmeadows/gallery/Exterior/6villa-street.jpg',
              title: 'Villa Street View',
            },
            {
              src: '/images/project/lotusmeadows/gallery/Exterior/7villa-dusk.jpg',
              title: 'Villa Dusk View',
            },
            {
              src: '/images/project/lotusmeadows/gallery/Exterior/8balcony-view.jpg',
              title: 'Balcony View',
            },
            {
              src: '/images/project/lotusmeadows/gallery/Exterior/9water-body-dusk.jpg',
              title: 'Water Body Dusk',
            },
            {
              src: '/images/project/lotusmeadows/gallery/Exterior/10water-body.jpg',
              title: 'Water Body',
            },
          ],
        },
        {
          id: 'elevation',
          label: 'Elevation',
          images: [
            {
              src: '/images/project/lotusmeadows/gallery/Elevation/1aerial-day.jpg',
              title: 'Aerial View Day',
            },
            {
              src: '/images/project/lotusmeadows/gallery/Elevation/2aerial_dusk.jpg',
              title: 'Aerial View Dusk',
            },
            {
              src: '/images/project/lotusmeadows/gallery/Elevation/3villa-day.jpg',
              title: 'Villa Day View',
            },
            {
              src: '/images/project/lotusmeadows/gallery/Elevation/4villa-dusk.jpg',
              title: 'Villa Dusk View',
            },
            {
              src: '/images/project/lotusmeadows/gallery/Elevation/5villa-dusk.jpg',
              title: 'Villa Dusk View',
            },
            {
              src: '/images/project/lotusmeadows/gallery/Elevation/6villa-dusk.jpg',
              title: 'Villa Dusk View',
            },
            {
              src: '/images/project/lotusmeadows/gallery/Elevation/7apartment-day.jpg',
              title: 'Apartment Day View',
            },
            {
              src: '/images/project/lotusmeadows/gallery/Elevation/8apartment-day.jpg',
              title: 'Apartment Day View',
            },
            {
              src: '/images/project/lotusmeadows/gallery/Elevation/9apartment-dusk.jpg',
              title: 'Apartment Dusk View',
            },
            {
              src: '/images/project/lotusmeadows/gallery/Elevation/10clubhouse.jpg',
              title: 'Clubhouse',
            },
          ],
        },
        {
          id: 'amenities',
          label: 'Amenities',
          images: [
            {
              src: '/images/project/lotusmeadows/gallery/Amenities/1av-room.jpg',
              title: 'AV Room',
            },
            {
              src: '/images/project/lotusmeadows/gallery/Amenities/2multipurpose-hall.jpg',
              title: 'Multipurpose Hall',
            },
            {
              src: '/images/project/lotusmeadows/gallery/Amenities/3osr.jpg',
              title: 'OSR',
            },
            {
              src: '/images/project/lotusmeadows/gallery/Amenities/4gym.jpg',
              title: 'Gym',
            },
            {
              src: '/images/project/lotusmeadows/gallery/Amenities/5yoga-room.jpg',
              title: 'Yoga Room',
            },
            {
              src: '/images/project/lotusmeadows/gallery/Amenities/6outer-gym.jpg',
              title: 'Outer Gym',
            },
            {
              src: '/images/project/lotusmeadows/gallery/Amenities/7indoor-game.jpg',
              title: 'Indoor Game',
            },
            {
              src: '/images/project/lotusmeadows/gallery/Amenities/8chess-zoom.jpg',
              title: 'Chess Zoom',
            },
            {
              src: '/images/project/lotusmeadows/gallery/Amenities/9chess.jpg',
              title: 'Chess',
            },
            {
              src: '/images/project/lotusmeadows/gallery/Amenities/10kids-play-area.jpg',
              title: 'Kids Play Area',
            },
            {
              src: '/images/project/lotusmeadows/gallery/Amenities/11minisoccer.jpg',
              title: 'Mini Soccer',
            },
            {
              src: '/images/project/lotusmeadows/gallery/Amenities/12party-lawn.jpg',
              title: 'Party Lawn',
            },
            {
              src: '/images/project/lotusmeadows/gallery/Amenities/13party-lawn.jpg',
              title: 'Party Lawn',
            },
            {
              src: '/images/project/lotusmeadows/gallery/Amenities/14multi-play-court.jpg',
              title: 'Multi Play Court',
            },
            {
              src: '/images/project/lotusmeadows/gallery/Amenities/15sculpture-court.jpg',
              title: 'Sculpture Court',
            },
            {
              src: '/images/project/lotusmeadows/gallery/Amenities/16herbal-garden.jpg',
              title: 'Herbal Garden',
            },
            {
              src: '/images/project/lotusmeadows/gallery/Amenities/17seating-area.jpg',
              title: 'Seating Area',
            },
            {
              src: '/images/project/lotusmeadows/gallery/Amenities/18lotus-plaza.jpg',
              title: 'Lotus Plaza',
            },
          ],
        },
      ],
      progress: [
        {
          id: 'sep-2026',
          label: 'September 2026',
          images: [
            '/images/project/lotusmeadows/gallery/construction/sep26/P1.jpg',
            '/images/project/lotusmeadows/gallery/construction/sep26/P6.jpg',
            '/images/project/lotusmeadows/gallery/construction/sep26/P9.jpg',
          ],
        },
        {
          id: 'aug-2026',
          label: 'August 2026',
          images: [
            '/images/project/lotusmeadows/gallery/construction/aug26/P1.jpeg',
            '/images/project/lotusmeadows/gallery/construction/aug26/P2.jpeg',
            '/images/project/lotusmeadows/gallery/construction/aug26/P3.jpeg',
          ],
        },
        {
          id: 'jul-2026',
          label: 'July 2026',
          images: [
            '/images/project/lotusmeadows/gallery/construction/july26/P2.jpeg',
            '/images/project/lotusmeadows/gallery/construction/july26/P4.jpeg',
            '/images/project/lotusmeadows/gallery/construction/july26/p5.jpeg',
          ],
        },
        {
          id: 'jun-2026',
          label: 'June 2026',
          images: [
            '/images/project/lotusmeadows/gallery/construction/may26/p2.jpg',
            '/images/project/lotusmeadows/gallery/construction/may26/p3.jpg',
            '/images/project/lotusmeadows/gallery/construction/may26/p5.jpg',
          ],
        },
        {
          id: 'may-2026',
          label: 'May 2026',
          images: [
            '/images/project/lotusmeadows/gallery/construction/may26/p2.jpg',
            '/images/project/lotusmeadows/gallery/construction/may26/p3.jpg',
            '/images/project/lotusmeadows/gallery/construction/may26/p5.jpg',
          ],
        },
        {
          id: 'apr-2026',
          label: 'April 2026',
          images: [
            '/images/project/lotusmeadows/gallery/construction/apr26/p1.jpg',
            '/images/project/lotusmeadows/gallery/construction/apr26/p3.jpg',
            '/images/project/lotusmeadows/gallery/construction/apr26/p8.jpg',
          ],
        },
        {
          id: 'mar-2026',
          label: 'March 2026',
          images: [
            '/images/project/lotusmeadows/gallery/construction/mar26/p1.jpg',
            '/images/project/lotusmeadows/gallery/construction/mar26/p6.jpg',
            '/images/project/lotusmeadows/gallery/construction/mar26/pP8.jpg',
          ],
        },
        {
          id: 'feb-2026',
          label: 'February 2026',
          images: [
            '/images/project/lotusmeadows/gallery/construction/feb26/p1.jpg',
            '/images/project/lotusmeadows/gallery/construction/feb26/p2.jpg',
            '/images/project/lotusmeadows/gallery/construction/feb26/p6.jpg',
          ],
        },
        {
          id: 'jan-2026',
          label: 'January 2026',
          images: [
            '/images/project/lotusmeadows/gallery/construction/jan26/p2.jpg',
            '/images/project/lotusmeadows/gallery/construction/jan26/p7.jpg',
            '/images/project/lotusmeadows/gallery/construction/jan26/p9.jpg',
          ],
        },
      ],
    },
  },

  {
    slug: '4bhk-villas-for-sale-coimbatore-central-16',
    seo: {
      title: '4 BHK Luxury Villas in Ramanathapuram | Infinium Central 16',
      description:
        '16 Mediterranean-style 4 BHK villas, 3,600 to 4,300 sq.ft, at the historic Central Studios site off Trichy Road. 100% Vaastu, private gardens.',
      keywords: [
        '4 BHK villas for sale in Coimbatore',
        'luxury villas in Coimbatore',
        'villas in Ramanathapuram',
        'villas on Trichy Road',
        'Mediterranean villas Coimbatore',
        'Vaastu compliant villas Coimbatore',
        'Central Studios villas',
        'Infinium Central 16',
      ],
      url: 'https://infiniumrealty.com/projects/4bhk-villas-for-sale-coimbatore-central-16',
      siteName: 'Infinium Realty',
      locale: 'en_IN',
      image: {
        url: 'https://infiniumrealty.com/images/project/central16.webp',
        alt: 'Infinium Central 16 villas in Ramanathapuram',
      },
      twitterHandle: '@infinium_realty',
    },
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebPage',
          url: 'https://infiniumrealty.com/projects/4bhk-villas-for-sale-coimbatore-central-16',
          name: '4 BHK Luxury Villas in Ramanathapuram | Infinium Central 16',
          description:
            '16 Mediterranean-style 4 BHK villas, 3,600 to 4,300 sq.ft, at the historic Central Studios site off Trichy Road. 100% Vaastu, private gardens.',
          primaryImageOfPage: 'https://infiniumrealty.com/images/project/central16.webp',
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
              name: 'Projects',
              item: 'https://infiniumrealty.com/projects',
            },
            {
              '@type': 'ListItem',
              position: 3,
              name: 'Infinium Central 16',
              item: 'https://infiniumrealty.com/projects/4bhk-villas-for-sale-coimbatore-central-16',
            },
          ],
        },
        {
          '@type': 'GatedResidenceCommunity',
          name: 'Infinium Central 16',
          url: 'https://infiniumrealty.com/projects/4bhk-villas-for-sale-coimbatore-central-16',
          image: 'https://infiniumrealty.com/images/project/central16.webp',
          description:
            '16 Mediterranean-style 4 BHK villas, 3,600 to 4,300 sq.ft, at the historic Central Studios site off Trichy Road. 100% Vaastu, private gardens.',
          address: {
            '@type': 'PostalAddress',
            streetAddress: 'Ramanathapuram',
            addressLocality: 'Coimbatore',
            addressRegion: 'Tamil Nadu',
            addressCountry: 'IN',
          },
        },
      ],
    },
    hero: {
      bannerImage: '/images/project/central16/hero/hero.webp',
      desktopBannerImage: '/images/project/central16/hero/hero.webp',
      mobileBannerImage: '/images/project/central16/hero/hero-mobile.png',
      eyebrow: 'INFINIUM CENTRAL 16 / ONGOING',
      title: 'Live where\nlegends were made.',
      location: 'RAMANATHAPURAM · TRICHY ROAD',
      // visualLabel: 'OFFICIAL PROJECT VISUAL',
      bhkText: '4 BHK ultra luxurious villas',
      brochureUrl: '/brochure/central16.pdf',
      highlightsUrl: 'https://youtu.be/hbAu859RSXI?feature=shared',
      logo: '/logo/central16.png',
      reraNumber: 'TN/11/building/00261/2023',
      walkthroughVideoUrl: 'https://www.youtube.com/watch?v=FIgmQ9HRPxQ',
    },

    overview: {
      logoSrc: '/logo/central16.png',
      eyebrow: 'THE RESIDENCES / CENTRAL 16',
      title: 'On the grounds of\nCentral Studios.',
      description:
        'Sixteen Mediterranean-inspired villas on the site of the historic Central Studios, designed for indoor-outdoor living, generous spaces and plenty of natural light.',
      stats: [
        { value: '1.42', label: 'ACRES' },
        { value: '16', label: 'VILLAS' },
        { value: '55%', label: 'OPEN SPACE' },
        { value: '100%', label: 'VAASTU COMPLIANT' },
      ],
      reraNumber: 'RERA: TN/11/building/00261/2023',
    },

    configurations: {
      eyebrow: 'THE HOMES',
      title: 'Sixteen villas.\nSixteen families.',
      image: '/images/project/central16/configuration/building.webp',
      sketch: '/images/project/central16/configuration/building-lines.svg',
      imageAlt: 'Infinium Central 16 villas',
      configurations: [
        {
          type: '4 BHK · Villa',
          landArea: '7.4 to 9.4 cents',
          area: '3,600 to 4,300 sq.ft.',
          price: '₹5.5 Crs* (All Inclusive + Registration)',
        },
      ],
      brochureLabel: 'DOWNLOAD PROJECT BROCHURE ↗',
      brochureUrl: '/brochure/central16.pdf',
    },

    specifications: {
      eyebrow: 'SPECIFICATIONS',
      title: 'Crafted,\nto the last detail.',
      groups: [
        {
          label: 'Villas',
          categories: [
            {
              title: 'Structure',
              rows: [
                r('Floors', 'Ground + 1st Floor (2nd Floor in Villa 6 & 7)'),
                r(
                  'Structure system',
                  'RCC Framed Structure – Earthquake resistant (Seismic compliant - Zone 3)',
                ),
                r('Masonry', '200mm external walls & 100mm internal walls'),
                r('Floor to Floor Height', '3250 mm (incl. slab)'),
                r('ATT', 'Anti-termite treatment will be provided'),
              ],
            },
            {
              title: 'Floor Finishes',
              rows: [
                r('Living / Dining / Foyer & Staircase', 'Marble flooring'),
                r('Master bedroom', 'Wooden flooring'),
                r('Other Bedrooms & Kitchen', 'Vitrified Tiles (1200mm x 1200mm)'),
                r('Bathroom', 'Anti-skid Ceramic tile'),
                r('Outdoors / Car Park / 1st floor Terrace', 'Anti-skid tile'),
                r('Open Terrace - 2nd floor', 'Weather resistant pressed clay tile'),
              ],
            },
            {
              title: 'Wall & Ceiling Finishes',
              rows: [
                r(
                  'Internal Walls & Ceilings',
                  '2 Coats of Putty, 1 Coat of Primer & 2 Coats of Premium Emulsion Paint',
                ),
                r('Exterior Walls', 'Designer Texture finish – As per Architect’s design intent'),
                r('Bathroom', 'Wall dado - 2285 mm from FFL'),
              ],
            },
            {
              title: 'Kitchen / Utility',
              rows: [
                r(
                  'Electrical Provision',
                  'One point each for Refrigerator, Hob, Chimney, Water Purifier, Washing machine and Dish washer',
                ),
                r(
                  'Plumbing Provision',
                  'One point each for Sink faucet, Water Purifier, Washing machine & Dish Washer',
                ),
                r(
                  'Others',
                  'Open Kitchen & Utility (Counter Top, Wall Dado, Sink & Sink faucet – Not part of standard specifications)',
                ),
              ],
            },
            {
              title: 'Handrail Finish',
              rows: [r('Staircase', 'MS Handrails with Wooden handle as per architect’s design')],
            },
            {
              title: 'Bathroom',
              rows: [
                r('Sanitary Fixtures', 'American Standard / Kohler (or) equivalent'),
                r('CP Fittings', 'Grohe / Kohler (or) equivalent'),
                r(
                  'Master Bathroom',
                  'Rain Shower, Glass Shower Partition, Counter Washbasin and Concealed Cistern',
                ),
                r('Other Bathrooms', 'Multi-flow Shower, Counter Washbasin and Concealed Cistern'),
              ],
            },
            {
              title: 'Doors',
              rows: [
                r(
                  'Main Door',
                  '1200mm x 2400mm - Teak Wood Frame with Double side veneer finish shutter with Digital Door lock. Ironmongeries like hinges, tower bolt, door stopper of Yale/Dorma equivalent brands.',
                ),
                r(
                  'Bedroom Doors',
                  '1000mm x 2285mm - First quality seasoned Wood Frame with Double side veneer finish shutter with Yale/Dorma or equivalent quality door hardware',
                ),
                r('Bathroom Doors', '2285mm High – Waterproof Frame & shutter'),
                r(
                  'Other External Doors',
                  '2285mm High - Waterproof Frame & shutter (or) external Steel door with elegant wood finish',
                ),
              ],
            },
            {
              title: 'Windows & French Doors',
              rows: [
                r('Windows', 'Aluminium / UPVC windows with see-through Plain Glass & MS Grill'),
                r('French Doors', 'Aluminium / UPVC Doors with Toughened glass without Grills'),
                r('Ventilators', 'Aluminium / UPVC with Suitable louvered Glass Panels & MS Grill'),
              ],
            },
            {
              title: 'Electrical Fixtures & Fittings',
              rows: [
                r('Power Supply', '3 Phase power supply will be provided'),
                r(
                  'Safety Devices',
                  'MCB, ELCB & DB of Honeywell / Schneider (or) equivalent brands',
                ),
                r(
                  'Cables / Wires',
                  'Fire Retardant Low Smoke (FRLS) copper wires of Finolex / Polycab (or) equivalent brands',
                ),
                r(
                  'Switches & Sockets',
                  'Modular Switches and Sockets - Honeywell / Schneider (or) equivalent brands',
                ),
                r(
                  'Air Conditioner Points',
                  'Split AC points will be provided for Living, Family, Home theatre & all bedrooms (Electrical & Core-Cutting provision Only – Does not involve copper piping)',
                ),
                r(
                  'DTH / TV Points',
                  'DTH / TV Point will be given in Living, Home theatre & Master Bedroom',
                ),
                r(
                  'Power Backup',
                  'Electrical provision for domestic UPS / Inverter (Wiring & conduit provision for Lighting & Fan Points)',
                ),
              ],
            },
            {
              title: 'Additional Features',
              rows: [
                r('Intercom Point', 'Provision will be given in Living Room & Master Bedroom'),
                r(
                  'External Gas Bunk',
                  'External Gas Bunk provision with concealed pipe line into Kitchen',
                ),
                r('Solar water heater', '200 litres Solar Water Heater for all villas'),
                r(
                  'Landscaping',
                  'Suitable External hard / soft Landscaping as per architect’s design',
                ),
              ],
            },
          ],
        },
      ],
    },

    amenities: {
      eyebrow: 'LIFESTYLE & AMENITIES',
      title: 'Private, and well served.',
      headline: '16 Amenities, one private garden per villa',
      slides: [
        { name: 'Club House', image: '/images/project/central16/Amenities/1. Clubhouse.jpg' },
        { name: 'Party Hall', image: '/images/project/central16/Amenities/2. Party Hall.jpg' },
        { name: 'Games Room', image: '/images/project/central16/Amenities/3. Games room.jpg' },
        { name: 'Gym', image: '/images/project/central16/Amenities/4. Gym.jpg' },
      ],
      groups: [
        { title: 'Indoor', items: ['Party hall', 'Indoor gym', 'Indoor games room'] },
        { title: 'Outdoor', items: ['Barbeque station', 'Aroma garden', 'Private Garden'] },
        {
          title: 'Services & Security',
          items: [
            'Rainwater harvesting',
            'UG sump with water softening plant',
            'CCTV surveillance',
            '24×7 security',
            'Intercom',
            'Outdoor landscape',
            'Well-defined driveway',
            'App-based entry/exit controls',
            'Common area & compound wall lighting',
            'Solar water heaters for every villa',
          ],
        },
      ],
    },

    location: {
      eyebrow: 'THE NEIGHBOURHOOD',
      title: 'Ramanathapuram,\noff Trichy Road',
      description:
        'Two minutes off Trichy Road, within five minutes of Singanallur and Ramanathapuram junctions, and ten minutes from the Race Course.',
      locationLabel: 'COIMBATORE, TAMIL NADU',
      locationHref:
        'https://www.google.com/maps/search/?api=1&query=Infinium+Central+16+Ramanathapuram+Coimbatore',
      // Source: infiniumrealty.com/images/projects/central-16/location-map.jpg
      // The source page has no Google Maps embed for this project.
      mapImage: '/images/project/central16/location/map.png',
      mapImageAlt: 'Location map of Infinium Central 16, Ramanathapuram, Coimbatore',
      quickFacts: [
        { value: '2 min', label: 'OFF TRICHY ROAD' },
        { value: '5 min', label: 'SINGANALLUR & RAMANATHAPURAM JUNCTIONS' },
        { value: '10 min', label: 'RACE COURSE & CBE RAILWAY STATION' },
        { value: '20 min', label: 'COIMBATORE INTERNATIONAL AIRPORT' },
      ],
      advantages: [
        {
          title: 'Connectivity',
          items: [
            { text: 'Trichy Road', distance: '2 min' },
            { text: 'Singanallur & Ramanathapuram Junctions', distance: '5 min' },
            { text: 'Race Course', distance: '10 min' },
            { text: 'CBE Railway Station', distance: '10 min' },
            { text: 'Salem-Kochi Highway & Ukkadam Pollachi Bypass', distance: '10–15 min' },
            { text: 'Coimbatore International Airport', distance: '20 min' },
          ],
        },
        {
          title: 'Schools',
          note: '5–10 min drive',
          items: [
            { text: 'Alvernia' },
            { text: 'Carmel Garden' },
            { text: 'SSVM' },
            { text: 'BVM Global' },
            { text: 'Perks' },
            { text: 'St. Francis' },
            { text: 'St. Joseph’s' },
          ],
        },
        {
          title: 'Hospitals',
          note: '10–15 min drive',
          items: [
            { text: 'Gem Hospital' },
            { text: 'Kidney Centre' },
            { text: 'PSG Hospitals' },
            { text: 'Child Trust Hospital' },
          ],
        },
        {
          title: 'Around the Villas',
          items: [
            { text: 'Coimbatore Smart City Lakes' },
            { text: 'Schools, hospitals and restaurants close by' },
          ],
        },
      ],
    },

    floorPlans: {
      eyebrow: 'FLOOR PLANS',
      title: 'Sixteen villas,\nplanned in detail.',
      description: 'The community master plan and the floor plans for each villa type.',
      groups: [
        {
          id: 'master',
          label: 'Master Plan',
          plans: [
            {
              title: 'Site Master Plan',
              image: '/images/project/central16/floor-plans/master.jpg',
            },
          ],
        },
        {
          id: 'villas',
          label: 'Villas',
          caption: '4 BHK ultra luxurious villas',
          plans: [
            {
              set: 'Villa 1',
              title: 'Floor Plan 3',
              image: '/images/project/central16/floor-plans/V1/fp-3.jpg',
            },
            {
              set: 'Villa 1',
              title: 'Floor Plan 2',
              image: '/images/project/central16/floor-plans/V1/fp-2.jpg',
            },
            {
              set: 'Villa 1',
              title: 'Floor Plan 1',
              image: '/images/project/central16/floor-plans/V1/fp-1.jpg',
            },
            {
              set: 'Villa 2',
              title: 'Floor Plan 3',
              image: '/images/project/central16/floor-plans/V2/fp-3.jpg',
            },
            {
              set: 'Villa 2',
              title: 'Floor Plan 2',
              image: '/images/project/central16/floor-plans/V2/fp-2.jpg',
            },
            {
              set: 'Villa 2',
              title: 'Floor Plan 1',
              image: '/images/project/central16/floor-plans/V2/fp-1.jpg',
            },
            {
              set: 'Villa 3',
              title: 'Floor Plan 3',
              image: '/images/project/central16/floor-plans/V3/fp-3.jpg',
            },
            {
              set: 'Villa 3',
              title: 'Floor Plan 2',
              image: '/images/project/central16/floor-plans/V3/fp-2.jpg',
            },
            {
              set: 'Villa 3',
              title: 'Floor Plan 1',
              image: '/images/project/central16/floor-plans/V3/fp-1.jpg',
            },
            {
              set: 'Villa 4',
              title: 'Floor Plan 3',
              image: '/images/project/central16/floor-plans/V4/fp-3.jpg',
            },
            {
              set: 'Villa 4',
              title: 'Floor Plan 2',
              image: '/images/project/central16/floor-plans/V4/fp-2.jpg',
            },
            {
              set: 'Villa 4',
              title: 'Floor Plan 1',
              image: '/images/project/central16/floor-plans/V4/fp-1.jpg',
            },
            {
              set: 'Villa 5',
              title: 'Floor Plan 3',
              image: '/images/project/central16/floor-plans/V5/fp-3.jpg',
            },
            {
              set: 'Villa 5',
              title: 'Floor Plan 2',
              image: '/images/project/central16/floor-plans/V5/fp-2.jpg',
            },
            {
              set: 'Villa 5',
              title: 'Floor Plan 1',
              image: '/images/project/central16/floor-plans/V5/fp-1.jpg',
            },
            {
              set: 'Villa 6',
              title: 'Floor Plan 3',
              image: '/images/project/central16/floor-plans/V6/fp-3.jpg',
            },
            {
              set: 'Villa 6',
              title: 'Floor Plan 2',
              image: '/images/project/central16/floor-plans/V6/fp-2.jpg',
            },
            {
              set: 'Villa 6',
              title: 'Floor Plan 1',
              image: '/images/project/central16/floor-plans/V6/fp-1.jpg',
            },
            {
              set: 'Villa 7',
              title: 'Floor Plan 3',
              image: '/images/project/central16/floor-plans/V7/fp-3.jpg',
            },
            {
              set: 'Villa 7',
              title: 'Floor Plan 2',
              image: '/images/project/central16/floor-plans/V7/fp-2.jpg',
            },
            {
              set: 'Villa 7',
              title: 'Floor Plan 1',
              image: '/images/project/central16/floor-plans/V7/fp-1.jpg',
            },
            {
              set: 'Villa 9 – 19',
              title: 'Floor Plan 3',
              image: '/images/project/central16/floor-plans/V9/fp-3.jpg',
            },
            {
              set: 'Villa 9 – 19',
              title: 'Floor Plan 2',
              image: '/images/project/central16/floor-plans/V9/fp-2.jpg',
            },
            {
              set: 'Villa 9 – 19',
              title: 'Floor Plan 1',
              image: '/images/project/central16/floor-plans/V9/fp-1.jpg',
            },
          ],
        },
      ],
    },

    gallery: {
      eyebrow: 'GALLERY',
      title: 'A closer look.',
      description:
        'Exteriors, interiors, elevations, amenities and site progress at Infinium Central 16.',
      categories: [
        {
          id: 'exterior',
          label: 'Exterior',
          images: [
            {
              src: '/images/project/central16/gallery/Exterior/1. Aerial View (Day).jpg',
              title: 'Aerial View - Day',
            },
            {
              src: '/images/project/central16/gallery/Exterior/2. Aerial view (Night).jpg',
              title: 'Aerial View - Night',
            },
            {
              src: '/images/project/central16/gallery/Exterior/3. Main Entrance.jpg',
              title: 'Main Entrance',
            },
            {
              src: '/images/project/central16/gallery/Exterior/4. Drive Way.jpg',
              title: 'Drive Way',
            },
            {
              src: '/images/project/central16/gallery/Exterior/5. Villa Roof view.jpg',
              title: 'Villa Roof view',
            },
            {
              src: '/images/project/central16/gallery/Exterior/6. Villa View (Day).jpg',
              title: 'Villa View - Day',
            },
            {
              src: '/images/project/central16/gallery/Exterior/7. Villa View (Dusk).jpg',
              title: 'Villa View - Dusk',
            },
            {
              src: '/images/project/central16/gallery/Exterior/8. Villa View (Dusk).jpg',
              title: 'Villa View - Dusk',
            },
            {
              src: '/images/project/central16/gallery/Exterior/9. Villa Entrance.jpg',
              title: 'Villa Entrance',
            },
            {
              src: '/images/project/central16/gallery/Exterior/10. Private Landscaped Deck.jpg',
              title: 'Private Landscaped Deck',
            },
            {
              src: '/images/project/central16/gallery/Exterior/11. Private Landscaped Deck.jpg',
              title: 'Private Landscaped Deck',
            },
            {
              src: '/images/project/central16/gallery/Exterior/12. Balcony View (Day).jpg',
              title: 'Balcony View - Day',
            },
            {
              src: '/images/project/central16/gallery/Exterior/13. Balcony View (Dusk).jpg',
              title: 'Balcony View - Dusk',
            },
          ],
        },

        {
          id: 'interior',
          label: 'Interior',
          images: [
            {
              src: '/images/project/central16/gallery/Interior/1. Living.jpg',
              title: 'Living',
            },
            {
              src: '/images/project/central16/gallery/Interior/2. Living.jpg',
              title: 'Living',
            },
            {
              src: '/images/project/central16/gallery/Interior/3. Dining.jpg',
              title: 'Dining',
            },
            {
              src: '/images/project/central16/gallery/Interior/4. Kitchen.jpg',
              title: 'Kitchen',
            },
            {
              src: '/images/project/central16/gallery/Interior/5. Master Bedroom.jpg',
              title: 'Master Bedroom',
            },
            {
              src: '/images/project/central16/gallery/Interior/6. Bedroom 2.jpg',
              title: 'Bedroom 2',
            },
            {
              src: '/images/project/central16/gallery/Interior/7. Bedroom 3.jpg',
              title: 'Bedroom 3',
            },
            {
              src: '/images/project/central16/gallery/Interior/8. Bedroom 4.jpg',
              title: 'Bedroom 4',
            },
            {
              src: '/images/project/central16/gallery/Interior/9. Family Living.jpg',
              title: 'Family Living',
            },
            {
              src: '/images/project/central16/gallery/Interior/10. Home Theatre.jpg',
              title: 'Home Theatre',
            },
          ],
        },

        {
          id: 'elevation',
          label: 'Elevation',
          images: [
            {
              src: '/images/project/central16/gallery/Elevation/1. Villa Elevation (Day).jpg',
              title: 'Villa Elevation - Day',
            },
            {
              src: '/images/project/central16/gallery/Elevation/2. Villa Elevation (Dusk).jpg',
              title: 'Villa Elevation - Dusk',
            },
            {
              src: '/images/project/central16/gallery/Elevation/3. Villa Elevation (Day).jpg',
              title: 'Villa Elevation - Day',
            },
          ],
        },

        {
          id: 'amenities',
          label: 'Amenities',
          images: [
            {
              src: '/images/project/central16/gallery/Amenities/1. Clubhouse.jpg',
              title: 'Clubhouse',
            },
            {
              src: '/images/project/central16/gallery/Amenities/2. Party Hall.jpg',
              title: 'Party Hall',
            },
            {
              src: '/images/project/central16/gallery/Amenities/3. Games room.jpg',
              title: 'Games room',
            },
            {
              src: '/images/project/central16/gallery/Amenities/4. Gym.jpg',
              title: 'Gym',
            },
          ],
        },
      ],

      progress: [
        {
          id: 'jan-2025',
          label: 'January 2025',
          images: [
            '/images/project/central16/gallery/Construction/1.jpg',
            '/images/project/central16/gallery/Construction/2.jpg',
            '/images/project/central16/gallery/Construction/3.jpg',
            '/images/project/central16/gallery/Construction/4.jpg',
            '/images/project/central16/gallery/Construction/5.jpg',
            '/images/project/central16/gallery/Construction/6.jpg',
          ],
        },

        {
          id: 'feb-2025',
          label: 'February 2025',
          images: [
            '/images/project/central16/gallery/Construction/mar_25/1.jpg',
            '/images/project/central16/gallery/Construction/mar_25/2.jpg',
            '/images/project/central16/gallery/Construction/mar_25/3.jpg',
            '/images/project/central16/gallery/Construction/mar_25/4.jpg',
            '/images/project/central16/gallery/Construction/mar_25/5.jpg',
            '/images/project/central16/gallery/Construction/mar_25/6.jpg',
            '/images/project/central16/gallery/Construction/mar_25/7.jpg',
            '/images/project/central16/gallery/Construction/mar_25/8.jpg',
            '/images/project/central16/gallery/Construction/mar_25/9.jpg',
            '/images/project/central16/gallery/Construction/mar_25/10.jpg',
          ],
        },

        {
          id: 'mar-2025',
          label: 'March 2025',
          images: [
            '/images/project/central16/gallery/Construction/mar_25/1.jpg',
            '/images/project/central16/gallery/Construction/mar_25/2.jpg',
            '/images/project/central16/gallery/Construction/mar_25/3.jpg',
            '/images/project/central16/gallery/Construction/mar_25/4.jpg',
            '/images/project/central16/gallery/Construction/mar_25/5.jpg',
            '/images/project/central16/gallery/Construction/mar_25/6.jpg',
            '/images/project/central16/gallery/Construction/mar_25/7.jpg',
            '/images/project/central16/gallery/Construction/mar_25/8.jpg',
            '/images/project/central16/gallery/Construction/mar_25/9.jpg',
            '/images/project/central16/gallery/Construction/mar_25/10.jpg',
          ],
        },

        {
          id: 'apr-2025',
          label: 'April 2025',
          images: [
            '/images/project/central16/gallery/Construction/apr_25/1.jpg',
            '/images/project/central16/gallery/Construction/apr_25/2.jpg',
            '/images/project/central16/gallery/Construction/apr_25/3.jpg',
            '/images/project/central16/gallery/Construction/apr_25/4.jpg',
            '/images/project/central16/gallery/Construction/apr_25/5.jpg',
            '/images/project/central16/gallery/Construction/apr_25/6.jpg',
            '/images/project/central16/gallery/Construction/apr_25/7.jpg',
            // Slide 8 has no image in the JSX
            '/images/project/central16/gallery/Construction/apr_25/9.jpg',
            '/images/project/central16/gallery/Construction/apr_25/10.jpg',
          ],
        },
      ],
    },
  },

  /* ----------------------------- COMPLETED ------------------------------ */
  {
    slug: 'crimson-crest-2-3bhk-apartments-peelamedu-coimbatore',
    seo: {
      title: '2 & 3 BHK Flats in Peelamedu | Infinium Crimson Crest',
      description:
        'Infinium Crimson Crest: 130 completed 2 & 3 BHK apartments near Tidel Park, Peelamedu, with a 15,000 sq.ft clubhouse. Now sold out.',
      keywords: [
        'flats in Peelamedu',
        '2 BHK flats in Peelamedu',
        '3 BHK flats in Peelamedu',
        'apartments near Tidel Park Coimbatore',
        'completed apartments in Coimbatore',
        'Infinium Crimson Crest',
      ],
      url: 'https://infiniumrealty.com/projects/crimson-crest-2-3bhk-apartments-peelamedu-coimbatore',
      siteName: 'Infinium Realty',
      locale: 'en_IN',
      image: {
        url: 'https://infiniumrealty.com/images/project/crimson-crest.webp',
        alt: 'Crimson Crest apartments in Peelamedu',
      },
      twitterHandle: '@infinium_realty',
    },
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebPage',
          url: 'https://infiniumrealty.com/projects/crimson-crest-2-3bhk-apartments-peelamedu-coimbatore',
          name: '2 & 3 BHK Flats in Peelamedu | Infinium Crimson Crest',
          description:
            'Infinium Crimson Crest: 130 completed 2 & 3 BHK apartments near Tidel Park, Peelamedu, with a 15,000 sq.ft clubhouse. Now sold out.',
          primaryImageOfPage: 'https://infiniumrealty.com/images/project/crimson-crest.webp',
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
              name: 'Projects',
              item: 'https://infiniumrealty.com/projects',
            },
            {
              '@type': 'ListItem',
              position: 3,
              name: 'Crimson Crest',
              item: 'https://infiniumrealty.com/projects/crimson-crest-2-3bhk-apartments-peelamedu-coimbatore',
            },
          ],
        },
        {
          '@type': 'ApartmentComplex',
          name: 'Crimson Crest',
          url: 'https://infiniumrealty.com/projects/crimson-crest-2-3bhk-apartments-peelamedu-coimbatore',
          image: 'https://infiniumrealty.com/images/project/crimson-crest.webp',
          description:
            'Infinium Crimson Crest: 130 completed 2 & 3 BHK apartments near Tidel Park, Peelamedu, with a 15,000 sq.ft clubhouse. Now sold out.',
          address: {
            '@type': 'PostalAddress',
            streetAddress: 'Peelamedu',
            addressLocality: 'Coimbatore',
            addressRegion: 'Tamil Nadu',
            addressCountry: 'IN',
          },
        },
      ],
    },
    hero: {
      bannerImage: '/images/project/crimson/hero/hero.webp',
      desktopBannerImage: '/images/project/crimson/hero/hero.webp',
      mobileBannerImage: '/images/project/crimson/hero/hero-mobile.png',
      eyebrow: 'INFINIUM CRIMSON CREST / COMPLETED',
      title: 'Elevate to an\nastounding lifestyle.',
      location: 'PEELAMEDU · COIMBATORE',
      // visualLabel: 'OFFICIAL PROJECT VISUAL',
      bhkText: '2 & 3 BHK apartments',
      logo: '/logo/crimson.png',
      reraNumber: 'TN/11/Building/0478/2024',
      walkthroughVideoUrl: 'https://www.youtube.com/watch?v=wOT_hFWXJZE',
      brochureUrl: '/brochure/crimson.pdf',
      topReasonsVideoUrl: 'https://www.youtube.com/watch?v=Xc8ySsp_Psk',
      modelHouseVideoUrl: 'https://www.youtube.com/watch?v=k7zHCA1nJEo',
    },

    overview: {
      logoSrc: '/logo/crimson.png',
      eyebrow: 'THE RESIDENCES / CRIMSON CREST',
      title: 'A home of\nhigher standards.',
      description:
        'Two minutes from Tidel Park in a peaceful, established neighbourhood. Basement + Ground + 5 floors of well-designed 2 & 3 BHK apartments with a vehicle-free podium and a grand clubhouse.',
      stats: [
        { value: '1.50', label: 'ACRES' },
        { value: '130', label: 'APARTMENTS' },
        { value: '40+', label: 'AMENITIES' },
        { value: '15,000', label: 'SQ.FT. CLUBHOUSE' },
      ],
      reraNumber: 'RERA: TN/11/Building/0478/2024',
    },

    configurations: {
      eyebrow: 'THE HOMES',
      title: 'Spacious, by design.',
      image: '/images/project/crimson/configuration/building.webp',
      sketch: '/images/project/crimson/configuration/building-lines.svg',
      imageAlt: 'Infinium Crimson Crest apartments',
      configurations: [
        { type: '2 BHK · Apartment', area: '1,225 sq.ft.', soldOut: true },
        { type: '3 BHK · Apartment', area: '1,520 sq.ft.', soldOut: true },
      ],
      brochureLabel: 'DOWNLOAD PROJECT BROCHURE ↗',
      brochureUrl: '/brochure/crimson.pdf',
    },

    specifications: {
      eyebrow: 'SPECIFICATIONS',
      title: 'A higher standard,\nspecified.',
      groups: [
        {
          label: 'Apartments',
          categories: [
            {
              title: 'Structure',
              rows: [
                r('Floors', 'Basement + Ground + 5 Floors'),
                r(
                  'Structure system',
                  'RCC Framed Structure with isolated footing-Earthquake resistant (Seismic compliant-Zone 3)',
                ),
                r('Masonry', '200mm external walls & 100mm internal walls'),
                r('Floor to Floor Height', '2950 mm (incl. slab)'),
                r('ATT', 'Anti-termite treatment will be provided'),
              ],
            },
            {
              title: 'Floor Finishes',
              rows: [
                r('Living, Dining, Kitchen, Bedrooms', '600x600 mm premium vitrified tiles'),
                r('Toilets, Balcony & Utility', 'Anti-skid Ceramic tile'),
                r('Common Areas', 'Anti-skid Ceramic tile'),
                r('Staircase', 'Granite flooring with MS handrails'),
                r('Terrace', 'Weather resistant pressed clay tile'),
              ],
            },
            {
              title: 'Wall & Ceiling Finishes',
              rows: [
                r(
                  'Living, Dining, Bedrooms',
                  '2 Coats of Putty, 1 Coat of Primer & 2 Coats of Premium Emulsion Paint',
                ),
                r('Exterior Walls', 'As per Architect’s design intent'),
              ],
            },
            {
              title: 'Kitchen / Utility',
              rows: [
                r(
                  'Counter Top',
                  'Polished granite slab of 600 mm width at 860 mm height from the finished floor level',
                ),
                r('Wall Dado', 'Wall tiles for 600 mm height from counter top'),
                r(
                  'Electrical Provision',
                  'One point each for Mixer / Grinder, Refrigerator and Oven',
                ),
                r('Plumbing Provision', 'One point each for Sink faucet and Water Purifier'),
                r('Others', [
                  'Provision for chimney',
                  'Leading good quality brand SS sink with drain board and sink faucet',
                ]),
              ],
            },
            {
              title: 'Bathroom',
              rows: [
                r(
                  'Sanitary Fixtures & CP Fittings',
                  'Top Brands Jaquar/American Standard equivalent',
                ),
                r('Inner pipe lines', [
                  'Concealed CPVC pipe lines',
                  'UPVC for other plumbing lines',
                  'PVC line for underground drainage',
                ]),
                r('Wall Dado', "Wall tiles up to 7' height from Finished Floor Level"),
                r(
                  'Others',
                  'Provision for exhaust will be provided in all bathrooms, electrical provision for shaver / hair dryer, geyser and exhaust fan inside the bathrooms will be provided',
                ),
              ],
            },
            {
              title: 'Doors',
              rows: [
                r(
                  'Main Door',
                  "Seasoned wood frame with designer shutter of 7' height with stylish inlay and Digital door lock with smart access features",
                ),
                r(
                  'Bedroom Doors',
                  "Seasoned wood frame with designer shutter/FRP Door of 7' height with leading good quality locks, handles & door stopper",
                ),
                r('Bathroom Doors', 'Waterproof Doors'),
              ],
            },
            {
              title: 'Windows & French Doors',
              rows: [
                r('Windows', 'UPVC/Aluminium windows'),
                r('French Doors', 'UPVC/Aluminium frame & shutters'),
                r('Ventilators', 'UPVC/Aluminium frames'),
              ],
            },
            {
              title: 'Electrical Fixtures & Fittings',
              rows: [
                r('Power Supply', '3 Phase power supply will be provided'),
                r('Safety Devices', 'MCB, ELCB & DB of leading brands'),
                r(
                  'Cables / Wires',
                  'Fire Retardant Low Smoke (FRLS) copper wires of leading brands (Finolex/Havells/Equivalent)',
                ),
                r('Switches & Sockets', 'Leading brands (Honeywell/Schneider/Equivalent)'),
                r(
                  'Air Conditioner Points',
                  'Split AC points will be provided for master bedroom and living only (electrical & core-cutting only)',
                ),
                r(
                  'DTH / TV Points',
                  'DTH point will be given in living/ dining and Master bedroom',
                ),
                r('Power Backup', 'Power backup for all homes (500 W)'),
              ],
            },
            {
              title: 'Additional Features',
              rows: [
                r('Intercom Point', 'Provision will be given in Living Room'),
                r('Internet/FTTH Provision', 'Provision will be given in Living Room'),
                r('Drinking Water', 'Centralized UG Sump with Water Treatment Plant'),
                r('Sewage Treatment', 'Centralized STP'),
                r('Rain Water', 'Rain Water Harvesting planned'),
                r('Safety', '24×7 Surveillance with CCTV across all common areas'),
                r(
                  'Security',
                  'Security Booth at the entrance / Entry & exit controlled using mobile app',
                ),
                r(
                  'Compound Wall',
                  'All around site periphery fenced with compound wall with entry / exit gates',
                ),
                r('Landscape', "External landscape as per Architect's design intent"),
                r(
                  'Common Amenities Power Backup',
                  '100% power back-up for all common areas, services & amenities',
                ),
                r('Lifts', 'Automatic lifts with safety features from top brand'),
              ],
            },
          ],
        },
      ],
    },

    amenities: {
      eyebrow: 'LIFESTYLE & AMENITIES',
      title: 'A clubhouse, and then some.',
      headline: '40+ Lifestyle Amenities & 15,000 sq.ft. Grand Club House',
      slides: [
        { name: 'Party Dining', image: '/images/project/crimson/amenities/Party-Dining.jpg' },
        { name: 'Outdoor Gym', image: '/images/project/crimson/amenities/Outdoor-Gym.jpg' },
        { name: 'Indoor Games', image: '/images/project/crimson/amenities/Indoor-Game.jpg' },
        { name: 'Badminton Court', image: '/images/project/crimson/amenities/Badminton-Court.jpg' },
        { name: 'Gym', image: '/images/project/crimson/amenities/Gym.jpg' },
        { name: 'Turf', image: '/images/project/crimson/amenities/Multipurpose-court.jpg' },
        { name: 'Party Hall', image: '/images/project/crimson/amenities/Multipurpose-Hall.jpg' },
        { name: 'Swimming Pool', image: '/images/project/crimson/amenities/Swimming-Pool.jpg' },
        {
          name: 'Sensory Floor Games',
          image: '/images/project/crimson/amenities/Floor-Games.jpg',
        },
        {
          name: 'Children’s Play Area',
          image: '/images/project/crimson/amenities/Childrens-Play-Area.jpg',
        },
        { name: 'Clubhouse', image: '/images/project/crimson/amenities/Clubhouse.jpg' },
        {
          name: 'Informal Seating',
          image: '/images/project/crimson/amenities/Informal-Seating.jpg',
        },
        { name: 'Outdoor Chess', image: '/images/project/crimson/amenities/Chess.jpg' },
        { name: 'Party Lawn', image: '/images/project/crimson/amenities/Party-Lawn.jpg' },
        {
          name: 'Vehicle Free Podium',
          image: '/images/project/crimson/amenities/Vehicle-Free-Podium.jpg',
        },
        { name: 'Toddler’s Park', image: "/images/project/crimson/amenities/Toddler's-Park.jpg" },
        { name: 'Dining Deck', image: '/images/project/crimson/Dining-Deck.jpg' },
        { name: 'AV Room', image: '/images/project/crimson/gallery/Theatre-Room.jpg' },
      ],
      groups: [
        {
          title: 'Indoor',
          items: ['Gym', 'Game Room', 'Mini Theatre', 'Party Hall', 'Business Center'],
        },
        {
          title: 'Outdoor',
          items: [
            'Swimming Pool',
            "Kid's Pool",
            'Badminton Court',
            'Turf',
            'Outdoor gym',
            'Children’s play area',
            'Dining Deck',
            'Pebble Bed',
            'Yoga Deck',
            'Meditation Lawn',
            'Deck with Lounge Seating',
            'Rooftop Barbeque Lawn',
            'Trampoline',
            'Rock Climbing Wall',
            'Reflexology Pathway',
            'Party Lawn',
            'Croquet Court',
            'Outdoor Stage with Feature Wall',
            'Toddler’s Park',
            'Outdoor Chess',
            'Sensory Floor Game',
            'Elder Plaza with Seater',
            'Podium with Ample Seater and Greenery',
          ],
        },
        {
          title: 'Services & Security',
          items: [
            'Rest Room for maids and drivers',
            'Rain water harvesting',
            'Water softening plant',
            'Sewage treatment plant',
            'CCTV surveillance',
            '24×7 Security',
            'Intercom',
            'Outdoor Landscape',
            'Well defined driveway',
            'App based entry/exit controls',
            'Featured Lighting for Elevation',
            'Power Backup for all homes',
          ],
        },
      ],
    },

    location: {
      eyebrow: 'THE NEIGHBOURHOOD',
      title: 'Peelamedu, two minutes\nfrom Tidel Park',
      description:
        'Off Avinashi Road, within five minutes of KMCH, Broadway Cinemas and Coimbatore International Airport, with reputed colleges and hospitals nearby.',
      locationLabel: 'COIMBATORE, TAMIL NADU',
      locationHref:
        'https://www.google.com/maps/search/?api=1&query=Infinium+Crimson+Crest+Coimbatore',
      // Source: infiniumrealty.com/images/projects/crimson/location-map1.jpg
      mapImage: '/images/project/crimson/location/map.jpg',
      mapImageAlt: 'Location map of Infinium Crimson Crest, Peelamedu, Coimbatore',
      // Note: this embed is the source site's own and opens zoomed out.
      mapEmbedUrl:
        'https://www.google.com/maps/embed?pb=!1m16!1m10!1m3!1d162183.54753095208!2d77.0105945890616!3d11.048029633321022!2m1!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba8576b9c4aa98d%3A0x92d615b702370f8b!2sInfinium%20Crimson%20Crest!5e0!3m2!1sen!2sin!4v1726565804778!5m2!1sen!2sin',
      quickFacts: [
        { value: '2 min', label: 'TIDEL PARK, OFF AVINASHI ROAD' },
        { value: '5 min', label: 'KMCH, BROADWAY CINEMAS & AIRPORT' },
        { value: '5–10 min', label: 'SCHOOLS, COLLEGES, HOSPITALS & MALLS' },
      ],
      advantages: [
        {
          title: 'Connectivity',
          items: [
            { text: 'TIDEL Park, off Avinashi Road', distance: '2 min' },
            { text: 'KMCH', distance: '5 min' },
            { text: 'Broadway Cinemas', distance: '5 min' },
            { text: 'Coimbatore International Airport', distance: '5 min' },
          ],
        },
        {
          title: 'Schools',
          note: '5–10 min drive',
          items: [
            { text: 'Suguna Pips' },
            { text: 'Chandrakanthi Public School' },
            { text: 'Vidya Niketan School' },
            { text: 'RAK’s Pallikkodam' },
            { text: 'Rathinam International Public School' },
            { text: 'PSG Public School' },
          ],
        },
        {
          title: 'Colleges',
          note: '5–10 min drive',
          items: [
            { text: 'PSG College of Art & Science' },
            { text: 'PSG College of Technology' },
            { text: 'PSGR Krishnammal' },
            { text: 'Coimbatore Institute of Technology' },
            { text: 'GRD School of Commerce' },
            { text: 'Coimbatore Medical College' },
          ],
        },
        {
          title: 'Hospitals',
          note: '5–10 min drive',
          items: [
            { text: 'KMCH' },
            { text: 'Aravind Eye Hospital' },
            { text: 'PSG Hospitals' },
            { text: 'Royal Care' },
          ],
        },
        {
          title: 'Shopping & Entertainment',
          note: '5–10 min drive',
          items: [{ text: 'Broadway Megaplex' }, { text: 'Fun Republic Mall' }],
        },
      ],
    },

    floorPlans: {
      eyebrow: 'FLOOR PLANS',
      title: 'A higher standard,\nfloor by floor.',
      description: 'Ground and typical floors, with every 2 BHK and 3 BHK layout.',
      groups: [
        {
          id: 'levels',
          label: 'Floors',
          plans: [
            {
              title: 'Ground Floor',
              image: '/images/project/crimson/floorplan/floor-plans/Ground-Floor-Plan01.jpg',
            },
            {
              title: 'Typical Floor',
              image: '/images/project/crimson/floorplan/floor-plans/Typical-Floor-Plan.jpg',
            },
          ],
        },
        {
          id: '2bhk',
          label: '2 BHK',
          plans: [
            {
              title: '2 BHK · Type 1',
              bhk: '2 BHK',
              image: '/images/project/crimson/floorplan/2BHK/2BHK1.jpg',
            },
            {
              title: '2 BHK · Type 2',
              bhk: '2 BHK',
              image: '/images/project/crimson/floorplan/2BHK/2BHK2.jpg',
            },
            {
              title: '2 BHK · Type 3',
              bhk: '2 BHK',
              image: '/images/project/crimson/floorplan/2BHK/2BHK3.jpg',
            },
            {
              title: '2 BHK · Type 4',
              bhk: '2 BHK',
              image: '/images/project/crimson/floorplan/2BHK/2BHK4.jpg',
            },
            {
              title: '2 BHK · Type 5',
              bhk: '2 BHK',
              image: '/images/project/crimson/floorplan/2BHK/2BHK5.jpg',
            },
            {
              title: '2 BHK · Type 6',
              bhk: '2 BHK',
              image: '/images/project/crimson/floorplan/2BHK/2BHK6.jpg',
            },
            {
              title: '2 BHK · Type 7',
              bhk: '2 BHK',
              image: '/images/project/crimson/floorplan/2BHK/2BHK7.jpg',
            },
            {
              title: '2 BHK · Type 8',
              bhk: '2 BHK',
              image: '/images/project/crimson/floorplan/2BHK/2BHK8.jpg',
            },
            {
              title: '2 BHK · Type 9',
              bhk: '2 BHK',
              image: '/images/project/crimson/floorplan/2BHK/2BHK9.jpg',
            },
            {
              title: '2 BHK · Type 10',
              bhk: '2 BHK',
              image: '/images/project/crimson/floorplan/2BHK/2BHK10.jpg',
            },
            {
              title: '2 BHK · Type 11',
              bhk: '2 BHK',
              image: '/images/project/crimson/floorplan/2BHK/2BHK11.jpg',
            },
          ],
        },
        {
          id: '3bhk',
          label: '3 BHK',
          plans: [
            {
              title: '3 BHK · Type 1',
              bhk: '3 BHK',
              image: '/images/project/crimson/floorplan/3BHK/3BHK1.jpg',
            },
            {
              title: '3 BHK · Type 2',
              bhk: '3 BHK',
              image: '/images/project/crimson/floorplan/3BHK/3BHK2.jpg',
            },
            {
              title: '3 BHK · Type 3',
              bhk: '3 BHK',
              image: '/images/project/crimson/floorplan/3BHK/3BHK3.jpg',
            },
            {
              title: '3 BHK · Type 4',
              bhk: '3 BHK',
              image: '/images/project/crimson/floorplan/3BHK/3BHK4.jpg',
            },
            {
              title: '3 BHK · Type 5',
              bhk: '3 BHK',
              image: '/images/project/crimson/floorplan/3BHK/3BHK5.jpg',
            },
            {
              title: '3 BHK · Type 6',
              bhk: '3 BHK',
              image: '/images/project/crimson/floorplan/3BHK/3BHK6.jpg',
            },
            {
              title: '3 BHK · Type 8',
              bhk: '3 BHK',
              image: '/images/project/crimson/floorplan/3BHK/3BHK8.jpg',
            },
            {
              title: '3 BHK · Type 9',
              bhk: '3 BHK',
              image: '/images/project/crimson/floorplan/3BHK/3BHK9.jpg',
            },
            {
              title: '3 BHK · Type 10',
              bhk: '3 BHK',
              image: '/images/project/crimson/floorplan/3BHK/3BHK10.jpg',
            },
            {
              title: '3 BHK · Type 11',
              bhk: '3 BHK',
              image: '/images/project/crimson/floorplan/3BHK/3BHK11.jpg',
            },
            {
              title: '3 BHK · Type 12',
              bhk: '3 BHK',
              image: '/images/project/crimson/floorplan/3BHK/3BHK12.jpg',
            },
          ],
        },
      ],
    },

    gallery: {
      eyebrow: 'GALLERY',
      title: 'A closer look.',
      description:
        'Exteriors, elevations, amenities and the full month-by-month construction record of Infinium Crimson Crest.',

      categories: [
        {
          id: 'exterior',
          label: 'Exterior',
          images: [
            {
              src: '/images/project/crimson/gallery/Exterior/Balcony-View.jpg',
              title: 'Balcony View',
            },
            {
              src: '/images/project/crimson/gallery/Exterior/Balcony-View2.jpg',
              title: 'Balcony View 2',
            },
            {
              src: '/images/project/crimson/gallery/Exterior/Block-Lobby1.jpg',
              title: 'Block Lobby 1',
            },
            {
              src: '/images/project/crimson/gallery/Exterior/Block-Lobby2.jpg',
              title: 'Block Lobby 2',
            },
            {
              src: '/images/project/crimson/gallery/Exterior/Clubhouse-Terrace.jpg',
              title: 'Clubhouse Terrace',
            },
            {
              src: '/images/project/crimson/gallery/Exterior/Vehicle-Free-Podium.jpg',
              title: 'Vehicle Free Podium',
            },
            {
              src: '/images/project/crimson/gallery/Exterior/Vehicle-Free-Podium2.jpg',
              title: 'Vehicle Free Podium 2',
            },
          ],
        },

        {
          id: 'elevation',
          label: 'Elevation',
          images: [
            {
              src: '/images/project/crimson/gallery/Elevation/Aerial-View-Day.jpg',
              title: 'Aerial View Day',
            },
            {
              src: '/images/project/crimson/gallery/Elevation/Aerial-View-Dusk.jpg',
              title: 'Aerial View Dusk',
            },
            {
              src: '/images/project/crimson/gallery/Elevation/Elevation.jpg',
              title: 'Elevation',
            },
            {
              src: '/images/project/crimson/gallery/Elevation/Clubhouse.jpg',
              title: 'Clubhouse',
            },
            {
              src: '/images/project/crimson/gallery/Elevation/Elevation-2.jpg',
              title: 'Elevation 2',
            },
            {
              src: '/images/project/crimson/gallery/Elevation/Entrance.jpg',
              title: 'Entrance',
            },
            {
              src: '/images/project/crimson/gallery/Elevation/Podium-View.jpg',
              title: 'Podium View',
            },
          ],
        },

        {
          id: 'amenities',
          label: 'Amenities',
          images: [
            {
              src: '/images/project/crimson/gallery/Clubhouse.jpg',
              title: 'Clubhouse',
            },
            {
              src: '/images/project/crimson/gallery/Multipurpose-Hall.jpg',
              title: 'Party Hall',
            },
            {
              src: '/images/project/crimson/gallery/Indoor-Games.jpg',
              title: 'Games room',
            },
            {
              src: '/images/project/crimson/gallery/Gym.jpg',
              title: 'Gym',
            },
            {
              src: '/images/project/crimson/gallery/Party-Dining.jpg',
              title: 'Party Dining',
            },
            {
              src: '/images/project/crimson/gallery/Childrens-Play-Area.jpg',
              title: "Children's Play Area",
            },
            {
              src: '/images/project/crimson/gallery/Multipurpose-court.jpg',
              title: 'Turf',
            },
            {
              src: '/images/project/crimson/gallery/Vehicle-Free-Podium.jpg',
              title: 'Vehicle Free Podium',
            },
            {
              src: '/images/project/crimson/gallery/Informal-Seating.jpg',
              title: 'Informal Seating',
            },
            {
              src: '/images/project/crimson/gallery/Party-Lawn.jpg',
              title: 'Party Lawn',
            },
            {
              src: '/images/project/crimson/gallery/Amenities-Top-View.jpg',
              title: 'Amenities Top View',
            },
            {
              src: '/images/project/crimson/gallery/Theatre-Room.jpg',
              title: 'AV Room',
            },
            {
              src: '/images/project/crimson/gallery/Swimming-Pool.jpg',
              title: 'Swimming Pool',
            },
            {
              src: '/images/project/crimson/gallery/Badminton-Court.jpg',
              title: 'Badminton-Court',
            },
            {
              src: '/images/project/crimson/gallery/Dining-Deck.jpg',
              title: 'Dining Deck',
            },
          ],
        },
      ],

      progress: [
        {
          id: 'site',
          label: 'Site Progress',
          images: [
            '/images/project/crimson/gallery/Construction/1.jpg',
            '/images/project/crimson/gallery/Construction/2.jpg',
            '/images/project/crimson/gallery/Construction/3.jpg',
          ],
        },

        {
          id: 'feb-2025',
          label: 'February 2025',
          images: [
            '/images/project/crimson/gallery/Construction/mar_25/1.jpg',
            '/images/project/crimson/gallery/Construction/mar_25/2.jpg',
            '/images/project/crimson/gallery/Construction/mar_25/3.jpg',
            '/images/project/crimson/gallery/Construction/mar_25/4.jpg',
            '/images/project/crimson/gallery/Construction/mar_25/5.jpg',
            '/images/project/crimson/gallery/Construction/mar_25/6.jpg',
            '/images/project/crimson/gallery/Construction/mar_25/7.jpg',
            '/images/project/crimson/gallery/Construction/mar_25/8.jpg',
            '/images/project/crimson/gallery/Construction/mar_25/9.jpg',
          ],
        },

        {
          id: 'mar-2025',
          label: 'March 2025',
          images: [
            '/images/project/crimson/gallery/Construction/mar_25/1.jpg',
            '/images/project/crimson/gallery/Construction/mar_25/2.jpg',
            '/images/project/crimson/gallery/Construction/mar_25/3.jpg',
            '/images/project/crimson/gallery/Construction/mar_25/4.jpg',
            '/images/project/crimson/gallery/Construction/mar_25/5.jpg',
            '/images/project/crimson/gallery/Construction/mar_25/6.jpg',
            '/images/project/crimson/gallery/Construction/mar_25/7.jpg',
            // The original JSX has no image for slide 8.
            '/images/project/crimson/gallery/Construction/mar_25/9.jpg',
          ],
        },

        {
          id: 'apr-2025',
          label: 'April 2025',
          images: [
            '/images/project/crimson/gallery/Construction/apr_25/1.jpg',
            '/images/project/crimson/gallery/Construction/apr_25/2.jpg',
            '/images/project/crimson/gallery/Construction/apr_25/3.jpg',
            '/images/project/crimson/gallery/Construction/apr_25/4.jpg',
            '/images/project/crimson/gallery/Construction/apr_25/5.jpg',
            '/images/project/crimson/gallery/Construction/apr_25/6.jpg',
            '/images/project/crimson/gallery/Construction/apr_25/7.jpg',
            '/images/project/crimson/gallery/Construction/apr_25/8.jpg',
            '/images/project/crimson/gallery/Construction/apr_25/9.jpg',
            '/images/project/crimson/gallery/Construction/apr_25/10.jpg',
          ],
        },

        {
          id: 'may-2025',
          label: 'May 2025',
          images: [
            '/images/project/crimson/gallery/Construction/may/CC_1.jpg',
            '/images/project/crimson/gallery/Construction/may/CC_2.jpg',
            '/images/project/crimson/gallery/Construction/may/CC_3.jpg',
            '/images/project/crimson/gallery/Construction/may/CC_4.jpg',
            '/images/project/crimson/gallery/Construction/may/CC_5.jpg',
            '/images/project/crimson/gallery/Construction/may/CC_6.jpg',
          ],
        },

        {
          id: 'june-2025',
          label: 'June 2025',
          images: [
            '/images/project/crimson/gallery/Construction/june/CC_1.jpg',
            '/images/project/crimson/gallery/Construction/june/CC_2.jpg',
            '/images/project/crimson/gallery/Construction/june/CC_3.jpg',
            '/images/project/crimson/gallery/Construction/june/CC_4.jpg',
            '/images/project/crimson/gallery/Construction/june/CC_5.jpg',
            '/images/project/crimson/gallery/Construction/june/CC_6.jpg',
          ],
        },

        {
          id: 'july-2025',
          label: 'July 2025',
          images: [
            '/images/project/crimson/gallery/Construction/july/CC_1.jpg',
            '/images/project/crimson/gallery/Construction/july/CC_2.jpg',
            '/images/project/crimson/gallery/Construction/july/CC_3.jpg',
            '/images/project/crimson/gallery/Construction/july/CC_4.jpg',
            '/images/project/crimson/gallery/Construction/july/CC_5.jpg',
            '/images/project/crimson/gallery/Construction/july/CC_6.jpg',
          ],
        },

        {
          id: 'august-2025',
          label: 'August 2025',
          images: [
            '/images/project/crimson/gallery/Construction/augest/CC_1.jpg',
            '/images/project/crimson/gallery/Construction/augest/CC_2.jpg',
            '/images/project/crimson/gallery/Construction/augest/CC_3.jpg',
            '/images/project/crimson/gallery/Construction/augest/CC_4.jpg',
          ],
        },

        {
          id: 'september-2025',
          label: 'September 2025',
          images: [
            '/images/project/crimson/gallery/Construction/september/CC_1.jpg',
            '/images/project/crimson/gallery/Construction/september/CC_2.jpg',
            '/images/project/crimson/gallery/Construction/september/CC_3.jpg',
            '/images/project/crimson/gallery/Construction/september/CC_4.jpg',
            '/images/project/crimson/gallery/Construction/september/CC_5.jpg',
            '/images/project/crimson/gallery/Construction/september/CC_6.jpg',
          ],
        },

        {
          id: 'october-2025',
          label: 'October 2025',
          images: [
            '/images/project/crimson/gallery/Construction/oct/CC_1.jpg',
            '/images/project/crimson/gallery/Construction/oct/CC_2.jpg',
            '/images/project/crimson/gallery/Construction/oct/CC_3.jpg',
            '/images/project/crimson/gallery/Construction/oct/CC_4.jpg',
            '/images/project/crimson/gallery/Construction/oct/CC_5.jpg',
            '/images/project/crimson/gallery/Construction/oct/CC_6.jpg',
          ],
        },

        {
          id: 'november-2025',
          label: 'November 2025',
          images: [
            '/images/project/crimson/gallery/Construction/nov25/p1.jpg',
            '/images/project/crimson/gallery/Construction/nov25/p4.jpg',
            '/images/project/crimson/gallery/Construction/nov25/p8.jpg',
          ],
        },

        {
          id: 'december-2025',
          label: 'December 2025',
          images: [
            '/images/project/crimson/gallery/Construction/dec25/p2.jpg',
            '/images/project/crimson/gallery/Construction/dec25/p6.jpg',
            '/images/project/crimson/gallery/Construction/dec25/p8.jpg',
          ],
        },

        {
          id: 'january-2026',
          label: 'January 2026',
          images: [
            '/images/project/crimson/gallery/Construction/jan26/p3.jpg',
            '/images/project/crimson/gallery/Construction/jan26/p5.jpg',
            '/images/project/crimson/gallery/Construction/jan26/p6.jpg',
          ],
        },

        {
          id: 'february-2026',
          label: 'February 2026',
          images: [
            '/images/project/crimson/gallery/Construction/feb26/p2.jpeg',
            '/images/project/crimson/gallery/Construction/feb26/p4.jpeg',
            '/images/project/crimson/gallery/Construction/feb26/p6.jpeg',
          ],
        },

        {
          id: 'march-2026',
          label: 'March 2026',
          images: [
            '/images/project/crimson/gallery/Construction/mar26/p1.jpg',
            '/images/project/crimson/gallery/Construction/mar26/p2.jpg',
            '/images/project/crimson/gallery/Construction/mar26/p3.jpg',
          ],
        },

        {
          id: 'april-2026',
          label: 'April 2026',
          images: [
            '/images/project/crimson/gallery/Construction/apr26/p1.jpg',
            '/images/project/crimson/gallery/Construction/apr26/p4.jpg',
            '/images/project/crimson/gallery/Construction/apr26/p6.jpg',
          ],
        },

        {
          id: 'may-2026',
          label: 'May 2026',
          images: [
            '/images/project/crimson/gallery/Construction/may26/p2.jpg',
            '/images/project/crimson/gallery/Construction/may26/p3.jpg',
            '/images/project/crimson/gallery/Construction/may26/p4.jpg',
          ],
        },

        {
          id: 'june-2026',
          label: 'June 2026',
          images: [
            '/images/project/crimson/gallery/Construction/jun26/p1.jpg',
            '/images/project/crimson/gallery/Construction/jun26/p3.jpg',
            '/images/project/crimson/gallery/Construction/jun26/p5.jpg',
          ],
        },

        {
          id: 'july-2026',
          label: 'July 2026',
          images: [
            '/images/project/crimson/gallery/Construction/jul26/P1.jpeg',
            '/images/project/crimson/gallery/Construction/jul26/P3.jpeg',
            '/images/project/crimson/gallery/Construction/jul26/P4.jpeg',
          ],
        },

        {
          id: 'august-2026',
          label: 'August 2026',
          images: [
            '/images/project/crimson/gallery/Construction/aug26/P1.jpeg',
            '/images/project/crimson/gallery/Construction/aug26/P2.jpeg',
            '/images/project/crimson/gallery/Construction/aug26/P3.jpeg',
          ],
        },

        {
          id: 'september-2026',
          label: 'September 2026',
          images: [
            '/images/project/crimson/gallery/Construction/sep26/P1.jpeg',
            '/images/project/crimson/gallery/Construction/sep26/P3.jpg',
            '/images/project/crimson/gallery/Construction/sep26/P5.jpg',
          ],
        },
      ],
    },
  },

  {
    slug: 'infinium-sky-9-luxury-2-3bhk-apartments-coimbatore',
    seo: {
      title: '2 & 3 BHK Apartments in Goldwins | Infinium Sky 9',
      description:
        'Infinium Sky 9: 216 apartments off Avinashi Road, Goldwins, with 35 amenities and a 10,000 sq.ft clubhouse. Sold out; see our current projects.',
      keywords: [
        'apartments in Goldwins',
        '2 BHK flats in Goldwins',
        '3 BHK flats in Goldwins',
        'apartments off Avinashi Road',
        'completed apartments in Coimbatore',
        'Infinium Sky 9',
      ],
      url: 'https://infiniumrealty.com/projects/infinium-sky-9-luxury-2-3bhk-apartments-coimbatore',
      siteName: 'Infinium Realty',
      locale: 'en_IN',
      image: {
        url: 'https://infiniumrealty.com/images/project/sky-9.webp',
        alt: 'Infinium Sky 9 apartments in Goldwins',
      },
      twitterHandle: '@infinium_realty',
    },
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebPage',
          url: 'https://infiniumrealty.com/projects/infinium-sky-9-luxury-2-3bhk-apartments-coimbatore',
          name: '2 & 3 BHK Apartments in Goldwins | Infinium Sky 9',
          description:
            'Infinium Sky 9: 216 apartments off Avinashi Road, Goldwins, with 35 amenities and a 10,000 sq.ft clubhouse. Sold out; see our current projects.',
          primaryImageOfPage: 'https://infiniumrealty.com/images/project/sky-9.webp',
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
              name: 'Projects',
              item: 'https://infiniumrealty.com/projects',
            },
            {
              '@type': 'ListItem',
              position: 3,
              name: 'Infinium Sky 9',
              item: 'https://infiniumrealty.com/projects/infinium-sky-9-luxury-2-3bhk-apartments-coimbatore',
            },
          ],
        },
        {
          '@type': 'ApartmentComplex',
          name: 'Infinium Sky 9',
          url: 'https://infiniumrealty.com/projects/infinium-sky-9-luxury-2-3bhk-apartments-coimbatore',
          image: 'https://infiniumrealty.com/images/project/sky-9.webp',
          description:
            'Infinium Sky 9: 216 apartments off Avinashi Road, Goldwins, with 35 amenities and a 10,000 sq.ft clubhouse. Sold out; see our current projects.',
          address: {
            '@type': 'PostalAddress',
            streetAddress: 'Goldwins',
            addressLocality: 'Coimbatore',
            addressRegion: 'Tamil Nadu',
            addressCountry: 'IN',
          },
        },
      ],
    },
    hero: {
      bannerImage: '/images/project/sky9/hero/hero.webp',
      desktopBannerImage: '/images/project/sky9/hero/hero.webp',
      mobileBannerImage: '/images/project/sky9/hero/hero-mobile.png',
      eyebrow: 'INFINIUM SKY 9 / COMPLETED',
      title: 'Your every\nwish, granted.',
      location: 'GOLDWINS · AVINASHI ROAD',
      // visualLabel: 'OFFICIAL PROJECT VISUAL',
      bhkText: '2 & 3 BHK apartments · Sold out',
      logo: '/logo/sky9.png',
      reraNumber: 'TN/11/Building/0515/2024',
      brochureUrl: '/brochure/sky9.pdf',
      modelHouseVideoUrl: 'https://www.youtube.com/watch?v=VI0f2fNY2Ug',
      topReasonsVideoUrl: 'https://www.youtube.com/watch?v=I_KSJn4h_yg',
      walkthroughVideoUrl: 'https://www.youtube.com/watch?v=wYwBb8rxVRA',
    },

    overview: {
      logoSrc: '/logo/sky9.png',
      eyebrow: 'THE RESIDENCES / SKY 9',
      title: 'Celebrate life’s\nmoments in the clouds.',
      description:
        'A high-rise community on Veeriyampalayam Road, two minutes off Avinashi Road. Basement + Stilt + 9 floors of efficiently planned apartments, with 70% open space and a 10,000 sq.ft. clubhouse. Thank you for the overwhelming response.',
      stats: [
        { value: '2.16', label: 'ACRES' },
        { value: '216', label: 'APARTMENTS' },
        { value: '35', label: 'AMENITIES' },
        { value: '70%', label: 'OPEN SPACE' },
      ],
      reraNumber: 'RERA: TN/11/Building/0515/2024',
    },

    configurations: {
      eyebrow: 'THE HOMES',
      title: 'Efficiently planned.',
      image: '/images/project/sky9/configuration/building.webp',
      sketch: '/images/project/sky9/configuration/building-lines.svg',
      imageAlt: 'Infinium Sky 9 apartments',
      configurations: [
        { type: '2 BHK · Apartment', area: '827 to 1,105 sq.ft.', soldOut: true },
        { type: '3 BHK · Apartment', area: '1,375 sq.ft.', soldOut: true },
      ],
      brochureLabel: 'DOWNLOAD PROJECT BROCHURE ↗',
      brochureUrl: '/brochure/sky9.pdf',
    },

    specifications: {
      eyebrow: 'SPECIFICATIONS',
      title: 'Efficiently planned,\nwell specified.',
      groups: [
        {
          label: 'Apartments',
          categories: [
            {
              title: 'Structure',
              rows: [
                r('Floors', 'Basement + Stilt + 9 floors'),
                r(
                  'Structure System',
                  'RCC Framed Structure with isolated footing - Earthquake resistant (Seismic compliant - Zone 3)',
                ),
                r('Masonry', '200mm external walls & 100mm internal walls'),
                r('Floor to Floor Height', '2950 mm (incl. slab)'),
                r('ATT', 'Anti-termite treatment will be provided'),
              ],
            },
            {
              title: 'Floor Finishes',
              rows: [
                r('Living & Dining, Bedrooms & Kitchen', '600 x 600 mm premium vitrified tiles'),
                r('Toilets, Balcony & Utility', 'Anti-skid ceramic tile'),
                r('Common Areas', 'Anti-skid ceramic tile'),
                r('Staircase', 'Granite flooring with MS handrails'),
                r('Terrace', 'Weather resistant pressed clay tile'),
              ],
            },
            {
              title: 'Wall & Ceiling Finishes',
              rows: [
                r(
                  'Living, Dining, Bedrooms',
                  '2 coats of putty, 1 coat of primer & 2 coats of premium emulsion paint',
                ),
                r('Exterior Walls', "As per architect's design intent"),
              ],
            },
            {
              title: 'Kitchen / Utility',
              rows: [
                r(
                  'Counter Top',
                  'Polished granite slab of 600 mm width at 860 mm height from the finished floor level',
                ),
                r('Wall Dado', 'Wall tiles for 600 mm height from counter top'),
                r(
                  'Electrical Provision',
                  'One point each for mixer / grinder, refrigerator, oven and washing machine',
                ),
                r(
                  'Plumbing Provision',
                  'One point each for sink faucet, water purifier and washing machine',
                ),
                r('Others', [
                  'Provision for chimney',
                  'Provision for water purifier',
                  'Leading good quality brand SS sink with drain board and sink faucet',
                ]),
              ],
            },
            {
              title: 'Bathroom',
              rows: [
                r(
                  'Sanitary Fixtures & CP Fittings',
                  'Top brands Jaquar / American Standard / equivalent',
                ),
                r('Inner Pipe Lines', [
                  'Concealed CPVC pipe lines',
                  'UPVC for other plumbing lines',
                  'PVC line for underground drainage',
                ]),
                r('Wall Dado', "Wall tiles up to 7' height from finished floor level"),
                r(
                  'Others',
                  'Provision for exhaust will be provided in all bathrooms, electrical provision for shaver/ hair dryer, geyser and exhaust fan',
                ),
              ],
            },
            {
              title: 'Doors',
              rows: [
                r(
                  'Main Door',
                  "Seasoned wood frame with designer shutter of 7' height with stylish inlay and digital door lock with smart access features",
                ),
                r(
                  'Bedroom Doors',
                  "Seasoned wood frame with designer shutter / FRP door of 7' height with leading good quality locks, handles & door stopper",
                ),
                r('Bathroom Doors', 'Waterproof Doors'),
              ],
            },
            {
              title: 'Windows & French Doors',
              rows: [
                r('Windows', 'UPVC / Aluminium windows'),
                r('French Doors', 'UPVC / Aluminium frame & shutters'),
                r('Ventilators', 'UPVC / Aluminium frames'),
              ],
            },
            {
              title: 'Electrical Fixtures & Fittings',
              rows: [
                r('Power Supply', '3 Phase power supply will be provided'),
                r('Safety Devices', 'MCB, ELCB & DB of leading brands'),
                r(
                  'Cables / Wires',
                  'Fire Retardant Low Smoke (FRLS) copper wires of leading brands (Finolex / Havells / equivalent)',
                ),
                r('Switches & Sockets', 'Leading brands (Honeywell / Schneider / equivalent)'),
                r(
                  'Air Conditioner Points',
                  'Split AC points will be provided for master bedroom and living only (electrical & core-cutting only)',
                ),
                r(
                  'DTH / TV Points',
                  'DTH point will be given in living / dining and Master bedroom',
                ),
                r('Power Backup', 'Power backup for all homes (500 W)'),
              ],
            },
            {
              title: 'Additional Features',
              rows: [
                r('Intercom Point', 'Provision will be given in living room'),
                r('Internet / FTTH Provision', 'Provision will be given in Living Room'),
                r('Drinking Water', 'Centralised UG Sump with Water Treatment Plant'),
                r('Sewage Treatment', 'Centralized STP'),
                r('Rainwater', 'Rainwater Harvesting planned'),
                r('Safety', '24×7 Surveillance with CCTV across all common areas'),
                r(
                  'Security',
                  'Security Booth at the entrance / entry & exit controlled using mobile app',
                ),
                r(
                  'Compound Wall',
                  'All around site periphery fenced with compound wall with entry / exit gates',
                ),
                r('Landscape', "External landscape as per Architect's design intent"),
                r(
                  'Common Area Power Backup',
                  '100% power back-up for all common areas, service & amenities',
                ),
                r('Lifts', 'Automatic lifts with safety features from top brand'),
              ],
            },
          ],
        },
      ],
    },

    amenities: {
      eyebrow: 'LIFESTYLE & AMENITIES',
      title: 'Sky-high celebrations.',
      headline: '35 Amenities',
      slides: [
        { name: 'Gym', image: '/images/project/sky9/Amenities/Gym.jpg' },
        {
          name: 'Indoor Games Room',
          image: '/images/project/sky9/Amenities/Indoor-Games-Room.jpg',
        },
        {
          name: 'Indoor Kids Play Area',
          image: '/images/project/sky9/Amenities/Indoor-Kids-Play-area.jpg',
        },
        { name: 'Mini Theatre', image: '/images/project/sky9/Amenities/Mini-Theatre.jpg' },
        { name: 'Party Hall', image: '/images/project/sky9/Amenities/Multipurpose-Hall.jpg' },
        { name: 'Outdoor Gym', image: '/images/project/sky9/Amenities/Outdoor-Gym.jpg' },
        {
          name: 'Outdoor Kids Play Area',
          image: '/images/project/sky9/Amenities/Outdoor Kids Play area.jpg',
        },
        { name: 'Swimming Pool', image: '/images/project/sky9/Amenities/Swimming-Pool.jpg' },
        { name: 'Turf', image: '/images/project/sky9/Amenities/Turf.jpg' },
        { name: 'Yoga Room', image: '/images/project/sky9/Amenities/Yoga.jpg' },
      ],
      groups: [
        {
          title: 'Indoor',
          items: [
            'Indoor Gym',
            'Indoor Games Room',
            'Indoor Kids Play Area',
            'Mini Theatre',
            'Party Hall',
            'Yoga Room',
            'Aerobics Room',
            'Business Centre',
            'Grocery Store',
            'Ironing Space',
          ],
        },
        {
          title: 'Outdoor',
          items: [
            'Swimming Pool',
            'Kids’ Pool',
            'School Bus Bay',
            'Walking & Jogging Track',
            'Turf (Football / Cricket)',
            'Badminton Court',
            'Elders Plaza',
            'Rock Climbing Wall',
            "Outdoor Children's Play Area",
            'Trampoline',
            'Entry Plaza with Seater',
            'Water Feature Wall',
            'Outdoor Gym',
          ],
        },
        {
          title: 'Services & Security',
          items: [
            'Restroom for Househelp and Drivers',
            'Rainwater Harvesting',
            'Sewage Treatment Plant',
            'Water Softening Plant',
            'CCTV Surveillance',
            '24×7 Security',
            'Intercom',
            'Outdoor Landscape',
            'Well-defined Driveway',
            'App-based Entry/Exit Controls',
            'Featured Lighting for Elevation',
            'Power Backup for all Homes',
          ],
        },
      ],
    },

    location: {
      eyebrow: 'THE NEIGHBOURHOOD',
      title: 'Goldwins, two minutes\noff Avinashi Road',
      description:
        'Within five minutes of KMCH and Broadway Cinemas, ten minutes from the airport and Tidel Park, with quick access to the Salem-Kochi Highway.',
      locationLabel: 'COIMBATORE, TAMIL NADU',
      locationHref: 'https://www.google.com/maps/search/?api=1&query=Infinium+Sky+9+Coimbatore',
      // Source: infiniumrealty.com/images/projects/sky-9/location-map.jpg
      mapImage: '/images/project/sky9/location/map.jpg',
      mapImageAlt: 'Location map of Infinium Sky 9, Goldwins, Coimbatore',
      mapEmbedUrl:
        'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d978.3237124292845!2d77.046514!3d11.050663!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba8571c21462815%3A0x7f2af0386b1de04f!2sInfinium%20Sky%209!5e0!3m2!1sen!2sin!4v1730957435713!5m2!1sen!2sin',
      quickFacts: [
        { value: '2 min', label: 'OFF AVINASHI ROAD' },
        { value: '5 min', label: 'KMCH, BROADWAY CINEMAS & SALEM-KOCHI HIGHWAY' },
        { value: '10 min', label: 'COIMBATORE INTERNATIONAL AIRPORT & TIDEL PARK' },
      ],
      advantages: [
        {
          title: 'Connectivity',
          items: [
            { text: 'Avinashi Road', distance: '2 min' },
            { text: 'KMCH & Broadway Cinemas', distance: '5 min' },
            { text: 'Salem-Kochi Highway', distance: '5 min' },
            { text: 'Coimbatore International Airport', distance: '10 min' },
            { text: 'TIDEL Park', distance: '10 min' },
          ],
        },
        {
          title: 'Schools & Colleges',
          note: '5–10 min drive',
          items: [
            { text: 'Suguna Pips' },
            { text: 'Chandrakanthi Public School' },
            { text: 'RAK’s Pallikkodam' },
            { text: 'Rathinam International Public School' },
            { text: 'PSG College of Arts & Science' },
            { text: 'Coimbatore Institute of Technology' },
            { text: 'GRD School of Commerce' },
            { text: 'Coimbatore Medical College' },
          ],
        },
        {
          title: 'Hospitals',
          note: '5–10 min drive',
          items: [
            { text: 'KMCH' },
            { text: 'Aravind Eye Hospital' },
            { text: 'PSG Hospitals' },
            { text: 'Royal Care' },
          ],
        },
        {
          title: 'Shopping & Entertainment',
          note: '5–10 min drive',
          items: [{ text: 'Broadway Cinemas' }, { text: 'Fun Republic Mall' }],
        },
      ],
    },

    floorPlans: {
      eyebrow: 'FLOOR PLANS',
      title: 'Efficiently planned,\nevery type.',
      description: 'The typical floor and every 2 BHK and 3 BHK layout, with its facing.',
      groups: [
        {
          id: 'typical',
          label: 'Typical Floor',
          plans: [
            {
              title: 'Typical Floor Plan',
              image: '/images/project/sky9/floor-plan/Typical-Floor-Plans.jpg',
            },
          ],
        },
        {
          id: '2bhk',
          label: '2 BHK',
          plans: [
            {
              title: 'Type 8',
              bhk: '2 BHK',
              facing: 'North',
              image: '/images/project/sky9/floor-plan/Type 8 - 2 BHK North Facing.jpg',
            },
            {
              title: 'Type 2',
              bhk: '2 BHK',
              facing: 'East',
              image: '/images/project/sky9/floor-plan/Type 2 - 2 BHK East Facing.jpg',
            },
            {
              title: 'Type 3',
              bhk: '2 BHK',
              facing: 'East',
              image: '/images/project/sky9/floor-plan/Type 3 - 2 BHK East Facing.jpg',
            },
            {
              title: 'Type 4',
              bhk: '2 BHK',
              facing: 'South',
              image: '/images/project/sky9/floor-plan/Type 4 - 2 BHK South Facing.jpg',
            },
            {
              title: 'Type 5',
              bhk: '2 BHK',
              facing: 'North',
              image: '/images/project/sky9/floor-plan/Type 5 - 2 BHK North Facing.jpg',
            },
            {
              title: 'Type 6',
              bhk: '2 BHK',
              facing: 'North',
              image: '/images/project/sky9/floor-plan/Type 6 - 2 BHK North Facing.jpg',
            },
            {
              title: 'Type 7',
              bhk: '2 BHK',
              facing: 'East',
              image: '/images/project/sky9/floor-plan/Type 7 - 2 BHK East Facing.jpg',
            },
            {
              title: 'Type 9',
              bhk: '2 BHK',
              facing: 'West',
              image: '/images/project/sky9/floor-plan/Type 9 - 2 BHK West Facing.jpg',
            },
          ],
        },
        {
          id: '3bhk',
          label: '3 BHK',
          plans: [
            {
              title: 'Type 1',
              bhk: '3 BHK',
              facing: 'East',
              image: '/images/project/sky9/floor-plan/Type 1 - 3 BHK East Facing.jpg',
            },
          ],
        },
      ],
    },

    gallery: {
      eyebrow: 'GALLERY',
      title: 'A closer look.',
      description:
        'Exteriors, elevations, amenities and the full month-by-month construction record of Infinium Sky 9.',

      categories: [
        {
          id: 'exterior',
          label: 'Exterior',
          images: [
            {
              src: '/images/project/sky9/gallery/Exterior/Drive-way.jpg',
              title: 'Drive way',
            },
            {
              src: '/images/project/sky9/gallery/Exterior/Drop-off-Zone.jpg',
              title: 'Drop off Zone',
            },
            {
              src: '/images/project/sky9/gallery/Exterior/Elder-Plaza.jpg',
              title: 'Elder Plaza',
            },
            {
              src: '/images/project/sky9/gallery/Exterior/Water feature wall.jpg',
              title: 'Water feature wall',
            },
          ],
        },

        {
          id: 'elevation',
          label: 'Elevation',
          images: [
            {
              src: '/images/project/sky9/gallery/Elevation/Aerial-View-Day.jpg',
              title: 'Aerial View Day',
            },
            {
              src: '/images/project/sky9/gallery/Elevation/Dusk-View.jpg',
              title: 'Dusk View',
            },
            {
              src: '/images/project/sky9/gallery/Elevation/Elevation-View.jpg',
              title: 'Elevation View',
            },
            {
              src: '/images/project/sky9/gallery/Elevation/Aerial-View-Night.jpg',
              title: 'Aerial View Night',
            },
            {
              src: '/images/project/sky9/gallery/Elevation/Elevation-Side-View.jpg',
              title: 'Elevation Side View',
            },
            {
              src: '/images/project/sky9/gallery/Elevation/Main-Entrance.jpg',
              title: 'Entrance',
            },
            {
              src: '/images/project/sky9/gallery/Elevation/Street-View.jpg',
              title: 'Street View',
            },
            {
              src: '/images/project/sky9/gallery/Elevation/Water-Feature-Entry.jpg',
              title: 'Water Feature Entry',
            },
          ],
        },

        {
          id: 'amenities',
          label: 'Amenities',
          images: [
            {
              src: '/images/project/sky9/gallery/Amenities/Gym.jpg',
              title: 'Gym',
            },
            {
              src: '/images/project/sky9/gallery/Amenities/Indoor-Games-Room.jpg',
              title: 'Indoor Games Room',
            },
            {
              src: '/images/project/sky9/gallery/Amenities/Indoor-Kids-Play-area.jpg',
              title: 'Indoor Kids Play Area',
            },
            {
              src: '/images/project/sky9/gallery/Amenities/Mini-Theatre.jpg',
              title: 'Mini Theatre',
            },
            {
              src: '/images/project/sky9/gallery/Amenities/Multipurpose-Hall.jpg',
              title: 'Party Hall',
            },
            {
              src: '/images/project/sky9/gallery/Amenities/Outdoor-Gym.jpg',
              title: 'Outdoor Gym',
            },
            {
              src: '/images/project/sky9/gallery/Amenities/Outdoor Kids Play area.jpg',
              title: 'Outdoor Kids Play Area',
            },
            {
              src: '/images/project/sky9/gallery/Amenities/Swimming-Pool.jpg',
              title: 'Swimming pool',
            },
            {
              src: '/images/project/sky9/gallery/Amenities/Turf.jpg',
              title: 'Turf',
            },
            {
              src: '/images/project/sky9/gallery/Amenities/Yoga.jpg',
              title: 'Yoga Room',
            },
          ],
        },
      ],

      progress: [
        {
          id: 'jan-2025',
          label: 'January 2025',
          images: [
            '/images/project/sky9/gallery/Construction/1.jpg',
            '/images/project/sky9/gallery/Construction/2.jpg',
            '/images/project/sky9/gallery/Construction/3.jpg',
          ],
        },

        {
          id: 'feb-2025',
          label: 'February 2025',
          images: [
            '/images/project/sky9/gallery/Construction/feb_25/3.jpg',
            '/images/project/sky9/gallery/Construction/feb_25/4.jpg',
            '/images/project/sky9/gallery/Construction/feb_25/5.jpg',
            '/images/project/sky9/gallery/Construction/feb_25/6.jpg',
            '/images/project/sky9/gallery/Construction/feb_25/10.jpg',
          ],
        },

        {
          id: 'mar-2025',
          label: 'March 2025',
          images: [
            '/images/project/sky9/gallery/Construction/mar_25/1.jpg',
            '/images/project/sky9/gallery/Construction/mar_25/2.jpg',
            '/images/project/sky9/gallery/Construction/mar_25/3.jpg',
            '/images/project/sky9/gallery/Construction/mar_25/4.jpg',
            '/images/project/sky9/gallery/Construction/mar_25/6.jpg',
            '/images/project/sky9/gallery/Construction/mar_25/8.jpg',
            '/images/project/sky9/gallery/Construction/mar_25/9.jpg',
            '/images/project/sky9/gallery/Construction/mar_25/10.jpg',
          ],
        },

        {
          id: 'apr-2025',
          label: 'April 2025',
          images: [
            '/images/project/sky9/gallery/Construction/apr_25/1.jpg',
            '/images/project/sky9/gallery/Construction/apr_25/2.jpg',
            '/images/project/sky9/gallery/Construction/apr_25/3.jpg',
            '/images/project/sky9/gallery/Construction/apr_25/4.jpg',
            '/images/project/sky9/gallery/Construction/apr_25/5.jpg',
            '/images/project/sky9/gallery/Construction/apr_25/6.jpg',
            '/images/project/sky9/gallery/Construction/apr_25/7.jpg',
            '/images/project/sky9/gallery/Construction/apr_25/8.jpg',
            '/images/project/sky9/gallery/Construction/apr_25/9.jpg',
            '/images/project/sky9/gallery/Construction/apr_25/10.jpg',
          ],
        },

        {
          id: 'may-2025',
          label: 'May 2025',
          images: [
            '/images/project/sky9/gallery/Construction/may/Sky 9_1.jpg',
            '/images/project/sky9/gallery/Construction/may/Sky 9_2.jpg',
            '/images/project/sky9/gallery/Construction/may/Sky 9_3.jpg',
            '/images/project/sky9/gallery/Construction/may/Sky 9_4.jpg',
            '/images/project/sky9/gallery/Construction/may/Sky 9_5.jpg',
            '/images/project/sky9/gallery/Construction/may/Sky 9_6.jpg',
          ],
        },

        {
          id: 'jun-2025',
          label: 'June 2025',
          images: [
            '/images/project/sky9/gallery/Construction/june/S9_1.jpg',
            '/images/project/sky9/gallery/Construction/june/S9_2.jpg',
            '/images/project/sky9/gallery/Construction/june/S9_3.jpg',
            '/images/project/sky9/gallery/Construction/june/S9_4.jpg',
            '/images/project/sky9/gallery/Construction/june/S9_5.jpg',
            '/images/project/sky9/gallery/Construction/june/S9_6.jpg',
          ],
        },

        {
          id: 'jul-2025',
          label: 'July 2025',
          images: [
            '/images/project/sky9/gallery/Construction/july/S9_1.jpg',
            '/images/project/sky9/gallery/Construction/july/S9_2.jpg',
            '/images/project/sky9/gallery/Construction/july/S9_3.jpg',
            '/images/project/sky9/gallery/Construction/july/S9_4.jpg',
            '/images/project/sky9/gallery/Construction/july/S9_5.jpg',
            '/images/project/sky9/gallery/Construction/july/S9_6.jpg',
          ],
        },

        {
          id: 'aug-2025',
          label: 'August 2025',
          images: [
            '/images/project/sky9/gallery/Construction/augest/S9_1.jpg',
            '/images/project/sky9/gallery/Construction/augest/S9_2.jpg',
            '/images/project/sky9/gallery/Construction/augest/S9_3.jpg',
            '/images/project/sky9/gallery/Construction/augest/S9_4.jpg',
            '/images/project/sky9/gallery/Construction/augest/S9_5.jpg',
            '/images/project/sky9/gallery/Construction/augest/S9_6.jpg',
          ],
        },

        {
          id: 'sep-2025',
          label: 'September 2025',
          images: [
            '/images/project/sky9/gallery/Construction/sep/S9_1.jpg',
            '/images/project/sky9/gallery/Construction/sep/S9_2.jpg',
            '/images/project/sky9/gallery/Construction/sep/S9_3.jpg',
            '/images/project/sky9/gallery/Construction/sep/S9_4.jpg',
            '/images/project/sky9/gallery/Construction/sep/S9_5.jpg',
            '/images/project/sky9/gallery/Construction/sep/S9_6.jpg',
            '/images/project/sky9/gallery/Construction/sep/S9_7.jpg',
          ],
        },

        {
          id: 'oct-2025',
          label: 'October 2025',
          images: [
            '/images/project/sky9/gallery/Construction/oct/S9_1.jpg',
            '/images/project/sky9/gallery/Construction/oct/S9_2.jpg',
            '/images/project/sky9/gallery/Construction/oct/S9_3.jpg',
            '/images/project/sky9/gallery/Construction/oct/S9_4.jpg',
            '/images/project/sky9/gallery/Construction/oct/S9_5.jpg',
            '/images/project/sky9/gallery/Construction/oct/S9_6.jpg',
            '/images/project/sky9/gallery/Construction/sep/S9_7.jpg',
          ],
        },

        {
          id: 'nov-2025',
          label: 'November 2025',
          images: [
            '/images/project/sky9/gallery/Construction/nov25/p2.jpg',
            '/images/project/sky9/gallery/Construction/nov25/p4.jpg',
            '/images/project/sky9/gallery/Construction/nov25/p6.jpg',
          ],
        },

        {
          id: 'dec-2025',
          label: 'December 2025',
          images: [
            '/images/project/sky9/gallery/Construction/dec25/p2.jpg',
            '/images/project/sky9/gallery/Construction/dec25/p3.jpg',
            '/images/project/sky9/gallery/Construction/dec25/p5.jpg',
          ],
        },

        {
          id: 'jan-2026',
          label: 'January 2026',
          images: [
            '/images/project/sky9/gallery/Construction/jan26/p4.jpg',
            '/images/project/sky9/gallery/Construction/jan26/p8.jpg',
            '/images/project/sky9/gallery/Construction/jan26/p10.jpg',
          ],
        },

        {
          id: 'feb-2026',
          label: 'February 2026',
          images: [
            '/images/project/sky9/gallery/Construction/feb26/p1.jpeg',
            '/images/project/sky9/gallery/Construction/feb26/p2.jpeg',
            '/images/project/sky9/gallery/Construction/feb26/p4.jpeg',
          ],
        },

        {
          id: 'mar-2026',
          label: 'March 2026',
          images: [
            '/images/project/sky9/gallery/Construction/march26/p2.jpg',
            '/images/project/sky9/gallery/Construction/march26/p3.jpg',
            '/images/project/sky9/gallery/Construction/march26/p6.jpg',
          ],
        },

        {
          id: 'apr-2026',
          label: 'April 2026',
          images: [
            '/images/project/sky9/gallery/Construction/april26/p2.jpg',
            '/images/project/sky9/gallery/Construction/april26/p3.jpg',
            '/images/project/sky9/gallery/Construction/april26/p6.jpg',
          ],
        },

        {
          id: 'may-2026',
          label: 'May 2026',
          images: [
            '/images/project/sky9/gallery/Construction/may26/p1.jpg',
            '/images/project/sky9/gallery/Construction/may26/p2.jpg',
            '/images/project/sky9/gallery/Construction/may26/p3.jpg',
          ],
        },

        {
          id: 'jun-2026',
          label: 'June 2026',
          images: [
            '/images/project/sky9/gallery/Construction/june26/p2.jpg',
            '/images/project/sky9/gallery/Construction/june26/p3.jpg',
            '/images/project/sky9/gallery/Construction/june26/p6.jpg',
          ],
        },

        {
          id: 'jul-2026',
          label: 'July 2026',
          images: [
            '/images/project/sky9/gallery/Construction/jul26/p1.jpeg',
            '/images/project/sky9/gallery/Construction/jul26/p4.jpeg',
            '/images/project/sky9/gallery/Construction/jul26/p5.jpeg',
          ],
        },

        {
          id: 'aug-2026',
          label: 'August 2026',
          images: [
            '/images/project/sky9/gallery/Construction/aug26/P2.jpeg',
            '/images/project/sky9/gallery/Construction/aug26/P4.jpeg',
            '/images/project/sky9/gallery/Construction/aug26/P6.jpeg',
          ],
        },

        {
          id: 'sep-2026',
          label: 'September 2026',
          images: [
            '/images/project/sky9/gallery/Construction/sep26/P1.jpg',
            '/images/project/sky9/gallery/Construction/sep26/P5.jpg',
            '/images/project/sky9/gallery/Construction/sep26/P8.jpg',
          ],
        },
      ],
    },
  },
];

export const contact: ContactData = {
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
};

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}
export function getProjectSeo(project: Project) {
  return project.seo;
}
