export type SectionId =
  | "home"
  | "projects"
  | "labs"
  | "experience"
  | "skills"
  | "contact";

export type PaletteId = "ember" | "crimson" | "violet" | "cobalt" | "emerald";

export interface PaletteOption {
  id: PaletteId;
  label: string;
  hue: number;
  swatch: string;
  description: string;
}

export const PALETTES: PaletteOption[] = [
  { id: "ember", label: "Ember", hue: 24, swatch: "#f7770f", description: "Warm amber glow" },
  { id: "crimson", label: "Crimson", hue: 346, swatch: "#e11d48", description: "Swiss vermilion" },
  { id: "violet", label: "Violet", hue: 263, swatch: "#7c3aed", description: "Ultraviolet iris" },
  { id: "cobalt", label: "Cobalt", hue: 221, swatch: "#2563eb", description: "Electric cobalt" },
  { id: "emerald", label: "Emerald", hue: 160, swatch: "#059669", description: "Terminal mint" },
];

export interface NavItem {
  id: SectionId;
  label: string;
  href: string;
}

export type SocialPlatform = "github" | "linkedin" | "mail" | "resume";

export interface SocialItem {
  platform: SocialPlatform;
  label: string;
  href: string;
  external?: boolean;
}

export type DemoSimulationKind = "nodes" | "waves" | "orbit" | "particles";

export interface InspectableWork {
  id: string;
  section: "Flagship Project" | "Systems & AI";
  title: string;
  subtitle: string;
  description: string;
  bullets: string[];
  image: string;
  tags: string[];
  year: string;
  metrics: string;
  demoKind: DemoSimulationKind;
  liveUrl?: string;
  repoUrl?: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  status: "Live" | "Archived";
  category: string;
  period: string;
  title: string;
  shortSummary: string;
  description: string;
  bullets: string[];
  thumbVariant: "algo" | "system" | "protocol" | "electronics";
  image: string;
  tags: string[];
  year: string;
  metrics: string;
  demoKind: DemoSimulationKind;
  liveUrl?: string;
  repoUrl?: string;
}

export interface GridCardItem {
  id: string;
  title: string;
  badgeShort: string;
  badgeLabel: string;
  tags: string[];
  description: string;
  bullets: string[];
  year: string;
  metrics: string;
  demoKind: DemoSimulationKind;
  liveUrl?: string;
  repoUrl?: string;
  thumbVariant:
    | "cell"
    | "warehouse"
    | "iso"
    | "swarm"
    | "vehicle"
    | "orbital";
  image: string;
}

export interface ExperienceItem {
  id: string;
  kind: "Education" | "Internship" | "Certification" | "Open Source & Leadership";
  period: string;
  title: string;
  org: string;
  summary: string;
  highlights: string[];
  badge: string;
  href?: string;
}

export interface CapabilityItem {
  id: string;
  label: string;
  detail: string;
  stack: string[];
}

export const PROFILE = {
  name: "Nakshatra Jain",
  handle: "Nakkshh",
  initials: "NJ",
  eyebrow: "Software Engineer · Cloud · AI · Automation",
  email: "nakshtrajain25@gmail.com",
  phone: "+91-8010726861",
  city: "Chh. Sambhaji Nagar, Maharashtra, India",
  location: "India · VIT Bhopal",
  githubUrl: "https://github.com/Nakkshh",
  linkedinUrl: "https://www.linkedin.com/in/nakshatra-jain-b345a0308/",
  resumeUrl: "/resume.pdf",
  tagline:
    "Cloud-Native AI Engineer architecting scalable systems — from Qdrant semantic search and FastAPI services to multi-tenant Spring Boot APIs, Kafka event streams, and AWS infrastructure.",
};

export const NAV_ITEMS: NavItem[] = [
  { id: "home", label: "Home", href: "/" },
  { id: "projects", label: "Projects", href: "/projects" },
  { id: "labs", label: "Systems", href: "/systems" },
  { id: "experience", label: "Experience", href: "/experience" },
  { id: "skills", label: "Skills", href: "/#skills" },
  { id: "contact", label: "Contact", href: "/#contact" },
];

