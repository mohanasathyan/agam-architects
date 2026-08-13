/**
 * ============================================================================
 * FREQUENTLY ASKED QUESTIONS
 * ============================================================================
 * These do three jobs at once:
 *
 *  1. Remove the objections that stop someone picking up the phone.
 *  2. Pre-qualify enquiries, so the practice's time goes to serious prospects.
 *  3. Feed `FAQPage` structured data, which can win an expandable rich result
 *     and a chunk of extra SERP real estate.
 *
 * ---------------------------------------------------------------------------
 * WHAT CHANGED AND WHY
 * ---------------------------------------------------------------------------
 * Three of the template's answers quoted `{{PRICE_STARTING}}`,
 * `{{PRICE_FULL_HOME}}`, `{{TIMELINE_ROOM}}`, `{{TIMELINE_HOME}}`,
 * `{{TIMELINE_DESIGN}}` and `{{WARRANTY_YEARS}}` in the middle of a sentence.
 * None of those figures is published anywhere for this practice, and a
 * mid-sentence token that cannot be filled does not degrade gracefully — a
 * production build strips it and leaves "projects typically begin from for a
 * single room", which is worse than either the figure or the silence.
 *
 * So those answers are rewritten to be genuinely useful WITHOUT a number, the
 * warranty question is gone entirely (no warranty term is published, and
 * inventing one is inventing a contract), and questions have been added for
 * the things this practice actually gets asked about: where it works, Vastu,
 * eco-friendly building, and whether it builds as well as designs.
 *
 * Add the real figures back when the practice supplies them — a token in the
 * middle of a sentence is fine once it resolves.
 * ============================================================================
 */

export interface Faq {
  question: string;
  answer: string;
  /** Grouping for the About/Contact page filters. */
  category: 'Pricing' | 'Process' | 'Timeline' | 'Services' | 'Support';
}

export const faqs: Faq[] = [
  {
    question: 'What does a project cost?',
    answer:
      'It depends on the size of the building, the scope of work and the specification you choose — which is why we do not publish a rate. After the first conversation and a look at the site, you receive an itemised quotation covering the materials, finishes and labour for the agreed scope, so you can see exactly where the budget goes before committing to anything. Tell us your ceiling early and we will design to it.',
    category: 'Pricing',
  },
  {
    question: 'How long does a project take?',
    answer:
      'A design and planning stage runs first, then construction or interior works follow it. The honest answer for any specific project comes after we have seen the site and understood the scope — at which point you get a dated, stage-wise schedule rather than an estimate. What we can say is that projects are planned to a schedule and that clients hear from us if anything changes, rather than finding out on site.',
    category: 'Timeline',
  },
  {
    question: 'Do you handle construction, or only the design?',
    answer:
      'Both. The practice covers architecture, construction and interior works, and most clients take all three from us. That is the point of working this way: the team that drew the building is the team that puts it up, so there is no argument later about what a drawing meant.',
    category: 'Services',
  },
  {
    question: 'Do you take on turnkey projects?',
    answer:
      'Yes. Turnkey is our standard way of working. Planning, elevation, construction, interiors and finishing sit inside one scope with one team accountable for all of it, and a single point of contact throughout. You are not left coordinating between an architect, a builder and a fit-out contractor.',
    category: 'Services',
  },
  {
    question: 'Will I see the plan before work begins?',
    answer:
      'Yes, and it will be explained to you rather than handed over. We walk through the layout and the elevation with you — why a room sits where it does, why an opening is that size, what changing it would mean elsewhere — and revise until it is right. Nothing goes to site until you have approved it.',
    category: 'Process',
  },
  {
    question: 'Do you visit the site before planning?',
    answer:
      'Always. We visit the site and talk to you there before any planning starts, because orientation, access, light and the way you intend to use the building decide the plan far more than the plot dimensions do. It is also the fastest way for us to understand what you actually want.',
    category: 'Process',
  },
  {
    question: 'Do you work to Vastu?',
    answer:
      'Where Vastu matters to you, yes — and it is worked into the very first layout rather than applied to a finished plan. That distinction matters: a plan designed around Vastu from the beginning satisfies it without compromise, whereas one adjusted afterwards usually costs you something in circulation or daylight.',
    category: 'Process',
  },
  {
    question: 'What does “eco-friendly architecture” actually mean in practice?',
    answer:
      'Mostly it means decisions taken at planning stage, while they are still free: which way the building faces, where the openings go, how air moves through it, how much sun a wall takes in the afternoon. Material choice follows. Done properly, the building stays comfortable with less mechanical help, which is where the running-cost saving comes from.',
    category: 'Services',
  },
  {
    question: 'Which areas do you work in?',
    answer:
      'We work across Tamil Nadu from offices in Tiruppur, Coimbatore, Bengaluru and Chennai, including projects in and around Erode. If you are unsure whether your site is within reach, call and ask — the answer is usually yes.',
    category: 'Services',
  },
  {
    question: 'How do I start, and does the first consultation cost anything?',
    answer:
      'The first consultation is free and carries no obligation. Call {{PHONE}}, message us on WhatsApp or send the enquiry form on this site, and we will arrange a conversation at your site or at our {{CITY}} office. We will discuss what you want to achieve and walk through your options — all before you commit to anything.',
    category: 'Process',
  },
];

/** The home page shows a focused subset; the rest live on About/Contact. */
export const homeFaqs = faqs;

/** Distinct categories for filtering. */
export const faqCategories = Array.from(new Set(faqs.map((faq) => faq.category)));
