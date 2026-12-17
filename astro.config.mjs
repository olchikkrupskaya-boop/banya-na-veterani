// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // Production domain: used for the canonical URL, og:url and the absolute og:image.
  site: 'https://banya-na-veterani.com.ua',

  // Generates sitemap-index.xml (linked from public/robots.txt) using `site` above.
  integrations: [sitemap()],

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
    // Body and heading font (owner's choice, replaces Gilroy from the Figma design)
    {
      provider: fontProviders.google(),
      name: 'Roboto',
      cssVariable: '--font-roboto',
      weights: [400, 500, 700],
      styles: ['normal'],
      // cyrillic-ext holds the hryvnia sign (₴)
      subsets: ['cyrillic', 'cyrillic-ext', 'latin'],
      fallbacks: ['sans-serif'],
    },
  ],
});
