import { defineConfig, fontProviders } from 'astro/config';

// Static pages only. Cloudflare serves the `out` folder.
export default defineConfig({
  site: 'https://fahadpatwary.com',
  outDir: './out',
  trailingSlash: 'always',
  devToolbar: { enabled: false },
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Archivo',
      cssVariable: '--font-archivo',
      fallbacks: ['Arial', 'sans-serif'],
      options: { variants: [{ src: ['./src/assets/fonts/archivo-latin-wght-normal.woff2'], weight: '400 600', style: 'normal' }] },
    },
    {
      provider: fontProviders.local(),
      name: 'Archivo Narrow',
      cssVariable: '--font-narrow',
      fallbacks: ['Arial Narrow', 'Arial', 'sans-serif'],
      options: { variants: [{ src: ['./src/assets/fonts/archivo-narrow-latin-500-normal.woff2'], weight: 500, style: 'normal' }] },
    },
  ],
});
