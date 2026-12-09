/* =====================================================================
   YOUR CONTENT LIVES HERE. This is the only source file you need to edit.
   Everything below is SAMPLE data about a made-up person. Replace it all.
   Files to replace are listed in SETUP-GUIDE.md (public/ folder).
   ===================================================================== */

export const profile = {
  name: "Anand Raja K",
  first: "Anand",
  role: "Full Stack Developer",
  stack: ["React", "TypeScript", "Python", "FastAPI", "AWS"],
  location: "Thanjavur, India",
  /** IANA time zone, e.g. "Asia/Kolkata", "Europe/London", "America/New_York" */
  timezone: "Asia/Kolkata",
  /** Short label shown after the clock, e.g. "IST", "GMT", "EST" */
  timezoneLabel: "IST",
  intro:
    "Full Stack Developer with 4+ years building scalable web apps and REST APIs with React, Python, PostgreSQL and DynamoDB.",
  links: {
    github: "https://github.com/anandraja-k",
    linkedin: "https://www.linkedin.com/in/anand-raja-5aab841a3/",
    email: "anandraja.141198@gmail.com",
    /** A PDF inside public/. Also replace public/images/resume-page.png */
    resume: "/resume.pdf",
  },
};

/** Meta tags (browser tab, search results, link previews). */
export const site = {
  url: "",
  title: "Anand Raja K · Full Stack Developer",
  description: "Portfolio of Anand Raja K, a Full Stack Developer from Thanjavur, India building scalable web apps with React, Python and AWS.",
};

/** Signature shown in the header, loading screen and book covers.
    It is drawn automatically from `text`. */
export const signature = {
  text: "Anand Raja",
};

/** Headings and short sentences across the page. */
export const copy = {
  status: "Open to work",
  headline: "I build scalable web platforms people use every day.",
  work: {
    heading: "Three platforms I helped build.",
    intro: "Ed-tech, SME SaaS and pharma marketing: the problem, what I built and what it delivers.",
  },
  projects: {
    heading: "Products I've built.",
    moreTitle: "More on GitHub.",
  },
  roadmapHeading: "How I got here.",
  skillsHeading: "What I reach for.",
  contactIntro:
    "Everything about me is on this desk. Drag things around, open the résumé, take my card or stamp your way to LinkedIn.",
  deskNote: "Open to Full Stack & React Developer roles",
  deskNoteSmall: "Thanjavur, India",
  photoCaption: "Thanjavur, 2026",
  year: "2026",
};

/** Text inside the book pages. Keep it short so it fits on a page. */
export const about = {
  paragraphs: [
    "Full Stack Developer with 4+ years of experience in React.js and Python, building scalable web apps and RESTful APIs on microservices, PostgreSQL and DynamoDB.",
    "I've shipped products in ed-tech, pharma, SME SaaS and e-commerce, working in Agile teams with CI/CD pipelines.",
  ],
  values: [
    "Write clean, maintainable code the next person can read.",
    "Build for scale: multi-tenant, role-based, real-time.",
    "Keep the user in focus: responsive and accessible by default.",
    "Ship together: Agile habits and CI/CD that lift the whole team.",
  ],
  /** Set to "" to hide */
  award: "",
};

/** The code that types itself on the 3D monitor. Keep values short. */
export const screenCode = {
  shipped: [
    { key: "years", value: "4+ years" },
    { key: "products", value: "5 shipped" },
    { key: "stack", value: "React + Python" },
  ],
};

/** The 4 big numbers under the hero. */
export const metrics = [
  { value: "4+", label: "years as a full stack developer" },
  { value: "5", label: "products shipped" },
  { value: "4", label: "industries: ed-tech, pharma, SaaS, retail" },
  { value: "20+", label: "technologies in my toolbox" },
];

export type CaseStudy = {
  id: string;
  tag: string;
  title: string;
  summary: string;
  problem: string;
  approach: string[];
  result: { value: string; label: string }[];
  stack: string[];
  diagram: { label: string; kind: "in" | "aws" | "ai" | "db" | "out" }[];
};