export const SOCIAL_LINKS: SocialItem[] = [
  {
    platform: "github",
    label: "GitHub (Nakkshh)",
    href: "https://github.com/Nakkshh",
    external: true,
  },
  {
    platform: "linkedin",
    label: "LinkedIn (Nakshatra Jain)",
    href: "https://www.linkedin.com/in/nakshatra-jain-b345a0308/",
    external: true,
  },
  {
    platform: "mail",
    label: "Email nakshtrajain25@gmail.com",
    href: "mailto:nakshtrajain25@gmail.com",
    external: false,
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "revivio",
    index: "01",
    status: "Live",
    category: "Full-Stack · Warranty SaaS",
    period: "Aug – Oct 2026",
    title: "Revivio",
    shortSummary:
      "Product warranty & repair service platform with 6-stage claim lifecycle, RBAC, and Dockerized microservices.",
    description:
      "Full-stack product warranty and repair service platform in Java, Spring Boot, and React.js featuring 22 screens, 25+ JWT-secured REST APIs, duplicate-claim serial constraints, and a technician workbench validated by 33 automated integration tests.",
    bullets: [
      "Built a full-stack warranty and repair platform in Java, Spring Boot and React.js with 22 screens, automating coverage checks for 12–36 month policies and tracking service claims through 6 lifecycle stages with unique ticket IDs.",
      "Implemented JWT authentication with role-based access control across 3 user roles, securing 25+ REST APIs with field-level data privacy and PostgreSQL constraints that prevent duplicate repair claims on the same serial number.",
      "Created a technician workbench for logging diagnosis notes and service reports, validated by 33 automated integration tests and containerized with Docker Compose across 3 services.",
    ],
    thumbVariant: "electronics",
    image: "/images/projects/revivio.jpg",
    tags: ["Java", "Spring Boot", "React.js", "PostgreSQL", "Docker", "Tailwind CSS", "Vite"],
    year: "2026",
    metrics: "22 screens · 33 integration tests",
    demoKind: "nodes",
    repoUrl: "https://github.com/Nakkshh",
  },
  {
    id: "vaultai",
    index: "02",
    status: "Live",
    category: "AI · Semantic Search",
    period: "Feb – Mar 2026",
    title: "VaultAI",
    shortSummary:
      "AI-powered code & document search using 6-language tree-sitter chunking, Qdrant, BM25, and RRF.",
    description:
      "Semantic code & document search platform built with Java, Spring Boot, FastAPI, and Next.js — featuring GitHub OAuth async repo indexing, 6-language tree-sitter AST chunking, Qdrant + BM25 hybrid search with RRF and cross-encoder re-ranking, and Prometheus/Grafana monitoring.",
    bullets: [
      "Built an AI-powered code search platform using Java, Spring Boot, FastAPI and Next.js, with GitHub OAuth and asynchronous repository indexing.",
      "Implemented code chunking using tree-sitter across 6 programming languages and hybrid search using Qdrant, BM25, Reciprocal Rank Fusion and cross-encoder re-ranking.",
      "Added Redis caching and rate limiting, and integrated Prometheus and Grafana to monitor API performance and search activity.",
    ],
    thumbVariant: "algo",
    image: "/images/projects/vaultai.jpg",
    tags: ["Spring Boot", "FastAPI", "Qdrant", "Redis", "PostgreSQL", "OpenAI"],
    year: "2026",
    metrics: "6-lang AST · Hybrid BM25 + Qdrant",
    demoKind: "orbit",
    liveUrl: "https://vaultai-prod.vercel.app/",
    repoUrl: "https://github.com/Nakkshh/vaultai",
  },
  {
    id: "nexora",
    index: "03",
    status: "Live",
    category: "Full-Stack · Multi-Tenant SaaS",
    period: "Dec 2025 – Jan 2026",
    title: "Nexora",
    shortSummary:
      "Multi-tenant project management SaaS with Firebase Auth and 3-tier PostgreSQL RBAC.",
    description:
      "Multi-tenant project management SaaS delivering 15+ Spring Boot REST endpoints with Firebase Authentication and fine-grained JPA/Hibernate authorization across OWNER, ADMIN, and MEMBER project roles.",
    bullets: [
      "Delivered 15+ REST endpoints using Spring Boot for managing projects, tasks, users and team members with Firebase Authentication and role-based access control.",
      "Enforced fine-grained authorization across 3 project roles—OWNER, ADMIN and MEMBER—using JPA/Hibernate and PostgreSQL to secure project-level resource access.",
    ],
    thumbVariant: "protocol",
    image: "/images/projects/nexora.jpg",
    tags: ["Java", "Spring Boot", "React.js", "PostgreSQL", "Docker"],
    year: "2026",
    metrics: "15+ REST APIs · 3-tier RBAC",
    demoKind: "waves",
    liveUrl: "https://nexora-prod.vercel.app/",
    repoUrl: "https://github.com/Nakkshh/Nexora",
  },
  {
    id: "nexgate",
    index: "04",
    status: "Live",
    category: "Backend · API Gateway",
    period: "Apr – May 2026",
    title: "NexGate",
    shortSummary:
      "Multi-tenant API gateway with atomic Redis Lua rate limiting and async Kafka analytics.",
    description:
      "Multi-tenant Spring Boot API gateway using atomic Redis Lua scripts for sliding-window rate limiting (980+ req/min, 62ms median latency) and an async Kafka pipeline with Dead Letter Topic and 3-retry backoff powering real-time Grafana dashboards.",
    bullets: [
      "Architected a multi-tenant API gateway using Spring Boot and atomic Redis Lua scripts for sliding-window rate limiting, achieving 980+ req/min with 62ms median latency during k6 load testing.",
      "Orchestrated an asynchronous Kafka pipeline with a Dead Letter Topic and 3-retry backoff, decoupling traffic analytics from the primary request path and powering real-time Grafana dashboards.",
    ],
    thumbVariant: "system",
    image: "/images/projects/nexgate.jpg",
    tags: ["Java", "Spring Boot", "Redis", "Kafka", "PostgreSQL"],
    year: "2026",
    metrics: "980+ req/min · 62ms median",
    demoKind: "nodes",
    liveUrl: "https://nexgate-prod.vercel.app/",
    repoUrl: "https://github.com/Nakkshh/nexgate",
  },
];

