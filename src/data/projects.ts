import { PENKNIFE_APP_STORE_URL } from "./penknife";

/** A headline number, shown as a scannable value + label pair. */
export type Metric = {
  value: string; // "99.9%", "54→92"
  label: string; // "uptime", "Lighthouse SEO"
};

export type Project = {
  /** Also the element id on /projects, so /projects#<slug> deep-links. */
  slug: string;
  /** The project's name, everywhere it appears: "True Competency", "SSMU websites". */
  name: string;
  /** What kind of thing it is, under the name in the /projects list: "Web app", "iOS app". */
  type: string;
  dates: string;
  /** A recognition (e.g. a hackathon placing), shown as metadata under the title. */
  award?: string;
  /** The description paragraph on /projects: what it is, what i did, the result. */
  summary: string;
  /** Strongest first. /projects shows all of them. */
  metrics?: Metric[];
  /** The detail, one fact per bullet. */
  highlights?: string[];
  /** Main technologies first. */
  stack?: string[];
  liveUrl?: string;
  appStoreUrl?: string;
  repoUrl?: string;
  caseStudyUrl?: string;
};

// Source of truth: Murad's CV. Don't add facts that aren't on it.
//
// Copy is normally cased (CLAUDE.md, Case): sentence case, names and places
// capitalized; acronyms (APSC, RLS, SSMU…), McGill, and third-party product
// and technology names (Next.js, WordPress, Lighthouse, App Intents…) keep
// their own casing.
//
// Links are only listed when they resolve publicly. MyMeetings' repo is
// private (github.com/novruzoff/MyMeetings returns 404), so it ships
// without one rather than with a 404.
//
// Order is deliberate (Murad's choice), not by date; it's the order
// of the /projects list. Within each project, metrics and stack are ordered
// strongest / most central first.
//
// Screenshots for /projects live in src/assets/projects/<slug>.(png|jpg|webp),
// outside this file (see ProjectPanel.astro).
export const projects: Project[] = [
  {
    slug: "true-competency",
    name: "True Competency",
    dates: "Sep 2025 — present",
    type: "Web platform",
    summary:
      "A competency-tracking platform for interventional cardiology training. Medical societies publish the standards, instructors assess trainees against them, and trainees build a verifiable record of what they've actually demonstrated. I'm the sole developer: I built it and run it in production, from the database and its row-level security to the dashboards and deployment. It's live with APSC in Hong Kong, with the IVUS module shipped and OCT in development.",
    metrics: [
      { value: "99.9%", label: "Uptime" },
      { value: "Five-figure", label: "APSC contract" },
      { value: "100", label: "Clinician profiles" },
      { value: "300", label: "Assessment questions" },
    ],
    highlights: [
      "Role-based dashboards for trainees, instructors and committees, with authorization at the database layer via PostgreSQL RLS.",
      "Staged content workflow: expert-consensus (Delphi) voting and an approval lifecycle drive the MCQ pipeline.",
      "Multi-modality architecture: IVUS module shipped, OCT in development, native iOS/Android in scoping.",
      "Full production delivery: Vercel, Sentry, Resend and a Tailwind design system.",
      "Five-figure institutional contract with APSC (Hong Kong), with additional medical societies in negotiation. Backed by Vitruvius Venture Studio.",
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "Supabase (PostgreSQL + RLS)",
      "Vercel",
      "Tailwind",
      "Sentry",
      "Resend",
    ],
    liveUrl: "https://truecompetency.com",
  },
  {
    slug: "penknife",
    name: "Penknife",
    dates: "2026",
    type: "iOS app",
    summary:
      "A free native iOS toolkit of 10 tools — link cleaning, JSON and JWT inspection, QR codes, photo metadata removal, and image, PDF and video tools — that run entirely on your phone. Every tool works from Shortcuts and the share sheet, nothing leaves the device, and it ships with a \"Data Not Collected\" privacy label.",
    metrics: [
      { value: "10", label: "On-device tools" },
      { value: "12", label: "App Intents actions" },
      { value: "180+", label: "Unit/UI tests" },
    ],
    highlights: [
      "Structured as a local Swift package: a UI-free core and one module per tool behind a shared registry.",
      "Every tool exposed through App Intents (12 actions, 10 shortcuts) and a share extension kept under its 120 MB memory limit.",
      "All processing on-device with no third-party dependencies. Network Tools block local-network targets (incl. NAT64/6to4). Adaptive iPhone layouts.",
      "Keeps a “Data Not Collected” App Store privacy label.",
      "180+ unit/UI tests (Swift Testing, XCTest) under Swift 6 strict concurrency.",
    ],
    stack: ["Swift 6", "SwiftUI", "App Intents", "Swift Testing", "XCTest"],
    liveUrl: "/penknife",
    appStoreUrl: PENKNIFE_APP_STORE_URL,
  },
  {
    slug: "mindvista",
    name: "MindVista",
    dates: "Nov 2024 — present",
    type: "Website",
    summary:
      "A student wellness platform for McGill, run by a student club. I lead its 3-person dev team. We moved the site off legacy WordPress onto Next.js and Payload CMS, which took Lighthouse SEO from 54 to 92 and LCP from 7.9s to 3.2s, and cut infrastructure cost by 97%.",
    metrics: [
      { value: "−97%", label: "Infrastructure cost" },
      { value: "54→92", label: "Lighthouse SEO" },
      { value: "7.9s→3.2s", label: "LCP" },
      { value: "4.9s→1.6s", label: "Speed index" },
    ],
    highlights: [
      "Leading a 3-person team.",
      "Migrated the platform off legacy WordPress.",
    ],
    stack: [
      "Next.js",
      "Payload CMS",
      "Neon (PostgreSQL)",
      "AWS S3",
      "Tailwind",
      "Docker",
      "Vercel",
    ],
    liveUrl: "https://mindvista.ca",
    repoUrl: "https://github.com/MindVista/website",
  },
  {
    slug: "openrobotics",
    name: "OpenRobotics",
    dates: "Jan 2026 — May 2026",
    type: "Desktop app",
    summary:
      "A JavaFX simulator for fleets of warehouse robots, built by an 8-person team. I built the entire frontend: the screens and dialogs, a token-based stylesheet system that replaced a single 1,800-line theme.css, and editor features like drag, copy/paste and undo/redo for intersections, JSON results export and 10x playback.",
    metrics: [
      { value: "1,800", label: "Line CSS split" },
      { value: "10x", label: "Playback" },
      { value: "8", label: "Person team" },
      { value: "10", label: "Stylesheets" },
    ],
    highlights: [
      "A multi-robot warehouse simulator supporting RTA*, bug and greedy algorithms.",
      "Built the entire frontend of the simulator.",
      "Split a 1,800-line theme.css into 10 base and per-screen stylesheets, moving inline FXML styles into reusable classes.",
      "Built editor features: drag, copy/paste and undo/redo for intersections, JSON results export, 10x playback.",
    ],
    stack: ["Java 21", "JavaFX", "FXML", "CSS", "Maven", "Jackson", "PostgreSQL", "Supabase"],
    repoUrl: "https://github.com/novruzoff/OpenRobotics",
  },
  {
    slug: "brim-ap-automation",
    name: "Brim AP Automation",
    dates: "2026",
    award: "CodeJam 16 honourable mention (Brim fintech challenge, McGill ECSESS)",
    type: "Web app",
    summary:
      "An accounts-payable platform built at CodeJam 16 for Brim's fintech challenge, where it won an honourable mention. It takes an invoice from email or PDF all the way to a simulated payment, with an LLM extracting the details and fraud, tax and approval checks along the way. Replaying 426 past invoices through it surfaced $16.8k that had been paid twice. I led the 4-person team and owned the data layer and most of the UI.",
    metrics: [
      { value: "$16.8k", label: "Duplicate payments found" },
      { value: "426", label: "Invoices replayed" },
      { value: "1,800+", label: "Tests" },
      { value: "4", label: "Person team" },
    ],
    highlights: [
      "Led a 4-person team.",
      "Replaying 426 past invoices found $16.8k paid twice.",
      "Owned the data layer: an Alembic-versioned SQLAlchemy schema and a hash-chained audit log that detects any edit, insertion, or deletion.",
      "Built most of the React/TypeScript UI.",
      "Team test suite of 1,800+ tests.",
    ],
    stack: ["Python", "FastAPI", "React", "Claude API", "SQLAlchemy", "Alembic", "TypeScript"],
    // No link yet: the brief's link was still a placeholder.
  },
  {
    slug: "mymeetings",
    name: "MyMeetings",
    dates: "Mar 2026 — May 2026",
    type: "Web app",
    summary:
      "An office-hours and meeting booking platform built for a McGill School of Computer Science competition. People book slots on public pages, request one-on-ones and vote in group meeting polls, with recurring slots set up in advance. Under the hood: JWT auth in httpOnly cookies, McGill-domain email checks, role-based access, Resend emails, and an iCal export that reconciles two different scheduling schemas.",
    highlights: [
      "JWT auth in httpOnly cookies, McGill-domain validation and RBAC.",
      "Recurring slots, group polls, and iCal export reconciling legacy and interval schemas.",
    ],
    stack: ["React", "Express 5", "Node.js", "MongoDB", "Vite", "Tailwind"],
  },
  {
    slug: "ssmu-websites",
    name: "SSMU websites",
    dates: "Jul 2025 — May 2026",
    type: "Websites",
    summary:
      "The Students' Society of McGill University hosts websites for its student clubs. I built 20 of them from scratch, each with its own branding and live under clubname.ssmu.ca, and kept 250+ others running, working with SSMU's system administrator on DNS, release pipelines and server infrastructure.",
    metrics: [
      { value: "20", label: "Sites built" },
      { value: "250+", label: "Sites maintained" },
    ],
    highlights: [
      "Built 20 production websites from scratch for McGill student clubs: custom branding, responsive, live under clubname.ssmu.ca on SSMU's servers.",
      "Maintained 250+ websites across the org.",
      "Worked with SSMU's sysadmin on DNS, release pipelines and infrastructure.",
    ],
  },
];
