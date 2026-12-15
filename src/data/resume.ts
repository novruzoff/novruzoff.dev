import { existsSync } from "node:fs";
import { join } from "node:path";

// /resume content beyond experience.ts. Source of truth: Murad's CV.
// Technology names keep their own casing; names are normally cased
// (CLAUDE.md, Case), labels in sentence case.

export type SkillGroup = { label: string; items: string[] };

export const skills: SkillGroup[] = [
  {
    label: "Languages",
    items: ["TypeScript/JavaScript", "Python", "Swift", "Java", "SQL", "C"],
  },
  {
    label: "Frameworks & testing",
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
    label: "Data & devops",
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
  dates: "Expected May 2027",
};

// The PDF résumé: /resume shows "Download PDF ↓" only when
// public/murad-novruzov-resume.pdf exists at build time, so the link can
// never point at a missing file. Drop the file in public/ and rebuild.
const RESUME_PDF = "murad-novruzov-resume.pdf";
export const RESUME_PDF_URL: string | undefined = existsSync(join(process.cwd(), "public", RESUME_PDF))
  ? `/${RESUME_PDF}`
  : undefined;
