export interface SkillItem {
  name: string;
  level: number;
  experience: string;
  tags: string[];
  description: string;
}

export interface ProjectItem {
  id: string;
  name: string;
  tag: string;
  category: "FinTech" | "Banking" | "GovTech";
  color: string;
  status: string;
  client: string;
  metric: string;
  description: string;
  architectureDetails: string[];
  highlights: string[];
  stack: string[];
  liveUrl?: string;
  githubUrl?: string;
}

export const NAV_LINKS = ["Home", "About", "Skills", "Experience", "Projects", "Contact"];

export const PERSONAL_INFO = {
  name: "Saurabh Lande",
  role: "Senior Full Stack Engineer",
  tagline: "Architecting Resilient FinTech Systems, High-Security APIs & Scalable Enterprise Platforms",
  status: "Available for High-Impact Roles & Consulting",
  location: "Nagpur, Maharashtra, India",
  experienceYears: "3+",
  email: "saurabhlande26@gmail.com",
  phone: "+91 7745820290",
  linkedin: "https://www.linkedin.com/in/saurabh-lande-6a0067227/",
  github: "https://github.com/Saurabhlande26",
  bio: "Full Stack Developer with 3+ years of production experience engineering mission-critical web applications for tier-1 Indian banks. Specialized in dynamic form engines, AES-256 cryptographic security, Active Directory/LDAP enterprise SSO, high-throughput REST APIs, and bulletproof Linux server deployments.",
};

export const BANKING_CLIENTS = [
  { name: "State Bank of India", code: "SBI", badge: "India's Largest Public Sector Bank" },
  { name: "Punjab National Bank", code: "PNB", badge: "Core Banking KYC & Tax Solutions" },
  { name: "Bank of Baroda", code: "BOB", badge: "Enterprise Verification Engines" },
  { name: "Bank of India", code: "BOI", badge: "Dynamic Multi-Bank Workflows" },
  { name: "CSB Bank", code: "CSB", badge: "High-Security ReKYC Systems" },
];

export const STATS = [
  { value: "3+", label: "Years Experience", description: "In production enterprise dev" },
  { value: "6+", label: "Major Banking Partners", description: "SBI, PNB, BOI, BOB, CSB" },
  { value: "100K+", label: "Monthly KYC Verifications", description: "High-volume data processing" },
  { value: "99.9%", label: "Production Uptime", description: "Linux, Nginx & PM2 clusters" },
];

export const SKILL_CATEGORIES = {
  Frontend: [
    { name: "React.js & React Native", level: 94, experience: "3+ yrs", tags: ["Hooks", "Context", "Virtualization"], description: "Production SPAs, reusable enterprise design systems, dynamic form rendering" },
    { name: "JavaScript (ES6+) & TypeScript", level: 90, experience: "3+ yrs", tags: ["Generics", "Async/Await", "Strict Types"], description: "Type-safe architectures, modern syntax, clean functional patterns" },
    { name: "Redux & State Management", level: 86, experience: "2.5+ yrs", tags: ["Redux Toolkit", "Thunk", "Cache"], description: "Complex multi-step workflow states, real-time ReKYC forms" },
    { name: "Tailwind CSS & Modern UI", level: 92, experience: "2+ yrs", tags: ["Responsive", "Glassmorphism", "Micro-interactions"], description: "Accessible UI components, pixel-perfect fintech dashboards" },
    { name: "HTML5 & Web Standards", level: 95, experience: "3+ yrs", tags: ["Semantic HTML", "WAI-ARIA", "SEO"], description: "Strict semantic markup, compliant accessibility & security" },
  ],
  Backend: [
    { name: "Node.js & Express.js", level: 94, experience: "3+ yrs", tags: ["Cluster Mode", "Middleware", "Stream Processing"], description: "High-throughput asynchronous services, micro-APIs, error boundaries" },
    { name: "RESTful Architecture & JWT", level: 95, experience: "3+ yrs", tags: ["Token Auth", "RBAC", "Rate Limiting"], description: "Stateless security, bearer token rotation, granular role matrices" },
    { name: "Data Security & AES Encryption", level: 90, experience: "2.5+ yrs", tags: ["AES-256", "Salt Hashing", "Zero-Trust"], description: "PII data encryption at rest, secure payload transit for banking" },
    { name: "LDAP & Active Directory SSO", level: 86, experience: "2+ yrs", tags: ["Enterprise SSO", "Hybrid Auth", "Kerberos/LDAP"], description: "Unified enterprise directory logins across banking staff networks" },
  ],
  Database: [
    { name: "Oracle Database (PL/SQL)", level: 86, experience: "2.5+ yrs", tags: ["Stored Procedures", "Triggers", "Views"], description: "Enterprise fiscal calculations, Form 24G reporting, optimized queries" },
    { name: "MongoDB & Mongoose", level: 84, experience: "2.5+ yrs", tags: ["Aggregations", "Indexing", "Dynamic Schemas"], description: "Schema-less document models for configurable dynamic KYC journeys" },
    { name: "Redis Caching", level: 80, experience: "2+ yrs", tags: ["In-Memory", "Session Store", "Pub/Sub"], description: "Fast distributed cache, token blacklisting, and rate limiting" },
  ],
  DevOps: [
    { name: "Linux Server Administration", level: 88, experience: "3+ yrs", tags: ["RHEL", "Ubuntu", "Bash Scripting"], description: "SSH hardening, systemd services, firewall configuration, cron automation" },
    { name: "Nginx & PM2 Process Manager", level: 92, experience: "3+ yrs", tags: ["Reverse Proxy", "SSL/TLS", "Zero-Downtime"], description: "Load balancing, SSL offloading, automated cluster restarts and logs" },
    { name: "AWS S3 & MinIO Storage", level: 86, experience: "2.5+ yrs", tags: ["Object Storage", "Presigned URLs", "Lifecycle"], description: "Encrypted multi-tenant file vaults for KYC document uploads" },
    { name: "Docker & Git Version Control", level: 85, experience: "3+ yrs", tags: ["Containerization", "CI/CD", "Gitflow"], description: "Reproducible runtime environments, automated deployment pipelines" },
  ],
};