export const LABS: GridCardItem[] = [
  {
    id: "darzi-opensource",
    title: "DARZI — AI Resume Tailor Suite",
    badgeShort: "OS",
    badgeLabel: "Open Source",
    tags: ["AI / LLM", "Backend"],
    description:
      "Core backend services and REST APIs for AI-powered resume parsing and content-matching as a VITB AI Innovators Club open-source contributor.",
    bullets: [
      "Established core backend services for an AI-powered resume tailoring engine as an open-source contributor under the VITB AI Innovators Club.",
      "Collaborated with a cross-functional open-source team to design REST APIs for AI-based resume parsing and content-matching features.",
    ],
    year: "2025",
    metrics: "VITB AI Innovators Club",
    demoKind: "orbit",
    repoUrl: "https://github.com/Nakkshh",
    thumbVariant: "cell",
    image: "/images/systems/darzi.jpg",
  },
  {
    id: "nexgate-kafka",
    title: "NexGate Kafka + Lua Gateway",
    badgeShort: "BE",
    badgeLabel: "Live",
    tags: ["Backend", "Distributed"],
    description:
      "Atomic Redis Lua sliding-window rate limiter (980+ req/min, 62ms median) paired with async Kafka Dead Letter Topic analytics and Grafana.",
    bullets: [
      "Architected a multi-tenant API gateway using Spring Boot and atomic Redis Lua scripts for sliding-window rate limiting, achieving 980+ req/min with 62ms median latency during k6 load testing.",
      "Orchestrated an asynchronous Kafka pipeline with a Dead Letter Topic and 3-retry backoff, decoupling traffic analytics from the primary request path and powering real-time Grafana dashboards.",
    ],
    year: "2026",
    metrics: "980+ req/min · 62ms",
    demoKind: "nodes",
    liveUrl: "https://nexgate-prod.vercel.app/",
    repoUrl: "https://github.com/Nakkshh/nexgate",
    thumbVariant: "warehouse",
    image: "/images/systems/nexgate-kafka.jpg",
  },
  {
    id: "fetcch-sozu",
    title: "Sozu Prediction Market APIs (Fetcch)",
    badgeShort: "IN",
    badgeLabel: "Internship",
    tags: ["Backend", "FinTech"],
    description:
      "Integrated 6+ Java/Spring Boot REST APIs for Sozu (getsozu.xyz) with Polymarket API connectivity, boosting data consistency by 30%.",
    bullets: [
      "Integrated 6+ REST APIs in Java/Spring Boot for Sozu (getsozu.xyz), a prediction market platform, including backend connectivity with Polymarket APIs for market data and trading features.",
      "Enhanced frontend-backend data consistency by 30% through clearer API contracts while resolving 15+ backend integration issues within a 5-member engineering team.",
    ],
    year: "2026",
    metrics: "+30% API consistency",
    demoKind: "waves",
    thumbVariant: "iso",
    image: "/images/systems/fetcch-sozu.jpg",
  },
  {
    id: "revivio-workbench",
    title: "Revivio Technician Workbench",
    badgeShort: "FS",
    badgeLabel: "33 Tests",
    tags: ["Full-Stack", "Docker"],
    description:
      "22-screen warranty claim lifecycle engine with PostgreSQL duplicate-serial constraints, 3-role JWT RBAC, and 3-service Docker Compose.",
    bullets: [
      "Built a full-stack warranty and repair workbench across 22 screens, automating coverage checks for 12–36 month policies and tracking claims through 6 lifecycle stages with unique ticket IDs.",
      "Secured 25+ REST APIs with 3-role JWT RBAC and PostgreSQL duplicate-serial constraints, validated by 33 automated integration tests and containerized across 3 Docker Compose services.",
    ],
    year: "2026",
    metrics: "33 integration tests",
    demoKind: "nodes",
    repoUrl: "https://github.com/Nakkshh",
    thumbVariant: "vehicle",
    image: "/images/systems/revivio-workbench.jpg",
  },
  {
    id: "vaultai-rrf",
    title: "VaultAI Hybrid RRF + Re-Ranker",
    badgeShort: "AI",
    badgeLabel: "Live",
    tags: ["AI / LLM", "Backend"],
    description:
      "6-language tree-sitter code chunker combined with Qdrant vector search, BM25, Reciprocal Rank Fusion, and cross-encoder re-ranking.",
    bullets: [
      "Implemented AST code chunking using tree-sitter across 6 programming languages with asynchronous GitHub OAuth repository indexing.",
      "Combined Qdrant vector search, BM25 lexical scoring, Reciprocal Rank Fusion, cross-encoder re-ranking, Redis caching, and Prometheus/Grafana monitoring.",
    ],
    year: "2026",
    metrics: "6 languages · RRF",
    demoKind: "orbit",
    liveUrl: "https://vaultai-prod.vercel.app/",
    repoUrl: "https://github.com/Nakkshh/vaultai",
    thumbVariant: "orbital",
    image: "/images/systems/vaultai-rrf.jpg",
  },
  {
    id: "github-profile-nakkshh",
    title: "GitHub & Developer Tooling",
    badgeShort: "GH",
    badgeLabel: "Nakkshh",
    tags: ["Cloud", "Full-Stack"],
    description:
      "Top 10 Finalist at Google Summer of CodeFest ’25 among 200+ teams for developer tooling, plus 33+ public repositories.",
    bullets: [
      "Selected as a Top 10 Finalist at Google Summer of CodeFest ’25 out of 200+ competing teams for developer tooling.",
      "Maintains 33+ public repositories covering Spring Boot distributed services, RAG retrieval pipelines, Docker CI tooling, and Open Source Club workshops.",
    ],
    year: "2025",
    metrics: "Top 10 / 200+ teams",
    demoKind: "particles",
    repoUrl: "https://github.com/Nakkshh",
    thumbVariant: "swarm",
    image: "/images/systems/github-tooling.jpg",
  },
];

