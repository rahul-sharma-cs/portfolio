import type { StaticImageData } from "next/image";
import bunnyImg from "../../public/bunny.png";
import driveImg from "../../public/drive.png";
import xpenseImg from "../../public/xpense.png";

/**
 * ─────────────────────────────────────────────────────────────────
 * THE content file. Everything person-specific lives here.
 *  - Add a project:   append one object to `projects` (image optional).
 *  - Add a repo link: set `links.github` / `links.live` on the project —
 *    the plate renders REF links; without them the links slot stays empty
 *    (the "REV PENDING" stamp exists but is switched off in sheet-02-drawings).
 *  - New résumé:      replace /public/Rahul_Resume.pdf (same filename).
 * ─────────────────────────────────────────────────────────────────
 */

/** Nav sections. `num` is the drawing-sheet number shown in the chrome. */
export const links = [
  { name: "Home", hash: "#home", num: "01" },
  { name: "Work", hash: "#work", num: "02" },
  { name: "Spec", hash: "#spec", num: "03" },
  { name: "Rev", hash: "#rev", num: "04" },
  { name: "Detail", hash: "#detail", num: "05" },
  { name: "Contact", hash: "#contact", num: "06" },
] as const;

export const siteConfig = {
  name: "Rahul Sharma",
  role: "Software Engineer",
  /** Title-block STATUS field + ticker copy. */
  status: "SEEKING FULL-TIME",
  availableFrom: "JAN 2027",
  current: "GRADUATED DEC 2026 — GMU CS",
  location: "Fairfax, VA",
  email: "rs.rahul1@outlook.com",
  resume: "/Rahul_Resume.pdf",
  description:
    "Software engineer with a CS degree from George Mason (December 2026), previously interning at Airstitch. Available full-time from January 2027.",
  socials: {
    github: "https://github.com/rahul-sharma-cs",
    linkedin: "https://linkedin.com/in/rahulsharma-cs",
    twitter: "https://x.com/rahulsharma_sd",
  },
} as const;

export type Project = {
  id: string;
  title: string;
  /** Display date, e.g. "SEP 2024" — omit if unverified. */
  date?: string;
  /** ~60 words, verified facts only. */
  spec: string;
  tags: readonly string[];
  /** Top-first layers driving the exploded axonometric view. */
  architecture: readonly { layer: string; label: string }[];
  /** Optional — image-less plates give the exploded view full width. */
  image?: { src: StaticImageData; alt: string };
  /** Optional — when absent the links slot is empty (REV PENDING stamp is switched off). */
  links?: { github?: string; live?: string };
};

