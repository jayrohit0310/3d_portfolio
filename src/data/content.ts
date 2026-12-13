export type ThemeMode = "day" | "dusk" | "night";

export type SectionId =
  | "hero"
  | "about"
  | "skills"
  | "ai-toolkit"
  | "projects"
  | "journey"
  | "contact";

export interface SectionMeta {
  id: SectionId;
  label: string;
  eyebrow: string;
}

export interface StatItem {
  value: string;
  label: string;
  isTodo?: boolean;
}

export interface SkillPillar {
  id: string;
  title: string;
  description: string;
  tags: string[];
  accent: "purple" | "lime" | "pink";
}

export interface AiWorkflowItem {
  id: string;
  title: string;
  description: string;
  tags: string[];
  accent: "purple" | "lime" | "pink";
}

export interface ProjectItem {
  id: string;
  indexLabel: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  status: string;
  liveUrl?: string;
  repoUrl?: string;
  isTodo?: boolean;
}

export interface JourneyItem {
  id: string;
  indexLabel: string;
  period: string;
  title: string;
  organization: string;
  description: string;
  accent: "purple" | "lime" | "pink";
  isTodo?: boolean;
}

export const SECTIONS: SectionMeta[] = [
  { id: "hero", label: "Hero", eyebrow: "< JAY ROHIT >" },
  { id: "about", label: "About", eyebrow: "< ABOUT >" },
  { id: "skills", label: "Skills", eyebrow: "< WHAT I DO >" },
  { id: "ai-toolkit", label: "AI Toolkit", eyebrow: "< AI WORKFLOW >" },
  { id: "projects", label: "Projects", eyebrow: "< SELECTED WORK >" },
  { id: "journey", label: "Journey", eyebrow: "< THE PATH >" },
  { id: "contact", label: "Contact", eyebrow: "< LET'S CONNECT >" },
];

export const SITE_META = {
  monogram: "JR",
  fullName: "Jay Rohit",
  tagline: "B.Tech IT • CSPIT CHARUSAT '28",
  copyright: "© 2026 Jay Rohit",
};

export const HERO_CONTENT = {
  eyebrow: "JAY ROHIT — CSPIT CHARUSAT '28",
  headline: "Data & code, built to move.",
  subcopy:
    "B.Tech Information Technology student at CSPIT, CHARUSAT (graduating 2028). Exploring Data Science, Analytics, and Software Development.",
  primaryCta: "Explore Projects",
  secondaryCta: "Get in Touch",
  stageHint: "3D Character & Rounded Keycaps Stage — Phase 3",
};

export const ABOUT_CONTENT = {
  eyebrow: "< ABOUT >",
  headline: "From raw datasets to clean, working software.",
  bio: "I'm Jay Rohit, a B.Tech IT undergraduate at CSPIT, CHARUSAT graduating in 2028. My focus sits at the intersection of Data Science/Analytics and Software Development — turning messy data into clear insights and building reliable applications around them.",
  stats: [
    { value: "2028", label: "EXPECTED GRADUATION" },
    { value: "B.Tech", label: "INFORMATION TECHNOLOGY" },
    { value: "CSPIT", label: "CHARUSAT UNIVERSITY" },
    { value: "TODO", label: "ADD PERSONAL METRIC", isTodo: true },
  ] satisfies StatItem[],
};

export const SKILLS_CONTENT = {
  eyebrow: "< WHAT I DO >",
  watermark: "Skills & focus.",
  pillars: [
    {
      id: "data-science",
      title: "Data Science & Analytics",
      description:
        "Cleaning datasets, exploratory data analysis, statistical reasoning, and turning numbers into readable visual stories.",
      tags: ["TODO: ADD CORE LIBRARIES", "EDA", "ANALYTICS"],
      accent: "purple",
    },
    {
      id: "software-dev",
      title: "Software Development",
      description:
        "Designing structured, maintainable codebases and full-stack interfaces with attention to clarity, speed, and usability.",
      tags: ["TODO: ADD LANGUAGES", "WEB", "APIS"],
      accent: "lime",
    },
    {
      id: "problem-solving",
      title: "CS Fundamentals & Systems",
      description:
        "Building strong foundations in data structures, algorithms, databases, and collaborative engineering workflows.",
      tags: ["DSA", "DBMS", "GIT"],
      accent: "pink",
    },
  ] satisfies SkillPillar[],
};

