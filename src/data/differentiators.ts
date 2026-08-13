import {
  BadgeCheck,
  Compass,
  Leaf,
  Lightbulb,
  MapPin,
  MessageSquareQuote,
  Sparkles,
  UserRound,
  type LucideIcon,
} from 'lucide-react';

/**
 * ============================================================================
 * WHY CHOOSE US
 * ============================================================================
 * These are objection-handlers, not adjectives.
 *
 * ---------------------------------------------------------------------------
 * WHAT CHANGED AND WHY
 * ---------------------------------------------------------------------------
 * The master template's eight cards were written around a generic interiors
 * contractor and made several promises this practice has never published: a
 * written warranty, photorealistic 3D visuals of every room, weekly
 * photographic progress reports, physical samples of every material. Plausible,
 * all of them — and every one an undertaking a prospect could hold them to.
 *
 * Each card below is instead something the practice states about itself, or
 * something its public reviews describe repeatedly and independently: direct
 * dealings with the lead architect, a site visit before planning begins, the
 * plan talked through in full, one team across architecture, construction and
 * interiors, eco-friendly design as the default, and Vastu worked into the
 * layout. The card count and the icons are unchanged, so the 4-column grid
 * still lands as two clean rows.
 * ============================================================================
 */

export interface Differentiator {
  icon: LucideIcon;
  title: string;
  description: string;
  /** The specific fear this card neutralises. Kept for editorial discipline. */
  addresses: string;
}

export const differentiators: Differentiator[] = [
  {
    icon: Compass,
    title: 'One Practice, Start to Finish',
    description:
      'Architecture, construction and interior works are all delivered by the same team. There is no handover between an architect, a builder and a fit-out contractor, and therefore no gap for the project to fall into.',
    addresses: 'Fear of vendor chaos and finger-pointing',
  },
  {
    icon: UserRound,
    title: 'You Deal With the Architect',
    description:
      'Clients work directly with Ar. Surendhar rather than through an account manager. The person making the design decisions is the person you talk to about them, from the first meeting through to the end of the build.',
    addresses: 'Fear of being handed to a sales desk',
  },
  {
    icon: MapPin,
    title: 'We Visit the Site First',
    description:
      'Planning starts after we have stood on the land and understood what it allows — orientation, light, access, neighbours. A plan drawn from dimensions alone is a plan that gets redrawn.',
    addresses: 'Fear of a generic, off-the-shelf design',
  },
  {
    icon: MessageSquareQuote,
    title: 'The Plan, Explained',
    description:
      'Every aspect of the drawing is talked through — why a room sits where it does, why an opening is that size, what a change would cost you elsewhere. You approve a plan you actually understand.',
    addresses: 'Fear of signing off something you cannot read',
  },
  {
    icon: Lightbulb,
    title: 'Design That Is Genuinely Yours',
    description:
      'We listen to how you live before we draw, and adapt as the brief changes. Two families on identical plots should never receive the same house.',
    addresses: 'Fear of a copy-paste design',
  },
  {
    icon: Leaf,
    title: 'Eco-Friendly by Default',
    description:
      'Creating eco-friendly environments for sustainable living is the practice’s purpose, not an upgrade. Orientation, ventilation, shading and material choice are settled at planning stage, where they are still free.',
    addresses: 'Fear of a building that is expensive to live in',
  },
  {
    icon: BadgeCheck,
    title: 'Vastu, If It Matters to You',
    description:
      'Where Vastu is part of the brief it is worked into the very first layout rather than patched in afterwards — which is the difference between a plan that satisfies it and a plan that fights it.',
    addresses: 'Fear of compromising on tradition',
  },
  {
    icon: Sparkles,
    title: 'Residential and Commercial',
    description:
      'Houses, farmhouses and large family homes alongside restaurants, hotels and commercial premises. The same practice, the same team, and a range that is genuinely both.',
    addresses: 'Fear that the practice only does one kind of work',
  },
];

/**
 * The short-form version used on the home page. Four cards read as considered;
 * eight read as a list.
 */
export const primaryDifferentiators = differentiators.slice(0, 4);
