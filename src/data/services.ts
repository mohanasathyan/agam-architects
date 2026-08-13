import {
  Building2,
  ChefHat,
  Compass,
  HardHat,
  Leaf,
  PencilRuler,
  Ruler,
  Sofa,
  Sparkles,
  type LucideIcon,
} from 'lucide-react';
import type { ManagedImage } from '@/config/site.config.types';
import { photo } from '@/lib/images';

/**
 * ============================================================================
 * SERVICES
 * ============================================================================
 * The commercial heart of the site. Every entry is written to do three jobs:
 *
 *  1. `summary`  — what it is, in one sentence a homeowner would use.
 *  2. `features` — what is physically delivered. Removes ambiguity, which is
 *     the number one reason interior enquiries stall.
 *  3. `benefits` — why it matters to the client's life, not to the studio.
 *
 * ---------------------------------------------------------------------------
 * WHAT THIS LIST IS, AND WHAT IT IS NOT
 * ---------------------------------------------------------------------------
 * Every service below maps to something the practice publishes about itself:
 *
 *   Architecture & Interior Design ......... 1, 2, 3
 *   Planning & Elevation ................... 1, 8
 *   Residential & Commercial Projects ...... 2, 3
 *   Construction ........................... 5
 *   Turnkey Projects ....................... 6
 *   End-to-End Construction & Interior Works 6, 9
 *   Modular Kitchens ....................... 4
 *   Eco-Friendly & Sustainable Architecture  7
 *
 * The master template's thirteen interior-only services have been cut back to
 * these nine. Bespoke furniture manufacture, false-ceiling contracting, wardrobe
 * supply and standalone lighting design were removed rather than rewritten:
 * they are perfectly good services, but this practice does not advertise them,
 * and a service page is a list of promises.
 *
 * Timelines and price bands are left as tokens throughout — none are published
 * anywhere, and `ServiceRow` now drops an unconfigured fact rather than
 * printing an empty cell under its heading.
 *
 * The photographs are the master template's own library set. They illustrate
 * the KIND of work each service covers; none is presented as a completed
 * project, and every `alt` describes only what is in the frame.
 * ============================================================================
 */

export interface Service {
  /** URL fragment — used for `/services#slug` deep links. Keep stable. */
  slug: string;
  title: string;
  /** Two or three words shown above the title on the card. */
  category: string;
  /** One-sentence description used on cards and in schema. */
  summary: string;
  /** Two or three sentences used on the expanded service panel. */
  description: string;
  icon: LucideIcon;
  image: ManagedImage;
  /** Concrete deliverables. Aim for 5–6. */
  features: string[];
  /** Client-facing outcomes. Aim for 3–4. */
  benefits: string[];
  /** Who this is for. Renders as a small meta line. */
  idealFor: string;
  /** Typical delivery window. Placeholder token by default. */
  timeline: string;
  /** Entry price band. Placeholder token by default. */
  startingFrom: string;
  /** Featured services appear in the home-page overview grid. */
  featured?: boolean;
}

