import { Clock, MessageSquare, ShieldCheck } from 'lucide-react';
import type { CopyConfig } from './copy.config.types';

/**
 * ============================================================================
 *                    ⭐  THE SECOND FILE YOU MAY EDIT  ⭐
 * ============================================================================
 *
 *  MASTER TEMPLATE — INTERIOR DESIGN · SITE COPY
 *
 *  `site.config.ts` holds the client's DETAILS. This file holds the site's
 *  WORDS: every heading, label, button, form field, placeholder example and
 *  screen-reader announcement that is not already in `src/data/`.
 *
 *  It exists because of a promise the config header makes and this template
 *  used not to keep — that cloning it "must never mean editing a component".
 *  Perfectly ordinary marketing copy was stranded inside JSX: the three
 *  assurance lines under the closing call to action, every contact-form label,
 *  the example names in the placeholders, twenty-odd section headings. All of
 *  it needed a developer, and none of it should.
 *
 *  ---------------------------------------------------------------------------
 *  WHAT LIVES WHERE — the rule, so nothing has two homes
 *  ---------------------------------------------------------------------------
 *    site.config.ts   the business: name, phone, address, colours, images,
 *                     SEO, feature switches, hero copy, global CTA wording
 *    copy.config.ts   the interface: section headings, labels, form copy,
 *                     system messages, accessibility text          ← this file
 *    src/data/*.ts    the substance: services, projects, FAQs, testimonials,
 *                     the founder's letter, legal documents
 *    src/config/routes.ts   application structure. NOT client-editable.
 *
 *  ---------------------------------------------------------------------------
 *  TWO KINDS OF BRACE, AND THEY ARE NOT THE SAME
 *  ---------------------------------------------------------------------------
 *    {{TOKEN}}   a value from site.config.ts — `{{CITY}}`, `{{PHONE}}`.
 *                Resolved at render time and checked by `npm run build`, which
 *                FAILS if you use a key that has no home in the config.
 *                See `src/lib/tokens.ts` for the full list.
 *
 *    {slot}      a value the template only knows while rendering — a count, the
 *                name of the project the visitor just opened. The doc comment
 *                on each field names the slots it supports; using one that is
 *                not listed leaves the raw `{slot}` visible.
 *
 *  You may move a `{slot}` anywhere within its own sentence, or drop it. You
 *  may not invent new ones without changing the component that supplies it.
 *
 *  ---------------------------------------------------------------------------
 *  EDITING NOTES
 *  ---------------------------------------------------------------------------
 *   • Headings are set at display sizes. Long ones wrap; keep them tight.
 *   • The form placeholders carry example names, phone formats and property
 *     descriptions. They are the most locale-specific strings on the site —
 *     rewrite them for the client's own market.
 *   • Anything under `ui`, `floating` or `system` is mostly read by assistive
 *     technology. It is short, dull and load-bearing: translate it, but do not
 *     make it clever.
 * ============================================================================
 */
