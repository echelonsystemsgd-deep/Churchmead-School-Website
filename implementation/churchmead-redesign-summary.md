# Churchmead Church of England School Website Redesign — Implementation Summary

**School**: Churchmead Church of England School (Priory Way, Datchet, Berkshire, SL3 9JQ)  
**Stack**: Next.js 16 (App Router) · TypeScript · Tailwind CSS 4 · Lucide React  
**Design Direction**: British Heritage Civic Editorial (Mobile-First, UK PSBAR 2018 & WCAG 2.2 AA)

---

## 1. Current-Site Defects Resolved

- **Navigation & Search**: Replaced the 40+ link Schudio mega-menu (and duplicated Governing Body entry) with a 7-link civic header and instant `Cmd+K` global search (`src/components/SearchModal.tsx`).
- **Clickable Contact Links & Fax Removal**: Made `01753 211330` a clickable `tel:01753211330` link everywhere (header, hero, footer, absence modal, safeguarding hub, contact page), added `mailto:` links (`office@churchmead.org`, `admissions@churchmead.org`, `safeguard@churchmead.org`), and removed the outdated fax number.
- **Mobile Contact Clipping & Ergonomics**: Fixed 390px form clipping with clean vertical stacking, `>= 16px` font-size on all inputs/selects/textareas (preventing iOS Safari auto-zoom), `>= 44×44px` tap targets, `0px` horizontal overflow, and a sticky bottom Mobile Quick-Action Bar (`src/components/MobileActionBar.tsx`) with footer clearance.
- **Accessibility (UK PSBAR 2018 / WCAG 2.2 AA)**: Single semantic `<h1>` per page, canonical metadata, skip-to-content link, keyboard-accessible modals and drawers, `prefers-reduced-motion` support, and descriptive `alt` text on every image.
- **Content & Layout Polish**: Eliminated the ~500px blank white void below Latest News, replaced flat primary-colour clipart boxes with restrained Deep Oxford Navy (`#0F1C2E`) + Parchment (`#FAF8F4` / `#F2EFE9`) + emblem accent rules (`#A62639`, `#1F6F54`, `#C4932B`), and replaced static PDF walls with structured searchable directories.

---

## 2. Verified School Data & Authentic Assets

- **Self-Hosted Authentic Photography (`public/images/`)**:
  - `churchmead-crest.png`, `churchmead-logo.png`
  - `campus-community.jpg` (Headteacher Mr C Tomes with Churchmead students on campus)
  - `headteacher-chris-tomes.jpg` (Headteacher portrait)
  - `hero-campus-1.jpg` (Design Technology workshop), `campus-art-studio.jpg` (Art studio), `campus-learning-1.jpg` (Mathematics curriculum), `campus-learning-2.jpg` (Year 7 reading), `campus-sixth-form.jpg` (Food Technology)
  - `news-end-of-term.jpg`, `news-daisys-dream.jpg`, `news-christmas-clubs.jpg`
- **Single Source of Truth (`src/data/school.ts`)**:
  - Verified ethos (*"Life in all its fullness"*, John 10:10; *"Believe to Achieve"*), values (Courage, Compassion, Commitment), address, phone, emails, Arbor Parent Portal, Office 365 SSO, key staff & safeguarding team, 2026/27 6-term dates, Term 3 diary events, 8:30am–3:00pm school day, uniform & free pre-loved uniform details, KS3/GCSE/Sixth Form subjects, 18 statutory policies, and community hire spaces.
  - **Strict Honesty Rule**: Zero fabricated Ofsted grades, GCSE percentages, or testimonials. Unconfirmed school figures and lettings guide rates are explicitly labelled as editable placeholders.

---

## 3. Pages, Interactive Flows & API Routes

