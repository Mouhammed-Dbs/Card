# Mouhammed Dbs — Portfolio

Bilingual Arabic/English portfolio, designed for companies, hiring teams and project owners. Static HTML, CSS and JavaScript; compatible with GitHub Pages at `/Card/` with no build step.

## Local preview

Run `python -m http.server 4173` from this folder and open `http://localhost:4173`.

## Content

- `data.js`: project summaries, public repository links, skills and tools.
- `app.js`: bilingual copy, project filtering, search and accessible project dialogs.
- `index.html`: semantic document, experience/education and contact details.
- `style.css`: responsive design, including Arabic RTL and reduced-motion support.

Private projects are grouped by product. Their repository URLs, source, customer data and operational details are excluded. Project artwork is a visual concept, not a product screenshot. The original CV is not included in the public repository.

## Publishing

Push the site files to `main`. GitHub Pages should use the repository root on `main`. `.nojekyll` keeps the site static. All asset links use relative paths compatible with the `/Card/` base path.

Content was reviewed against the accessible GitHub and GitLab repositories and the supplied CV in December 2026. Graduation year was confirmed as 2025. Update dated work and education details when they change.