export const services: Service[] = [
  {
    slug: 'architectural-design',
    title: 'Architectural Design & Elevation',
    category: 'Architecture',
    summary:
      'Planning and elevation for new builds — the drawings that decide how a building sits, works and looks before anything is priced.',
    description:
      'Architecture is where the expensive decisions are made, and they are made on paper. We work from your site, your brief and the way you actually intend to live or trade, and take it through planning, elevation and the working drawings the site team will build from.',
    icon: Compass,
    image: {
      src: photo('photo-1627141440602-e9c1e5fd2fbf'),
      alt: 'Open-plan interior with clear sightlines and layered daylight',
      width: 1200,
      height: 900,
      label: 'Architecture',
    },
    features: [
      'Site study, measured survey and brief development',
      'Floor plans developed against your daily routine',
      'Front and side elevation design options',
      'Daylight, ventilation and orientation planning',
      'Working drawings the site team can build from',
      'Every decision explained before it is signed off',
    ],
    benefits: [
      'You understand the plan, because it is talked through rather than handed over',
      'Costly changes are caught on the drawing, not on site',
      'One practice carries the design from first sketch to finished building',
    ],
    idealFor: 'New homes and commercial buildings starting from a plot',
    timeline: '{{TIMELINE_ARCHITECTURE}}',
    startingFrom: '{{PRICE_ARCHITECTURE}}',
    featured: true,
  },
  {
    slug: 'residential-interior',
    title: 'Residential Interior Design',
    category: 'Homes',
    summary:
      'End-to-end interior design for houses, apartments and villas — concept to handover, managed by one team.',
    description:
      'We design homes around how you actually live: where the morning light lands, where the family gathers, where things need to be put away. Every project begins with a detailed brief and a visit to the site, and ends with a finished home you can move straight into.',
    icon: Sofa,
    image: {
      src: photo('photo-1632829882891-5047ccc421bc'),
      alt: 'Residential living space in a warm neutral palette',
      width: 1200,
      height: 900,
      label: 'Residential',
    },
    features: [
      'Site visit and a written brief before anything is drawn',
      'Space planning with furniture layout options',
      'Room-by-room design development',
      'Material, finish and colour palette selection',
      'Execution managed by the same team that designed it',
      'Final finishing and handover walkthrough',
    ],
    benefits: [
      'One accountable partner instead of several separate vendors',
      'A design shaped around your family, not around a template',
      'The people who drew it are the people who build it',
    ],
    idealFor: 'Homeowners furnishing a new property or reworking an existing one',
    timeline: '{{TIMELINE_RESIDENTIAL}}',
    startingFrom: '{{PRICE_RESIDENTIAL}}',
    featured: true,
  },
  {
    slug: 'commercial-interior',
    title: 'Commercial Interior Design',
    category: 'Commercial',
    summary:
      'Retail, hospitality and workplace interiors that carry a brand and stand up to heavy public use.',
    description:
      'Commercial interiors carry a commercial burden: they have to express the brand, guide customers through a considered journey and take years of daily wear. We have designed and delivered hospitality and workplace projects alongside our residential work, and we plan around your trading hours.',
    icon: Building2,
    image: {
      src: photo('photo-1768144092684-c1a5dd6c7aad'),
      alt: 'Commercial interior with a tan leather banquette and plaster walls',
      width: 1200,
      height: 900,
      label: 'Commercial',
    },
    features: [
      'Brand-aligned concept and material direction',
      'Customer journey and footfall flow planning',
      'Restaurant, bar, hotel and showroom layouts',
      'Hard-wearing, high-traffic finish specification',
      'Counter, display and storage systems',
      'Signage and facade coordination',
    ],
    benefits: [
      'An environment that reinforces the brand at every turn',
      'Finishes rated for genuine public use',
      'Phased execution that protects your trading hours',
    ],
    idealFor: 'Restaurants, bars, hotels, retail stores, clinics and offices',
    timeline: '{{TIMELINE_COMMERCIAL}}',
    startingFrom: '{{PRICE_COMMERCIAL}}',
    featured: true,
  },
  {
    slug: 'modular-kitchen',
    title: 'Modular Kitchen Design',
    category: 'Kitchens',
    summary:
      'Ergonomic, hard-wearing modular kitchens engineered around the work triangle and the way you really cook.',
    description:
      'A kitchen is the hardest-working room in any home, and the one where poor planning is felt daily. We design around the cooking triangle, your appliance list and your storage reality — then specify hardware rated for a decade of use, not for a showroom photograph.',
    icon: ChefHat,
    image: {
      src: photo('photo-1683629357963-adf2b1fa9ad9'),
      alt: 'Modular kitchen with light oak cabinetry, stone worktop and integrated appliances',
      width: 1200,
      height: 900,
      label: 'Kitchen',
    },
    features: [
      'Work-triangle and appliance-led layout planning',
      'Moisture-resistant carcass for a humid climate',
      'Soft-close hinges, channels and quality hardware',
      'Tall units, corner solutions and pull-out organisers',
      'Engineered stone or quartz countertop options',
      'Under-cabinet and profile task lighting',
    ],
    benefits: [
      'Everything within reach — fewer steps, less daily fatigue',
      'Storage designed around your actual utensils and appliances',
      'Finishes that still look right after years of real cooking',
    ],
    idealFor: 'Families who cook daily and want storage that finally makes sense',
    timeline: '{{TIMELINE_KITCHEN}}',
    startingFrom: '{{PRICE_KITCHEN}}',
    featured: true,
  },
  {
    slug: 'construction',
    title: 'Construction & Civil Works',
    category: 'Construction',
    summary:
      'Building the design we drew — civil, structural and services work run by the practice that planned it.',
    description:
      'Most of what goes wrong on a building site is a translation problem: the drawing said one thing and the site did another. We build what we design, so there is no handover between two companies and no argument about whose drawing was right.',
    icon: HardHat,
    image: {
      src: photo('photo-1763485955497-f5ef5d178698'),
      alt: 'Open living space with a timber ceiling and full-height glazing',
      width: 1200,
      height: 900,
      label: 'Construction',
    },
    features: [
      'Civil and structural work to the approved drawings',
      'Electrical, plumbing and services coordination',
      'Waterproofing, flooring and surface finishing',
      'Site supervision by the design team',
      'Stage-wise progress reviewed with you',
      'One point of contact for the whole build',
    ],
    benefits: [
      'The building matches the drawing, because one team owns both',
      'No gap between architect and contractor for problems to fall into',
      'Questions go to the person who made the decision',
    ],
    idealFor: 'Clients who want the design and the build under one roof',
    timeline: '{{TIMELINE_CONSTRUCTION}}',
    startingFrom: '{{PRICE_CONSTRUCTION}}',
    featured: true,
  },
  {
    slug: 'turnkey-projects',
    title: 'Turnkey Projects',
    category: 'Turnkey',
    summary:
      'Architecture, construction and interiors under a single scope — you hand over a plot or a shell and take back a finished space.',
    description:
      'Turnkey is how the practice prefers to work. Planning, elevation, construction, interiors and finishing sit inside one scope with one team accountable for all of it, so you are never left coordinating between an architect, a builder and an interior contractor.',
    icon: Sparkles,
    image: {
      src: photo('photo-1750639258774-9a714379a093'),
      alt: 'Finished living room with layered lighting and a considered furniture plan',
      width: 1200,
      height: 900,
      label: 'Turnkey',
    },
    features: [
      'One scope covering design, build and interiors',
      'A single project schedule rather than three',
      'Coordinated trades under the practice’s own supervision',
      'Interior works sequenced into the construction programme',
      'Progress reviewed with you as the project moves',
      'Finishing, cleaning and handover included',
    ],
    benefits: [
      'One conversation instead of three, for the whole project',
      'Nothing falls between the architect, the builder and the fit-out team',
      'The finished space is the one you approved at the start',
    ],
    idealFor: 'Clients who want the whole project delivered by one practice',
    timeline: '{{TIMELINE_TURNKEY}}',
    startingFrom: '{{PRICE_TURNKEY}}',
    featured: true,
  },
  {
    slug: 'sustainable-design',
    title: 'Eco-Friendly & Sustainable Design',
    category: 'Sustainability',
    summary:
      'Buildings and interiors planned for the climate they stand in — daylight, cross-ventilation and materials chosen to last.',
    description:
      'Creating eco-friendly environments for sustainable living is the practice’s stated purpose, and it is a planning decision long before it is a materials one. Orientation, shading, ventilation and thermal mass do most of the work; the specification then keeps what the plan achieved.',
    icon: Leaf,
    image: {
      src: photo('photo-1696762932825-2737db830bbe'),
      alt: 'Serene bedroom with natural light, linen textiles and timber detailing',
      width: 1200,
      height: 900,
      label: 'Sustainable',
    },
    features: [
      'Orientation and shading studied before the plan is fixed',
      'Cross-ventilation and natural daylight planned in',
      'Locally appropriate, climate-suited materials',
      'Vernacular and traditional building approaches where they suit',
      'Rainwater and site drainage considered at planning stage',
      'Energy-efficient lighting and fittings specified',
    ],
    benefits: [
      'A building that stays comfortable with less mechanical help',
      'Lower running costs over the life of the property',
      'Materials and methods suited to Tamil Nadu, not imported wholesale',
    ],
    idealFor: 'Farmhouses, independent homes and anyone building for the long term',
    timeline: '{{TIMELINE_SUSTAINABLE}}',
    startingFrom: '{{PRICE_SUSTAINABLE}}',
  },
  {
    slug: 'space-planning',
    title: 'Space Planning & Vastu',
    category: 'Planning',
    summary:
      'Layout strategy that resolves circulation, daylight, storage and Vastu alignment before a single material is chosen.',
    description:
      'Every expensive mistake in a building traces back to the plan. We test layouts against your daily routine, your daylight orientation and your storage inventory — and where Vastu matters to you, it is worked into the plan from the beginning rather than patched on at the end.',
    icon: Ruler,
    image: {
      src: photo('photo-1699586197060-fbc6d8b20ecd'),
      alt: 'Open workspace with clear circulation and defined zones',
      width: 1200,
      height: 900,
      label: 'Planning',
    },
    features: [
      'Measured survey and existing-condition drawings',
      'Two or three tested layout options per space',
      'Circulation, clearance and ergonomics analysis',
      'Daylight and ventilation orientation study',
      'Vastu alignment worked in from the first layout',
      'Storage planned against a real possessions inventory',
    ],
    benefits: [
      'Layout errors are caught on paper, not on site',
      'Every square foot earns its place',
      'A plan that trades and suppliers can price accurately',
    ],
    idealFor: 'Plots, under-construction properties and homes being fully reworked',
    timeline: '{{TIMELINE_PLANNING}}',
    startingFrom: '{{PRICE_PLANNING}}',
  },
  {
    slug: 'interior-works',
    title: 'Interior Works & Finishing',
    category: 'Interiors',
    summary:
      'The interior scope carried out on site — carpentry, joinery, ceilings, painting and the final layer of finishing.',
    description:
      'This is the end-to-end interior work that follows the design: joinery, ceilings, surfaces, painting and everything that turns a built shell into a finished room. It runs to the same drawings and under the same supervision as the rest of the project.',
    icon: PencilRuler,
    image: {
      src: photo('photo-1618236444721-4a8dba415c15'),
      alt: 'Full-height fitted joinery with integrated storage',
      width: 1200,
      height: 900,
      label: 'Interiors',
    },
    features: [
      'Carpentry, joinery and fitted storage',
      'False ceilings and cove detailing',
      'Wall panelling, texture and surface finishes',
      'Painting and finishing to the approved palette',
      'Lighting, fittings and hardware installation',
      'Snagging, cleaning and handover',
    ],
    benefits: [
      'The finish matches the drawing, down to the detail',
      'One team accountable for the whole interior scope',
      'The last five per cent is finished, not left for you to chase',
    ],
    idealFor: 'New builds, fit-outs and homes being brought up to date',
    timeline: '{{TIMELINE_INTERIOR_WORKS}}',
    startingFrom: '{{PRICE_INTERIOR_WORKS}}',
  },
];

/** Services surfaced in the home-page overview grid. */
export const featuredServices = services.filter((service) => service.featured);

/** Options for the contact form's "service interested in" dropdown. */
export const serviceOptions = services.map((service) => service.title);

/** Look up a single service by slug. */
export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}
