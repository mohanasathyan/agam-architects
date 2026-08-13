import type { ManagedImage } from '@/config/site.config.types';
import { photo } from '@/lib/images';

/**
 * ============================================================================
 * DESIGN DIRECTIONS  (formerly: PROJECTS)
 * ============================================================================
 * ⚠️ READ THIS BEFORE EDITING.
 *
 * This is NOT a portfolio, and the site no longer presents it as one.
 *
 * The master template shipped twelve invented projects — names, briefs, areas,
 * durations, budget bands and completion years — over twelve licensed library
 * photographs. Attached to a real, named practice, every one of those becomes
 * a claim about work that practice did not do, with numbers it never quoted.
 * So all of it has gone: the fabricated names, the invented prose, and all
 * forty-eight area/duration/budget/year figures.
 *
 * What remains is a REFERENCE GALLERY. Each entry is a design direction — a
 * look, a palette and a way of treating a room — that a client can point at to
 * describe what they are after. The photographs are the template's own library
 * set, they are labelled as references throughout the surrounding copy, and no
 * entry claims authorship of anything.
 *
 * ---------------------------------------------------------------------------
 * WHEN THE PRACTICE'S OWN PHOTOGRAPHY ARRIVES
 * ---------------------------------------------------------------------------
 * Replace each `image`, restore the real project `name`, and fill `area`,
 * `duration`, `budget`, `year`, `type` and `location` with the real figures.
 * The card and the dialog both hide any of those that are empty, so the
 * gallery can be converted back into a true portfolio one project at a time.
 * Then update the projects-page copy in `copy.config.ts`, which currently says
 * plainly that these are references rather than completed work.
 *
 * `span` controls how the card sits in the masonry grid. Vary it across the
 * list — an even grid of identical tiles is the fastest way to look generic.
 * ============================================================================
 */

export type ProjectSpan = 'tall' | 'wide' | 'standard';

export interface Project {
  slug: string;
  /** The design direction's name. */
  name: string;
  /** Primary discipline — drives the gallery filter chips. */
  category: string;
  /** Property type shown as card metadata. Empty while this is a reference. */
  type: string;
  /** Location. Empty while this is a reference rather than a real project. */
  location: string;
  /** Built-up area, e.g. "2,150 sq ft". Empty until a real project fills it. */
  area: string;
  /** Delivery time, e.g. "14 weeks". Empty until a real project fills it. */
  duration: string;
  /** Budget band. Empty until a real project fills it. */
  budget: string;
  /** Year of completion. Empty until a real project fills it. */
  year: string;
  /** Two or three sentences describing the direction — never work performed. */
  description: string;
  /** The elements that define the direction. */
  scope: string[];
  image: ManagedImage;
  /** Masonry footprint. */
  span: ProjectSpan;
  /** Featured directions appear in the home-page preview. */
  featured?: boolean;
}

/** Nothing is published for any of these yet — one place to say so. */
const UNPUBLISHED = { type: '', location: '', area: '', duration: '', budget: '', year: '' };

