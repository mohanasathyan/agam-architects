import { Eye, Heart, Scale, Sparkle, Target, Users, type LucideIcon } from 'lucide-react';
import { siteConfig } from '@/config/site.config';

/**
 * ============================================================================
 * ABOUT — STORY, MISSION, VISION, VALUES, FOUNDER, MILESTONES
 * ============================================================================
 * The About page is where a premium studio justifies its premium. It is also,
 * on most interior design sites, the second-most-visited page after the
 * portfolio — because a prospect who likes the work then wants to know who
 * they would be handing their home over to.
 *
 * The copy below is written as a studio would actually speak: specific,
 * unhurried and free of superlatives.
 * ============================================================================
 */

/* -------------------------------------------------------------------------- */
/*  COMPANY STORY                                                              */
/* -------------------------------------------------------------------------- */

/*
 * REWRITTEN from the practice's own published description.
 *
 * The template's default story opened "began in {{FOUNDING_YEAR}}" and went on
 * to describe a first carpenter and a first commission. No founding year is
 * published for this practice, and none of that history is either — so the
 * paragraphs now say only what the practice says about itself: eco-friendly
 * environments for sustainable living, ideas turned into functional spaces,
 * residential and commercial work delivered end to end, and the four cities it
 * works from.
 */
export const story = {
  eyebrow: 'Our Story',
  title: 'Creating eco-friendly environments for sustainable living.',
  paragraphs: [
    '{{BUSINESS_NAME}} is an architecture, construction and interior design practice working across Tamil Nadu, with offices in Tiruppur, Coimbatore, Bengaluru and Chennai. What we do, put simply, is transform ideas and concepts into functional, thoughtfully designed spaces.',
    'The practice covers the whole arc of a project — planning and architecture, elevation, construction, and interior works including modular kitchens — so a client is never handing a drawing from one company to another and hoping it survives the journey. Residential and commercial projects are both designed and executed by the same team.',
    'Running through all of it is a preference for building responsibly: eco-friendly, practical architecture suited to the climate it stands in. That is the point of the practice, not a line added to the end of a brochure.',
  ],
};

/* -------------------------------------------------------------------------- */
/*  MISSION & VISION                                                           */
/* -------------------------------------------------------------------------- */

export const mission = {
  icon: Target,
  label: 'Our Mission',
  statement:
    'To design and build spaces that make daily life easier, more beautiful and gentler on the environment they stand in.',
  detail:
    'That means eco-friendly design decided at planning stage, honest quotations, and one accountable team from the first site visit to final handover.',
};

export const vision = {
  icon: Eye,
  label: 'Our Vision',
  statement:
    'To be the practice Tamil Nadu recommends without hesitation — known less for a signature style than for reliably getting it right.',
  detail:
    'We would rather be the practice a family returns to for their second home than the one that wins a magazine feature and leaves a snag list behind.',
};

/* -------------------------------------------------------------------------- */
/*  VALUES                                                                     */
/* -------------------------------------------------------------------------- */

export interface Value {
  icon: LucideIcon;
  title: string;
  description: string;
}

export const values: Value[] = [
  {
    icon: Scale,
    title: 'Honesty Over Salesmanship',
    description:
      'If a material will not suit your usage, we say so — even when the alternative earns us less. A client who trusts our advice is worth more than a single upgraded line item.',
  },
  {
    icon: Users,
    title: 'The Client Knows Their Life Best',
    description:
      'We bring the expertise; you bring the lived reality of the space. The best projects come from that exchange, not from a designer imposing a preference.',
  },
  {
    icon: Sparkle,
    title: 'Craft Is Non-Negotiable',
    description:
      'A misaligned shutter or an uneven gap is not a small thing. Detail is what people notice long after the paint smell has gone, and it is where we refuse to compromise.',
  },
  {
    icon: Heart,
    title: 'Care After the Invoice',
    description:
      'The handover is the beginning of the relationship, not the end. We answer the phone in year two as readily as we did in week two.',
  },
];

/* -------------------------------------------------------------------------- */
/*  FOUNDER                                                                    */
/* -------------------------------------------------------------------------- */

