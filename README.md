# Arollado Dental

A fictional, patient-facing dental studio website concept for a portfolio presentation. The implementation uses semantic HTML rendered from plain JavaScript, custom CSS and a tiny Node HTTP server. It does not need a build step or application dependencies.

## Run locally

1. Install Node.js 18 or newer.
2. From this folder, run `node server.cjs`.
3. Open <http://127.0.0.1:4411>.
4. Stop the server with Ctrl+C.

The server listens on loopback only. It maps clean page routes to the shared accessible site shell and returns a custom not-found page for unknown routes.

## Pages

- `/` Home
- `/treatments` Overview
- `/treatments/general-dentistry`, `/treatments/preventive-care`, `/treatments/cosmetic-dentistry`, `/treatments/orthodontics`, `/treatments/restorative-dentistry`, `/treatments/teeth-whitening`
- `/about`, `/team`, `/experience`, `/book`, `/faq`, `/contact`, `/privacy`
- Unknown paths show a custom 404 page

## Customize for a real clinic

Start in [`clinic-config.js`](clinic-config.js). It holds the clinic name, concept location, contact address, sample hours, treatment copy and fictional team profiles. Replace every placeholder with information the clinic has verified. Update `index.html`, `robots.txt`, `sitemap.xml`, open graph metadata and privacy information for the actual domain and launch plan. Swap concept photos in `assets/` for images the clinic owns or is licensed to use, and rewrite each image's alternative text to describe its real subject.

The site is `noindex` by default and `robots.txt` blocks crawlers. The sitemap uses the reserved `arollado.example` hostname as a configuration placeholder. Change it only when a verified production domain exists and indexing is intended.

## Booking demonstration boundary

The five-step appointment request uses sample availability in the Asia/Manila timezone. Submitted details remain only in JavaScript page memory so the review and demonstration confirmation can be displayed. They are not posted, emailed, written to cookies or browser storage, or retained on navigation/reload. The sample reference number does not identify a real booking. Do not enter real patient information.

To deploy for an actual clinic, replace the demonstration booking with a reviewed booking integration and publish a clinic-specific privacy notice before collecting patient details. The fictional team profiles, imagery, location, contact information, hours and policies do not represent a real practice or verified credentials.

## Design records

See [`docs/design-studio/`](docs/design-studio/) for the product hierarchy, visual direction, references, motion contract and running status. Design tokens are in [`design-system/arollado-dental/MASTER.md`](design-system/arollado-dental/MASTER.md), with the earlier project baseline preserved separately.

## Existing business companion

The earlier `/business` daybook companion remains available as a separate sample and is outside this patient-facing website. It stores fictional entries in this browser's localStorage. Do not use real patient data. Its design notes and implementation were already present in the project and remain preserved.

## Deployment notes

This is a no-build, dependency-free Node site. For a private preview, run `node server.cjs` and use the loopback URL above. To host it on a Node-capable platform that supplies a port, set `HOST=0.0.0.0` and `PORT` to the platform-provided port, then start `node server.cjs`. Configure the platform to serve the project files and retain clean-path routing. Verify every route and image after deployment. Do not publish this fictional concept as a real clinic: replace its identity, privacy content, team, imagery, location, policies and availability first. Leave `noindex` in place until those details and the real booking integration have been reviewed.
