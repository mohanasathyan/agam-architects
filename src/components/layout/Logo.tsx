import { Link } from 'react-router-dom';
import { siteConfig } from '@/config/site.config';
import { copyConfig } from '@/config/copy.config';
import { isFilled, t, tClean } from '@/lib/tokens';
import { format } from '@/lib/copy';
import { cn } from '@/lib/utils';
import { routes } from '@/config/routes';

/**
 * ============================================================================
 * LOGO
 * ============================================================================
 * Renders the practice's logo image when one has been supplied, and an elegant
 * typographic wordmark when it has not.
 *
 * The fallback is deliberately not a placeholder box. A serif wordmark with a
 * monogram rule is a legitimate luxury identity in its own right — many high-
 * end studios use exactly this — so the site never looks unfinished, and some
 * clients will simply choose to keep it.
 *
 * ---------------------------------------------------------------------------
 * WHEN AN IMAGE IS SUPPLIED, IT IS THE WHOLE MARK
 * ---------------------------------------------------------------------------
 * A logo file for a practice like this one already contains the business name.
 * Setting the typographic wordmark and the tagline beside it would print the
 * name twice, which is exactly how a header stops looking designed — so the
 * image is rendered ALONE and the text branches are skipped entirely.
 *
 * The name is not lost to anything that needs it: the image's `alt`, the
 * link's accessible name, the LocalBusiness schema, the page title and the
 * share card all carry it.
 * ============================================================================
 */
