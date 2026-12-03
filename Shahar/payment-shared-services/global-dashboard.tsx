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


  //That's expected. The 404 in the console is just the root page (/) having nothing to serve. You're on the right tab; you just haven't run the snippet yet.

//Click on the empty line next to the blue > in the Console panel.
//Paste (or type) the snippet there and press Enter.
//You should see four new lines, each with a status and a path. Send me a screenshot of those.

//If typing all of it is a pain in the VDI, run these one at a time:

fetch('/shared-services/globaldashboard/api/auth/login',{method:'POST'}).then(r=>console.log(r.status))


fetch('/globaldashboard/api/auth/login',{method:'POST'}).then(r=>console.log(r.status))

//Also worth one quick check: this one shows whether the app's base path is /shared-services:

fetch('/shared-services/actuator/health').then(r=>console.log(r.status))



/// Your rewrite was adding /shared-services to the front of the path, and that caused the 404. Update the proxy in vite.config.ts:


proxy: {
    '/globaldashboard/api': {
      target: 'https://payment-icg-msst-shared-services-179025.apps.namicggtd152d.ecs.dyn.nsroot.net',
      changeOrigin: true,
      secure: false,
      // no rewrite: the path is forwarded as-is
      configure: (proxy) => {
        // keep your existing proxyReq / error / proxyRes handlers
      },
    },
  },