import { readFileSync } from 'node:fs';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { crx } from '@crxjs/vite-plugin';

const manifest = JSON.parse(readFileSync('./manifest.json', 'utf-8'));

export default defineConfig({
  plugins: [react(), crx({ manifest })],
  build: {
    rollupOptions: {
      input: {
        // CRXJS picks up action/options_page/content_scripts/background from
        // manifest.json automatically. results.html isn't a manifest-defined
        // surface (it's only ever opened at runtime via chrome.tabs.create),
        // so it needs to be listed explicitly or Vite has no static entry
        // point to discover it from.
        results: 'src/results/results.html',
      },
    },
  },
});
