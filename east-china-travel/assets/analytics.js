/* Cloudflare Web Analytics — paste your beacon token below to enable.
   Dashboard: Cloudflare > Web Analytics > Add site > copy the token string.
   No cookies, no personal data stored. */
(function () {
  'use strict';
  var token = 'YOUR_CLOUDFLARE_WEB_ANALYTICS_TOKEN';
  if (token.indexOf('YOUR_') === 0) return;
  var s = document.createElement('script');
  s.defer = true;
  s.src = 'https://static.cloudflareinsights.com/beacon.min.js';
  s.setAttribute('data-cf-beacon', JSON.stringify({ token: token }));
  document.head.appendChild(s);
})();
