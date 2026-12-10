import { defineConfig, type Plugin } from 'vite';
import preact from '@preact/preset-vite';

// WhatsApp only reads absolute og:image URLs, so the deploy URL is injected at build time.
function siteUrl(): Plugin {
  return {
    name: 'site-url',
    transformIndexHtml(html) {
      const url = (process.env.SITE_URL ?? '').replace(/\/$/, '');
      if (!url) console.warn('[site-url] SITE_URL is not set: og:image will be relative and WhatsApp may not show a preview.');
      return html.replaceAll('__SITE_URL__', url);
    },
  };
}

export default defineConfig({
  plugins: [preact(), siteUrl()],
  build: { target: 'safari15' },
});
