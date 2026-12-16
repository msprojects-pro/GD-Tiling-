import heroLuxuryBathroom from '../assets/images/hero_luxury_bathroom_1797448768935.jpg';
import aboutTilingCraftsmanship from '../assets/images/about_tiling_craftsmanship_1797448770731.jpg';
import servicePorcelainFlooring from '../assets/images/service_porcelain_flooring_1797448769711.jpg';
import galleryMarbleWetroom from '../assets/images/gallery_marble_wetroom_1797448771444.jpg';
import galleryHerringboneKitchen from '../assets/images/gallery_herringbone_kitchen_1797448771437.jpg';
import galleryGeometricHallway from '../assets/images/gallery_geometric_hallway_1797448773184.jpg';

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  category: 'Wall Tiling' | 'Floor Tiling' | 'Specialist';
  summary: string;
  details: string[];
  image?: string;
  imageAlt?: string;
  featured: boolean;
}

export type GalleryCategory = 'All Projects' | 'Bathrooms' | 'Flooring' | 'Kitchens & Walls';

export interface GalleryProject {
  id: string;
  title: string;
  location: string;
  category: Exclude<GalleryCategory, 'All Projects'>;
  tileSpec: string;
  description: string;
  image: string;
  imageAlt: string;
}

export const BUSINESS_INFO = {
  name: 'G.D Tiling',
  owner: 'Gerwyn Davies',
  experienceYears: 20,
  phoneDisplay: '+44 7916 146781',
  phoneHref: 'tel:+447916146781',
  whatsappHref:
    'https://wa.me/447916146781?text=Hello%20Gerwyn%2C%20I%20would%20like%20to%20request%20a%20free%20tiling%20quote.',
  email: 'dgerwyn@aol.com',
  emailHref: 'mailto:dgerwyn@aol.com',
  regionSummary: 'South Wales, including Pontypridd & Rhondda Cynon Taf (RCT)',
  serviceAreas: [
    'Pontypridd',
    'Treforest',
    'Llantrisant',
    'Talbot Green',
    'Aberdare',
    'Mountain Ash',
    'Tonypandy',
    'Porth',
    'Caerphilly',
    'Cardiff',
    'Merthyr Tydfil',
    'Bridgend',
  ],
};

export const HERO_IMAGE = {
  src: heroLuxuryBathroom,
  alt: 'Luxury modern bathroom in South Wales finished with large-format dark charcoal slate-effect porcelain wall and floor tiles and brushed brass fixtures',
};

export const ABOUT_IMAGE = {
  src: aboutTilingCraftsmanship,
  alt: 'Precision wall and floor tiling installation showing laser-aligned rectified porcelain tiles and levelling clips',
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'bathroom-wall-tiling',
    number: '01.',
    title: 'Bathrooms, Wet Rooms & Wall Tiling',
    category: 'Wall Tiling',
    summary:
      'Complete wall and floor transformations built to last, combining full waterproof tanking systems with razor-sharp mitred edges and recessed niches.',
    details: [
      'Full bathroom & en-suite installations',
      'Walk-in wet room tanking & drainage falls',
      'Recessed shower niches & boxed-in pipework',
      'Ceramic, porcelain & marble-effect wall tiles',
    ],
    image: galleryMarbleWetroom,
    imageAlt: 'Book-matched marble porcelain wet room with brushed brass fixtures and linear floor drain',
    featured: true,
  },
  {
    id: 'porcelain-floor-tiling',
    number: '02.',
    title: 'Large-Format Floor Tiling & Stone',
    category: 'Floor Tiling',
    summary:
      'Precision-levelled floor installations across kitchens, open-plan living areas, and conservatories, engineered for flat lippage-free finishes.',
    details: [
      'Large-format rectified porcelain slabs',
      'Underfloor heating decoupling & levelling',
      'Natural stone, travertine & limestone sealing',
      'Hallway, kitchen-diner & conservatory floors',
    ],
    image: servicePorcelainFlooring,
    imageAlt: 'Spacious modern kitchen and dining room with seamless warm ivory porcelain floor tiles',
    featured: true,
  },
  {
    id: 'kitchen-splashbacks',
    number: '03.',
    title: 'Kitchen Splashbacks & Feature Walls',
    category: 'Wall Tiling',
    summary:
      'Crisp herringbone, metro, and mosaic layouts tailored around cabinetry, sockets, and worktops with neat silicone and grout finishing.',
    details: [
      'Herringbone, brick-bond & vertical stacks',
      'Glazed ceramic, glass & mosaic splashbacks',
      'Precision socket & worktop junction cuts',
    ],
    featured: false,
  },
  {
    id: 'victorian-geometric',
    number: '04.',
    title: 'Victorian Geometric & Period Hallways',
    category: 'Floor Tiling',
    summary:
      'Traditional geometric floor designs and framed borders laid with symmetrical centring for period homes and character entrances across RCT.',
    details: [
      'Classic chequerboard & star-pattern layouts',
      'Custom mitred border framing',
      'Subfloor preparation & latex screeding',
    ],
    featured: false,
  },
  {
    id: 'substrate-repairs-outdoor',
    number: '05.',
    title: 'Preparation, Re-Grouting & Outdoor Patios',
    category: 'Specialist',
    summary:
      'Thorough surface preparation is the foundation of every lasting tile job, alongside weather-resistant external porcelain steps and patios.',
    details: [
      'Tile backer boarding & anti-fracture membranes',
      '20mm frost-proof outdoor porcelain patios',
      'Commercial reception & retail floor tiling',
    ],
    featured: false,
  },
];

