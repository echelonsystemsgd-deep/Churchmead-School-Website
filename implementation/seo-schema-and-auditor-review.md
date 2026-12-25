# SEO, Schema.org JSON-LD & Forensic UK Wealth Auditor Review

## Part 1: Next.js App Router SEO, Metadata & Structured Data Implementation

### 1. Root Layout Metadata (`src/app/layout.tsx`)
- **`metadataBase`**: `new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://churchmead.org")`
- **Title Template**: `"%s | Churchmead Church of England School, Datchet"`
- **Default Title**: `"Churchmead Church of England School | Secondary School & Sixth Form in Datchet, Berkshire"`
- **Meta Description (158 characters)**: `"Churchmead Church of England School in Datchet, Berkshire. Secondary education and Sixth Form rooted in Courage, Compassion and Commitment. Call 01753 211330."`
- **Open Graph & Twitter Cards**: `locale: "en_GB"`, `type: "website"`, `summary_large_image` backed by dynamic `src/app/opengraph-image.tsx` (`1200×630` PNG in Deep Oxford Navy `#0F1C2E`, Berkshire Parchment `#FAF8F4`, crest colour rules, and *"Life in all its fullness (John 10:10)"*).
- **Web App Manifest (`src/app/manifest.ts`)**: `theme_color: "#0F1C2E"`, `background_color: "#FAF8F4"`, `lang: "en-GB"`.

### 2. Page-Level Metadata & Canonical URLs (11 Public Routes)
Every public route includes a unique `title`, `description`, `alternates.canonical`, `openGraph` block, `<html lang="en-GB">`, and exactly one semantic `<h1>`:
- `/` — Home
- `/admissions` — Year 7 & Sixth Form Admissions, Tours & Uniform (+ `BreadcrumbList` + `Event` JSON-LD for Open Evening/Tour slots)
- `/sixth-form` — Sixth Form Pathways & Admissions (+ `BreadcrumbList` JSON-LD)
- `/curriculum` — KS3, GCSE & A-Level Curriculum Explorer (+ `BreadcrumbList` JSON-LD)
- `/term-dates` — Term Dates 2026–2027 & School Events Calendar (+ `BreadcrumbList` + `Event` JSON-LD for 2027 Term 3 events)
- `/parents` — Parent Hub, Arbor Portal & Absence Reporting (+ `BreadcrumbList` JSON-LD)
- `/parents/report-absence` — Report Morning Absence (+ `BreadcrumbList` JSON-LD)
- `/safeguarding` — Safeguarding & Child Protection (DSL R Jenkins) (+ `BreadcrumbList` JSON-LD)
- `/policies` — Statutory DfE, Ofsted, SIAMS, SEND & Pupil Premium Policies (+ `BreadcrumbList` JSON-LD)
- `/facilities-hire` — Community Sports Hall, Pitches & Main Hall Hire (+ `BreadcrumbList` JSON-LD)
- `/contact` — Contact Us — Priory Way, Datchet, Berkshire SL3 9JQ (+ `BreadcrumbList` JSON-LD)

### 3. Schema.org JSON-LD (`src/components/JsonLd.tsx`)
- **Site-wide `School` JSON-LD** embedded in `src/app/layout.tsx` using only verified facts:
  - `@type: "School"`, `name: "Churchmead Church of England School"`, `alternateName: "Churchmead School"`, `slogan: "Life in all its fullness"`, `url: "https://churchmead.org"`, `telephone: "+44-1753-211330"`, `email: "office@churchmead.org"`, `PostalAddress` (`Priory Way, Datchet, Berkshire, SL3 9JQ, GB`), `sameAs: ["https://churchmead.uk.arbor.sc/"]`.
- **`BreadcrumbList` JSON-LD** on all 10 subpages.
- **`Event` JSON-LD** on `/admissions` (Open Evening & Tour dates) and `/term-dates` (2027 Term 3 calendar events).

