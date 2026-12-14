import path from 'node:path';
import { reactRouter } from '@react-router/dev/vite';
import { localHttps } from '@shopify/hydrogen/vite';
import { oxygen } from '@shopify/mini-oxygen/vite';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';

export default defineConfig(() => {
  const localHttpsEnabled = process.env.npm_lifecycle_event === 'dev:https';

  return {
    plugins: [
      localHttps({ enabled: localHttpsEnabled }),
      ...oxygen(),
      reactRouter(),
      tailwindcss(),
    ],
    resolve: {
      alias: {
        '@': path.resolve(import.meta.dirname, '.'),
      },
    },
    build: {
      assetsInlineLimit: 0,
    },
    ssr: {
      optimizeDeps: {
        include: [
          'react',
          'react/jsx-runtime',
          'react/jsx-dev-runtime',
          'react-dom',
          'react-dom/server',
          'react-router',
          'react-router > cookie',
          'react-router > set-cookie-parser',
        ],
      },
    },
    server: {
      // HMR can be disabled with DISABLE_HMR in constrained environments.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
