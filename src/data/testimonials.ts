/**
 * ============================================================================
 * TESTIMONIALS
 * ============================================================================
 * REAL REVIEWS. The six below are named Google reviews of Agam Architects &
 * Interiors, taken verbatim from the supplied prospect brief — the template's
 * six invented placeholder quotes have been deleted outright.
 *
 * Two things about them are worth knowing before this goes live:
 *
 *  1. The wording came through the brief rather than being copied off the
 *     review page itself, so check each quote against Google before publishing
 *     and correct any drift. The reviewers' NAMES, ratings and the projects
 *     they describe are as supplied.
 *  2. `location` is set ONLY where the reviewer named a place — Gobichettipalayam
 *     and Tiruppur. The rest are blank rather than filled with the studio's own
 *     city, because where a reviewer lives is not something to assume. The
 *     component drops the separator when it is empty.
 *
 * They are ordered so consecutive cards answer different questions:
 * responsiveness, listening, commercial capability, Vastu and scale,
 * construction, and delivery on time.
 * ============================================================================
 */

export interface Testimonial {
  quote: string;
  /** Client name. Use a real one wherever permission allows. */
  name: string;
  /** Project or property descriptor. */
  role: string;
  location: string;
  /** Star rating out of five. */
  rating: number;
  /** The objection this quote neutralises — editorial note, not rendered. */
  addresses: string;
}

export const testimonials: Testimonial[] = [
  {
    quote:
      'Very happy with the service of Agam Architects. Approached them for house planning and elevation, and they responded quickly. Received a unique design and the house is now nearing completion. Very satisfied with their work and subsequently gave the interior work to their team.',
    name: 'Raja Manickam',
    role: 'Planning, elevation & interiors',
    location: '',
    rating: 5,
    addresses: 'Responsiveness and design originality',
  },
  {
    quote:
      'One of the best and most supportive teams. They listen to the client’s needs and preferences and design the dream house accordingly. They also visit the site to understand the client’s preferences before starting the planning process.',
    name: 'Jai Sakthi Agency',
    role: 'New home design',
    location: '',
    rating: 5,
    addresses: 'Listening, and site visits before planning',
  },
  {
    quote:
      'Their innovative designs and meticulous attention to detail exceeded expectations. The professionalism and expertise throughout the process made it a delightful experience. Worked with Agam Architects for a Restro Bar and Hotel project.',
    name: 'Firthouse Mydeen',
    role: 'Restro bar & hotel project',
    location: 'Gobichettipalayam',
    rating: 5,
    addresses: 'Commercial and hospitality capability',
  },
  {
    quote:
      'One of the best in the business. Converting a piece of land into a happy living space requires a good understanding of aesthetics, Vastu, and innovative design. Architect Surendhar brought his best while designing an 8,000 sq. ft. house.',
    name: 'Elango Associates',
    role: '8,000 sq ft residence',
    location: '',
    rating: 5,
    addresses: 'Vastu, aesthetics and large-scale residential work',
  },
  {
    quote:
      'One of the best architecture offices in Tiruppur. Recently built a house with construction and interior work handled by Agam Architects. They have a great team, and Mr. Surendhar, the head architect, helped throughout the construction process.',
    name: 'Jayanthi Balu',
    role: 'Construction & interiors',
    location: 'Tiruppur',
    rating: 5,
    addresses: 'Construction as well as design',
  },
  {
    quote:
      'Innovative designs and excellent explanations for every aspect of the plan. Work was completed on time. Great work by Agam Architects.',
    name: 'Rajesh Kumar',
    role: 'Design & planning',
    location: '',
    rating: 5,
    addresses: 'Clear explanation and on-time delivery',
  },
];
