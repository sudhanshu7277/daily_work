/// <reference types="vitest" />
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig(({ mode }) => {
  // Reads .env, .env.local, .env.[mode] (all keys, not just VITE_*). Secrets stay out of git.
  const env = loadEnv(mode, process.cwd(), '');

  const API_TARGET =
    env.API_TARGET || 'https://icg-msst-shared-services-179025.apps.namicggtd152d.ecs.dyn.nsroot.net';

  // Gateway path prefix. If login returns 404 with no prefix, set API_PATH_PREFIX=/shared-services in .env.local
  const API_PATH_PREFIX = env.API_PATH_PREFIX ?? '';

  return {
    base: '/globaldashboard/ui/',
    plugins: [react()],
    build: { target: 'esnext' },
    optimizeDeps: { esbuildOptions: { target: 'esnext' } },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
      },
    },
    server: {
      port: 5173, // 3000 is blocked on the VDI
      hmr: { protocol: 'ws', host: 'localhost', port: 5173 },
      proxy: {
        '/globaldashboard/api': {
          target: API_TARGET,
          changeOrigin: true,
          secure: false,
          rewrite: (p) => `${API_PATH_PREFIX}${p}`,
          configure: (proxy) => {
            proxy.on('proxyReq', (proxyReq, req) => {
              // Same APIM headers the GAB app sends
              proxyReq.setHeader('X-IBM-Client-Id', env.HARDCAP_CLIENT_ID ?? '');
              proxyReq.setHeader('X-IBM-Client-Secret', env.HARDCAP_CLIENT_SECRET ?? '');
              proxyReq.setHeader('x-citiportal-apim-client-id', env.HARDCAP_CLIENT_ID ?? '');
              if (env.LOGIN_USER) proxyReq.setHeader('X-Login-User', env.LOGIN_USER);
              console.log('[PROXY] Request:', req.method, req.url, '->', API_TARGET + proxyReq.path);
            });
            proxy.on('proxyRes', (proxyRes, req) => {
              console.log('[PROXY] Response:', proxyRes.statusCode, req.url);
            });
            proxy.on('error', (err) => {
              console.log('[PROXY] Error:', err.message);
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
  };
});
