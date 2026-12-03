# DRISHTIKON — Real Estate Performance Marketing Studio Portfolio

An Apple/macOS-inspired interactive portfolio website for **DRISHTIKON**, a performance marketing studio focused on Meta Ads and real estate lead generation.

> **Concept & Data Disclosure:** All three campaign case studies (**Khatri Estates**, **Dream Nest**, and **Key Castle Properties**) are **hypothetical portfolio concepts** created for demonstration. All figures in the performance dashboard are **illustrative sample data — not actual campaign results**, and no live client engagement, delivery, sales, or ROAS is claimed.

---

## Tech Stack
- **React 18.3.1** (`react`, `react-dom`)
- **Vite 8** (`vite`, `@vitejs/plugin-react`)
- **Tailwind CSS v4** (`tailwindcss`, `@tailwindcss/vite`)
- **Lucide React** (`lucide-react`)
- **Lenis** (`lenis`) & **GSAP + ScrollTrigger** (`gsap`) for smooth scrolling and reduced-motion-aware section reveals

---

## Project Structure
```
src/
├── assets/                     # Architectural concept images (illustrative visuals)
├── components/
│   ├── Header.jsx              # Frosted-glass sticky navigation + responsive mobile menu
│   ├── Hero.jsx                # Studio positioning hero & architectural frame
│   ├── AboutSection.jsx        # About DRISHTIKON & core pillars
│   ├── WorkGrid.jsx            # Three separated campaign concept cards
│   ├── CaseStudies.jsx         # Expandable 11-point case studies + copyable ad copy
│   ├── CreativeShowcase.jsx    # Static concepts, SVG viewer, 5-frame carousels, 9:16 storyboards
│   ├── FunnelSection.jsx       # Interactive 6-stage funnel + supplied SVG toggle
│   ├── PerformanceDashboard.jsx# CSV-driven KPI cards, charts, brand filter & table
│   ├── ApproachSection.jsx     # 5-step operating method & raw vs. qualified lead comparison
│   ├── ContactSection.jsx      # Local campaign brief builder & editable studio placeholders
│   └── Footer.jsx              # Navigation & concept disclosure
├── data/
│   ├── campaignsData.js        # Complete data for all 3 brands & creatives
│   ├── funnelData.js           # 6-stage funnel metadata
│   ├── siteConfig.js           # Copy, navigation & contact placeholder config
│   └── illustrative_dashboard_data.csv  # Single-source-of-truth CSV from handoff pack
└── utils/
    └── parseDashboardCsv.js    # CSV parser & metric calculation rules
public/assets/svgs/             # Supplied campaign SVG mockups & funnel SVG
```

---

## Run & Build Instructions

From PowerShell (note: use `npm.cmd` if PowerShell execution policy restricts `npm.ps1`):

```powershell
# Install dependencies
npm.cmd install

# Start development server
npm.cmd run dev

# Build for production
npm.cmd run build

# Preview production build
npm.cmd run preview
```

---

## Source & Asset Inventory
- **Official Brand Assets:**
  - `Retro TV with Drishtikon Logo.png` — Official DRISHTIKON Retro TV logo (`src/assets/drishtikon-logo-cropped.png` tightly framed without distortion for header/footer, `public/favicon.png` adapted cleanly for browser tab favicon)
  - Official Instagram: `https://www.instagram.com/drishtikon.era/`
- **Supplied Pack:** `DRISHTIKON_Antigravity_Portfolio_Pack/`
  - `01_Khatri_Estates/` — Case study, creative copy/storyboards, plot & 3 BHK SVG mockups
  - `02_Dream_Nest/` — Case study, creative copy/storyboards, discovery & categories SVG mockups
  - `03_Key_Castle/` — Case study, creative copy/storyboards, lifestyle & categories SVG mockups
  - `04_Shared_Assets/` — `campaign_funnel.svg`, `illustrative_dashboard_data.csv`, `dashboard_notes.md`
- **Illustrative Concept Imagery:** `src/assets/hero-architecture.jpg`, `src/assets/concept-property.jpg`, `src/assets/concept-plot.jpg`, `src/assets/concept-commercial.jpg` (labelled as illustrative concept visuals, not live property listings).
