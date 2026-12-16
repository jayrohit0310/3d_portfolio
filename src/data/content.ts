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
  highlights?: string[];
  tags: string[];
  role: string;
  team?: string;
  status: string;
  githubUrl?: string;
  liveUrl?: string;
  screenshot?: string;
}

export interface JourneyItem {
  id: string;
  indexLabel: string;
  period: string;
  title: string;
  organization: string;
  description: string;
  accent: "purple" | "lime" | "pink";
}

export interface ContactLinkItem {
  label: string;
  href: string;
  external?: boolean;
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
  tagline: "B.Tech IT Student · Full-Stack Developer · Python Programmer",
  location: "Changa, Gujarat, India",
  motto: "Learn · Build · Solve · Improve",
  copyright: "© 2026 Jay Rohit",
};

export const HERO_CONTENT = {
  eyebrow: "JAY ROHIT — CHANGA, GUJARAT, INDIA",
  headline: "Learn · Build · Solve · Improve.",
  subcopy:
    "B.Tech IT Student · Full-Stack Developer · Python Programmer at CSPIT, CHARUSAT University.",
  primaryCta: "Explore Projects",
  secondaryCta: "Get in Touch",
};

export const ABOUT_CONTENT = {
  eyebrow: "< ABOUT >",
  headline: "B.Tech IT Student · Full-Stack Developer · Python Programmer",
  location: "Changa, Gujarat, India",
  bio: "I'm a 3rd-year B.Tech Information Technology student at CSPIT, CHARUSAT University, interested in full-stack development, Python, data analytics, data science and machine learning. I enjoy building practical applications that solve real-world problems, and I keep improving through hands-on projects and daily coding practice.",
  currentlyExploring:
    "Full-Stack -> Backend Engineering -> Data Analytics -> Data Science -> Machine Learning",
  stats: [
    { value: "2028", label: "Graduating" },
    { value: "3rd", label: "Year, B.Tech IT" },
    { value: "2", label: "Completed projects" },
    { value: "5", label: "Programming languages" },
  ] satisfies StatItem[],
};

export const SKILLS_CONTENT = {
  eyebrow: "< WHAT I DO >",
  watermark: "Skills & focus.",
  pillars: [
    {
      id: "languages-fullstack",
      title: "Languages & Full-Stack",
      description:
        "Frontend: HTML5, CSS3, JavaScript, React.js. Backend: Python, Flask, FastAPI, Node.js, Express.js.",
      tags: [
        "C",
        "C++",
        "Java",
        "Python",
        "JavaScript",
        "React.js",
        "Flask",
        "FastAPI",
        "Node.js",
        "Express.js",
      ],
      accent: "purple",
    },
    {
      id: "databases-tools",
      title: "Databases & Developer Tools",
      description:
        "Relational and NoSQL databases paired with everyday version control, editor, container, and networking tools.",
      tags: [
        "MySQL",
        "SQLite",
        "Oracle",
        "MongoDB",
        "Git",
        "GitHub",
        "VS Code",
        "Cursor",
        "Docker",
        "Cisco Packet Tracer",
      ],
      accent: "lime",
    },
    {
      id: "data-science",
      title: "Data Science & Analytics",
      description:
        "Python, Math and Statistics — learning path: Data Analytics -> Data Science -> Machine Learning.",
      tags: ["Python", "Math & Statistics", "Data Analytics", "Data Science", "ML"],
      accent: "pink",
    },
    {
      id: "dsa-soft-skills",
      title: "DSA, Practice & Soft Skills",
      description:
        "DSA problem solving (Arrays, Strings, Searching, Sorting, Hashing, Recursion). Practice platforms: LeetCode, HackerRank, GeeksforGeeks.",
      tags: [
        "Communication",
        "Problem Solving",
        "Critical Thinking",
        "Teamwork",
        "Leadership",
      ],
      accent: "purple",
    },
  ] satisfies SkillPillar[],
};

export const AI_TOOLKIT_CONTENT = {
  eyebrow: "< AI WORKFLOW >",
  watermark: "AI Toolkit.",
  items: [
    {
      id: "cursor",
      title: "Cursor",
      description: "AI-assisted coding.",
      tags: ["AI-ASSISTED CODING"],
      accent: "purple",
    },
    {
      id: "antigravity",
      title: "Antigravity",
      description: "Vibe coding.",
      tags: ["VIBE CODING"],
      accent: "lime",
    },
    {
      id: "perplexity",
      title: "Perplexity",
      description: "Research.",
      tags: ["RESEARCH"],
      accent: "pink",
    },
  ] satisfies AiWorkflowItem[],
};

