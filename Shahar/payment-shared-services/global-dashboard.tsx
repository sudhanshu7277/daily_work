//Quick check: look at the terminal. If you see no [PROXY] Request: lines when the page loads, the proxy isn't being hit at all.

//Fix: use the path the app actually calls as the proxy key:

proxy: {
    '/globaldashboard/api': {
      target: 'https://payment-icg-msst-shared-services-179025.apps.namicggtd152d.ecs.dyn.nsroot.net',
      changeOrigin: true,
      secure: false,
      rewrite: (p) => p.replace(/^\/globaldashboard\/api\//, '/shared-services/globaldashboard/api/'),
      cookieDomainRewrite: 'localhost',
      configure: (proxy) => { /* your existing header logic */ },
    },
  },