export const GALLERY_PROJECTS: GalleryProject[] = [
  {
    id: 'pontypridd-slate-ensuite',
    title: 'Slate-Effect Porcelain En-Suite',
    location: 'Pontypridd',
    category: 'Bathrooms',
    tileSpec: '600x1200mm Charcoal Porcelain',
    description:
      'Full wall and floor installation with a custom illuminated shower niche, concealed brass valve alignment, and colour-matched charcoal grout.',
    image: heroLuxuryBathroom,
    imageAlt: 'Modern charcoal slate porcelain bathroom with illuminated shower niche and brass fittings',
  },
  {
    id: 'llantrisant-marble-wetroom',
    title: 'Book-Matched Marble Walk-In Wet Room',
    location: 'Llantrisant',
    category: 'Bathrooms',
    tileSpec: 'Gold-Veined Rectified Porcelain',
    description:
      'Waterproof tanked wet room featuring book-matched marble veining, a flush linear floor drain, and mitred external corners.',
    image: galleryMarbleWetroom,
    imageAlt: 'Book-matched marble porcelain walk-in wet room with linear drain',
  },
  {
    id: 'talbot-green-open-plan',
    title: 'Open-Plan Kitchen & Dining Floor',
    location: 'Talbot Green',
    category: 'Flooring',
    tileSpec: '900x900mm Ivory Limestone Porcelain',
    description:
      'Seamless large-format floor tiling laid over wet underfloor heating with an anti-fracture decoupling membrane and minimal 2mm joints.',
    image: servicePorcelainFlooring,
    imageAlt: 'Open-plan kitchen and dining space with seamless ivory limestone-effect floor tiles',
  },
  {
    id: 'treforest-herringbone-kitchen',
    title: 'Glazed Ceramic Herringbone Splashback',
    location: 'Treforest',
    category: 'Kitchens & Walls',
    tileSpec: '75x300mm Satin Ceramic',
    description:
      'Symmetrical herringbone splashback centred precisely behind brass wall-mounted tapware and finished cleanly along granite upstands.',
    image: galleryHerringboneKitchen,
    imageAlt: 'White glazed ceramic herringbone kitchen splashback above dark granite worktop',
  },
  {
    id: 'aberdare-geometric-hallway',
    title: 'Victorian Geometric Entrance Hall',
    location: 'Aberdare',
    category: 'Flooring',
    tileSpec: 'Charcoal, Ivory & Ochre Geometric',
    description:
      'Self-levelled subfloor prepared for a precision-centred geometric hallway floor complete with traditional framed border tiles.',
    image: galleryGeometricHallway,
    imageAlt: 'Victorian geometric tiled hallway in charcoal, ivory and ochre gold',
  },
  {
    id: 'cardiff-laser-installation',
    title: 'Rectified Grey Wall & Floor Suite',
    location: 'Cardiff',
    category: 'Kitchens & Walls',
    tileSpec: 'Laser-Aligned Porcelain',
    description:
      'Precision-cut service penetrations and levelling clip installation ensuring a perfectly flat plane across large-format wall tiles.',
    image: aboutTilingCraftsmanship,
    imageAlt: 'Laser-aligned rectified porcelain wall and floor tiling installation',
  },
];
