import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';
import { createTutorMiddleware } from './server/tutorMiddleware.js';

// Plugin de Vite para exponer el endpoint seguro /api/tutor/chat
function hikariTutorPlugin(apiKey, modelName) {
  return {
    name: 'hikari-gemini-tutor-middleware',
    configureServer(server) {
      server.middlewares.use(createTutorMiddleware(apiKey, modelName));
    },
    configurePreviewServer(server) {
      server.middlewares.use(createTutorMiddleware(apiKey, modelName));
    }
  };
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  // Cargar variables de entorno del servidor (.env)
  const env = loadEnv(mode, process.cwd(), '');
  const apiKey = env.GEMINI_API_KEY || process.env.GEMINI_API_KEY || '';
  const model = env.GEMINI_MODEL || process.env.GEMINI_MODEL || 'gemini-flash-lite-latest';

  return {
    plugins: [
      react(),
      hikariTutorPlugin(apiKey, model),
      VitePWA({
        registerType: 'autoUpdate',
        includeAssets: ['favicon.svg', 'favicon-32x32.png', 'apple-touch-icon.png', 'pwa-192x192.png', 'pwa-512x512.png', 'pwa-maskable-512x512.png'],
        manifest: {
          name: 'HIKARI · Smart Pet & Cultural Ecosystem',
          short_name: 'HIKARI',
          description: 'Tienda oficial K-Pop y Anime, Academia interactiva de Coreano y Japonés, Music Learning y noticias.',
          theme_color: '#8b0101',
          background_color: '#f3ecdc',
          display: 'standalone',
          orientation: 'portrait-primary',
          start_url: '/',
          scope: '/',
          lang: 'es-MX',
          icons: [
            {
              src: '/pwa-192x192.png',
              sizes: '192x192',
              type: 'image/png',
              purpose: 'any'
            },
            {
              src: '/pwa-512x512.png',
              sizes: '512x512',
              type: 'image/png',
              purpose: 'any'
            },
            {
              src: '/pwa-maskable-512x512.png',
              sizes: '512x512',
              type: 'image/png',
              purpose: 'maskable'
            }
          ]
        },
        workbox: {
          globPatterns: ['**/*.{js,css,html,ico,png,svg,webp,woff2,lrc}'],
          globIgnores: ['**/*.mp4'],
          maximumFileSizeToCacheInBytes: 12 * 1024 * 1024,
          runtimeCaching: [
            {
              urlPattern: /^https:\/\/fonts\.(?:googleapis|gstatic)\.com\/.*/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'hikari-google-fonts',
                expiration: {
                  maxEntries: 20,
                  maxAgeSeconds: 60 * 60 * 24 * 365
                }
              }
            }
          ]
        }
      })
    ],
    build: {
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (id.includes('node_modules/firebase')) return 'vendor-firebase';
            if (id.includes('node_modules/gsap') || id.includes('node_modules/animejs')) return 'vendor-motion';
            if (id.includes('node_modules/react')) return 'vendor-react';
          }
        }
      }
    }
  };
});