export const EXPERIENCE_PRIMARY: ExperienceItem[] = [
  {
    id: "work-fetcch",
    kind: "Internship",
    period: "May 2026 – Jul 2026",
    title: "Software Engineering Intern",
    org: "Fetcch · Remote",
    badge: "+30% Data Consistency",
    summary:
      "Integrated 6+ Java/Spring Boot REST APIs for Sozu (getsozu.xyz), a prediction market platform, including Polymarket API connectivity for market data and trading.",
    highlights: [
      "Improved frontend-backend data consistency by 30% via clearer API contracts and resolved 15+ integration issues in a 5-member team",
    ],
  },
  {
    id: "edu-vit",
    kind: "Education",
    period: "Aug 2023 – May 2027",
    title: "B.Tech in CSE — Cloud Computing & Automation",
    org: "Vellore Institute of Technology (VIT Bhopal)",
    badge: "CGPA 8.73 / 10",
    summary:
      "Undergraduate specializing in Cloud Computing & Automation, distributed backend services, and AI systems.",
    highlights: [
      "Open Source Contributor (DARZI AI Resume Tailor) · Content Team Lead, Open Source Club VIT Bhopal",
    ],
  },
];

export const CERTIFICATIONS: ExperienceItem[] = [
  {
    id: "cert-aws",
    kind: "Certification",
    period: "AWS Certified",
    title: "Solutions Architect – Associate & AI Practitioner",
    org: "Amazon Web Services (SAA-C03 · AIF-C01)",
    badge: "Verified PDF",
    summary: "Scalable AWS cloud architectures, RAG/LLM systems, and cost optimization.",
    highlights: [],
    href: "https://portfolio-nakkshh.vercel.app/assets/certificates/aws-solutions-architect-associate.pdf",
  },
  {
    id: "cert-oci",
    kind: "Certification",
    period: "Oracle Cloud",
    title: "OCI Architect Associate, DevOps Pro & Foundations",
    org: "Oracle Cloud Infrastructure",
    badge: "Verified PDF",
    summary: "Cloud networking, container CI/CD pipelines, and production IAM.",
    highlights: [],
    href: "https://portfolio-nakkshh.vercel.app/assets/certificates/oci-devops-professional.pdf",
  },
  {
    id: "ach-gsocfest",
    kind: "Open Source & Leadership",
    period: "2025",
    title: "Top 10 Finalist — Google Summer of CodeFest ’25",
    org: "200+ Teams · VITB Open Source Club Lead",
    badge: "Top 10 Finalist",
    summary: "Selected among 200+ teams for developer tooling; led technical workshops & DARZI backend.",
    highlights: [],
    href: "https://github.com/Nakkshh",
  },
];