export const TOOLS_BADGES = [
  "React.js", "Node.js", "TypeScript", "Express.js", "Redux Toolkit", "Oracle PL/SQL",
  "MongoDB", "Redis", "Docker", "AWS S3", "MinIO", "Nginx", "PM2", "Linux RHEL", "Git",
  "JWT", "REST APIs", "AES-256", "Active Directory", "Postman", "Tailwind CSS",
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "taxcpc",
    name: "TaxCPC",
    tag: "FinTech · Enterprise KYC Platform",
    category: "FinTech",
    color: "#00ff88",
    status: "In Active Production",
    client: "PNB, SBI, BOI, Bank of Baroda & CSB Bank",
    metric: "Servicing 5+ Major Public & Private Banks",
    description: "A high-security multi-bank KYC platform architected with a data-driven approach enabling dynamic form rendering, schema validation, and instantaneous bank onboarding without any code deployment.",
    architectureDetails: [
      "Engineered high-concurrency Node.js & Express.js REST APIs with JWT & Role-Based Access Control (RBAC).",
      "Implemented AES-256 cryptographic layer for end-to-end customer identity document security.",
      "Integrated MinIO & AWS S3 object storage for multi-terabyte encrypted identity document vaults.",
      "Integrated Active Directory / LDAP hybrid login allowing bank officials single-sign-on access.",
      "Configured high-availability Nginx reverse proxy with SSL termination and PM2 cluster process management.",
    ],
    highlights: [
      "Zero-code dynamic form engine",
      "Military-grade AES encryption & S3 file storage",
      "Active Directory / LDAP enterprise hybrid login",
      "Production-proven for SBI, PNB, BOI, BOB, and CSB",
    ],
    stack: ["React.js", "Node.js", "Express.js", "TypeScript", "AWS S3", "MinIO", "Nginx", "PM2"],
  },
  {
    id: "kyc-plus",
    name: "KYC Plus",
    tag: "Banking · Workflow Engine & ReKYC",
    category: "Banking",
    color: "#00e5ff",
    status: "Live Deployment",
    client: "Multi-Bank Financial Partners",
    metric: "100% Configurable Step-by-Step Onboarding Journeys",
    description: "A configurable multi-bank KYC journey management engine with database-driven step orchestration and an intuitive real-time customer ReKYC web application.",
    architectureDetails: [
      "Designed database-driven workflow rules that permit banking administrators to toggle or reorder validation steps at runtime.",
      "Built bank-specific API configurations with field-level granular data masking and validation schemas.",
      "Created a customer-facing responsive ReKYC portal with real-time document OCR check and liveliness guidance.",
      "Optimized client-side state machine using Redux Toolkit to ensure lossless form persistence during connectivity drops.",
      "Compliant with Indian banking data security and KYC verification directives.",
    ],
    highlights: [
      "Runtime database-driven workflow orchestration",
      "Bank-specific API configuration & field validation",
      "Real-time ReKYC web app for seamless customer re-verification",
      "Dynamic responsive React client with complex state management",
    ],
    stack: ["React.js", "Node.js", "MongoDB", "Redux Toolkit", "TypeScript", "REST APIs"],
  },
  {
    id: "ritms",
    name: "RITMS",
    tag: "GovTech · Integrated Tax System",
    category: "GovTech",
    color: "#f59e0b",
    status: "Enterprise Scale",
    client: "State Government of Rajasthan",
    metric: "Processing Millions in Payroll & Tax Filings",
    description: "Rajasthan Integrated Tax Management System — an enterprise government application executing payroll calculations, automated tax deductions, GST reconciliations, and Form 24G reporting at state scale.",
    architectureDetails: [
      "Designed and tuned complex Oracle PL/SQL stored procedures, triggers, and materialized views for high-precision payroll calculations.",
      "Engineered automated background calculation workers for TDS, GST, and Form 24G compliance filing.",
      "Optimized bulk query processing and relational indices, cutting tax report execution duration by over 40%.",
      "Implemented strict audit logs, tamper-resistant transaction histories, and hierarchical clearance workflows.",
    ],
    highlights: [
      "High-precision government payroll & tax deduction calculation engine",
      "Enterprise APIs for batch TDS, GST, and Form 24G processing",
      "Large-scale financial data modeling using Oracle PL/SQL",
      "Robust state compliance, audit trails, and strict role permissions",
    ],
    stack: ["Node.js", "Express.js", "Oracle PL/SQL", "Redis", "REST APIs", "Linux"],
  },
];

