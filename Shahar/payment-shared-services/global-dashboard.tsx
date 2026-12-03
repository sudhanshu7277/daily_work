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


  //It's not part of your code. You run it once in the browser's DevTools Console, on a tab that has the backend host open.

//Open a new browser tab and go to https://payment-icg-msst-shared-services-179025.apps.namicggtd152d.ecs.dyn.nsroot.net. It's fine if that page shows an error or a 404, because you only need to be on that domain.
//Press F12 (or right-click → Inspect) and click the Console tab.
//Paste the snippet and press Enter.
//If Chrome blocks the paste, type allow pasting, press Enter, then paste again.
//If paste doesn't work in the VDI at all, type this shorter version and change the path each time:

fetch('/shared-services/globaldashboard/api/auth/login',{method:'POST'}).then(r=>console.log(r.status))


//   ttps://payment-icg-msst-shared-services-179025.apps.namicggtd152d.ecs.dyn.nsroot.net