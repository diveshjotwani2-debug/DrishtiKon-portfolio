# MASTER PROMPT FOR ANTIGRAVITY — BUILD THE DRISHTIKON PORTFOLIO

You are acting as a senior product designer, creative director and front-end engineer. Build a polished, responsive, premium portfolio website for **DRISHTIKON**, a performance marketing studio focused initially on real estate Meta advertising.

## 1. Vision
The portfolio should feel like an Apple / macOS product experience: calm, precise, minimal, editorial and exceptionally polished. It should not look like a generic digital marketing agency template.

The interface should use:
- Predominantly white / very light neutral background.
- Deep royal blue as the primary brand accent.
- Restrained yellow accent only where useful.
- Black / charcoal typography.
- Generous whitespace, crisp alignment, strong typographic hierarchy.
- Premium architecture and property imagery.
- Subtle borders, soft shadows and carefully controlled radii.
- Smooth scrolling and restrained micro-interactions.
- Responsive behaviour for desktop, tablet and mobile.

Avoid:
- Dark full-screen sections, gradients everywhere, noisy backgrounds.
- Generic agency illustrations, random icons, stock-photo collages.
- Excessive animation, bouncing elements, cursor gimmicks.
- Fake testimonials, fake clients, fabricated campaign results.
- Fake property listings or unverified claims.
- Overcrowded dashboards and decorative charts with no meaning.

## 2. What this portfolio demonstrates
DRISHTIKON has created three hypothetical real estate campaign concepts for three distinct demo brands:
1. Khatri Estates — Bhubaneswar property brokerage; campaign: “The Right Plot. The Right Move.”
2. Dream Nest Real Estate — Pune residential/commercial property discovery; campaign: “Find Your Space in Pune.”
3. Key Castle Properties — Pune and surrounding markets property discovery/advisory; campaign: “Find a Place That Feels Like Yours.”

These are **speculative campaign strategy concepts**, not campaigns that were actually executed. The portfolio must visibly and honestly label them as “Hypothetical Campaign Concept” / “Concept Work”. Never imply the brands hired DRISHTIKON or that campaign outcomes were achieved.

## 3. Required website architecture
Build a single long-form scrolling page with a clean top navigation:
- DRISHTIKON wordmark
- Work
- Approach
- Funnel
- Performance
- Contact
- Primary CTA: Discuss a Campaign

Suggested page sections:

### A. Hero
Headline: “A different perspective on property growth.”
Supporting copy: “We build thoughtful Meta advertising strategies that help real estate businesses attract relevant enquiries and move prospects closer to a property visit.”
Primary CTA: Explore the Work.
Secondary CTA: How We Think.
Use a refined property/architecture visual, not a generic marketing stock image.

### B. Selected work / campaign index
Show three large, editorial project cards:
- Khatri Estates — The Right Plot. The Right Move.
- Dream Nest — Find Your Space in Pune.
- Key Castle Properties — Find a Place That Feels Like Yours.
Each card needs brand, campaign objective, campaign type, and “Hypothetical concept” label. Clicking opens an expandable case-study section or navigates to a dedicated case study page/route. Make it feel like a portfolio project gallery.

### C. Three detailed case studies
Use the Markdown case studies and creative sheets in the supplied ZIP as the source of truth.
Each case study should include:
1. Brand context
2. Business challenge
3. Campaign objective
4. Audience and geography (with housing-ad compliance caveat)
5. Offer and positioning
6. Creative strategy
7. Ad copy (primary text, headline, description, CTA)
8. Proposed Meta Ads structure
9. Lead qualification and follow-up
10. Measurement and optimisation
11. Explicit hypothetical/concept disclosure

Show the creative mockups as editable visual cards. Add carousel storyboard previews and video storyboard timelines. If actual approved media files exist in the supplied folder, use those. If not, do not pretend they exist: use the provided creative mockups and storyboard descriptions, and clearly mark them as concept visuals.

### D. Shared campaign funnel
Use `04_Shared_Assets/campaign_funnel.svg` as the starting point or recreate it natively in HTML/CSS/SVG:
Awareness → Interest → Lead Generation → Qualification → Sales Follow-up → Property Visit.
Each stage should reveal a short explanation on hover/click. Keep the visual clean and readable on mobile.

