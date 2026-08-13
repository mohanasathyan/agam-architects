import type { SiteConfig } from './site.config.types';
// Relative, not the `@/` alias: this module is also imported by vite.config.ts
// (to inject real metadata into index.html at build time), and the alias is not
// available in that context.
import { photo } from '../lib/images';
// Route paths are application structure, not client data — see src/config/routes.ts.
import { routes } from './routes';

/**
 * ============================================================================
 *                      ⭐  THE ONLY FILE YOU MUST EDIT  ⭐
 * ============================================================================
 *
 *  MASTER TEMPLATE — INTERIOR DESIGN
 *
 *  Every business detail on this website is read from this object. Clone the
 *  repository, replace the `{{TOKENS}}` below with the client's real details,
 *  drop their photographs into `/public/images/`, and the entire site — all
 *  five pages, the schema.org markup, the sitemap, the share cards, the
 *  WhatsApp deep links and the colour system — updates itself.
 *
 *  ---------------------------------------------------------------------------
 *  HOW PLACEHOLDERS WORK
 *  ---------------------------------------------------------------------------
 *  Any string of the form `{{SOMETHING}}` is treated as "not yet filled in".
 *
 *   • Text placeholders render as-is, so unfilled fields are impossible to miss
 *     during a client review.
 *   • Image placeholders (`{{HERO_IMAGE}}`) automatically render an elegant,
 *     on-brand SVG in place of a broken image — the site looks finished on day
 *     one, even with zero photography.
 *   • Link placeholders (`{{INSTAGRAM}}`) are detected and rendered as inert,
 *     so you never ship a dead link.
 *
 *  Marketing copy elsewhere in `src/data/` can embed tokens too — for example
 *  "Serving {{CITY}} since {{FOUNDING_YEAR}}" — and they are interpolated from
 *  this config at render time. See `src/lib/tokens.ts` for the token registry.
 *
 *  ---------------------------------------------------------------------------
 *  THE TWO KINDS OF TOKEN — the distinction that matters
 *  ---------------------------------------------------------------------------
 *   • FILLABLE — the token is the WHOLE value of a field:
 *         year: '{{MILESTONE_1_YEAR}}'
 *     Replace the string. Nothing else is needed.
 *
 *   • REGISTERED — the token is embedded inside a sentence:
 *         'Serving {{CITY}} since {{FOUNDING_YEAR}}'
 *     There is no string to replace, so it can only be resolved through the
 *     registry in `src/lib/tokens.ts`. An embedded token whose key is NOT in
 *     that registry can never be filled in by anyone, and would ship the raw
 *     `{{TOKEN}}` to the live site.
 *
 *  `npm run build` FAILS on that second case and names the file and line. If
 *  you add a new token to copy, add the field here and map it in
 *  `buildRegistry()` — or restructure the copy so the token is the whole value.
 *
 *  As a final safety net, a production build strips any token that is still
 *  unresolved and tidies the punctuation around it, so a missed field shortens
 *  a sentence rather than printing `{{FOUNDER_NAME}}` at a visitor. The dev
 *  server keeps showing them, which is what makes them reviewable.
 *
 *  ---------------------------------------------------------------------------
 *  GO-LIVE CHECKLIST
 *  ---------------------------------------------------------------------------
 *   1. Replace every `{{TOKEN}}` in this file.
 *   2. Add images to `/public/images/` and point `media` at them.
 *   3. Replace `/public/favicon.svg` + `/public/apple-touch-icon.png`.
 *   4. Set `seo.siteUrl` to the live domain (no trailing slash).
 *   5. Set `forms.endpoint` to a real form endpoint.
 *   6. Run `npm run build` — robots.txt and sitemap.xml are generated from
 *      seo.siteUrl, and the build warns loudly if it is still a placeholder.
 *      The build also FAILS on any token that no configuration could ever fill,
 *      and lists every field still left as a placeholder.
 *   7. Review `src/data/*` — services, projects, FAQs and testimonials.
 * ============================================================================
 */