### 4. Technical SEO, MetaTags.io Validation & Original-Site Parity
- `src/app/sitemap.ts` — Dynamic `/sitemap.xml` indexing all 11 public routes.
- `src/app/robots.ts` — Dynamic `/robots.txt` allowing `/` and disallowing `/api/`, pointing to `/sitemap.xml`.
- **MetaTags.io & Live Vercel Verification**: Verified live on `https://churchmead-school-website.vercel.app` that `<title>`, 158-character `<meta name="description">`, `<link rel="canonical">`, Churchmead crest favicons (`/favicon.ico`, `/icon.png`, `/apple-icon.png`), Open Graph (`1200×630` PNG `/opengraph-image`), Twitter `summary_large_image` tags, and `/manifest.webmanifest` are all live and valid.
- **Live Google Map & Directions (`src/components/SchoolLocationMap.tsx`)**: Added a lazy-loaded, accessible Google Maps embed pinned to Priory Way, Datchet, Berkshire, SL3 9JQ on `/contact`, plus 1-tap **Get Directions** buttons on `/contact`, `/admissions`, and `/facilities-hire`.
- **100% Original-Site Content Parity (`churchmead.org`)**: Folded all statutory and practical sections from the live Schudio site into the rebuilt hubs without mega-menu bloat: Ofsted, SIAMS, Pupil Premium, DfE Financial Benchmarking, Governing Body & Governor Vacancies (`/policies#statutory-compliance`); School Buses & Transport Links, Canteen Menu & Arbor Pay, Free School Meals, Newsletters, Medical/Immunisation, Feeder Schools & PTA (`/parents`); Online Safety / E-Safety resources (`/safeguarding#online-safety`); Careers (Baker Clause), SMSC, Extra-Curricular & Remote Learning (`/curriculum#enrichment`); Job Vacancies (`/contact#vacancies`); plus direct `Sixth Form` and `Parents` links in `Header.tsx`.

---

## Part 2: Forensic UK Wealth Market Lead Qualifier & Website Auditor Prompt Check

### Prompt Quality Audit
The supplied forensic auditor prompt is tight, deterministic, and well-guarded against common LLM hallucination failure modes. Key strengths and 3 small refinements worth noting for production n8n / OpenAI JSON-mode pipelines:

1. **Strong Guardrails**:
   - Rule 1 (Bot/WAF Block Gate) prevents false `"No SSL"` or `"No CTA"` flags on Cloudflare/CAPTCHA challenges.
   - Rule 2 (Target Industry Disqualification) cleanly filters out Schools, Churches, Charities, and Councils before grading.
   - Rule 5 (Zero False-Positive Guardrails) explicitly blocks dropdown-parent `#5 Dead links`, `<h2>` hero `#14 Weak headline`, and utility-gif `#8 Broken images`.
2. **Suggested Refinements**:
   - **Clarify `v3Outreach` on `Hold` / `C` grades**: Add an explicit line stating `If grade is "C" or "Hold", set v3Outreach.subject and v3Outreach.email1Body to ""` so downstream n8n email nodes never accidentally send outreach to disqualified or blocked leads.
   - **Clarify `primaryPainPoint` when `allPainPointIds` is empty**: State `If allPainPointIds is empty (0/19 defects), set primaryPainPoint to null` so clean sites don't force a fabricated pain point object into the schema.
   - **Schema consistency for `emailCandidate` / `phoneCandidate`**: Specify E.164 or UK national format (`01753 211330` or `+44 1753 211330`) so CRM deduplication stays consistent.

### Verification Run Against the Rebuilt Churchmead School Site
Applying the exact prompt rules to the rebuilt Churchmead School website produces:
- **Rule 2 Disqualification**: Correctly sets `"isTargetWealthBusiness": false`, `"grade": "Hold"`, because Churchmead is a UK Church of England secondary school (non-target Wealth SME).
- **6x19 Matrix Score**: **0/19 defects** (`allPainPointIds: []`, `primaryPainPoint: null`).

```json
{
  "analysisStatus": "COMPLETE",
  "isBlocked": false,
  "businessName": "Churchmead Church of England School",
  "businessCountry": "United Kingdom",
  "isTargetWealthBusiness": false,
  "disqualificationReason": "State-funded Church of England secondary school and Sixth Form (Education / School), outside target UK Wealth Market SME industries.",
  "industry": "Education",
  "subIndustry": "Secondary School & Sixth Form",
  "industryEvidence": "Churchmead Church of England School | Secondary School & Sixth Form in Datchet, Berkshire",
  "subIndustryEvidence": "120 Year 7 places per cohort and dedicated Sixth Form offering A-Level and BTEC Level 3 pathways.",
  "businessSize": "Medium",
  "websiteType": "booking",
  "contactPageUrl": "https://churchmead.org/contact",
  "emailCandidate": "office@churchmead.org",
  "emailEvidenceFound": true,
  "phoneCandidate": "01753 211330",
  "phoneSource": "header, hero, footer, /contact, and School JSON-LD (+44-1753-211330)",
  "phoneEvidenceFound": true,
  "phoneNeedsVerification": false,
  "grade": "Hold",
  "primaryPainPoint": null,
  "allPainPointIds": [],
  "v3Outreach": {
    "subject": "",
    "email1Body": ""
  }
}
```