export const projects: Project[] = [
  {
    slug: 'quiet-light',
    name: 'Quiet Light',
    category: 'Residential',
    ...UNPUBLISHED,
    description:
      'A restrained direction built around daylight rather than decoration. Three warm neutrals, natural fibres and as few competing surfaces as possible, so the changing light through the day does most of the work.',
    scope: ['Warm neutral palette', 'Natural fibres', 'Daylight-led planning', 'Minimal styling'],
    image: {
      src: photo('photo-1691745034385-d5376238a97c'),
      alt: 'Sunlit living corner with dried grasses, cane seating and a warm neutral palette',
      width: 1200,
      height: 1600,
      label: 'Direction 01',
    },
    span: 'tall',
    featured: true,
  },
  {
    slug: 'brass-and-oak',
    name: 'Brass & Oak',
    category: 'Kitchens',
    ...UNPUBLISHED,
    description:
      'A kitchen direction for narrow runs: full-height storage on one wall so the opposite run stays clear for preparation, with warm brass hardware against light oak to keep a small room from feeling clinical.',
    scope: ['Light oak fronts', 'Brass hardware', 'Stone worktop', 'Full-height storage'],
    image: {
      src: photo('photo-1748183781742-a2473d27a763'),
      alt: 'Modular kitchen with light oak cabinetry, stone worktop and integrated appliances',
      width: 1200,
      height: 900,
      label: 'Direction 02',
    },
    span: 'standard',
    featured: true,
  },
  {
    slug: 'stone-and-lime',
    name: 'Stone & Lime',
    category: 'Residential',
    ...UNPUBLISHED,
    description:
      'A material language for larger homes: lime-washed walls, honed stone and a continuous timber thread carried through every floor, so a house with several levels reads as one building rather than three.',
    scope: ['Lime-washed walls', 'Honed stone', 'Continuous timber', 'Sculptural stair'],
    image: {
      src: photo('photo-1600210491892-03d54c0aaf87'),
      alt: 'Villa living room with a sculptural armchair beside a stone fireplace',
      width: 1200,
      height: 1600,
      label: 'Direction 03',
    },
    span: 'tall',
    featured: true,
  },
  {
    slug: 'fluted-oak-workspace',
    name: 'Fluted Oak Workspace',
    category: 'Workspaces',
    ...UNPUBLISHED,
    description:
      'A workplace direction planned around acoustics rather than desk count — focus rooms lining the noisy edge, open desking in the calm core, and a fluted-oak reception that sets the tone on arrival.',
    scope: ['Acoustic zoning', 'Fluted timber', 'Indirect lighting', 'Stone reception desk'],
    image: {
      src: photo('photo-1730128459616-4ee4c3b84ed8'),
      alt: 'Studio reception with a solid stone desk and soft indirect lighting',
      width: 1600,
      height: 1000,
      label: 'Direction 04',
    },
    span: 'wide',
    featured: true,
  },
  {
    slug: 'linen-and-timber',
    name: 'Linen & Timber',
    category: 'Residential',
    ...UNPUBLISHED,
    description:
      'A bedroom direction designed to be quiet: a full-width timber headboard wall, layered sheers, linen textiles and every light source on a dimmer, with storage running floor to ceiling and disappearing into the wall plane.',
    scope: ['Headboard wall', 'Layered sheers', 'Linen textiles', 'Concealed storage'],
    image: {
      src: photo('photo-1757344454333-cc666252e596'),
      alt: 'Calm bedroom with timber headboard wall, linen textiles and warm lighting',
      width: 1200,
      height: 900,
      label: 'Direction 05',
    },
    span: 'standard',
    featured: true,
  },
  {
    slug: 'terracotta-and-cane',
    name: 'Terracotta & Cane',
    category: 'Commercial',
    ...UNPUBLISHED,
    description:
      'A hospitality direction that photographs well and survives a Saturday rush: terracotta, lime plaster and cane over a commercial-grade substrate rated for heavy footfall and daily cleaning.',
    scope: ['Terracotta and plaster', 'Cane detailing', 'Banquette seating', 'High-traffic substrate'],
    image: {
      src: photo('photo-1642647916129-3909c75c0267'),
      alt: 'Cafe interior with a tan leather banquette, plaster walls and marble detailing',
      width: 1200,
      height: 1600,
      label: 'Direction 06',
    },
    span: 'tall',
  },
  {
    slug: 'monochrome-and-texture',
    name: 'Monochrome & Texture',
    category: 'Residential',
    ...UNPUBLISHED,
    description:
      'A disciplined greyscale direction warmed by texture rather than colour — bouclé, brushed steel, ribbed glass and a single walnut thread. Restraint reads as expensive when the detailing is right.',
    scope: ['Greyscale palette', 'Bouclé and steel', 'Ribbed glass', 'Single timber accent'],
    image: {
      src: photo('photo-1671197244266-73129c97c096'),
      alt: 'Apartment kitchen and living space in a restrained monochrome palette',
      width: 1200,
      height: 900,
      label: 'Direction 07',
    },
    span: 'standard',
  },
  {
    slug: 'restored-and-modern',
    name: 'Restored & Modern',
    category: 'Renovation',
    ...UNPUBLISHED,
    description:
      'A direction for older properties: keep and restore what carries the building’s character — original flooring, timber ceilings, proportions — and rebuild the services, kitchen and bathrooms entirely behind the scenes.',
    scope: ['Restored flooring', 'Timber ceiling', 'Rebuilt services', 'Full-height glazing'],
    image: {
      src: photo('photo-1675325152993-b3a5fa7f0356'),
      alt: 'Restored open-plan living space with a timber ceiling and floor-to-ceiling glazing',
      width: 1600,
      height: 1000,
      label: 'Direction 08',
    },
    span: 'wide',
  },
  {
    slug: 'walnut-library',
    name: 'Walnut Library',
    category: 'Residential',
    ...UNPUBLISHED,
    description:
      'A study direction built from fitted pieces rather than furniture: a floating walnut desk, a full-height library wall and concealed cable routing, planned for long working days and for appearing on video calls.',
    scope: ['Fitted joinery', 'Library wall', 'Task lighting', 'Acoustic panelling'],
    image: {
      src: photo('photo-1593589279419-7da07fd2148d'),
      alt: 'Home study with a full-height oak library wall and a soft reading chair',
      width: 1200,
      height: 900,
      label: 'Direction 09',
    },
    span: 'standard',
  },
  {
    slug: 'salt-and-sand',
    name: 'Salt & Sand',
    category: 'Residential',
    ...UNPUBLISHED,
    description:
      'A direction for homes with a view worth deferring to: a low, horizontal furniture plan, a pale salt-and-sand palette and full-height sheers that keep the eye moving toward the windows rather than around the room.',
    scope: ['Pale palette', 'Low horizontal plan', 'Full-height sheers', 'View-led layout'],
    image: {
      src: photo('photo-1649083048770-82e8ffd80431'),
      alt: 'Penthouse living space in a pale palette with floor-to-ceiling glazing',
      width: 1200,
      height: 1600,
      label: 'Direction 10',
    },
    span: 'tall',
  },
  {
    slug: 'vaulted-retail',
    name: 'Vaulted Retail',
    category: 'Commercial',
    ...UNPUBLISHED,
    description:
      'A retail direction planned as a route rather than a room: display plinths stepping down in height toward the rear, drawing customers past the full collection to a fitting area finished like a private dressing room.',
    scope: ['Stepped display', 'Vaulted ceiling', 'Oak flooring', 'Accent lighting'],
    image: {
      src: photo('photo-1665815844395-06f64f44b5e3'),
      alt: 'Boutique retail interior with a vaulted ceiling, oak flooring and a single display rail',
      width: 1200,
      height: 900,
      label: 'Direction 11',
    },
    span: 'standard',
  },
  {
    slug: 'built-for-family-life',
    name: 'Built for Family Life',
    category: 'Residential',
    ...UNPUBLISHED,
    description:
      'A direction that puts durability first: performance fabrics, rounded joinery edges and a generous drop zone at the entrance, so the house still looks composed on an ordinary weekday.',
    scope: ['Performance fabrics', 'Rounded joinery', 'Entrance storage', 'Open-plan zoning'],
    image: {
      src: photo('photo-1633505899118-4ca6bd143043'),
      alt: 'Family living and dining space with durable finishes and generous storage',
      width: 1600,
      height: 1000,
      label: 'Direction 12',
    },
    span: 'wide',
  },
];

/** Unique category list for the gallery filter chips, with "All" prepended. */
export const projectCategories = [
  'All',
  ...Array.from(new Set(projects.map((project) => project.category))),
];

/** Directions shown in the home-page preview. */
export const featuredProjects = projects.filter((project) => project.featured);