export const caseStudies: CaseStudy[] = [
  {
    id: "navira-live",
    tag: "Ed-tech · Full stack",
    title: "Exam prep for a wide student base.",
    summary: "Navira Live: a platform for interactive learning, practice tests and competitive-exam preparation.",
    problem: "Students preparing for competitive exams lacked access to quality, interactive preparation tools.",
    approach: [
      "Built interactive learning and practice-test features",
      "Delivered exam preparation resources in a responsive UI",
      "Added real-time analytics and engagement tracking",
    ],
    result: [
      { value: "Live", label: "real-time analytics" },
      { value: "Scalable", label: "wide student base" },
    ],
    stack: ["React", "TypeScript", "Python", "FastAPI"],
    diagram: [
      { label: "Student", kind: "in" },
      { label: "Learning & tests", kind: "aws" },
      { label: "Progress data", kind: "db" },
      { label: "Analytics", kind: "ai" },
      { label: "Exam ready", kind: "out" },
    ],
  },
  {
    id: "zaps-business",
    tag: "SaaS · Multi-tenant",
    title: "One platform to run a small business.",
    summary: "Zaps-Business: cloud SaaS for SMEs with invoicing, inventory, HR and live dashboards.",
    problem: "SMEs in pharma, events and general business needed one configurable system instead of separate tools.",
    approach: [
      "Built a multi-tenant architecture with modules per business need",
      "Designed scalable REST APIs with role-based access control",
      "Made modules configurable across business types",
    ],
    result: [
      { value: "4", label: "core modules" },
      { value: "RBAC", label: "role-based access" },
    ],
    stack: ["React", "Python", "REST", "PostgreSQL"],
    diagram: [
      { label: "Tenant", kind: "in" },
      { label: "REST API + RBAC", kind: "aws" },
      { label: "Database", kind: "db" },
      { label: "Modules", kind: "aws" },
      { label: "Dashboards", kind: "out" },
    ],
  },
  {
    id: "zaps-clm",
    tag: "Pharma · CLM",
    title: "E-detailing that works in the field.",
    summary: "Zaps-CLM: closed loop marketing for pharma reps, with CRM workflows and offline-first support.",
    problem: "Medical reps needed to present to doctors and capture engagement, even with poor connectivity.",
    approach: [
      "Built interactive e-detailing presentations",
      "Added real-time engagement tracking",
      "Integrated CRM call planning and content analytics, offline-first",
    ],
    result: [
      { value: "Offline", label: "first in the field" },
      { value: "Live", label: "engagement tracking" },
    ],
    stack: ["React", "TypeScript", "Serverless", "DynamoDB"],
    diagram: [
      { label: "Medical rep", kind: "in" },
      { label: "E-detailing", kind: "aws" },
      { label: "Offline sync", kind: "db" },
      { label: "Insights", kind: "ai" },
      { label: "CRM", kind: "out" },
    ],
  },
];

/** First entry = your current/main job. The rest = education and courses. */
export const experience = [
  {
    role: "Full Stack Developer",
    company: "Inforios Software Technologies",
    period: "2022 – Present",
    place: "India",
    points: [
      "Navira Live: ed-tech exam prep platform with real-time analytics",
      "Zaps-Business: multi-tenant SaaS for SMEs with RBAC APIs",
      "Zaps-CLM: pharma e-detailing with CRM and offline-first support",
      "Reward Points system: student, mentor and admin modules",
      "Repose: e-commerce storefront for sleep products",
    ],
  },
  {
    role: "Bachelor of Engineering",
    company: "Kings College of Engineering",
    period: "2016 – 2020",
    place: "Tamil Nadu",
    points: ["Undergraduate engineering degree"],
  },
  {
    role: "Class XII",
    company: "St. Antony's Hr Sec School",
    period: "2015 – 2016",
    place: "Tamil Nadu",
    points: ["Higher secondary education"],
  },
  {
    role: "Class X",
    company: "Don Bosco Mat Hr Sec School",
    period: "2013 – 2014",
    place: "Tamil Nadu",
    points: ["Secondary education"],
  },
];