export const PROJECTS_CONTENT = {
  eyebrow: "< SELECTED WORK >",
  headline: "Projects & builds.",
  items: [
    {
      id: "digital-voting-system",
      indexLabel: "01",
      title: "Secure and Automated Digital Voting System",
      subtitle: "— Software Dev · solo build",
      description:
        "A secure digital voting platform with controlled access that prevents unauthorized access and duplicate voting, with an admin panel and automated result declaration.",
      highlights: [
        "Secure voter authentication",
        "One vote per voter",
        "Votes cannot be changed after submission",
        "Admin management of voters, candidates and elections",
        "Automated results",
      ],
      tags: ["HTML", "CSS", "JavaScript", "Python", "Flask", "SQLite"],
      role: "solo build",
      status: "Completed (more features under development)",
      githubUrl: "https://github.com/jayrohit0310/Secure-Voting-System",
      liveUrl: "https://github.com/jayrohit0310/Secure-Voting-System",
      screenshot: "/projects/voting-system.png",
    },
    {
      id: "aura-finance",
      indexLabel: "02",
      title: "Aura Finance (Personal Expense Tracker)",
      subtitle: "— Software Dev · solo build",
      description:
        "A modern expense management app with an intuitive dashboard to track income, expenses and budgets, with analytics and downloadable reports.",
      highlights: [
        "Income and expense tracking",
        "Budget management",
        "Financial analytics",
        "Interactive dashboard",
        "Downloadable reports",
        "MongoDB storage",
      ],
      tags: ["HTML", "CSS", "JavaScript", "Node.js", "Express.js", "MongoDB"],
      role: "solo build",
      status: "Completed (more features under development)",
      githubUrl: "https://github.com/jayrohit0310/ExpenceTrackerAuraFinance",
      liveUrl: "https://expence-tracker-aura-finance.vercel.app/",
      screenshot: "/projects/aura-finance.png",
    },
    {
      id: "careercraft-ai",
      indexLabel: "03",
      title: "CareerCraft AI",
      subtitle: "— Software Dev / AI-ML (Coursework group project, ITUP301)",
      description:
        "A full-stack web app combining AI career guidance and interview preparation.",
      tags: ["React", "Vite", "FastAPI", "PostgreSQL", "ChromaDB", "Docker"],
      role: "frontend + backend",
      team: "Parth Patoliya",
      status: "In progress",
      githubUrl: "https://github.com/jayrohit0310/CareerAi",
      liveUrl: "https://github.com/jayrohit0310/CareerAi",
      screenshot: "/projects/careercraft.png",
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
      period: "2024-2028",
      title: "B.Tech Information Technology",
      organization: "CSPIT, CHARUSAT University",
      description:
        "Currently in 3rd year, focusing on full-stack development, data analytics and machine learning.",
      accent: "purple",
    },
    {
      id: "codealpha",
      indexLabel: "02",
      period: "2026",
      title: "Virtual Internship",
      organization: "CodeAlpha",
      description:
        "Successfully completed a one-month virtual internship at CodeAlpha in the domain of Python Programming, gaining practical experience in Python development, problem-solving, and building real-world applications. Key projects: Hangman Game, Stock Portfolio Tracker, Email Extractor (Regex), and Simple Chatbot. Skills gained: Python Programming, OOP Fundamentals, Regular Expressions, File Handling and Automation, Control Structures, Functions, Data Structures, and Debugging.",
      accent: "lime",
    },
  ] satisfies JourneyItem[],
};

export const CONTACT_CONTENT = {
  eyebrow: "< LET'S BUILD SOMETHING >",
  headline: "Open to collaborations & opportunities.",
  subcopy:
    "Open to: Full-stack web apps, Python, data analytics, data science, ML, security-related and open-source collaboration.",
  displayGreeting: "Say hi.",
  ctaLabel: "Let's talk",
  email: "jayrohit0310@gmail.com",
  links: [
    {
      label: "GitHub",
      href: "https://github.com/jayrohit0310",
      external: true,
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/jay-rohit-8204ab320",
      external: true,
    },
    {
      label: "Resume",
      href: "/Jay_Rohit_Resume.pdf",
      external: true,
    },
  ] satisfies ContactLinkItem[],
};