export const projects: readonly Project[] = [
  {
    id: "drive",
    title: "Drive",
    date: "AUG — SEP 2026",
    spec: "A file store built around one hard problem: uploading a very large file over a connection that will not stay up. The browser sends parts straight to S3-compatible storage over presigned URLs; the server records each confirmed part in Postgres, so an interrupted upload resumes from the last confirmed part. In a local test, an 11 GiB upload in 1,127 parts arrived intact (SHA-256 match). Solo project: the design and decisions are mine; implementation was AI-assisted with Claude Code.",
    tags: ["Go", "React", "TypeScript", "PostgreSQL", "S3 Multipart", "Docker", "Playwright"],
    architecture: [
      { layer: "UI", label: "React file manager" },
      { layer: "Transfer", label: "Presigned multipart PUTs" },
      { layer: "Server", label: "Go API + part ledger" },
      { layer: "Store", label: "S3 object storage · Postgres" },
    ],
    image: { src: driveImg, alt: "Drive — file browser with a multipart upload in flight, per-part progress segments" },
    links: { github: "https://github.com/rahul-sharma-cs/drive", live: "https://drive.rahulsharma-cs.site" },
  },
  {
    id: "citation-checker",
    title: "Legal Citation Checker",
    date: "DEC 2026 — PRESENT",
    spec: "An AI engine that checks a legal document against its sources and shows its proof. Four AI stages label every citation, quotation and key claim with the exact passage behind each label; every decision is logged in PostgreSQL. On our own held-out test set it caught all 30 known errors and passed none as correct; a lawyer has not reviewed that yet. I designed the architecture and directed AI coding agents to build it. Built for practicing immigration attorneys; first real use is being prepared. Private repository.",
    tags: ["TypeScript", "Node.js", "Claude API", "Rivet", "PostgreSQL", "Playwright", "Docker"],
    architecture: [
      { layer: "UI", label: "Upload · live status · report" },
      { layer: "Engine", label: "Four AI stages, durable workflows" },
      { layer: "Sources", label: "Uploads first, then a web gate" },
      { layer: "Log", label: "PostgreSQL audit of every decision" },
    ],
  },
  {
    id: "bunny",
    title: "Bunny",
    date: "MAY — NOV 2026",
    spec: "A menu bar command surface for coding agents on macOS. Write down a task, hand it to Claude Code or Codex, and answer the agent's questions from the menu bar; a local MCP server lets the agent update tasks itself. Co-built with Nikhil Tirunagiri. I shipped v1.0, released v2.0, and designed and built the v3.0 redesign on my own. Used regularly by about five developers, me included.",
    tags: ["Swift", "SwiftUI", "AppKit", "MCP", "Claude Code", "Codex"],
    architecture: [
      { layer: "Surface", label: "Menu bar panel · SwiftUI + AppKit" },
      { layer: "Hand-off", label: "Claude Code / Codex child processes" },
      { layer: "Tools", label: "Local MCP server, loopback only" },
      { layer: "Store", label: "SwiftData, on the Mac" },
    ],
    image: { src: bunnyImg, alt: "Bunny — a note handed off to Claude Code, with the agent's status and reply thread beside the notes list" },
    links: { github: "https://github.com/NikhilTirunagiri/bunny" },
  },
  {
    id: "vidya-lms",
    title: "Vidya LMS",
    date: "SEP — NOV 2025",
    spec: "A canvas-style learning management system where moderators create courses, assign instructors, and manage enrollments. Role-based access spans users, instructors, moderators, and admins via Supabase auth; course materials — PDFs, videos, quizzes — live in Azure Blob Storage over a relational PostgreSQL schema. The React/TypeScript frontend serves dynamic dashboards, assignment tracking, and calendar-based progress views.",
    tags: ["React", "TypeScript", "Supabase", "Azure Blob Storage", "PostgreSQL"],
    architecture: [
      { layer: "UI", label: "React/TS dashboards" },
      { layer: "Auth", label: "Supabase RBAC" },
      { layer: "Data", label: "PostgreSQL schema" },
      { layer: "Storage", label: "Azure Blob" },
    ],
  },
  {
    id: "xpense",
    title: "XPen$e",
    date: "SEP 2024",
    spec: "Built in 48 hours with two teammates at ShellHacks 2024. A wallet app that answers one question at the register: which card? Merchant data is read over NFC/EMV, located via the Google Maps API, and fed to a Perplexity AI model that recommends the card maximizing rewards for that purchase. Auth0 handles authentication; Supabase stores card metadata; the frontend is Next.js.",
    tags: ["Next.js", "Supabase", "Auth0", "NFC", "Google Maps API", "Perplexity AI"],
    architecture: [
      { layer: "Capture", label: "NFC/EMV merchant read" },
      { layer: "Context", label: "Google Maps lookup" },
      { layer: "Model", label: "Perplexity recommendation" },
      { layer: "Account", label: "Auth0 + Supabase" },
    ],
    image: { src: xpenseImg, alt: "XPen$e wallet app — personal credit cards screen" },
  },
];

