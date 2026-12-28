# MY Construction Intelligence — MVP frontend prototype

A responsive, bilingual (English / Simplified Chinese) static website prototype.

## Included
- Overview homepage
- News intelligence page with category filter and keyword search
- Project database entry page with search/filter controls (empty until verified data is connected)
- Language switch
- Sign-in modal and registration entry point (UI only)
- Responsive desktop/mobile layouts

## Important current limitations
This is a frontend prototype, not a production service. It does **not** yet include:
- Real user registration, login, password reset, sessions or access control
- Backend API or database
- Live news crawling, RSS/API ingestion or scheduled updates
- AI extraction, translation pipeline or source verification
- Membership billing or paid-content enforcement
- Production hosting, domain, SSL, backups or monitoring

All news cards are editorial category examples, not current news. No project or contractor facts are fabricated.

## Preview locally
Open `index.html` in a modern browser. No build step is required.
For a local server, run:
`python -m http.server 8000`
Then visit `http://localhost:8000`.

## Recommended production next step
Build a backend using FastAPI + PostgreSQL, implement account/authentication and admin review, then add compliant source connectors (official portals, RSS, licensed APIs and permitted public pages). Every extracted project fact should retain source URL, publication date, extraction timestamp and verification status.
MYCI GitHub Auto Deployment Test