export const copyConfig: CopyConfig = {
  /* ==========================================================================
   * 1 · INTERFACE CHROME
   * ========================================================================== */
  ui: {
    skipToContent: 'Skip to main content',
    primaryNavLabel: 'Primary',
    mobileNavLabel: 'Mobile',
    drawerLabel: 'Site navigation',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    drawerWhatsapp: 'WhatsApp',
    breadcrumbLabel: 'Breadcrumb',
    close: 'Close',
    logoHome: '{name} — go to homepage',
    dismissAnnouncement: 'Dismiss announcement',
    socialProfile: '{{BUSINESS_NAME}} on {platform}',
    imagePlaceholder: 'Image',
  },

  /* ==========================================================================
   * 2 · FLOATING ACTIONS
   * ========================================================================== */
  floating: {
    backToTop: 'Top',
    backToTopAria: 'Scroll back to top of page',
    /*
     * The business name is a token rather than a slot, so these read correctly
     * whether or not it has been filled in — an unresolved token is stripped in
     * production, leaving "Call" and "Message on WhatsApp", both still useful.
     */
    callAria: 'Call {{BUSINESS_NAME}}',
    whatsappAria: 'Message {{BUSINESS_NAME}} on WhatsApp',
  },

  /* ==========================================================================
   * 3 · FOOTER
   * ========================================================================== */
  footer: {
    socialHeading: 'Follow our work',
    reviewLink: 'Read our Google reviews',
    servicesHeading: 'Services',
    studioHeading: 'Practice',
    contactHeading: 'Visit or call us',
    serviceAreasHeading: 'Architects, builders and interior designers serving',
    copyright: '© {year} {name}. All rights reserved.',
    /*
     * Kept as a string so the type contract is unchanged, but NOTHING renders
     * it any more: the visitor-facing sitemap link has been removed from the
     * footer. `/sitemap.xml` and `robots.txt` are still emitted by the build.
     */
    sitemap: 'Sitemap',
  },

  /* ==========================================================================
   * 4 · HOME PAGE
   * ========================================================================== */
  home: {
    heroLabel: 'Introduction',

    trustStrip: {
      pause: 'Pause the scrolling list of credentials',
      play: 'Play the scrolling list of credentials',
    },

    stats: {
      eyebrow: 'The Studio at a Glance',
      title: 'A decade of homes, delivered on time and on budget.',
      lead: 'Numbers are the shortest route to trust in this profession. These are ours — and every one of them is verifiable in the projects we have completed across {{CITY}}.',
      action: 'Read Our Story',
      footnote:
        'Every project is delivered by our own in-house team — designers, project managers and craftspeople on our payroll, not subcontracted out. Questions? Call {{PHONE}} and speak to a designer directly.',
      screenReaderSummary: 'Statistics for {{BUSINESS_NAME}}, interior designers in {{CITY}}.',
    },

    whyUs: {
      eyebrow: 'Why Choose Us',
      title: 'Everything that usually goes wrong on a build — and how we prevent it.',
      lead: 'Most people approaching a practice are carrying the same worries: the design will not be theirs, the plan will be handed over rather than explained, and the moment building starts nobody will take responsibility.',
      leadEmphasis: 'Here is precisely how we handle each of them.',
      closing:
        'Have a project in mind? A short conversation is usually enough to tell you what is realistic for your site and your budget.',
    },

    services: {
      eyebrow: 'What We Do',
      title: 'Designed, built and finished by one team.',
      lead: 'From planning and elevation through construction to the final interior finish, every service below is delivered end to end — without a hand-off to another contractor halfway through.',
      allServices: 'All {count} Services',
      moreTitle: 'Plus {count} more specialist services.',
      moreLead:
        'Sustainable and eco-friendly design, space planning with Vastu, and the full interior works package — see the complete range, or simply tell us what you need.',
      exploreAll: 'Explore All Services',
    },

    /*
     * REWRITTEN, and this is the most important rewrite on the site.
     *
     * The template's wording — "Spaces we have designed, built and handed
     * over", "every project below was delivered end to end by our own team",
     * "area, timeline and budget band are published for each one" — describes a
     * portfolio. What sits underneath is the template's licensed library
     * photography, and this practice's own project photographs have not been
     * supplied. So the section is now honestly labelled for what it is: a
     * reference gallery of design directions, offered as a way for a client to
     * point at a look. Swap it back the moment real project photography lands.
     */
    portfolio: {
      eyebrow: 'Design Directions',
      title: 'A shortcut to describing what you want.',
      lead: 'Reference images, not our portfolio — a set of directions covering palette, material and mood. Point at the one closest to what you have in mind and the first conversation starts several steps further along.',
      viewAll: 'Browse All {count} Directions',
      closing:
        'Seen something close to what you have in mind? Send it over with your plot or floor dimensions, and we will tell you what it would take to achieve it on your site.',
      discuss: 'Discuss Your Project',
      browse: 'Browse the Full Gallery',
    },

    process: {
      eyebrow: 'How We Work',
      title: 'Six stages. Every one of them written down.',
      lead: 'No building project should be a leap of faith. This is exactly how yours will run — what happens at each stage, and what you receive at the end of it.',
      step: 'Step {number}',
      /* The trailing space is deliberate — the deliverable follows inline. */
      deliverable: 'You receive: ',
      closingTitle: 'Stage one is a conversation, and it is free.',
      closingLead:
        'Tell us about your site and we will walk you through what is realistic for your budget and timeline — with no obligation to proceed.',
    },

    /*
     * ATTRIBUTED TO THE PRACTICE, not to a person.
     *
     * The template signs this pull quote with `{{FOUNDER_NAME}} —
     * {{FOUNDER_ROLE}}`, which on a filled-in clone puts a sentence nobody said
     * inside quotation marks next to a named, real architect. The words are the
     * studio's position, so the studio is who says them.
     */
    philosophy: {
      quote:
        '“A building should not look like it was decorated. It should look like it was always meant to stand this way.”',
      attribution: '{{BUSINESS_NAME}}',
    },

    materials: {
      note: 'The specifications below are the ones we build to as standard. What goes into your project is set out for you before work begins, so you know what you are paying for.',
      usedFor: 'Used for:',
      scheduleOffer:
        'Want the full specification for your project? Ask us and we will set out the materials alongside your quotation.',
    },

    promise: {
      closing:
        'This is how every project here is run — not a page written for the website.',
    },

    testimonials: {
      eyebrow: 'Client Experiences',
      title: 'What our clients say once the dust has settled.',
      lead: 'Six of the reviews left for us on Google, chosen because each one describes something different — responsiveness, listening, commercial work, Vastu and scale, construction, and delivery on time.',
      ratingLabel: '{rating} out of 5 stars',
      summary: '{{GOOGLE_RATING}} average from {{REVIEW_COUNT}} client reviews',
      readAll: 'Read All Reviews on Google',
    },

    faqs: {
      eyebrow: 'Frequently Asked',
      title: 'The questions worth asking before you commit.',
      lead: 'Straight answers to what people actually ask us — including the one about cost. If yours is not here, we are happy to answer it directly.',
      panelTitle: 'Still have a question?',
      panelLead:
        'Speak to the architect directly — no scripts, no sales pitch. Most questions take five minutes to resolve.',
      callAction: 'Call us: {{PHONE}}',
      formLink: 'Or send an enquiry instead',
    },

    finalCta: {
      eyebrow: 'Start Your Project',
      title: 'Let’s design a home you will',
      titleEmphasis: 'never want to leave.',
      lead: 'Tell us about your space, your timeline and your budget. We will come back with a clear view of what is achievable — and an honest opinion on where your money is best spent.',
    },
  },

  /* ==========================================================================
   * 5 · INNER PAGES
   * ========================================================================== */
  pages: {
    services: {
      hero: {
        eyebrow: 'Our Services',
        title: 'Everything your project needs, from one accountable practice.',
        lead: 'Architecture, construction and interiors under one roof — planning and elevation, turnkey delivery, modular kitchens and eco-friendly design. No hand-off to a third-party contractor halfway through, and the architect who drew it stays on it.',
      },
      index: {
        eyebrow: 'Service Index',
        title: 'Jump straight to what you need.',
        lead: 'Every service below sets out what is delivered, why it matters and who it suits.',
        listLabel: 'Services on this page',
      },
      row: {
        included: 'What’s included',
        whyItMatters: 'Why it matters',
        idealFor: 'Ideal for',
        timeline: 'Typical timeline',
        startingFrom: 'Starting from',
        askAction: 'Ask a question',
        whatsappMessage:
          'Hello {{BUSINESS_NAME}}, I’d like to know more about your {service} service.',
      },
      closing: {
        title: 'Not sure which service you need?',
        lead: 'Most projects combine several of the above. Describe your site and what you want from it, and we will tell you exactly what it would take — including what you can safely leave out.',
        secondaryAction: 'Browse Design Directions',
      },
    },

    /*
     * THE PROJECTS PAGE IS NOW A REFERENCE GALLERY, and every line here says so
     * without hedging.
     *
     * The template presented this page as completed work with published areas,
     * timelines and budget bands. Those figures were invented and the
     * photographs are library stock, so the page would have been a portfolio
     * of work the practice never did — the single most damaging thing a demo
     * can put in front of the business it is named after.
     *
     * Restoring it as a portfolio is a matter of dropping real photography and
     * real figures into `src/data/projects.ts` and rewriting these lines back.
     */
    projects: {
      hero: {
        eyebrow: 'Design Directions',
        title: 'Find the look, then we will find the plan.',
        lead: 'A reference gallery rather than a portfolio: palettes, materials and moods for homes, workplaces and commercial spaces. Pick the ones that speak to you and bring them to the first conversation.',
        action: 'Start Your Project',
      },
      gallery: {
        eyebrow: 'Reference Gallery',
        title: 'Nine words is harder than one picture.',
        lead: 'Describing a look is the hardest part of an early conversation, and it is where most briefs go wrong. These are reference images — not projects we are claiming — grouped by the kind of space they suit.',
        filterLabel: 'Filter design directions by category',
        filterHeading: 'Filter',
        resultCount: 'Showing {visible} of {total} directions',
        empty: 'Nothing in this category yet — but we would be glad to discuss what you have in mind.',
      },
      card: {
        openLabel: '{name} — {category} design direction. View details.',
        area: 'Area',
        duration: 'Duration',
        budget: 'Budget',
      },
      dialog: {
        closeLabel: 'Close {name} details',
        brief: 'The direction',
        scope: 'What defines it',
        budget: 'Budget band',
        completed: 'Completed',
        invitation:
          'Close to what you had in mind? Tell us about your site and we will come back with a realistic scope, timeline and budget for it.',
        whatsappMessage:
          'Hello {{BUSINESS_NAME}}, I liked the “{project}” design direction on your website and would like something along those lines. Could we discuss it?',
      },
      numbers: {
        eyebrow: 'By the Numbers',
        title: 'What our track record looks like.',
      },
      closing: {
        title: 'Want something along these lines?',
        lead: 'Send us the direction that caught your eye along with your plot or floor dimensions. We will come back with a realistic scope, timeline and budget for your site.',
        secondaryAction: 'Explore Our Services',
      },
    },

    about: {
      hero: {
        eyebrow: 'About the Practice',
        title: 'The people who will be looking after your project.',
        lead: 'An architecture, construction and interior design practice based in {{CITY}} and working across Tamil Nadu — accountable for the whole journey, from the first site visit to the day you get the keys.',
      },
      story: {
        /* Points at /projects, which is a reference gallery rather than a
           portfolio — so the label no longer promises "our work". */
        primaryAction: 'See Design Directions',
        secondaryAction: 'What We Offer',
      },
      values: {
        eyebrow: 'Our Values',
        title: 'Four things we will not trade away.',
        lead: 'Values are only meaningful when they cost something. Each of these has, at some point, cost us a project — and we would make the same call again.',
      },
      founder: {
        eyebrow: 'A Word From Our Founder',
      },
      milestones: {
        eyebrow: 'Our Journey',
        title: 'How the studio grew.',
        lead: 'A short history of the decisions that shaped how we work today.',
      },
      quality: {
        eyebrow: 'Quality Standards',
        title: 'What “finished properly” means to us.',
        lead: 'Quality is not a claim, it is a set of checks. These are the ones every project passes through before we hand over the keys.',
      },
      reasons: {
        eyebrow: 'Why Clients Choose Us',
        title: 'Seven reasons people pick this practice over a cheaper quote.',
        lead: 'None of these are unusual ideas on their own. What is unusual is finding all seven in the same practice — and being able to check them against what its clients say publicly.',
      },
    },

    contact: {
      hero: {
        eyebrow: 'Get in Touch',
        title: 'Let’s talk about your space.',
        lead: 'Call, message or send an enquiry — whichever suits you. The first consultation is free, carries no obligation, and usually tells you more in twenty minutes than a week of research.',
      },
      cards: {
        call: {
          eyebrow: 'Call the office',
          description: 'Speak to the architect directly. Fastest way to get an answer.',
          copyNumber: 'Copy number',
          copied: 'Copied',
        },
        whatsapp: {
          eyebrow: 'Message us',
          title: 'WhatsApp',
          description: 'Send photos of your space and we will reply with initial thoughts.',
        },
        email: {
          eyebrow: 'Email the team',
          description: 'Best for drawings, floor plans and detailed briefs.',
          action: 'Send an email',
        },
      },
      studio: {
        eyebrow: 'Visit the Office',
        title: 'Come and talk it through in person.',
        lead: 'Our office is in Anjal Nagar, Tiruppur, and we are reachable at any hour. Drop in, or call ahead so the architect is free to sit down with your drawings and your site details.',
        addressLabel: 'Office address',
        directions: 'Get directions',
        hoursLabel: 'Opening hours',
        linesLabel: 'Direct lines',
        socialLabel: 'Follow our work',
        reviewSummary: '{{GOOGLE_RATING}} from {{REVIEW_COUNT}} reviews on Google',
      },
      map: {
        frameTitle: 'Map showing the location of {{BUSINESS_NAME}}',
        cardTitle: '{{BUSINESS_NAME}} — {{CITY}} Office',
        directions: 'Get Directions',
      },
    },

    notFound: {
      eyebrow: 'Error 404',
      title: 'This page has been rearranged.',
      lead: 'The page you were looking for has moved or no longer exists. Here is the quickest way back to what you probably came for.',
      homeAction: 'Back to Home',
    },

    legal: {
      lastUpdated: 'Last updated:',
    },
  },

  /* ==========================================================================
   * 6 · CONTACT FORM
   * ========================================================================== */
  form: {
    title: 'Request your free consultation',
    lead: 'Three quick details is all we need to get started. Everything else is optional — but the more you tell us, the more useful our first reply will be.',

    fields: {
      /*
       * ⚠️ The placeholders below are the most locale-specific strings on the
       * site. The template's defaults were written for an Indian market, which
       * is right — but for a north-Indian one, and they have been changed to
       * examples a Tiruppur or Coimbatore client would recognise. The message
       * example now describes a plot and a house rather than a flat, because
       * this practice's enquiries start with land as often as with rooms.
       */
      name: { label: 'Your name', placeholder: 'e.g. Karthik Raman' },
      phone: {
        label: 'Phone number',
        placeholder: 'e.g. +91 98765 43210',
        hint: 'We will call you back, not add you to a list.',
      },
      email: { label: 'Email address', placeholder: 'e.g. karthik@example.com' },
      service: { label: 'Service you are interested in', placeholder: 'Choose a service' },
      budget: {
        label: 'Approximate budget',
        placeholder: 'Select a range',
        hint: 'An honest range helps us design to it, not over it.',
      },
      date: { label: 'Preferred consultation date' },
      message: {
        label: 'Tell us about your project',
        placeholder:
          'e.g. 2,400 sq ft plot near Avinashi Road. Planning a 3-bedroom house for a family of five, would like the elevation and the interiors done as well.',
        hint: 'Plot or property, approximate area, what you want built, timeline — anything helps.',
      },
    },

    /*
     * Written as help rather than as rebuke, and each one says what to do next
     * rather than what the visitor did wrong. This is the single highest-value
     * form on the site; a scolding validation message costs real enquiries.
     */
    validation: {
      nameRequired: 'Please tell us your name.',
      nameTooShort: 'Please enter your full name.',
      phoneRequired: 'A phone number lets us call you back.',
      phoneInvalid: 'Please check the phone number.',
      emailInvalid: 'Please check the email address.',
      serviceRequired: 'Choose the service you are interested in.',
    },

    privacyNote:
      'Your details stay with our design team. No spam, no reselling, and no sales calls out of the blue.',
    privacyLink: 'Privacy Policy',

    submit: 'Send Enquiry',
    submitting: 'Sending…',

    successTitle: 'Thank you — enquiry received.',
    sendAnother: 'Send another enquiry',

    errorMessage:
      'Something went wrong sending your enquiry. Please call {{PHONE}} or message us on WhatsApp and we will pick it up straight away.',

    /* The trailing space matters — the visitor types straight after it. */
    projectPrefill: 'I’d like something similar to “{project}”. ',
  },

  /* ==========================================================================
   * 7 · SYSTEM STATES
   * ========================================================================== */
  system: {
    loading: 'Loading page…',
    error: {
      eyebrow: 'Something went wrong',
      title: 'This page didn’t load properly.',
      body: 'Sorry — that is our fault, not yours. Reloading usually fixes it. If it does not, please get in touch directly.',
      bodyNamed:
        'Sorry — that is our fault, not yours. Reloading usually fixes it. If it does not, {{BUSINESS_NAME}} would still love to hear from you.',
      retry: 'Reload the page',
      home: 'Back to home',
      contactHeading: 'Reach us directly',
      whatsapp: 'WhatsApp',
    },
  },

  /* ==========================================================================
   * 8 · RISK REVERSAL
   * --------------------------------------------------------------------------
   * ONE list, shown beneath the About page hero and beneath the closing call to
   * action. The two used to be written out separately — same three sentences,
   * different icons — which meant changing the reply time in one place quietly
   * left the other page promising something else.
   *
   * Three is the right number: it clears the three reasons someone hesitates at
   * the last moment (cost, commitment, silence) without turning into a list
   * nobody reads. Add a fourth and the row wraps on a laptop.
   * ========================================================================== */
  /*
   * "A reply within one working day" has been replaced. It is a service-level
   * commitment, and this practice has not published one — what its reviews do
   * say, repeatedly, is that it responds quickly and that the office is open
   * around the clock, which is the same reassurance without inventing a
   * deadline on the client's behalf.
   */
  assurances: [
    { icon: MessageSquare, text: 'Free consultation and site visit' },
    { icon: ShieldCheck, text: 'No obligation, no pressure' },
    { icon: Clock, text: 'Open 24 hours, seven days a week' },
  ],

  /* ==========================================================================
   * 9 · DEVELOPER NOTICES
   * --------------------------------------------------------------------------
   * Addressed to whoever is building the site, not to a visitor. Each one is
   * gated on a config field still being a placeholder, so filling that field in
   * is what removes it — none of these can reach a finished site.
   * ========================================================================== */
  developer: {
    formDemoSuccess: {
      label: 'Demo mode —',
      detail: 'set {field} in {file} to start receiving real enquiries.',
    },
    formDemoFooter: {
      label: 'Demo mode:',
      detail: 'submissions are simulated. Set {field} in {file} to go live.',
    },
    mapUnconfigured:
      'Add your Google Maps embed URL to `location.mapEmbedUrl` in site.config.ts to display the studio location here.',
    legalUnreviewed: {
      label: 'Template text — not yet reviewed.',
      detail:
        'This document is structured scaffolding, not legal advice. Edit it in {file}, have a qualified adviser check it against the law where the studio operates, then set {field} to publish. Setting that date removes this notice.',
    },
  },
};

export default copyConfig;
