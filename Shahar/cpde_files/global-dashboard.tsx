//
// 
QA_COOKIE="paste the whole cookie value here"
VITE_MOCK_LOGIN=false


//3. vite.config.ts: point the proxy at QA

import { defineConfig, loadEnv } from 'vite';
// ...other imports unchanged

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const QA = 'https://qa.citivelocity.com';

  return {
    // base, plugins, resolve, test: unchanged
    server: {
      port: 5173,
      proxy: {
        '/globaldashboard/api': {
          target: QA,
          changeOrigin: true,
          secure: false,
          configure: (proxy) => {
            proxy.on('proxyReq', (proxyReq, req) => {
              if (env.QA_COOKIE) proxyReq.setHeader('Cookie', env.QA_COOKIE);
              proxyReq.setHeader('Origin', QA);
              proxyReq.setHeader('Referer', `${QA}/globaldashboard/ui/`);
              console.log('[PROXY] Request:', req.method, req.url);
            });
            proxy.on('proxyRes', (proxyRes, req) => {
              console.log('[PROXY] Response:', proxyRes.statusCode, req.url);
            });
          },
        },
      },
    },
  };
});


Run it
Stop the server (Ctrl+C) and run npm run dev.
Open http://localhost:5173/globaldashboard/ui/threshold-configuration and click Fetch.
You should see the same two rows as QA, and [PROXY] Response: 200 /globaldashboard/api/threshold/get in the terminal.


////////

if (import.meta.env.VITE_MOCK_LOGIN === 'true') {
  const soeid = 'SJ81534';
  const roles: AppRole[] = ['ROLE_THRESHOLD_ADMIN', 'ROLE_THRESHOLD_MAKER', 'ROLE_THRESHOLD_CHECKER'];
  setUser(soeid);
  setRoles(roles);
  return { token: 'local-dev-token', soeid, roles };
}