const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const routePaths = new Set([
  '/', '/treatments', '/about', '/team', '/experience', '/book', '/faq', '/contact', '/privacy',
  '/treatments/general-dentistry', '/treatments/preventive-care', '/treatments/cosmetic-dentistry',
  '/treatments/orthodontics', '/treatments/restorative-dentistry', '/treatments/teeth-whitening', '/business'
]);
const assets = new Map([
  ['/index.html', 'index.html'], ['/style.css', 'style.css'], ['/app.js', 'app.js'], ['/clinic-config.js', 'clinic-config.js'],
  ['/assets/studio.webp', 'assets/studio.webp'], ['/assets/team-clinician.webp', 'assets/team-clinician.webp'],
  ['/assets/team-clinician-2.webp', 'assets/team-clinician-2.webp'], ['/assets/consultation.webp', 'assets/consultation.webp'],
  ['/assets/consultation-room.webp', 'assets/consultation-room.webp'],
  ['/assets/studio-720.webp', 'assets/studio-720.webp'], ['/assets/team-clinician-720.webp', 'assets/team-clinician-720.webp'],
  ['/assets/team-clinician-2-720.webp', 'assets/team-clinician-2-720.webp'], ['/assets/consultation-720.webp', 'assets/consultation-720.webp'],
  ['/assets/consultation-room-720.webp', 'assets/consultation-room-720.webp'],
  ['/robots.txt', 'robots.txt'], ['/sitemap.xml', 'sitemap.xml'], ['/business', 'business.html'], ['/business.html', 'business.html'], ['/business.css', 'business.css'], ['/business.js', 'business.js']
]);
const types = { '.html':'text/html; charset=utf-8', '.css':'text/css; charset=utf-8', '.js':'text/javascript; charset=utf-8', '.webp':'image/webp', '.txt':'text/plain; charset=utf-8', '.xml':'application/xml; charset=utf-8', '.png':'image/png' };

const port = Number(process.env.PORT || 4411);
const host = process.env.HOST || '127.0.0.1';
http.createServer((req, res) => {
  const method = req.method || 'GET';
  const pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname).replace(/\/$/, '') || '/';
  if (!['GET', 'HEAD'].includes(method)) { res.writeHead(405, {'Allow':'GET, HEAD'}); return res.end('Method not allowed'); }
  const asset = assets.get(pathname);
  const isPage = routePaths.has(pathname) || /^\/treatments\/[a-z0-9-]+$/.test(pathname) || !path.extname(pathname);
  if (!asset && !isPage) { res.writeHead(404, {'Content-Type':'text/plain; charset=utf-8', 'X-Content-Type-Options':'nosniff'}); return res.end('Not found'); }
  const file = path.join(__dirname, asset || 'index.html');
  fs.readFile(file, (error, data) => {
    if (error) { res.writeHead(500); return res.end('Unable to read site file'); }
    const status = isPage && !routePaths.has(pathname) ? 404 : 200;
    res.writeHead(status, {'Content-Type':types[path.extname(file)] || 'application/octet-stream', 'X-Content-Type-Options':'nosniff', 'Referrer-Policy':'strict-origin-when-cross-origin', 'X-Frame-Options':'SAMEORIGIN'});
    res.end(method === 'HEAD' ? undefined : data);
  });
}).listen(port, host, () => console.log(`Arollado Dental: http://127.0.0.1:${port}`));