export const CAPABILITIES: CapabilityItem[] = [
  {
    id: "ai-search",
    label: "AI & Search",
    detail: "LLMs, RAG pipelines, tree-sitter chunking, and hybrid vector + lexical search.",
    stack: ["Qdrant", "BM25", "RRF", "Cross-Encoder", "FastAPI", "RAG"],
  },
  {
    id: "backend",
    label: "Backend",
    detail: "Multi-tenant Java/Spring Boot services, JWT/RBAC auth, and REST/WebSocket APIs.",
    stack: ["Java", "Spring Boot", "Spring Security", "Hibernate/JPA", "JWT", "Swagger"],
  },
  {
    id: "data-stream",
    label: "Data & Streaming",
    detail: "Relational data modeling, atomic Redis Lua rate limiters, and Kafka DLQ streams.",
    stack: ["PostgreSQL", "MySQL", "Redis", "Apache Kafka", "SQL", "Python"],
  },
  {
    id: "cloud-test",
    label: "Cloud & Testing",
    detail: "AWS/OCI cloud deployments, Docker Compose pipelines, k6 load tests, and Grafana.",
    stack: ["AWS", "Docker Compose", "GitHub Actions", "JUnit 5", "k6", "Prometheus"],
  },
  {
    id: "frontend",
    label: "Frontend",
    detail: "Responsive dashboards and SaaS interfaces with React, Next.js, and Firebase Auth.",
    stack: ["React.js", "Next.js", "Vite", "Tailwind CSS", "Firebase Auth", "JavaScript"],
  },
  {
    id: "languages",
    label: "Languages & CS",
    detail: "Core programming languages and computer science foundations across backend and AI.",
    stack: ["Java", "Python", "SQL", "JavaScript", "DSA", "OS & DBMS"],
  },
];

export const ALL_INSPECTABLE_WORKS: InspectableWork[] = [
  ...PROJECTS.map((p) => ({
    id: p.id,
    section: "Flagship Project" as const,
    title: p.title,
    subtitle: `${p.category} · ${p.period}`,
    description: p.description,
    bullets: p.bullets,
    image: p.image,
    tags: p.tags,
    year: p.year,
    metrics: p.metrics,
    demoKind: p.demoKind,
    liveUrl: p.liveUrl,
    repoUrl: p.repoUrl,
  })),
  ...LABS.map((e) => ({
    id: e.id,
    section: "Systems & AI" as const,
    title: e.title,
    subtitle: `${e.tags.join(" / ")} · ${e.badgeLabel}`,
    description: e.description,
    bullets: e.bullets,
    image: e.image,
    tags: e.tags,
    year: e.year,
    metrics: e.metrics,
    demoKind: e.demoKind,
    liveUrl: e.liveUrl,
    repoUrl: e.repoUrl,
  })),
];
