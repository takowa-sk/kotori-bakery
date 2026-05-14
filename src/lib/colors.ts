/**
 * Brand color constants for Image Response generators (apple-icon, icon, opengraph-image).
 * These cannot use CSS variables because they are rendered server-side into PNG.
 *
 * MUST stay in sync with `src/app/globals.css` `@theme` color tokens.
 */
export const BRAND_COLORS = {
  base: '#FAF8F5',       // --color-base
  baseSub: '#EFECE5',    // --color-base-sub
  accent: '#A05548',     // --color-accent (WCAG AA adjusted)
  accentSub: '#5C6770',  // --color-accent-sub (WCAG AA adjusted)
  textMain: '#2C2825',   // --color-text-main
  textSub: '#6B6259',    // --color-text-sub (WCAG AA adjusted)
  border: '#E3DDD3',     // --color-border
} as const;
