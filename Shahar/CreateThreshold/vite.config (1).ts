/// <reference types="vitest" />
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

// Local dev talks to the QA environment through the Vite proxy.
// QA authenticates with your Citi SSO session cookie (SMSESSION), copied into .env.local as QA_COOKIE.
const QA_ORIGIN = 'https://qa.citivelocity.com';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), ''); // reads .env.local (git-ignored)

  return {
    base: '/globaldashboard/ui/',
    plugins: [react()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
      },
    },
    server: {
      port: 5173, // 3000 is blocked on the VDI
      proxy: {
        // App calls /globaldashboard/api/... -> forwarded unchanged to QA
        '/globaldashboard/api': {
          target: QA_ORIGIN,
          changeOrigin: true,
          secure: false,
          configure: (proxy) => {
            proxy.on('proxyReq', (proxyReq, req) => {
              // Make the request look like it came from the QA UI
              if (env.QA_COOKIE) proxyReq.setHeader('Cookie', env.QA_COOKIE);
              proxyReq.setHeader('Origin', QA_ORIGIN);
              proxyReq.setHeader('Referer', `${QA_ORIGIN}/globaldashboard/ui/`);
              console.log('[PROXY] Request:', req.method, req.url, '->', QA_ORIGIN + proxyReq.path);
            });
            proxy.on('proxyRes', (proxyRes, req) => {
              console.log('[PROXY] Response:', proxyRes.statusCode, req.url);
              if (proxyRes.statusCode === 302 || proxyRes.statusCode === 401) {
                console.log('[PROXY] SSO session expired or missing: copy a fresh QA cookie into .env.local and restart');
              }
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
