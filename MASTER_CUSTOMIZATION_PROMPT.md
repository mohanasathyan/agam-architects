# MASTER CUSTOMIZATION PROMPT

## Prospect Demo Website — Clone & Customize

You are customizing a FRESH CLONE of this master website template for ONE prospect.

Read `CLIENT_BRIEF.md` completely before editing.

Your goal:

**Create a polished, accurate, functional prospect demo while preserving the master template exactly where instructed.**

---

## 1. SOURCE OF TRUTH

Use:

1. This prompt
2. `CLIENT_BRIEF.md`
3. Explicitly verified prospect information

Never guess.

Never invent business information.

Never fabricate:

- reviews/testimonials
- ratings/review counts
- awards/certifications
- years of experience
- projects/client names
- statistics
- prices
- guarantees
- team members
- locations served
- phone/email/socials
- addresses
- URLs
- Google Maps information
- any other factual claim

If information is missing:

**Remove/disable it or keep neutral generic content. Never guess.**

Verified information must be used exactly as supplied.

---

## 2. DO NOT REDESIGN

This is a customization task, NOT a redesign.

Preserve the master's:

- layout
- sections
- typography
- colors
- spacing
- components
- animations
- buttons
- cards
- imagery
- responsiveness
- overall visual system

Do not add unnecessary libraries or rebuild working components.

Make the minimum changes necessary.

---

# 3. LOCKED MASTER CONTENT — DO NOT CHANGE

The following must remain **EXACTLY the same as the master template** unless I explicitly instruct otherwise:

### HERO

Keep exactly:

- headline
- supporting text
- CTA
- hero image
- layout
- styling
- spacing
- animations

### SECTION BELOW HERO

Keep exactly:

- text
- layout
- images
- cards
- statistics
- styling
- spacing

### STUDIO GLANCE

Keep exactly:

- title
- text
- layout
- images
- statistics
- styling
- spacing

### FOUR STATISTIC BOXES

Keep exactly:

- all 4 boxes
- numbers
- labels
- icons
- order
- layout
- styling

**Do NOT customize, rewrite, replace, remove, reorder, or personalize any of these.**

These are locked master-template content.

---

# 4. LOGO RULES

### Desktop header

Logo must be **TOP-LEFT**.

### Mobile header

Logo must be **CENTERED**.

### Home page branding

Business name must appear:

**LOGO**
**BUSINESS NAME**

The logo is ABOVE the business name.

The complete group must be CENTERED.

If a verified prospect logo exists, use it without distortion.

---

# 5. PROSPECT CUSTOMIZATION

Customize verified prospect information wherever applicable:

- business name
- logo
- favicon
- business description
- services
- address
- city/state/postal code
- phone
- WhatsApp
- email
- verified social profiles
- Google Maps
- CTA destinations
- domain
- SEO metadata
- Open Graph metadata
- site/app identity
- structured data

Remove old master-template business information everywhere it appears.

---

# 6. IMAGES

**KEEP MASTER TEMPLATE IMAGES.**

Do not search, download, generate, or replace images unless I explicitly provide replacement images and tell you to use them.

However, fix broken image paths/imports so existing images actually load.

Never describe generic master images as the prospect's real projects.

Never invent project names around them.

---

# 7. SERVICES / CONTENT

Use only verified prospect services.

Remove clearly irrelevant services.

Do not invent services.

Generic master copy may remain if it:

- fits the business
- contains no false claim
- contains no old business information
- does not imply master images are prospect work

Do not rewrite content unnecessarily.

---

# 8. PROJECTS / REVIEWS / STATS

### Projects

Never invent projects or project results.

If real prospect projects are not supplied, do not present generic master images as completed prospect projects.

### Testimonials

Only use genuine verified testimonials.

If none exist, remove/disable the testimonial content.

### Statistics

Never invent prospect statistics.

Exception: the four locked master statistic boxes MUST remain unchanged.

---

# 9. FORMS