export const AI_TOOLKIT_CONTENT = {
  eyebrow: "< AI WORKFLOW >",
  watermark: "AI Toolkit.",
  items: [
    {
      id: "research",
      title: "Research & Exploration",
      description:
        "TODO: Describe how you use AI tools for literature synthesis, dataset discovery, and technical exploration.",
      tags: ["TODO: TOOL 1", "SYNTHESIS"],
      accent: "purple",
    },
    {
      id: "prototyping",
      title: "Rapid Prototyping",
      description:
        "TODO: Describe how you accelerate boilerplate, notebooks, and UI experiments while keeping architecture clean.",
      tags: ["TODO: TOOL 2", "PROTOTYPING"],
      accent: "lime",
    },
    {
      id: "verification",
      title: "Code Review & Testing",
      description:
        "TODO: Describe how you validate outputs, write edge-case tests, and inspect every line before shipping.",
      tags: ["TODO: TOOL 3", "QUALITY"],
      accent: "pink",
    },
    {
      id: "automation",
      title: "Data & Workflow Automation",
      description:
        "TODO: Describe any scripts, pipelines, or agentic workflows you are experimenting with.",
      tags: ["TODO: TOOL 4", "AUTOMATION"],
      accent: "purple",
    },
  ] satisfies AiWorkflowItem[],
};

export const PROJECTS_CONTENT = {
  eyebrow: "< SELECTED WORK >",
  headline: "Projects & experiments.",
  items: [
    {
      id: "project-1",
      indexLabel: "01",
      title: "TODO: Data Science / Analytics Project",
      subtitle: "— Data Science & Visualization",
      description:
        "TODO: Replace with your real project summary, dataset source, methodology, and key findings.",
      tags: ["TODO: STACK", "ANALYTICS"],
      status: "TODO: Placeholder",
      isTodo: true,
    },
    {
      id: "project-2",
      indexLabel: "02",
      title: "TODO: Software Development Project",
      subtitle: "— Full-Stack / Application",
      description:
        "TODO: Replace with your real application architecture, problem solved, and live/repo links.",
      tags: ["TODO: STACK", "SOFTWARE"],
      status: "TODO: Placeholder",
      isTodo: true,
    },
    {
      id: "project-3",
      indexLabel: "03",
      title: "TODO: Academic / Hackathon Build",
      subtitle: "— CSPIT CHARUSAT",
      description:
        "TODO: Replace with a real coursework, club, or hackathon project and your specific role.",
      tags: ["TODO: STACK", "BUILD"],
      status: "TODO: Placeholder",
      isTodo: true,
    },
  ] satisfies ProjectItem[],
};

export const JOURNEY_CONTENT = {
  eyebrow: "< THE PATH >",
  headline: "Where I'm learning & building.",
  items: [
    {
      id: "charusat",
      indexLabel: "01",
      period: "2024 — 2028",
      title: "B.Tech in Information Technology",
      organization: "CSPIT, CHARUSAT",
      description:
        "Pursuing undergraduate studies in Information Technology, focusing on Data Science/Analytics and Software Development.",
      accent: "purple",
    },
    {
      id: "milestone-2",
      indexLabel: "02",
      period: "TODO: YEAR",
      title: "TODO: Internship / Club / Certification",
      organization: "TODO: Organization",
      description:
        "TODO: Add a verified milestone, leadership role, technical club, or certification here.",
      accent: "lime",
      isTodo: true,
    },
    {
      id: "milestone-3",
      indexLabel: "03",
      period: "TODO: YEAR",
      title: "TODO: Next Milestone",
      organization: "TODO: Organization",
      description:
        "TODO: Add another verified experience, hackathon, or research milestone here.",
      accent: "pink",
      isTodo: true,
    },
  ] satisfies JourneyItem[],
};

export const CONTACT_CONTENT = {
  eyebrow: "< LET'S BUILD SOMETHING >",
  headline: "Open to data & dev opportunities.",
  subcopy:
    "Whether it's a data analytics collaboration, a software project, or an internship conversation — I'd love to connect.",
  displayGreeting: "Say hi.",
  ctaLabel: "Let's talk",
  email: "TODO: jay.rohit@example.com",
  links: [
    { label: "GitHub", href: "#contact", note: "TODO: Add GitHub URL" },
    { label: "LinkedIn", href: "#contact", note: "TODO: Add LinkedIn URL" },
    { label: "Resume", href: "#contact", note: "TODO: Add Resume URL" },
  ],
};