/** SHT 03 — Bill of Materials. */
export const skills = [
  { item: "001", category: "Languages", spec: "Python · Go · TypeScript · JavaScript · Swift · Java · C++ · SQL · Bash · PowerShell" },
  { item: "002", category: "Frontend", spec: "React · Next.js · Tailwind CSS · SwiftUI" },
  { item: "003", category: "Backend", spec: "REST APIs · FastAPI · Django REST Framework · Node.js" },
  { item: "004", category: "Data & Infra", spec: "PostgreSQL · Redis · S3-compatible storage (AWS S3, Cloudflare R2) · Docker · Linux · Git · CI/CD" },
  { item: "005", category: "Testing", spec: "Playwright · Vitest" },
] as const;

export type Revision = {
  rev: string;
  date: string;
  role: string;
  org: string;
  /** The org mark in the APPROVED column. */
  approved: string;
  bullets: readonly string[];
  /** Optional in-page cross-reference rendered as a link after the bullets ("see detail" callout). */
  ref?: { label: string; hash: string };
};

/** SHT 04 — revision history, newest first. */
export const revisions: readonly Revision[] = [
  {
    rev: "E",
    date: "MAY — DEC 2026",
    role: "Undergraduate Teaching Assistant",
    org: "George Mason University",
    approved: "GMU CS",
    bullets: [
      "CS 310 Data Structures (Summer 2026) and CS 405 Ethics and Law in Computing (Fall 2026): office hours, Piazza, and grading for 100+ students — from debugging Java trees and hash tables to scoring the mock trial.",
    ],
  },
  {
    rev: "D",
    date: "OCT — DEC 2025",
    role: "Software Engineer Intern",
    org: "Airstitch",
    approved: "AIRSTITCH",
    bullets: [
      "AI startup with two founders, since acquired.",
      "Built and tested the OAuth flow new users went through to connect their first integration; traced auth and API edge cases end to end and wrote the in-app copy for that flow.",
      "Worked with users on Slack every day and shipped fixes the same day.",
    ],
  },
  {
    rev: "C",
    date: "SEP — NOV 2025",
    role: "Founding Engineer",
    org: "TheCollegeTech",
    approved: "TCT",
    bullets: [
      "Built a Learning Management System with a TypeScript/React frontend and Django REST backend: authentication, account management, and role-based access control on Supabase.",
      "Designed the course creation, enrollment, and content workflows, with paginated and filtered SQL queries.",
      "Set up CI/CD with automated tests, wrote the API documentation, and ran code reviews.",
    ],
  },
  {
    rev: "B",
    date: "JUN 2023 — DEC 2026",
    role: "IT Technician, College of Engineering",
    org: "George Mason University",
    approved: "GMU CEC",
    bullets: [
      "Kept 10–15 computer labs (~30 machines each) at ~95% uptime; Python, Bash, and PowerShell scripts automated imaging and configuration across Windows, macOS, and Linux.",
      "Supported faculty, staff, and graduate assistants; documented fixes cut repeat tickets.",
    ],
  },
  {
    rev: "A",
    date: "AUG 2022",
    role: "B.S. Computer Science — enrolled",
    org: "George Mason University",
    approved: "GMU",
    bullets: [],
    ref: { label: "Initial release — see education detail", hash: "#education" },
  },
];

export const education = {
  school: "George Mason University",
  degree: "B.S. Computer Science",
  honors: { title: "Dean's List", terms: "Fall 2023 · Spring 2024 · Spring 2026 · Summer 2026 · Fall 2026" },
  scholarship: "Magna Cum Laude · Mason Distinction Scholarship ($72K)",
  coursework: "Data Structures & Algorithms · Database Systems · Software Engineering · Operating Systems",
  conferred: "DEC 2026",
} as const;

/** SHT 05 — leader-line annotations beside the bio. */
export const aboutAnnotations = [
  "LEETCODE: REGULAR PRACTICE",
  "INTERESTS: SYSTEM DESIGN · AI · DISTRIBUTED · LOW-LEVEL",
  "OFF-HOURS: VIDEO GAMES · PHILOSOPHY",
] as const;