### E. Combined illustrative performance dashboard
Use `04_Shared_Assets/illustrative_dashboard_data.csv` and `dashboard_notes.md` as the source of truth.
Create a premium, interactive dashboard with:
- KPI cards: spend, impressions, clicks, leads, qualified leads, blended CPL, booked site visits.
- Brand comparison table.
- Charts for leads and qualified leads by brand.
- Brand filter or selectable tabs if it improves clarity.
- Metric definitions in a tooltip or compact note.
- A persistent, unmistakable “Illustrative sample data — not actual campaign results” label.
Do not add reach (unique people) because only impressions are supplied. Do not add sales, revenue, ROAS or attendance metrics because they are not supplied.

### F. Our approach
Show a five-step operating method:
Understand the business → Define the offer → Build the creative strategy → Launch and test → Optimise for qualified enquiries.
Make the distinction between leads and qualified leads clear.

### G. Contact
Headline: “Your next campaign deserves a different perspective.”
CTA: “Start a conversation.”
Use contact details only if they are present in the supplied project files and have been confirmed as current. Otherwise use a contact placeholder that is easy to edit. Do not invent an email address or phone number.

## 4. Design system
- Font: Inter or a clean system sans-serif; use SF-like system stack where available.
- Main blue: #155EEF (DRISHTIKON accent).
- White: #FFFFFF.
- Off-white: #F7F9FC.
- Text: #111827.
- Muted text: #667085.
- Border: #E7EAF0.
- Yellow accent: #FFC928, used sparingly.
- Max content width around 1180–1280px.
- Desktop: generous horizontal margins and large editorial headings.
- Mobile: stacked layouts, readable type, no horizontal overflow.

## 5. Interactions and motion
Implement real working interactions, not static decoration:
- Smooth anchor navigation.
- Scroll reveal with subtle opacity/translate only.
- Hover states on project cards and creative cards.
- Click-to-expand case study details or clear case study navigation.
- Dashboard chart tooltips and brand filtering if feasible.
- Funnel stage hover/click explanations.
- Active navigation state while scrolling.
- Accessible keyboard focus and reduced-motion support.
- Buttons must navigate to meaningful destinations or perform real actions.

Keep animation durations short and elegant. Respect `prefers-reduced-motion`.

## 6. Technical expectations
- Build with the existing repository's framework if one exists. Inspect the project before changing it.
- If no project exists, use a modern, lightweight stack and keep components reusable.
- Organise components logically: Header, Hero, WorkGrid, CaseStudy, Funnel, Dashboard, Approach, Contact, Footer.
- Ensure responsive design, semantic HTML, accessible contrast, optimised images and fast loading.
- No broken image paths, console errors, dead buttons or placeholder lorem ipsum.
- Do not expose API keys or add unnecessary backend dependencies.
- Include a README with run/build instructions and an asset/source inventory.

## 7. Asset handling and important source caveats
The ZIP contains:
- Three written campaign concepts and creative storyboards.
- SVG concept mockups for static ads.
- One shared campaign funnel SVG.
- Illustrative dashboard CSV, notes and HTML reference.
- This master prompt.

The ZIP does **not** contain verified original MP4 files or a complete set of original carousel exports. Use the storyboard files to create polished carousel preview panels and video storyboard/timeline previews. If the user later supplies original MP4s, carousel exports or a separate Dream Nest asset folder, integrate those exact assets without altering their brand identity.

Source-site verification at pack creation:
- Khatri Estates: https://diveshjotwani2-debug.github.io/Khatri-Estates-/
- Key Castle Properties: https://n1u0zt-yq.myshopify.com/
- The Shopify URL currently renders Key Castle Properties. It was also supplied earlier as the Dream Nest URL, so do not use its current Key Castle content as Dream Nest content.
- Dream Nest is a separate Pune demo brand from the supplied project history. Its prior concept projects were Skyline Residences, The Green Villas, Riverdale Heights and West End Business Hub. Treat those as fictional/illustrative concepts unless verified.
- Khatri website currently lists examples in Phulnakhara, IRC Village/Nayapalli, Sundarpada and Satyanagar. Verify every detail before using a property claim publicly.
- Key Castle's website explicitly identifies its featured entries as demo entries and concept imagery.

## 8. Final quality bar
The result should feel like a premium independent studio portfolio, not a template. The first screen should be visually striking through restraint, typography and composition. Case studies should be easy to scan but detailed when expanded. The shared funnel and dashboard should look like intentional product interfaces. The whole experience must be cohesive, calm, fast and polished.

Before finishing:
1. Test desktop, tablet and mobile.
2. Test every nav link and CTA.
3. Verify all images load.
4. Verify all numbers and dashboard calculations match the CSV.
5. Confirm the hypothetical-data disclosure is visible wherever the dashboard appears.
6. Confirm no fabricated results, testimonials, property claims or contact details appear.
7. Provide a concise summary of what was built and how to run it.