/** The first project gets the large card. image: "" shows a built-in chat mock-up. */
export const projects = [
  {
    title: "Navira Live",
    tag: "Featured · Ed-tech",
    description: "Ed-tech platform for competitive exam prep: interactive learning, practice tests and resources, with real-time analytics and engagement tracking.",
    stack: ["React", "TypeScript", "Python", "FastAPI"],
    repo: "",
    live: "",
    image: "/images/project-navira-live.png",
  },
  {
    title: "Zaps-Business",
    tag: "SaaS · Multi-tenant",
    description: "Cloud SaaS for SMEs with invoicing, inventory, HR and real-time dashboards, built on REST APIs with role-based access control.",
    stack: ["React", "Python", "REST", "PostgreSQL"],
    repo: "",
    live: "",
    image: "/images/project-zaps-business.png",
  },
  {
    title: "Zaps-CLM",
    tag: "Pharma · CLM",
    description: "Closed loop marketing for pharma reps: interactive e-detailing, engagement tracking and CRM call planning, with offline-first support.",
    stack: ["React", "TypeScript", "Serverless", "DynamoDB"],
    repo: "",
    live: "",
    image: "/images/project-zaps-clm.png",
  },
  {
    title: "Reward Points Management System",
    tag: "Frontend · College activities",
    description: "Tracks student reward points for college activities, with Student, Mentor and Admin modules for events, verification and approvals.",
    stack: ["React", "JavaScript", "REST"],
    repo: "",
    live: "",
    image: "/images/project-reward-points.png",
  },
  {
    title: "Repose",
    tag: "Frontend · E-commerce",
    description: "Storefront for India's sleep solutions brand: mattress catalogue, EMI payments, pan-India shipping and a sleep blog.",
    stack: ["React", "JavaScript", "HTML"],
    repo: "",
    live: "",
    image: "/images/project-repose.png",
  },
];

/** One look per book: the 3D book on the desk and the reader's cover share it.
    Keep the keys; change titles, subtitles and colours. */
export const bookCovers: Record<string, { title: string; sub: string; color: string }> = {
  resume: { title: "Anand Raja K", sub: "Full Stack Developer", color: "#1c2a5c" },
  about: { title: "About me", sub: "Who I am and how I work", color: "#22396e" },
  work: { title: "Selected work", sub: "Platforms I built", color: "#8a6420" },
  projects: { title: "Projects", sub: "Products I built", color: "#7a2a22" },
  journey: { title: "My journey", sub: "How I got here", color: "#1f4a5e" },
  skills: { title: "Skills", sub: "The toolbox", color: "#6b2433" },
  contact: { title: "Contact", sub: "Let's build something", color: "#8f5a1e" },
};

/** The roadmap. 8 entries looks best. The first 4 and the rest fill two book pages. */
export const journey = [
  { year: "2014", title: "Class X", place: "Don Bosco Mat Hr Sec School", text: "Completed secondary school.", tag: "School" },
  { year: "2016", title: "Class XII", place: "St. Antony's Hr Sec School", text: "Completed higher secondary.", tag: "School" },
  { year: "2020", title: "B.E. graduate", place: "Kings College of Engineering", text: "Finished my engineering degree (2016–2020).", tag: "Education" },
  { year: "2022", title: "Repose", place: "Inforios Software Technologies", text: "Built an e-commerce storefront for sleep products.", tag: "Frontend" },
  { year: "2023", title: "Reward Points System", place: "Inforios Software Technologies", text: "Student, mentor and admin modules for college events.", tag: "Frontend" },
  { year: "2025", title: "ZapsCloud", place: "Inforios Software Technologies", text: "Zaps-Business SaaS and Zaps-CLM for pharma.", tag: "Full stack" },
  { year: "2026", title: "Navira Live", place: "Inforios Software Technologies", text: "Ed-tech exam prep with real-time analytics.", tag: "Full stack" },
  { year: "Next", title: "Your team?", place: "Full Stack · React", text: "Looking for full stack and React developer roles.", tag: "Open to work" },
];

export const moreRepos = [
  { name: "studytrack", note: "Python project" },
  { name: "Software-Development-Engineering-with-Applied-AI", note: "Course practice" },
  { name: "git-workflow-demo", note: "Git workflow practice in Python" },
];

export const skills = [
  { group: "Frontend", items: ["React", "TypeScript", "JavaScript", "HTML", "Redux", "Redux Toolkit", "React Router"] },
  { group: "Backend", items: ["Python", "FastAPI", "REST", "GraphQL", "Serverless"] },
  { group: "Data & Cloud", items: ["PostgreSQL", "DynamoDB", "NoSQL", "AWS"] },
  { group: "Tools & Process", items: ["Agile", "JIRA", "Postman", "Figma", "Microsoft Office"] },
  { group: "AI Tools", items: ["Claude", "ChatGPT", "Cursor"] },
];