/**
 * The founder's identity comes from `site.config.ts`, not from here.
 *
 * It used to be declared in this file as its own set of `{{TOKENS}}`, which
 * made this the third place the same person was named — alongside the home
 * page pull-quote attribution and the founder photograph's alt text. Those two
 * referenced `{{FOUNDER_NAME}}` as registry tokens, and the registry only reads
 * `site.config.ts`, so they could never resolve: filling this file in fixed the
 * About page and left the other two rendering the raw token on the live site.
 *
 * One home, in the config, quoted everywhere else. The LETTER stays here,
 * because that is copy rather than identity.
 */
export const founder = {
  name: siteConfig.business.founder.name,
  role: siteConfig.business.founder.role,
  credential: siteConfig.business.founder.credential,
  /**
   * A short statement of how the practice works, set as a letter.
   *
   * ⚠️ SAMPLE COPY, FOR THE PRACTICE TO APPROVE OR REPLACE. The template's
   * default was an invented first-person account of founding the studio, which
   * is not something to put in a named architect's mouth. This version says
   * only what is verifiable from the practice's own description and from its
   * public reviews — clients deal with the lead architect directly, the site is
   * visited before planning begins, the plan is explained rather than handed
   * over, and design, construction and interiors stay with one team. Ar.
   * Surendhar should still read it and make it his own before go-live.
   */
  letter: [
    'Every project here starts the same way: on the site, with the people who will live or work in the building. What the land allows, where the light comes from, how a family actually moves through a day — those are the things that decide a plan, and none of them can be worked out from a floor area and a phone call.',
    'You will deal with me directly. I would rather explain why a plan is drawn the way it is than hand over a set of drawings and leave you to trust them, and I would rather change a layout at the drawing stage than defend it later on site.',
    'We then build what we designed. Architecture, construction and interior work stay with one team, which is what keeps the finished building recognisably the one that was approved — and what lets us design for the climate we are in rather than for a photograph.',
  ],
  signature: siteConfig.business.founder.name,
};

/* -------------------------------------------------------------------------- */
/*  MILESTONES                                                                 */
/* -------------------------------------------------------------------------- */

export interface Milestone {
  year: string;
  title: string;
  description: string;
}

export const milestones: Milestone[] = [
  {
    year: '{{MILESTONE_1_YEAR}}',
    title: 'The studio opens',
    description:
      'Founded in {{CITY}} with a two-person team and a first residential commission.',
  },
  {
    year: '{{MILESTONE_2_YEAR}}',
    title: 'Execution brought in-house',
    description:
      'Our own carpentry and site teams are established, ending the handover gap between design and build.',
  },
  {
    year: '{{MILESTONE_3_YEAR}}',
    title: 'First commercial commissions',
    description:
      'The practice expands into retail, hospitality and workplace interiors alongside residential work.',
  },
  {
    year: '{{MILESTONE_4_YEAR}}',
    title: 'The design studio opens',
    description:
      'A dedicated experience centre in {{CITY}} where clients can see and handle every material we specify.',
  },
  {
    year: '{{MILESTONE_5_YEAR}}',
    title: '{{MILESTONE_5_TITLE}}',
    description: '{{MILESTONE_5_DESCRIPTION}}',
  },
];

/* -------------------------------------------------------------------------- */
/*  WHY CLIENTS CHOOSE US (About page — reasons, not features)                 */
/* -------------------------------------------------------------------------- */

/*
 * Trimmed from eight to seven: "Written warranty on workmanship and
 * manufactured components" has gone, along with the other warranty claims
 * across the site. A warranty is a contractual promise with a term attached,
 * and this practice publishes neither — so it is not ours to put on their page.
 * Everything left is either published by the practice or described repeatedly
 * in its public reviews.
 */
export const clientReasons: string[] = [
  'Architecture, construction and interiors delivered by one team',
  'You deal with the lead architect directly, not through a sales desk',
  'A site visit before planning starts, not after',
  'The plan explained in full — every decision, and why',
  'Turnkey delivery, so you are not coordinating between vendors',
  'Eco-friendly, climate-appropriate design as the default',
  'Vastu worked into the layout from the first drawing, if you want it',
];
