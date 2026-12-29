# Murali R. — Dark Editorial UI/UX & Product Design Portfolio

A dark, gallery-grade editorial portfolio built for **Murali R.** with zero-dependency **HTML5, CSS3 design tokens, and modular JavaScript**, closely inspired by the visual language, motion, and typography of `freeland.framer.website`.

## Signature Visual & Motion Features

- **Obsidian monochrome canvas (`#111111`)** with crisp white `Inter` display typography and `IBM Plex Mono` uppercase micro-labels.
- **Sticky 3D Helical Hero Carousel** orbiting Murali's dark art-directed project visuals behind the monumental `Murali R.` wordmark with scroll-linked twist.
- **Per-character vertical slot-roll hover** on navigation links (`Home`, `Work(07)`, `About`, `Let's Talk`).
- **Word-by-word scroll-linked reveal** on the Mission Statement + staggered 3-circle overlapping Venn diagram (`Product Thinking`, `User Experience`, `AI Experiences`).
- **Full-bleed Asymmetric Selected Work Gallery** (`1:1` + `2:1` panoramic cards) with dual-layer vertical title roll-swap and frosted `↗` diagonal arrow swap on hover.
- **Giant Continuous Background Marquee** gliding behind a frosted glass About/Capabilities/Industries bento card featuring a **3D cylindrical rotating industry ring** and hairline Experience timeline.
- **Monumental Dark Footer** (`Let's Talk.`, 3-column links, full-width `Murali R.` display anchor, Back to Top ↑).

---

## Folder Structure

```text
my portfolio/
├── index.html                          # Home page (hero, 5 featured projects, pillars, bento preview, CTA)
├── work.html                           # Curated grid of all 7 projects with interactive category filters
├── about.html                          # Biography, career timeline, education & honest skills matrix
├── contact.html                        # Email (with copy button), LinkedIn, Behance & Resume links
├── project.html                        # Dynamic case-study template (?slug=pms, ai-annotation, etc.)
├── css/
│   └── styles.css                      # Design system tokens, layout, responsive breakpoints, accessibility
├── js/
│   ├── content.js                      # SINGLE SOURCE OF TRUTH — edit copy, dates, links & projects here
│   ├── layout.js                       # Shared sticky header, mobile drawer, footer, cards & scroll reveals
│   └── pages.js                        # Page renderers & PMS illustrative UX diagrams
├── assets/
│   ├── project-pms.jpg                 # Temporary placeholder visual — replace with real redacted UI
│   ├── project-ai-annotation.jpg       # Temporary placeholder visual — replace with real redacted UI
│   ├── project-bus-booking.jpg         # Temporary placeholder visual — replace with real redacted UI
│   ├── project-ai-healthcare.jpg       # Temporary placeholder visual — replace with real redacted UI
│   ├── project-flight-booking.jpg      # Temporary placeholder visual — replace with real redacted UI
│   └── Murali-R-Resume-Placeholder.html# Temporary printable resume — replace with final PDF
└── README.md
```

---

## How to Run Locally

No Node.js or build step is required. From this folder, run Python's built-in server:

```powershell
python -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000) in your browser. (You can also open `index.html` directly or use the VS Code **Live Server** extension.)

---

## How to Edit Content (CMS-Style)

Open **`js/content.js`** in any editor. Everything displayed on the site lives there:

1. **Identity & Hero Copy (`profile`)**: Update `fullName`, `location`, `hero.headline`, `hero.subheading`, and `aboutParagraphs`.
2. **Contact Links (`profile.contact`)**:
   - Replace `email` and set `emailIsPlaceholder: false`.
   - Replace `linkedin.url` / `linkedin.handle` and set `isPlaceholder: false`.
   - Replace `behance.url` / `behance.handle` and set `isPlaceholder: false`.
   - Place your real resume PDF in `assets/` (e.g., `assets/Murali-R-Resume.pdf`), update `resume.url`, `resume.fileLabel`, and set `isPlaceholder: false`.
3. **Experience Timeline (`experience`)**: Replace `[Start Month/Year]` and `[End Month/Year]` with verified dates and set `needsConfirm: false`.
   - *Note:* Earlier draft experience (**Tectra Technologies**, CarbonLab Systems, Mothrly, Trupal) is intentionally kept commented out in `js/content.js` until verified.
4. **Projects (`projects`)**: Edit `overview`, `role`, `ownership`, `draftNote`, and `sections` for each case study.
   - Always keep project `01` named **`Property Management System (PMS)`** (never "Enterprise Hospitality PMS").
5. **Hide Pre-Publish Badges**: Once every `[TO CONFIRM]` prompt and placeholder asset has been replaced with verified details, change:
   ```js
   showDraftHints: false
   ```
   at the top of `js/content.js`. This cleanly hides all amber verification tags, draft banners, and placeholder image labels across the entire site.

---

## How to Replace Placeholder Images

1. Export clean, redacted screenshots of your approved product work (JPG or WebP recommended for fast loading).
   - **Never publish confidential client, guest, hotel, or financial data without permission.**
2. Save them into the `assets/` folder (e.g., `assets/pms-cover.webp`).
3. In `js/content.js`, update each project's:
   - `thumbnail`: `"assets/your-file.webp"`
   - `thumbnailAlt`: accurate, descriptive alt text
   - `isPlaceholderImage`: `false`

---

## Pre-Publish Checklist

- [ ] Confirm full public name (`Murali` / `Muralitharan R` / `Muralitharan Ramasamy`)
- [ ] Confirm location display preference (e.g., Erode or Chennai, Tamil Nadu)
- [ ] Replace placeholder email, LinkedIn URL, Behance URL, and Resume PDF
- [ ] Confirm exact month/year dates for **Clar Technologies** and **PyOlliv**
- [ ] Decide whether **Tectra Technologies (4 months)** belongs in the timeline (currently excluded)
- [ ] Confirm exact personal contribution/ownership for every project
- [ ] Replace all temporary placeholder thumbnails & screenshot slots with real redacted product UI
- [ ] Confirm whether earlier PMS facts (`22 live modules` / `16+ new features`) are still accurate and cleared for public display
- [ ] Verify AI Annotation, AI Healthcare, Bus Booking, Flight Booking, HR, and Admin details against real screens—do not invent metrics or features
- [ ] Proofread copy, verify contrast and responsive layouts on desktop, tablet, and mobile
- [ ] Flip `showDraftHints: false` in `js/content.js`

---

## Deployment

Because this is a pure static site with zero build step, deployment takes under a minute:

- **Netlify**: Drag and drop the project folder onto [app.netlify.com/drop](https://app.netlify.com/drop), or connect a GitHub repo (Publish directory: `.`, Build command: leave empty).
- **Vercel**: Import the repo with Framework Preset: `Other`, Build Command: empty, Output Directory: `.`.
- **GitHub Pages**: Push to a repository → **Settings → Pages → Deploy from branch (`main`, root `/`)**.
- **Cloudflare Pages**: Connect the repo, Build command: empty, Build output directory: `/`.
