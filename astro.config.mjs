// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  // Production domain: used for the canonical URL, og:url and the absolute og:image.
  site: 'https://banya-veteran.com.ua',

  // Astro's built-in Fonts API downloads and self-hosts the files at build time
  // (no runtime request to Google), and generates metric-matched fallbacks.
  fonts: [
    {
      provider: fontProviders.google(),
      name: 'Bad Script',
      cssVariable: '--font-script',
      weights: [400],
      styles: ['normal'],
      subsets: ['cyrillic', 'latin'],
      fallbacks: ['cursive'],
    },
    // Free stand-in for Gilroy until licensed files are added (variable font, 400–700).
    {
      provider: fontProviders.google(),
      name: 'Manrope',
      cssVariable: '--font-manrope',
      weights: ['400 700'],
      styles: ['normal'],
      // cyrillic-ext holds the hryvnia sign (₴)
      subsets: ['cyrillic', 'cyrillic-ext', 'latin'],
      fallbacks: ['sans-serif'],
    },
    // Gilroy (commercial): when licensed .woff2 files are added to src/assets/fonts/,
    // register them here with fontProviders.local() and cssVariable '--font-gilroy'
    // (plus <Font cssVariable="--font-gilroy" /> in BaseLayout). tokens.css reads
    // --font-gilroy first, so no component changes are needed.
  ],
});