export function Logo({
  tone = 'default',
  className,
  linkTo = routes.home,
  compact = false,
  size = 'md',
}: {
  /** `light` for use over dark photography and the footer. */
  tone?: 'default' | 'light';
  className?: string;
  /** Set to `null` to render the mark without wrapping it in a link. */
  linkTo?: string | null;
  /**
   * Hold the tagline back until `xl` instead of showing it from `sm`.
   *
   * TYPOGRAPHIC FALLBACK ONLY — it has no effect once a logo image is supplied.
   * Between `lg` and `xl` the bar has to fit the wordmark, five navigation
   * links and the call to action across as little as 912px of usable width, and
   * the tagline is the one part of the mark that carries no navigational
   * weight. The footer keeps it from `sm`, where there is room.
   */
  compact?: boolean;
  /**
   * How large the logo image is set.
   *
   * The header uses `lg` while it floats over the hero and `sm` once it has
   * scrolled into its shorter solid state, so the mark shrinks with the bar
   * rather than crowding it. The footer takes `md`.
   */
  size?: 'sm' | 'md' | 'lg';
}) {
  const light = tone === 'light';
  const asset = light ? siteConfig.brand.logoLight : siteConfig.brand.logo;
  const hasImage = isFilled(asset.src);

  const wordmark = t(siteConfig.brand.wordmark);
  const monogram = t(siteConfig.brand.monogram);

  /*
   * Heights only — the aspect ratio comes from the file.
   *
   * Written as literal class strings rather than composed at runtime, because
   * Tailwind scans source text: a template literal would produce a class the
   * compiler never sees and the height would silently not apply.
   */
  const IMAGE_SIZE = {
    /* Scrolled header, and every inner page: 48px in a 72px bar. */
    sm: 'h-12',
    /* Footer. */
    md: 'h-12 md:h-14',
    /*
     * Header over the hero — sized as a SHARE OF THE VIEWPORT, not in pixels.
     *
     * The approved mobile design puts the mark at 43% of the screen width, and
     * that proportion is the thing to hold: a fixed pixel height matches it on
     * one phone and is wrong on every other, because the headline beneath it is
     * set in `clamp()` and scales with the viewport while a fixed logo does not.
     * A viewport share keeps the two in the same relationship from a 320px
     * phone to a 430px one, which is what makes the composition read the same on
     * all of them.
     *
     * `46.6vw`, not 43, since the wordmark was letterspaced: the artwork grew
     * 8.4% wider at the SAME letter height, so holding the old 43vw would have
     * shrunk the mark rather than tracked it out. The width is scaled by the
     * same 8.4% so the letters render at exactly the height they always did —
     * 87px on a 390px phone, unchanged.
     *
     * Capped at 195px (180 × 1.084, for the same reason) because the centred
     * mobile layout runs all the way to `lg`: at 768px, 46.6vw would be a 358px
     * logo in a 128px bar. From `lg` the mark moves beside the navigation and
     * takes a fixed height again.
     */
    lg: 'h-auto w-[46.6vw] max-w-[195px] lg:h-16 lg:w-auto lg:max-w-none',
  } as const;

  /*
   * Sub-line type size, as the artwork's own ratio: 7.61% of the mark's WIDTH.
   *
   * Resolved to literal pixels per breakpoint rather than to container-query
   * units, because `container-type: inline-size` also applies `contain:
   * inline-size` — which would stop this shrink-to-fit wrapper from taking its
   * width from the image inside it and collapse the mark to nothing. Every size
   * below is a fixed height anyway, so the width (and therefore the type size)
   * is arithmetic: height × 2.239 aspect × 7.61%.
   *
   * Both figures moved together when the wordmark was letterspaced — the mark
   * got wider at the same height, so the aspect rose and the sub-line's share of
   * the width fell by the same factor. The pixel sizes below are therefore
   * UNCHANGED: they are pinned to the mark's height, which did not move.
   *
   * Holding the ratio is what keeps the tracking right. Setting the type any
   * larger than the artwork does not make it more readable — it eats the gaps
   * the letters are distributed into, and they close up.
   */
  const SUBLINE_SIZE = {
    /* 48px tall → 107.5px wide. */
    sm: 'text-[8.2px]',
    /* 48 / 56px tall. */
    md: 'text-[8.2px] md:text-[9.5px]',
    /* 46.6vw, capped at 195px; then 64px tall from `lg`. */
    lg: 'text-[min(3.55vw,14.8px)] lg:text-[10.9px]',
  } as const;

  const box = siteConfig.brand.logoSublineBox;
  const subline = tClean(siteConfig.brand.logoSubline);

  const content = hasImage ? (
    <span className="relative block">
      <img
        src={asset.src}
        alt={t(asset.alt)}
        width={asset.width}
        height={asset.height}
        className={cn('block w-auto object-contain', IMAGE_SIZE[size])}
        /* The header mark is above the fold on every route — never lazy. */
        loading="eager"
        decoding="sync"
      />
      {isFilled(siteConfig.brand.logoSubline) && (
        /*
         * `justify-between` distributes the letters across the exact box the
         * baked sub-line used to fill, so the tracking is derived from the
         * lockup instead of guessed — and the letters cannot merge at any size,
         * because the gaps are what absorbs the scaling.
         *
         * The bottom offset backs the line box off by the descender space under
         * the baseline (0.136em for Inter at `leading-none`), so it is the CAPS
         * that are placed by `box.bottom`, not the line box — which is what
         * makes that one number mean "where the sub-line's baseline sits" and
         * lets it be set as a share of the mark's height, scaling with it.
         *
         * Hidden from assistive tech: the image's `alt` already reads the full
         * practice name, and this would say "Architects" a second time.
         */
        <span
          aria-hidden="true"
          className={cn(
            'pointer-events-none absolute flex select-none justify-between font-sans font-semibold uppercase leading-none',
            SUBLINE_SIZE[size],
            light ? 'text-[#EFCE79]' : 'text-[#B08429]',
          )}
          style={{
            left: `${box.left}%`,
            right: `${box.right}%`,
            bottom: `calc(${box.bottom}% - 0.136em)`,
          }}
        >
          {subline.split('').map((ch, i) => (
            <span key={`${ch}-${i}`}>{ch}</span>
          ))}
        </span>
      )}
    </span>
  ) : (
    <span className="flex items-baseline gap-2.5">
      {/* Monogram: only shown once the config supplies one. */}
      {isFilled(siteConfig.brand.monogram) && (
        <span
          aria-hidden="true"
          className={cn(
            'font-display text-lg leading-none tracking-tight',
            // Brand gold on dark; the AA-safe gold when set on the light navbar.
            light ? 'text-accent' : 'text-accent-strong',
          )}
        >
          {monogram}
        </span>
      )}
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            'font-display text-[1.15rem] leading-none tracking-[0.02em] md:text-[1.3rem]',
            /*
             * Brand gold on dark, ink on light. Gold is what the approved
             * header draws, and it measures 4.89:1 against the scrimmed hero
             * and the footer band — comfortably past AA, and a far stronger
             * brand signal than plain white in the one place the studio's own
             * name appears.
             */
            light ? 'text-accent' : 'text-ink',
          )}
        >
          {wordmark}
        </span>
        {isFilled(siteConfig.business.tagline) && (
          <span
            className={cn(
              'mt-1.5 hidden text-[0.55rem] font-medium uppercase tracking-[0.3em]',
              compact ? 'xl:block' : 'sm:block',
              light ? 'text-white/70' : 'text-ink-muted',
            )}
          >
            {t(siteConfig.business.tagline)}
          </span>
        )}
      </span>
    </span>
  );

  if (linkTo === null) {
    return <span className={cn('inline-flex items-center', className)}>{content}</span>;
  }

  return (
    <Link
      to={linkTo}
      aria-label={format(copyConfig.ui.logoHome, { name: wordmark })}
      className={cn(
        'inline-flex items-center transition-opacity duration-300 hover:opacity-75',
        className,
      )}
    >
      {content}
    </Link>
  );
}
