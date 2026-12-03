# Forma Dental

Fictional dental marketing website with a moving sample promotion and demo appointment preview.

Open `Open Forma Dental.cmd` on Windows. This opens the static page directly, with no installation required. Alternatively run `node server.cjs` and visit http://127.0.0.1:4408.

Source: index.html, style.css, app.js. AI-generated fictional studio image: assets/studio.png.

Verification: `node check.cjs`. The check currently reuses Playwright from the sibling automation-studio project. Runtime has no package dependencies.

Resume context and design decisions: docs/design-studio/status.md.

No real appointments, contact details, patient records, payments or service integrations. Business dashboard is deferred.

Business daybook sample: visit http://127.0.0.1:4408/business. New visits are saved in this browser's localStorage only; use fictional data.
