/// <reference types="vitest" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  base: '/globaldashboard/ui/',

  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    port: 5173, // CHANGED: 3000 is blocked on the VDI
    proxy: {
      '/globaldashboard/api': { // CHANGED: was '/shared-services', which never matched the app's calls
        target: 'https://icg-msst-shared-services-179025.apps.namicggtd152d.ecs.dyn.nsroot.net', // CHANGED: GAB's working host
        changeOrigin: true,
        secure: false,
        // CHANGED: rewrite removed. It added /shared-services and caused the 404
        configure: (proxy) => {
          proxy.on('proxyReq', (proxyReq, req) => {
            const loginUser = 'ss71872';
            const clientId = '589e409b-cc8b-4751-a9ec-2761de0bc0d5';
            const clientSecret = '<PASTE_SECRET_FROM_GAB>'; // ADDED: do not commit the real value

            proxyReq.setHeader('X-Login-User', loginUser);
            proxyReq.setHeader('x-citiportal-apim-client-id', clientId);
            proxyReq.setHeader('X-IBM-Client-Id', clientId);         // ADDED: same as GAB
            proxyReq.setHeader('X-IBM-Client-Secret', clientSecret); // ADDED: same as GAB
            console.log('[PROXY] Request:', req.method, req.url, '->', proxyReq.host + proxyReq.path);
          });
          proxy.on('error', (err) => {
            console.log('[PROXY] Error:', err.message);
          });
          proxy.on('proxyRes', (proxyRes, req) => {
            console.log('[PROXY] Response:', proxyRes.statusCode, req.url);
          });
        },
      },
    },
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    css: false,
    coverage: {
      provider: 'v8',
      reporter: ['text', 'lcov'],
      reportsDirectory: './coverage',
      include: ['src/**/*.{ts,tsx}'],
      exclude: ['src/**/*.test.*', 'src/**/*.spec.*', 'src/test/**'],
    },
  },
});