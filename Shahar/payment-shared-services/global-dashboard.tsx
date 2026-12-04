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


////

//1. .env.local (new file in the project root, not committed)
VITE_MOCK_LOGIN=true

//2. src/auth/authService.ts: replace the loginViaEndpoint function

export async function loginViaEndpoint(): Promise<{ token: string; soeid: string; roles: string[] }> {
  // LOCAL ONLY: the SSO header is injected by the gateway on the server, so login can't work locally.
  // Turned on by VITE_MOCK_LOGIN=true in .env.local (never set on the server).
  if (import.meta.env.VITE_MOCK_LOGIN === 'true') {
    const soeid = 'SS71872';
    const roles: AppRole[] = ['ROLE_THRESHOLD_ADMIN', 'ROLE_THRESHOLD_MAKER', 'ROLE_THRESHOLD_CHECKER'];
    setUser(soeid);
    setRoles(roles);
    return { token: 'local-dev-token', soeid, roles };
  }

  // Real flow (server)
  const res = await axios.post<{ data: { token: string; soeid: string; roles: string[] } }>(
    `${API_BASE}/auth/login`,
  );
  console.log('[auth] login response data:', res.data);
  const { token, soeid, roles } = res.data.data;
  setUser(soeid);
  setRoles(roles as AppRole[]);
  return { token, soeid, roles };
}




//////////////////////////////


////1. Add CreateThresholdPage.tsx to src/pages/createThreshold/

//It sits next to the drawer, CSS and types files you already added.

//2. App.tsx: undo the sandbox changes

Delete:

lines 10–12: the CreateThresholdDrawer, types and useState imports
lines 14–26: the three option lists
lines 29–30: the open and submitted state. This also clears the yellow warning on submitted.

//Add this import:


import CreateThresholdPage from './pages/createThreshold/CreateThresholdPage';


//Replace the whole /create-threshold route (lines 47–60) with this, matching how Threshold Configuration is set up:

<Route
  path="/create-threshold"
  element={
    <RequireRole roles={['ROLE_THRESHOLD_MAKER', 'ROLE_THRESHOLD_ADMIN']}>
      <CreateThresholdPage />
    </RequireRole>
  }
/>