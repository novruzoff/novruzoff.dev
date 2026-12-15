export type Experience = {
  role: string;
  company: string;
  /** "Sep 2025 — present". A role whose dates contain "present" is current. */
  dates: string;
  location?: string;
  /** One or two short, high-impact bullets for /resume. The detail lives on /projects. */
  highlights?: string[];
  /** Slug of the matching entry in projects.ts; /resume links to /projects#<slug>. */
  projectSlug?: string;
};

// Source of truth: Murad's CV. Normal case per CLAUDE.md (Case): names,
// job titles and places capitalized, bullets in sentence case, acronyms and
// product names as written. Dates: three-letter month, em dash.
// The bullets are deliberately short; don't copy the project detail here.
export const experience: Experience[] = [
  {
    role: "Founding Developer",
    company: "True Competency",
    dates: "Sep 2025 — present",
    location: "Montreal, Canada",
    highlights: [
      "Sole developer of a production cardiology-training platform (100 clinician profiles, 99.9% uptime).",
      "Five-figure APSC contract; backed by Vitruvius Venture Studio.",
    ],
    projectSlug: "true-competency",
  },
  {
    role: "Full Stack Developer & Team Lead",
    company: "MindVista",
    dates: "Nov 2024 — present",
    location: "Montreal, Canada",
    highlights: [
      "Leading a 3-person team.",
      "Migrated off WordPress (Lighthouse SEO 54→92, infrastructure cost −97%).",
    ],
    projectSlug: "mindvista",
  },
  {
    role: "Web Developer",
    company: "SSMU",
    dates: "Jul 2025 — May 2026",
    location: "Montreal, Canada",
    highlights: ["Built 20 club websites and maintained 250+ across the org."],
    projectSlug: "ssmu-websites",
  },
  {
    role: "Web Development Intern",
    company: "ARB (Azerbaijan Republic Broadcaster)",
    dates: "Jun 2023 — Aug 2023",
    location: "Baku, Azerbaijan",
    highlights: [
      "Resolved 30+ backlogged bugs (~40% fewer user-facing errors).",
      "Improved page load by 15%; PageSpeed 61→74.",
    ],
  },
];
