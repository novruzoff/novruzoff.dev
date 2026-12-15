import { existsSync } from "node:fs";
import { join } from "node:path";

// /resume content beyond experience.ts. Source of truth: Murad's CV.
// Technology names keep their own casing; names are normally cased
// (CLAUDE.md, Case). Skill-group labels are labels, so they stay lowercase.

export type SkillGroup = { label: string; items: string[] };

export const skills: SkillGroup[] = [
  {
    label: "languages",
    items: ["TypeScript/JavaScript", "Python", "Swift", "Java", "SQL", "C"],
  },
  {
    label: "frameworks & testing",
    items: [
      "React",
      "Next.js",
      "Node.js",
      "Express",
      "FastAPI",
      "Tailwind CSS",
      "SwiftUI",
      "Vitest",
      "Playwright",
      "pytest",
    ],
  },
  {
    label: "data & devops",
    items: [
      "PostgreSQL",
      "Supabase",
      "MongoDB",
      "Docker",
      "AWS (S3)",
      "Vercel",
      "GitHub Actions (CI/CD)",
      "Git",
    ],
  },
];

export const education = {
  degree: "BSc Computer Science",
  school: "McGill University",
  dates: "expected May 2027",
};

// The PDF résumé: /resume shows "download pdf ↓" only when
// public/murad-novruzov-resume.pdf exists at build time, so the link can
// never point at a missing file. Drop the file in public/ and rebuild.
const RESUME_PDF = "murad-novruzov-resume.pdf";
export const RESUME_PDF_URL: string | undefined = existsSync(join(process.cwd(), "public", RESUME_PDF))
  ? `/${RESUME_PDF}`
  : undefined;