Never invent form options.

Especially check:

- budget
- project type
- services
- timeline
- property type
- location

If a field requires unsupported prospect information, **remove/disable that field**.

Do not invent budget ranges or other options.

---

# 10. CONTACT + LINKS

Use only verified information.

### Phone

Use correct `tel:` link.

### WhatsApp

Use correct verified WhatsApp destination.

### Email

Use correct `mailto:` link.

Visible text must NEVER display raw `mailto:`.

Example:

GOOD: `Email Us`

BAD: `mailto:info@example.com`

Test email on both desktop and mobile.

### Socials

Only verified profiles.

If unverified, remove/disable the icon.

### Google Maps

Use supplied verified Maps URL.

If no valid Maps information exists, disable the map.

Never invent coordinates or locations.

---

# 11. ADDRESS + DOMAIN CLEANUP

After customization, globally search the project for old:

- business name
- address
- phone
- email
- domain
- social URLs
- Google Maps URL
- metadata
- favicon/logo
- project names
- testimonials
- placeholder text
- dummy data
- TODO/FIXME
- master-template branding

Remove unintended leftovers.

Do not blindly modify unrelated technical code.

---

# 12. SEO + IDENTITY

Update verified:

- page title
- meta description
- canonical URL
- Open Graph title
- Open Graph description
- Open Graph image
- favicon
- site name
- manifest/app identity
- structured data

Do not put unsupported claims into SEO metadata.

---

# 13. SITEMAP

There must be **NO visible Sitemap link anywhere on the website**.

Remove it from:

- footer
- navigation
- mobile menu
- dropdowns
- UI

BUT keep:

- technical `sitemap.xml`
- sitemap generation
- `robots.txt`

The sitemap must remain functional for SEO but must not appear as a visitor-facing link.

---

# 14. RESPONSIVE QA

Check:

- 390px
- 768px
- 1440px

Verify:

- no horizontal scrolling
- no overlap
- no clipped text
- no broken images
- navigation works
- mobile menu works
- desktop logo = top-left
- mobile logo = centered
- home-page business name = above logo
- buttons work
- forms work
- footer works
- layout remains intact

---

# 15. FUNCTIONAL QA

Test:

- navigation
- phone
- WhatsApp
- email
- social links
- Google Maps
- forms
- CTAs
- images
- routes

Check browser console for runtime errors.

Do not assume "build successful" means the website is functional.

---

# 16. BUILD

Run:

```bash
npm run lint
npm run build
npm run preview
```

Fix errors before completion.

Do not claim something passed unless you actually checked it.

---

# 17. FINAL MASTER CHECK

Before declaring COMPLETE:

### Locked content

- Hero unchanged
- Section below Hero unchanged
- Studio Glance unchanged
- Four statistic boxes unchanged

### Branding

- Desktop logo = top-left
- Mobile logo = centered
- Home page = business name above centered logo

### Accuracy

- Verified data correct
- No invented claims
- No old master data
- No fake testimonials/projects/stats

### Functionality

- Phone works
- WhatsApp works
- Email works desktop + mobile
- Socials work
- Map works if enabled
- Forms work
- Images load
- Navigation works

### SEO

- Metadata correct
- Open Graph correct
- Favicon correct
- Sitemap technically works
- No visible Sitemap link
- robots.txt works

### QA

- 390px checked
- 768px checked
- 1440px checked
- lint passed
- build passed
- preview checked
- no critical console errors

Only then consider the prospect demo READY.

---

# FINAL REPORT

After completion, briefly report:

**Changed:**
Important prospect customizations.

**Removed:**
Old/unsupported/master information removed.

**Fixed:**
Bugs or functional issues fixed.

**QA:**
Actual status of lint, build, preview, responsive, links, email, WhatsApp, Maps, forms, images, SEO, sitemap and console.

**Remaining Issues:**
Anything that could not be verified or tested.

Do not claim tests were completed if they were not actually performed.