export const WORK_EXPERIENCE = [
  {
    role: "Full Stack Developer",
    company: "Azlogics Pvt. Ltd",
    period: "Sep 2022 – Present",
    location: "Nagpur, Maharashtra, India",
    type: "Full-Time",
    description: "Spearheading full-stack architecture, backend API engineering, and production infrastructure for tier-1 Indian banks and state government portals.",
    achievements: [
      {
        title: "Dynamic Form & Journey Engine",
        detail: "Architected a declarative data-driven form engine in React and Node.js that dynamically renders forms, validations, and field workflows based on database configurations, decreasing new bank onboarding time from weeks to minutes.",
      },
      {
        title: "Banking Security & Cryptography",
        detail: "Implemented AES-256 symmetric encryption, JWT token management with token refresh rotation, and RBAC matrices, safeguarding millions of sensitive PII records for banking clients.",
      },
      {
        title: "Enterprise SSO with Active Directory & LDAP",
        detail: "Engineered hybrid authentication bridges supporting both Active Directory and LDAP protocols for banking intranet personnel.",
      },
      {
        title: "Mission-Critical Production Deployments",
        detail: "Managed and monitored Linux (RHEL/Ubuntu) & Windows production servers with Nginx reverse proxy, SSL/TLS certificates, and PM2 process clustering, ensuring 99.9% uptime for SBI, PNB, BOI, Bank of Baroda, and CSB Bank.",
      },
    ],
    technologies: ["React.js", "Node.js", "TypeScript", "Express.js", "Oracle PL/SQL", "MongoDB", "AWS S3", "Nginx", "PM2", "Linux"],
  },
];

export const EDUCATION_AND_CERTS = [
  {
    type: "Education",
    title: "Bachelor of Commerce (B.Com)",
    institution: "CMS College, Nagpur",
    university: "Rashtrasant Tukadoji Maharaj Nagpur University (RTMNU)",
    year: "2019 – 2022",
    description: "Built strong foundational knowledge in business logic, financial accounting, taxation systems, and quantitative analysis, informing deep fintech system design.",
  },
  {
    type: "Certification",
    title: "Full Stack Web Development Certification",
    institution: "Professional Development Program",
    year: "2022",
    description: "Comprehensive training across modern JavaScript (ES6+), React.js, Node.js, Express, REST APIs, database design, and cloud deployments.",
  },
];

export const CODE_SNIPPET = `// saurabh.config.ts
export const engineer = {
  name: "Saurabh Lande",
  title: "Senior Full Stack Engineer",
  specialization: "FinTech & Banking Infrastructure",
  trustedBy: ["SBI", "PNB", "BOI", "Bank of Baroda", "CSB"],
  coreStack: {
    frontend: ["React.js", "TypeScript", "Redux Toolkit", "Tailwind CSS"],
    backend: ["Node.js", "Express.js", "REST APIs", "AES-256", "JWT"],
    database: ["Oracle PL/SQL", "MongoDB", "Redis"],
    devops: ["Linux RHEL", "Nginx", "PM2", "AWS S3", "Docker"]
  },
  status: "Available for high-impact roles",
  passion: "Zero-downtime architectures & dynamic form engines"
};`;

export const TERMINAL_COMMANDS = [
  { cmd: "whoami", response: "Saurabh Lande — Senior Full Stack Developer & Fintech Architect" },
  { cmd: "cat /etc/status", response: "● ALL SYSTEMS OPERATIONAL (SBI, PNB, BOI, BOB, CSB) - 99.9% UPTIME" },
  { cmd: "npm run skills", response: "React.js • Node.js • TypeScript • Oracle PL/SQL • MongoDB • Nginx • Docker" },
  { cmd: "contact", response: "Email: saurabhlande26@gmail.com | Phone: +91 7745820290 | Location: Nagpur, India" },
];