export const siteConfig: SiteConfig = {
  /* ==========================================================================
   * 1 · BUSINESS IDENTITY
   * ========================================================================== */
  business: {
    name: 'Agam Architects & Interiors',
    legalName: 'Agam Architects & Interiors',
    /* Their own positioning line: "Architecture | Interior | Construction". */
    tagline: 'Architecture · Interior · Construction',
    /*
     * Written only from the practice's own published description: eco-friendly
     * environments for sustainable living, ideas and concepts turned into
     * functional spaces, residential and commercial projects delivered end to
     * end from planning and architecture through construction and interiors.
     */
    description:
      'An architecture, construction and interior design practice creating eco-friendly environments for sustainable living — turning ideas and concepts into functional, thoughtfully designed spaces. Residential and commercial projects are delivered end to end, from planning and architecture through construction and interior works.',
    /* Not published anywhere we could verify — left blank on purpose. */
    foundingYear: '{{FOUNDING_YEAR}}',
    /* No published price band, so the schema omits `priceRange` entirely. */
    priceRange: '',
    /* Google Business Profile, read from the supplied prospect brief. */
    rating: '5.0',
    reviewCount: '101',
    /*
     * Quoted on the About page, in the home page pull-quote attribution and in
     * the founder photograph's alt text — so it is defined once, here.
     */
    founder: {
      name: 'Ar. Surendhar',
      role: 'Founder & Lead Architect',
      credential: 'Agam Architects, Constructions & Interiors',
    },
  },

  /* ==========================================================================
   * 1b · HEADLINE COMMERCIAL FACTS
   * --------------------------------------------------------------------------
   * Each of these is quoted in running prose in more than one place. Include
   * the unit in the value — "5 years", not "5" — because they are dropped
   * straight into a sentence.
   * ========================================================================== */
  facts: {
    warrantyYears: '{{WARRANTY_YEARS}}',
    priceStarting: '{{PRICE_STARTING}}',
    priceFullHome: '{{PRICE_FULL_HOME}}',
    timelineRoom: '{{TIMELINE_ROOM}}',
    timelineHome: '{{TIMELINE_HOME}}',
    timelineDesign: '{{TIMELINE_DESIGN}}',
  },

  /* ==========================================================================
   * 2 · CONTACT  —  drives every call, WhatsApp and mail link on the site
   * ========================================================================== */
  contact: {
    phone: '+91 82487 10026',
    phoneHref: '+918248710026', // digits only, e.g. +919876543210
    /* Only one published number, so the secondary line stays blank. */
    phoneAlt: '{{PHONE_ALT}}',
    email: 'agamarchitects@yahoo.com',
    whatsapp: '918248710026', // e.g. 919876543210 — no +, spaces or dashes
    whatsappMessage:
      "Hello {{BUSINESS_NAME}}, I'd like to discuss an interior design project. Could we schedule a consultation?",
  },

  /* ==========================================================================
   * 3 · LOCATION & SERVICE AREA
   * ========================================================================== */
  location: {
    addressLine1: '16/2, 3rd St, Sivan Theatre Rd',
    addressLine2: 'Anjal Nagar',
    city: 'Tiruppur',
    state: 'Tamil Nadu',
    postalCode: '641602',
    country: 'India',
    countryCode: 'IN',
    /*
     * Both URLs are BUILT FROM THE VERIFIED POSTAL ADDRESS above — nothing is
     * guessed. Swap in the Google Business Profile's own share/embed URLs
     * (Share → Embed a map) when they are available; the address query is the
     * honest stand-in until then, and no coordinates are asserted.
     */
    mapEmbedUrl:
      'https://www.google.com/maps?q=Agam%20Architects%20%26%20Interiors%2C%2016%2F2%2C%203rd%20St%2C%20Sivan%20Theatre%20Rd%2C%20Anjal%20Nagar%2C%20Tiruppur%2C%20Tamil%20Nadu%20641602&output=embed',
    mapLink:
      'https://www.google.com/maps/search/?api=1&query=Agam%20Architects%20%26%20Interiors%2C%2016%2F2%2C%203rd%20St%2C%20Sivan%20Theatre%20Rd%2C%20Anjal%20Nagar%2C%20Tiruppur%2C%20Tamil%20Nadu%20641602',
    /* No public review-page URL supplied — the "read our reviews" links stay off. */
    reviewLink: '{{GOOGLE_REVIEW_LINK}}',
    /* Never guessed. Left blank so the `geo` node is omitted from the schema. */
    latitude: '{{LATITUDE}}',
    longitude: '{{LONGITUDE}}',
    /* Offices and service area exactly as published by the practice. */
    serviceAreas: [
      'Tiruppur',
      'Coimbatore',
      'Bengaluru',
      'Chennai',
      'Erode',
      'Tamil Nadu',
    ],
  },

  /* ==========================================================================
   * 4 · BUSINESS HOURS  —  also emitted as openingHoursSpecification schema
   * ========================================================================== */
  /*
   * The Google Business Profile lists "Open 24 hours", Monday to Sunday.
   * `00:00`–`23:59` is the schema.org convention for an all-day opening, and
   * `groupedHours()` renders that exact pair as "Open 24 hours" rather than as
   * a literal clock range.
   */
  hours: [
    { day: 'Monday', opens: '00:00', closes: '23:59' },
    { day: 'Tuesday', opens: '00:00', closes: '23:59' },
    { day: 'Wednesday', opens: '00:00', closes: '23:59' },
    { day: 'Thursday', opens: '00:00', closes: '23:59' },
    { day: 'Friday', opens: '00:00', closes: '23:59' },
    { day: 'Saturday', opens: '00:00', closes: '23:59' },
    { day: 'Sunday', opens: '00:00', closes: '23:59' }, // null = closed
  ],

  /* ==========================================================================
   * 5 · SOCIAL PROFILES  —  set `url: ''` to remove an icon entirely
   * ========================================================================== */
  /*
   * Only the Instagram handle (@agam.architects) was supplied as something a
   * URL can be built from. LinkedIn and Facebook pages are known to exist but
   * no address for either was provided, and a guessed vanity URL is a dead
   * link — so those icons are removed rather than shipped broken. Paste the
   * real profile URLs in and each icon returns automatically.
   */
  social: [
    { platform: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/agam.architects/' },
    { platform: 'facebook', label: 'Facebook', url: '' },
    { platform: 'youtube', label: 'YouTube', url: '' },
    { platform: 'linkedin', label: 'LinkedIn', url: '' },
    { platform: 'pinterest', label: 'Pinterest', url: '' },
  ],

  /* ==========================================================================
   * 6 · BRAND MARKS
   * --------------------------------------------------------------------------
   * If you leave the logo images as tokens, the navbar and footer fall back to
   * a beautifully-set typographic wordmark built from `wordmark` + `monogram`.
   * Many luxury studios prefer this — it is not a downgrade.
   * ========================================================================== */
  /*
   * THE PRACTICE'S OWN LOGO, cut out of the supplied artwork — and cut TWICE,
   * because one file cannot serve both grounds honestly.
   *
   * The artwork was drawn for a pure black background: it has a wide warm glow
   * around it, and its bevels are shaded down to near-black to sell the 3D. On
   * black both read correctly. Off black, they fight each other — the glow and
   * the dark bevels sit at the same brightness and the same distance from the
   * lettering, so no single threshold separates them. Pick a tight one and the
   * dark half of every stroke drops out, leaving the background showing through
   * the letters as black lines; pick a loose one and the glow comes too, which
   * on cream is a mustard smudge.
   *
   * ONE file, on every ground, cut by CONNECTIVITY rather than by brightness.
   *
   * Every brightness threshold failed the same way. The bevel on each stroke is
   * shaded almost to black, so a threshold tight enough to exclude the
   * background also excluded the bevels — and the background then showed
   * through the middle of the letters as black blotches. Loosen it until the
   * bevels survive and the surrounding glow, which is brighter than they are,
   * comes too.
   *
   * The two are separable, just not by brightness. The background is one region
   * touching the frame edge; the bevels are walled off from it by the bright
   * edges of the letters they belong to. So the background is flood-filled in
   * from the border and everything it cannot reach is artwork — bevels included,
   * however dark. The glow floods away with it because the fill tests each pixel
   * against an estimated background plate, not against black.
   *
   * The bevels are then lifted onto a gold ramp, so the darkest pixel in the
   * finished mark is a bronze and never a black line.
   *
   * Rendered at 800px for a mark shown ~170px wide: a 3× phone screen asks for
   * ~510px, and the earlier 440px asset was being scaled UP on those devices,
   * which is what made it look soft.
   *
   * ⚠️ Recovered from a flattened render. If the practice can supply the logo
   * with a real alpha channel — a layered PNG, or the vector — drop it in here
   * and the recovery step goes away entirely.
   *
   * The logo already reads "AGAM Architects", so the typographic wordmark and
   * the tagline are NOT drawn beside it. Setting a business's name twice — once
   * inside the logo, once as text next to it — is the most common way a header
   * ends up looking unfinished. Both fields stay filled in because the alt
   * text, the schema, the share card and the browser tab all still read them;
   * they are simply no longer rendered.
   */
  brand: {
    /*
     * The practice's mark, taken from the supplied artwork UNMODIFIED except for
     * scale and the lifted sub-line below.
     *
     * The supplied PNG is colour type 6 and already carries a clean matte — 77%
     * fully transparent, 21% fully opaque, 1.7% antialiased edge. Earlier passes
     * read only its RGB channels, mistook the colour sitting under the transparent
     * pixels for a glow on a black ground, and rebuilt a matte the file already
     * had. That reconstruction is what rounded the cap's corners and ate a bay out
     * of the frame. Nothing was wrong with the artwork.
     *
     * So the alpha is taken as given and the geometry is never re-derived, which
     * is the only way to guarantee the mark is not distorted. The only processing
     * is a premultiplied area-average downscale.
     *
     * 694px wide for a mark that renders at most 195 CSS px, so ~3.6x — past any
     * device pixel ratio, and the reason it cannot pixelate. It is a photographic
     * gold gradient, so PNG cannot get it much under 130KB; a WebP export would be
     * roughly a quarter of that.
     *
     * ---------------------------------------------------------------------
     * LETTERSPACED — the one edit made to the supplied artwork
     * ---------------------------------------------------------------------
     * "AGAM" was drawn with the letters all but touching: 2px between the
     * monogram and the A, 6px between G-A and A-M, against a 114px cap height.
     * At header size that is under one device pixel and the wordmark closed up
     * into a single gold shape.
     *
     * The glyphs were TRANSLATED apart, never redrawn: +18px after the
     * monogram, +12px at each letter pair, so clearances now run 18-22px
     * (~0.16em). Every pixel of the artwork — bevels, gradient, matte — is
     * byte-identical to the file the practice supplied; only the gaps changed.
     * The canvas grew with the tracking, 640 → 694, which is why the aspect and
     * the sub-line percentages below read differently to earlier revisions.
     *
     * One file for both tones, deliberately: swapping `src` mid-scroll would pop
     * an uncached second image into the bar.
     */
    logo: {
      src: '/logo.png',
      alt: 'Agam Architects & Interiors',
      width: 694,
      height: 310,
      label: 'Logo',
    },
    /* The same file. One mark, one framing, nothing to jump on scroll. */
    logoLight: {
      src: '/logo.png',
      alt: 'Agam Architects & Interiors',
      width: 694,
      height: 310,
      label: 'Logo',
    },
    wordmark: '{{BUSINESS_NAME}}',
    /* Not drawn — the logo image carries the mark. */
    monogram: '{{MONOGRAM}}',
    /*
     * Lifted out of the raster and set live. Measured on the artwork: the
     * sub-line is 12.6% of the mark's height, so a 48px logo gave it a 5px cap
     * height and it smeared at every size. As text it is sharp at any scale, and
     * the letters are distributed across the box they used to occupy — so they
     * cannot crowd or merge no matter how small the bar gets.
     */
    logoSubline: 'ARCHITECTS',
    /*
     * Re-measured against the letterspaced artwork (640 → 694 wide). The box is
     * the SAME box in absolute pixels, carried along by the letterspacing: its
     * left edge moved with the A it sits under (+18px) and its right edge with
     * the M (+54px), so the sub-line still starts and ends exactly under the
     * wordmark. `size` fell from 8.25 to 7.61 for the same reason — it is a
     * share of the width, and the width grew while the type did not.
     *
     * The letters are distributed across that wider box, so "ARCHITECTS" tracks
     * out by the same proportion the wordmark above it did.
     *
     * `bottom` is NEGATIVE on purpose. At the artwork's own 0.7% the sub-line's
     * caps began 22px under AGAM — 19% of the cap height, which at a 48px header
     * mark is three and a half screen pixels and reads as crowding. -6% opens
     * that to 43px, 36% of the cap, which is the airy end of the range a
     * sub-line normally sits in. Down is the only direction available: the baked
     * baseline already sat at the foot of the image box, so it necessarily means
     * hanging past it. The overhang is 19px of artwork — 2.9px on the scrolled
     * header, 5.2px on the mobile mark — and nothing on the logo's ancestor
     * chain clips, so it simply draws.
     *
     * This is about as far as the number should go. The sub-line now hangs ~20px
     * below the monogram's own foot; much beyond that and it stops reading as
     * part of the lockup and the mark starts to look bottom-heavy in a bar that
     * centres the IMAGE box, not the ink. More air than this wants transparent
     * rows added to the PNG instead, so the box grows with the type.
     */
    logoSublineBox: { left: 26.0, right: 0.83, bottom: -6.0, size: 7.61 },
  },

  /* ==========================================================================
   * 7 · DESIGN TOKENS
   * --------------------------------------------------------------------------
   * These are written to CSS custom properties on <html> at runtime, so every
   * Tailwind utility (`bg-canvas`, `text-accent`, …) re-themes instantly.
   * Keep contrast ratios in mind: `inkMuted` on `canvas` must stay ≥ 4.5:1.
   * ========================================================================== */
  theme: {
    colors: {
      canvas: '#FAF8F5',
      surface: '#FFFFFF',
      surfaceMuted: '#F4F1EC',
      ink: '#222222',
      inkMuted: '#666666',
      accent: '#B8860B',
      /* Darkened gold for TEXT on light surfaces — 5.0:1 vs canvas (WCAG AA). */
      accentStrong: '#8A6508',
      /* Solid gold fills that carry white labels — 4.68:1 with white (WCAG AA). */
      accentButton: '#966D0A',
      accentHover: '#7E5C07',
      /*
       * Label colour on the solid gold fills. White, per the approved design —
       * which is why `accentButton` above is a deeper gold than the brand
       * `accent`: white on #B8860B would be 3.25:1, but on #966D0A it is
       * 4.68:1, and on the #7E5C07 hover state 6.14:1. Same look, AA clean.
       */
      accentContrast: '#FFFFFF',
      border: '#ECECEC',
      contrast: '#1A1917',
      contrastInk: '#F5F1EA',
    },
    fonts: {
      display: "'Playfair Display', 'Times New Roman', serif",
      body: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    },
    radius: 2,
  },

  /* ==========================================================================
   * 8 · IMAGERY
   * --------------------------------------------------------------------------
   * Every image is either:
   *   photo('photo-…')        a CDN photograph — automatically responsive
   *   '/images/hero.jpg'      your own file in /public/images
   *   '{{TOKEN}}'             unfilled — renders branded placeholder artwork
   *
   * The defaults below are a curated, tonally-matched luxury interior set so
   * the template presents beautifully out of the box. SWAP THEM for the
   * client's own photography before launch (see `src/lib/images.ts`).
   *
   * Recommended sizes when self-hosting (2× for retina):
   *   hero            2400 × 1600   landscape, calm area lower-left for text
   *   studioDetail    1400 × 1050   materials / samples, contact page
   *   aboutPrimary    1400 × 1750   portrait
   *   aboutSecondary  1200 × 900    landscape
   *   founder         1200 × 1500   portrait, eye-line in the upper third
   *   ctaBackdrop     2400 × 1200   landscape, low detail (text sits on top)
   *   pageHeaders     2400 × 1200   landscape, works under a dark scrim
   * ========================================================================== */
  media: {
    /*
     * SELF-HOSTED, on purpose. Resized — never cropped — from the supplied
     * 4000×2252 master into five widths and three formats. See
     * `public/images/README.md`, which also records the measured text-contrast
     * figures the overlay was tuned to.
     *
     * `widths` is what makes a local file responsive at all. Without it the
     * full master goes to every phone and is then squeezed by the browser's own
     * low-quality downscaler, which is the usual reason a self-hosted hero
     * looks *softer* than a CDN one as well as slower.
     */
    hero: {
      src: '/images/hero.jpg',
      /*
       * AVIF first, WebP second, the `src` JPEG as the universal fallback.
       * Same image in all three; at 1920px it costs 106 KB / 165 KB / 334 KB
       * respectively. See `formats` in site.config.types.ts.
       */
      formats: ['avif', 'webp'],
      /*
       * No `{{BUSINESS_NAME}} in {{CITY}}` tail on this one. `tClean` strips
       * unfilled tokens and tidies the orphaned preposition, which would leave
       * the alt ending on a bare "…fireplace, designed". Alt text should
       * describe the image anyway — the brand and city are already in the
       * <h1>, the <title> and the LocalBusiness schema.
       */
      alt: 'Contemporary living room with a coral velvet sofa, black-and-white striped armchair, brass arc lamp and a gold-framed glass partition',
      /*
       * 16:9 (1.7762). This matters for the crop: at 1920×1080 the frame is
       * almost exactly the image's own ratio, so desktop shows the composition
       * essentially whole.
       */
      width: 4000,
      height: 2252,
      /*
       * 3840 is the top of the ladder — the largest width the 4000px master can
       * fill without upscaling, and what a 4K display asking for 100vw needs.
       */
      widths: [768, 1280, 1920, 2560, 3840],
      label: 'Hero',
    },
    /*
     * ALT TEXT, everywhere in this block: rewritten to describe the PHOTOGRAPH
     * and nothing else. The defaults read "…in a {{BUSINESS_NAME}} project",
     * which turns a library photograph into a claim of authorship the moment a
     * real practice's name is dropped into it.
     */
    studioDetail: {
      src: photo('photo-1586798271453-2421dcccc277'),
      alt: 'Brushed brass tapware against honed marble',
      width: 1400,
      height: 1050,
      label: 'Studio detail',
    },
    aboutPrimary: {
      src: photo('photo-1674542572845-7875fa71f1ca'),
      alt: 'Warm neutral interior with sheer drapery and brass detailing',
      width: 1400,
      height: 1750,
      label: 'About',
    },
    aboutSecondary: {
      src: photo('photo-1634547476021-c1155c01616c'),
      alt: 'Cream living room with a travertine table and olive foliage',
      width: 1200,
      height: 900,
      label: 'Studio',
    },
    /*
     * DELIBERATELY BLANK. A library portrait sitting above a letter signed in
     * a named, real architect's hand is the quietest untruth a demo can carry,
     * so the slot renders the branded placeholder until the practice supplies
     * their own photograph of Ar. Surendhar.
     */
    founder: {
      src: '{{FOUNDER_PHOTO}}',
      alt: 'Portrait of {{FOUNDER_NAME}}',
      width: 1200,
      height: 1500,
      label: 'Founder',
    },
    philosophy: {
      src: photo('photo-1724100688235-5ae39e7d9a84'),
      alt: 'Late afternoon light falling across a softly furnished interior',
      width: 1400,
      height: 1750,
      label: 'Philosophy',
    },
    materials: {
      src: photo('photo-1683462979098-b1a67a362322'),
      alt: 'Close-up of marble, brass and lacquered joinery finishes',
      width: 1400,
      height: 1050,
      label: 'Materials',
    },
    ctaBackdrop: {
      src: photo('photo-1774551351897-c64cd76a7c22'),
      alt: 'Warmly lit evening living room',
      width: 2400,
      height: 1200,
      label: 'CTA',
    },
    /*
     * Full-bleed backdrops for the light content bands. Deliberately pale and
     * uncluttered — they render under an ~88% canvas wash, so their only job
     * is to stop large light areas reading as flat colour.
     */
    backdrops: {
      soft: {
        src: photo('photo-1723257131566-c331ac692297'),
        alt: '',
        width: 2400,
        height: 1600,
        label: 'Backdrop',
      },
      warm: {
        src: photo('photo-1715639116465-92add34d121f'),
        alt: '',
        width: 2400,
        height: 1600,
        label: 'Backdrop',
      },
    },
    /*
     * SELF-HOSTED, like the hero, and for the same reason: these two are shown
     * superimposed and must stay pixel-aligned, which is not something to hand
     * to a CDN that may crop either one independently.
     *
     * Both masters are 4000×2250 — the SAME dimensions, which is what makes the
     * alignment exact. Resized only, never cropped, into four widths and three
     * formats each. See `public/images/README.md`.
     */
    transformation: {
      before: {
        src: '/images/before.jpg',
        formats: ['avif', 'webp'],
        alt: 'A double-height living room as a bare shell — white walls, polished stone floor and no furniture',
        width: 4000,
        height: 2250,
        /*
         * 2560 tops the ladder here, not 3840 as on the hero. The frame is laid
         * out inside a content container rather than full-bleed, so the widest
         * it is ever asked for is ~1232 CSS px — 2464 device px on a 2× display.
         * A 3840 variant could never be selected.
         */
        widths: [768, 1280, 1920, 2560],
        label: 'Before',
      },
      after: {
        src: '/images/after.jpg',
        formats: ['avif', 'webp'],
        alt: 'The same room fully fitted out — curved cream sectional, sculptural brass staircase, crystal chandelier, marble coffee table and a linear fireplace',
        width: 4000,
        height: 2250,
        widths: [768, 1280, 1920, 2560],
        label: 'After',
      },
    },
    pageHeaders: {
      services: {
        src: photo('photo-1699239116624-85268dce7377'),
        alt: 'Living room with tan leather seating, fluted panelling and an arched opening',
        width: 2400,
        height: 1200,
        label: 'Services',
      },
      projects: {
        src: photo('photo-1697457751529-f29bda48cb61'),
        alt: 'Calm cream living room with arched shelving and boucle seating',
        width: 2400,
        height: 1200,
        label: 'Projects',
      },
      about: {
        src: photo('photo-1665002164383-a87e02d46034'),
        alt: 'Sunlit family living room in a warm neutral palette',
        width: 2400,
        height: 1200,
        label: 'About',
      },
      contact: {
        src: photo('photo-1697947656193-a87d460b5fb5'),
        alt: 'Contemporary living room in soft taupe and cream tones',
        width: 2400,
        height: 1200,
        label: 'Contact',
      },
    },
  },

  /* ==========================================================================
   * 9 · SEO
   * ========================================================================== */
  seo: {
    /*
     * The practice's own published domain. Point this at the preview URL
     * instead if the demo is deployed somewhere else — the canonical tag, the
     * sitemap and the share card all follow it.
     */
    siteUrl: 'https://agamarchitects.com',
    titleTemplate: '%s | {{BUSINESS_NAME}}',
    defaultTitle: '{{BUSINESS_NAME}} — Architecture, Interiors & Construction in {{CITY}}',
    /*
     * Copy tip: put tokens at the END of a clause, not as the subject of one.
     * `tClean` strips unfilled tokens from metadata, so "{{BUSINESS_NAME}}
     * delivers…" would degrade to a sentence with no subject, whereas this
     * phrasing still reads correctly in either state.
     */
    defaultDescription:
      'Architecture, interior design and construction in {{CITY}} — planning and elevation, turnkey residential and commercial projects, modular kitchens and eco-friendly, sustainable design. Book a free consultation with {{BUSINESS_NAME}}.',
    ogImage: '{{OG_IMAGE}}',
    twitterHandle: '{{TWITTER_HANDLE}}',
    locale: 'en_IN',
    pages: {
      home: {
        path: routes.home,
        title: '{{BUSINESS_NAME}} — Architecture, Interiors & Construction in {{CITY}}',
        description:
          'Eco-friendly architecture, interior design and construction across Tamil Nadu. Planning and elevation, turnkey residential and commercial projects and modular kitchens, delivered end to end. Book a free consultation.',
      },
      services: {
        path: routes.services,
        title: 'Architecture & Interior Design Services',
        description:
          'Architectural design and elevation, residential and commercial interiors, modular kitchens, construction and turnkey delivery, sustainable design and space planning in {{CITY}}. Explore the full range from {{BUSINESS_NAME}}.',
      },
      projects: {
        path: routes.projects,
        title: 'Design Directions',
        description:
          'The design directions {{BUSINESS_NAME}} works in — residential, commercial, kitchens, workplaces and renovation. A reference gallery to help you describe the look you are after.',
      },
      about: {
        path: routes.about,
        title: 'About the Practice',
        description:
          'The practice behind {{BUSINESS_NAME}}, led by Ar. Surendhar. Our approach to eco-friendly design, our philosophy and the process we follow on every architecture and interior project in {{CITY}}.',
      },
      contact: {
        path: routes.contact,
        title: 'Contact & Free Consultation',
        description:
          'Talk to {{BUSINESS_NAME}} about your project. Call {{PHONE}}, message us on WhatsApp, or book a free consultation at our {{CITY}} office.',
      },
      privacy: {
        path: routes.privacy,
        title: 'Privacy Policy',
        description:
          'How {{BUSINESS_NAME}} collects, uses and protects the information you share through this website and when enquiring about an interior design project.',
      },
      terms: {
        path: routes.terms,
        title: 'Terms of Service',
        description:
          'The terms on which {{BUSINESS_NAME}} provides this website and its interior design services — quotations, timelines, warranty and ownership.',
      },
      notFound: {
        path: routes.notFound,
        title: 'Page Not Found',
        description: 'The page you were looking for has moved or no longer exists.',
      },
    },
  },

  /* ==========================================================================
   * 10 · FORMS
   * --------------------------------------------------------------------------
   * While `endpoint` is still a token the contact form runs in DEMO MODE: it
   * validates, animates and shows the success state without sending anything.
   * Paste a Formspree / Web3Forms / Basin URL here to go live.
   * ========================================================================== */
  forms: {
    endpoint: '{{FORM_ENDPOINT}}',
    /*
     * Each band is a WHOLE-STRING placeholder, so the client writes the entire
     * label — currency, wording and all: "Under ₹5 lakh", "₹5–10 lakh",
     * "Above ₹50 lakh".
     *
     * Three of these already worked that way and two wrapped the token in
     * prose ("Under {{BUDGET_BAND_1}}"). That was not a stylistic difference:
     * a token embedded in a sentence is only resolvable through the registry,
     * and these have no registry entry — so those two could never be filled in
     * and would have shipped the raw token to a live site. Making the array
     * uniform also lets a client use a currency symbol or a band structure the
     * template never anticipated.
     */
    /*
     * EMPTY, and that is what switches the budget field off in the contact
     * form. The practice publishes no price bands anywhere, and inventing five
     * of them would put figures in a prospect's mouth that they never quoted.
     * Fill this array in — whole labels, currency and all — and the field
     * reappears with no other change.
     */
    budgetOptions: [],
    successMessage:
      "Thank you — your enquiry has reached our design team. We'll be in touch within one business day.",
  },

  /* ==========================================================================
   * 10b · ANALYTICS
   * --------------------------------------------------------------------------
   * Leave these as tokens and the site ships with NO analytics at all — no
   * third-party script, no cookies, no `dataLayer`, no click listener. Paste a
   * real ID in and conversion tracking starts on the next load; nothing else
   * needs to change.
   *
   * Normally you want ONE of these. GTM alone is the usual choice, with the
   * GA4 tag configured inside the container. Filling in both loads both, and
   * if the container also reports to the same GA4 property you will count
   * every enquiry twice.
   *
   * Conversions tracked out of the box: WhatsApp, click-to-call, email,
   * consultation/quote CTAs and contact form submissions. See
   * `src/lib/analytics.ts` — no per-button wiring is needed.
   *
   * ⚠️ Enabling analytics means setting cookies. Update the "Cookies and
   * measurement" section of `src/data/legal.ts` to name the tools you turn on.
   * ========================================================================== */
  analytics: {
    ga4MeasurementId: '{{GA_MEASUREMENT_ID}}',
    gtmContainerId: '{{GTM_CONTAINER_ID}}',
  },

  /* ==========================================================================
   * 11 · FEATURE SWITCHES
   * ========================================================================== */
  features: {
    floatingWhatsApp: true,
    floatingCall: true,
    backToTop: true,
    /*
     * Off, because the approved hero reference has the navigation sitting on
     * the top edge of the photograph with no strip above it. Flip to `true` to
     * bring it back — the copy below is kept ready for that.
     */
    announcementBar: false,
    announcementText:
      'Now booking {{CURRENT_SEASON}} projects in {{CITY}} — complimentary design consultation.',
    mapEmbed: true,
    testimonials: true,
  },

  /* ==========================================================================
   * 12 · GLOBAL CALL-TO-ACTION COPY
   * ========================================================================== */
  cta: {
    primary: 'Book Free Consultation',
    secondary: 'View Our Projects',
    tertiary: 'Request a Quote',
    call: 'Call Now',
    whatsapp: 'WhatsApp Us',
  },

  /* ==========================================================================
   * 13 · HERO COPY
   * --------------------------------------------------------------------------
   * The first words a visitor reads. Kept here rather than in `Hero.tsx` for
   * the same reason as everything else in this file: cloning the template for a
   * new client must never mean editing a component.
   * ========================================================================== */
  heroCopy: {
    /*
     * The headline is three deliberate lines, not one string that wraps.
     *
     * A wrapping headline breaks wherever the column width happens to put it,
     * which at display sizes routinely orphans a word or splits a phrase that
     * should stay together. Three explicit parts give the same break on every
     * screen — and let the middle line carry the brand gold without any markup
     * living in the config.
     */
    headlineLead: 'Design Your',
    headlineAccent: 'Dream Home',
    headlineTail: 'With Us',
    subheadline:
      'Beautiful interiors. Hassle-free experience. End-to-end solutions that truly reflect you.',
    /*
     * Separate from `cta.primary` on purpose. The navbar keeps "Book Free
     * Consultation"; the hero asks for a quote. Two different asks on one
     * screen is deliberate — the header commits to time, the hero to a number.
     */
    ctaLabel: 'Get Free Quote',
  },

  /* ==========================================================================
   * 14 · TRANSFORMATION SLIDER COPY
   * --------------------------------------------------------------------------
   * The before/after comparison on the home page. The images themselves live in
   * `media.transformation` above; this is only the words around them.
   * ========================================================================== */
  transformationCopy: {
    eyebrow: 'Before & After',
    title: 'See the Transformation',
    lead: 'Drag the slider to compare a bare shell with the same space fully designed, built and furnished — the difference an end-to-end fit-out makes.',
    /*
     * Deliberately plain. These badges sit ON the photograph, so anything
     * longer competes with the picture — and the picture is the argument.
     */
    beforeLabel: 'Before',
    afterLabel: 'After',
    hint: 'Drag to compare',
    /*
     * What a screen reader announces in place of the visual "drag" hint, which
     * describes a gesture a keyboard user cannot perform. Names the control,
     * not the input — the arrow keys work here just as well as a finger does.
     */
    handleLabel: 'Before and after comparison',
  },
};

export default siteConfig;
