# Aethelgard & Holt Publishers — Website & Acquisitions Portal

A complete, production-ready website and submissions management system for a prestigious independent book publishing house. Designed with an editorial visual identity inspired by classical bookcraft, fine typography, and author-centric publishing standards.

---

## Key Highlights & Architectural Features

1. **Editorial Visual Identity**
   - **Color Palette**: Warm ivory/parchment backgrounds (`#FAF8F5`), dark charcoal text (`#171513`), and an authoritative literary crimson accent (`#782333`).
   - **Typography**: Classical serif headings (*Cormorant Garamond* / *Playfair Display*) paired with legible modern sans-serif body (*Plus Jakarta Sans*).
   - **Zero Emojis**: Every indicator and icon uses subtle, professional SVG stroke line icons (Lucide).
   - **Asymmetrical Editorial Layouts**: Pull-quotes, colophons, chapter folios, and structured dossiers instead of generic SaaS cards.

2. **Complete 4-Step Interactive Enquiry System**
   - **Step 1 — Client Information**: Legal Name, Email, Phone, City, Country, Preferred Contact Method.
   - **Step 2 — Book Specifications**: Title, Author/Pen Name, Category/Genre (12 genres), Word Count, Language, Manuscript Status, Expected Copies, Publishing Type.
   - **Step 3 — Publishing Requirements**: Interactive service selection (Editing, Cover Design, Formatting, ISBN, Printing, Distribution, etc.), large synopsis textarea, and optional file upload.
   - **Step 4 — Review & Submit**: Clean dossier summary with section edit jump buttons, confidentiality notice, and loading states.
   - **Data Preservation**: Persists draft progress in `sessionStorage` so refreshing the browser does not cause accidental loss of data.
   - **Confirmation**: Dignified confirmation screen showing unique Submission Reference ID (e.g. `ENQ-0C2ACA`).

3. **Production-Ready Server-Side Email System**
   - **Formatted Editorial Memorandum**: Generates an intake email with clear sections: Client Dossier, Book Specifications, Services Requested, and Full Synopsis.
   - **Dual Delivery Modes**:
     - **Production**: If `RESEND_API_KEY` or SMTP credentials are provided in `.env`, automatically delivers live emails to `PUBLISHER_EMAIL`.
     - **Development / Local Fallback**: When no external email provider is configured, safely archives the complete HTML and plain-text emails to `data/email_outbox.json` and logs to server console.
   - **Security**: No secrets or API keys are ever exposed in frontend bundles.

4. **Secure Publisher Admin Dashboard**
   - Accessible via the **Portal** button in the navigation bar or footer.
   - **Password-Protected**: Authenticated with session tokens configured via `ADMIN_PASSWORD` in `.env` (Default: `Publish2025!`).
   - **Acquisitions Management**:
     - Live search across client names, book titles, author pen names, emails, and Enquiry IDs.
     - Filtering by status (`New`, `Contacted`, `In Discussion`, `Published`, `Closed`) and genre.
     - Single enquiry dossier modal displaying complete author information, book details, and synopsis.
     - Interactive status changer with immediate database persistence.
     - Internal editorial notes scratchpad.
     - **Outbox Inspector**: Allows staff to view the exact HTML email output delivered for each submission.
     - Real-time statistics banner (Total submissions, New, Contacted, In Discussion, Published, Total Words).

5. **SEO & Accessibility**
   - Semantic HTML5 structure (`<main>`, `<nav>`, `<header>`, `<footer>`, `<section>`).
   - OpenGraph and Twitter card metadata.
   - Schema.org `PublishingHouse` JSON-LD structured data.
   - Accessible keyboard focus rings and skip-to-form links.
   - `public/robots.txt` and `public/sitemap.xml`.

---

## Project Structure

```
d:/Book Publih/
├── publisher.config.ts       # Centralized publisher metadata (name, contact, services, genres)
├── .env                      # Server & email environment configuration
├── .env.example              # Template for production deployment
├── package.json              # NPM dependencies and scripts
├── index.html                # Editorial HTML template with Google Fonts & JSON-LD
├── src/
│   ├── main.tsx              # React entrypoint
│   ├── App.tsx               # Main application container
│   ├── index.css             # Tailwind & typography styling
│   ├── types/                # TypeScript interfaces for forms and enquiries
│   └── components/
│       ├── Navbar.tsx        # Sticky header with compact scroll & mobile drawer
│       ├── Hero.tsx          # Editorial hero with headline and bookcraft visual
│       ├── About.tsx         # Manifesto split layout and publisher statistics
│       ├── Services.tsx      # 9 editorial bookcraft services with line icons
│       ├── WhyChooseUs.tsx   # 6 core publisher principles
│       ├── PublishingProcess.tsx # 6-stage publishing roadmap
│       ├── EnquiryForm.tsx   # 4-step interactive conversion form & confirmation
│       ├── FAQ.tsx           # Accordion with 9 author publishing FAQs
│       ├── Contact.tsx       # Editorial directory with address, phone, email, hours
│       ├── FinalCTA.tsx      # High-conversion bottom call-to-action
│       ├── Footer.tsx        # Minimal editorial footer with legal dialogs
│       └── AdminDashboard.tsx# Secure administrative submissions desk
├── server/
│   ├── index.ts              # Express API server entrypoint
│   ├── db.ts                 # Persistent database layer (atomic writes, search, filter)
│   ├── mailer.ts             # Editorial HTML email generator & delivery driver
│   └── routes/
│       ├── enquiry.ts        # Public enquiry submission & validation endpoints
│       └── admin.ts          # Authenticated admin & outbox endpoints
├── scripts/
│   └── test_workflow.js      # Automated pipeline verification script
└── data/                     # Local JSON database and email outbox logs (auto-created)
```

---

## Getting Started

### 1. Run in Development Mode

To start both the Vite frontend client and the Express backend server concurrently:

```bash
npm run dev
```

- Frontend runs at: `http://localhost:5173`
- Backend runs at: `http://localhost:3001`
- Vite automatically proxies `/api` calls to the backend server.

### 2. Build for Production

To compile both the React client and the Express server:

```bash
npm run build
```

This compiles:
- `dist/` — Optimized frontend static bundle.
- `dist/server/index.js` — Bundled production Node.js server.

### 3. Run Production Server

```bash
npm start
# or: node dist/server/index.js
```

The production server will listen on `http://localhost:3001` and serve both the static frontend and the REST API endpoints.

---

## Configuration (`.env`)

To customize credentials and email delivery, edit the `.env` file:

```env
# Server Port
PORT=3001
NODE_ENV=production

# Publisher Submissions Destination
PUBLISHER_EMAIL=submissions@aethelgardpress.com
PUBLISHER_NAME="Aethelgard & Holt Publishers"

# Admin Dashboard Security
ADMIN_PASSWORD=Publish2025!
SESSION_SECRET=your-secure-secret-token

# Live Email Delivery via Resend (Optional)
# RESEND_API_KEY=re_123456789
```

---

## Testing & Verification

An automated verification test script is included to test the complete pipeline:
1. Validates and submits an enquiry to `/api/enquiries`.
2. Authenticates against `/api/admin/login`.
3. Verifies the new enquiry exists in the database.
4. Updates its status and saves editorial notes.
5. Inspects the email outbox to verify the formatted HTML email.

Run the test suite at any time:

```bash
node scripts/test_workflow.js
```