| Route | Purpose & Interactive Features |
| :--- | :--- |
| `/` | 3-Second Editorial Split Hero (distinct classroom photo), Dual-Audience Quick Action Dock, Deep Oxford Navy Ethos Band, Headteacher Welcome with expandable full letter, 5-photo Life at Churchmead campus strip, Term 3 Events Strip with `.ics` export, editorial Latest News cards, Safeguarding & Facility Hire civic split. |
| `/our-school` | Dedicated Our School & About Us page covering Christian foundation, St Mary's Church Datchet link, full specialist campus facilities showcase, prospectus request, and Senior Leadership directory. |
| `/admissions` | Year 7 (120 places, 31 Oct closing, RBWM & Slough) & Sixth Form overview, 3-step interactive Tour Booking flow with `.ics` download (`src/components/TourBookingWidget.tsx`), 1-tap Google Maps directions, and full Uniform & PE Kit guide. |
| `/sixth-form` | Dedicated Sixth Form hub showcasing A-Level and BTEC Level 3 subject pathways and Sixth Form tour booking. |
| `/pastoral` | Dedicated Pastoral Care, Wellbeing & School Dining hub with pastoral support pillars, urgent safeguarding signposting (R Jenkins, Assistant Headteacher & DSL), and an interactive 5-day Weekly Canteen Menu Guide (`src/components/CanteenMenuClient.tsx`) with Arbor Pay link. |
| `/news` & `/news/[slug]` | Full News & Announcements archive and static-generated detail pages with `NewsArticle` and `BreadcrumbList` JSON-LD. |
| `/parents` | Parents & Carers Hub with Arbor Portal, Office 365 SSO, Morning Absence link, School Buses & Transport Links (Iver, Langley, Colnbrook, Wraysbury No. 10 & No. 14, Slough No. 5, Datchet rail), Canteen Menu & Arbor Pay, Free School Meals, Recent Newsletters, Medical/Immunisation, Feeder Schools, and Churchmead PTA. |
| `/parents/report-absence` | Dedicated 4-field mobile-first Morning Absence Reporter (`src/components/AbsenceReporterForm.tsx`) + 1-tap `tel:01753211330` (also accessible via modal from any page). |
| `/term-dates` | Filterable 2026/27 Events Calendar (`All`, `Term Dates`, `Trips`, `Parents`, `Exams`) with per-event `.ics` calendar export (`src/lib/ics.ts`), 6-term schedule, and Times of the School Day. |
| `/curriculum` | Filterable KS3 / GCSE / Sixth Form Subject Explorer (`src/components/CurriculumExplorerClient.tsx`) with detail drawers, SEND provision overview, plus Careers Programme (Baker Clause), SMSC & Religious Life, Extra-Curricular Activities, and Remote Education (Office 365). |
| `/facilities-hire` | Interactive space selector (Sports Hall, Outdoor Pitches, Assembly Hall, Classrooms), editable guide hourly rate calculator, 1-tap Google Maps directions to SL3 9JQ, and 3-field enquiry form routed to Heidi David. |
| `/vacancies` | Dedicated Job Vacancies & Working With Us page covering Teaching, Support Staff, and Governor recruitment, Safer Recruitment / DBS statement, and an interactive recruitment enquiry form (`POST /api/vacancies`). |
| `/safeguarding` | Statutory Safeguarding Hub featuring strictly verified contacts: R Jenkins (Assistant Headteacher & DSL), `01753 211330`, `office@churchmead.org`, clickable out-of-hours crisis helplines (999, Childline 0800 1111, CAMHS, Samaritans, YoungMinds), and Online Safety / E-Safety resources. |
| `/policies` | Statutory DfE/Ofsted/SIAMS compliance hub plus searchable directory of 18 verified policies with an interactive Policy Summary & Free Copy Request modal (`src/components/PoliciesDirectoryClient.tsx`). |
| `/contact` | Bug-free mobile-first 4-field enquiry form (`src/components/ContactFormClient.tsx`, auto-prefills from `?request=` links), clickable reception phone/email, lazy-loaded live Google Map embed (`src/components/SchoolLocationMap.tsx`) with 1-tap directions to Priory Way, Datchet SL3 9JQ, verified Key Staff directory, and link to `/vacancies`. |

### Brand Icons & Deployment Hygiene
- Replaced default Next.js favicon with the authentic Churchmead crest (`src/app/favicon.ico`, `src/app/icon.png`, `src/app/apple-icon.png`) and removed all leftover starter SVGs (`next.svg`, `vercel.svg`, `file.svg`, `globe.svg`, `window.svg`).
- `src/lib/site-url.ts` automatically resolves the live production domain on Vercel (`VERCEL_PROJECT_PRODUCTION_URL`) or custom `NEXT_PUBLIC_SITE_URL` for `canonical`, `og:image`, `sitemap.xml`, `robots.txt`, and Schema.org JSON-LD.

### Top-Level Navigation & Global Search Parity
- `Header.tsx` surfaces all 9 primary hubs cleanly on a single desktop line (`Admissions`, `Sixth Form`, `Parents`, `Term Dates`, `Curriculum`, `Safeguarding`, `Policies`, `Facilities`, `Contact`) alongside `Cmd+K` Global Search and the School Assistant.
- `Cmd+K` Global Search indexes Transport Links, Canteen & Free School Meals, Newsletters/PTA, Online Safety, Ofsted/SIAMS/Pupil Premium/Finance, Careers/Extra-Curricular, and Job Vacancies alongside all subjects, events, staff, and policies.

### Modular API Routes (Ready for n8n / Supabase Integration)
- `POST /api/concierge` — Policy-grounded assistant (`src/lib/concierge.ts`) with hard-coded Safeguarding Guardrail bypassing AI on `safeguarding`, `bullying`, `abuse`, `harm`, `unsafe`, `emergency`, etc.
- `POST /api/tour-booking` — Tour slot reservation & reference generator.
- `POST /api/absence` — Morning absence submission & reference generator.
- `POST /api/facility-hire` — Community facility hire enquiry & estimate logger.
- `POST /api/contact` — Departmental contact enquiry submission.

---

## 4. Verification & Browser QA Results

- **TypeScript & Production Build**: `npx tsc --noEmit && npm run build` succeeded with **0 errors and 0 warnings** (17 routes compiled cleanly).
- **Desktop (`1440×900`) & Mobile (`390×844`) Live Browser QA**:
  - 0 console errors, 0 uncaught page errors, 0px horizontal overflow across all routes.
  - Verified single `<h1>` per page, non-empty descriptive `alt` text on all images, clickable `tel:01753211330` links, `Cmd+K` Global Search, School Assistant Safeguarding Guardrail escalation card, 3-step Tour Booking confirmation + `.ics` download, Mobile Morning Absence modal, sticky bottom Mobile Quick-Action Bar (`56px` height), and unclipped `16px` mobile `/contact` form inputs.
  - Fixed desktop header single-line alignment (`whitespace-nowrap`) caught during screenshot review and verified clean rebuild.
