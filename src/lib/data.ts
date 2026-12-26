export type ExperienceBullet = {
  lead?: string;
  text: string;
};

export type Experience = {
  period: string;
  title: string;
  company: string;
  location: string;
  /** LinkedIn employment type: Full-time, Part-time, or Internship. */
  employment: string;
  description: string;
  /** Scannable impact bullets aligned with cv-2026-12.html. */
  bullets?: ExperienceBullet[];
  tags: string[];
};

/** Standardized headline years-of-experience branding (full timeline is listed in EXPERIENCES). */
export const YEARS_OF_EXPERIENCE = "10+";
export const TOTAL_NET_YEARS = "10+";

const ADDRESS = {
  locality: "Itanhaém",
  region: "São Paulo",
  country: "Brazil",
  countryCode: "BR",
};

export const PROFILE = {
  name: "Jonathan Peris",
  title: "Senior/Staff .NET Software Engineer",
  /** High-signal recruiter headline aligned with LinkedIn and CV. C# and .NET are the core; Rust, Go, and Python are framed separately. */
  headline:
    "Senior/Staff .NET Software Engineer · C# · ASP.NET Core · Azure & AWS · SQL Server | Backend Architecture (CQRS, DDD, Microservices) | US Fintech · AI-Assisted Engineering",
  email: "jperis.silva@gmail.com",
  address: ADDRESS,
  location: `${ADDRESS.locality}, ${ADDRESS.region}, ${ADDRESS.country}`,
  github: "github.com/jonathanperis",
  linkedin: "linkedin.com/in/jonathan-peris",
  website: "jonathanperis.dev",
  summary:
    `Senior/Staff Software Engineer with ${YEARS_OF_EXPERIENCE} years of experience designing, building, and modernizing mission-critical backend and full-stack systems in C# / .NET, Microsoft Azure, AWS, and SQL Server. Proven track record in US fintech and enterprise platforms where correctness matters — currently building General Ledger, Hedge Accounting, and Fiscal Calendar modules at Derivative Path, and previously maintaining Brazil–US international wire-transfer microservices at XP Inc. Deep expertise in CQRS, DDD, Microservices, Clean/Hexagonal Architecture, T-SQL performance tuning, automated testing (xUnit), and daily AI-assisted engineering workflows (Claude Code, OpenAI Codex, GitHub Copilot, MCP).`,
};

export const AVAILABILITY = {
  short: "Remote .NET, Azure & AWS engineering · Brazil to US",
  full: "Remote from Brazil (UTC−3, US timezone overlap) · 5+ yrs delivering with US teams · English C1",
  consulting:
    "Senior/Staff backend and full-stack engineering in .NET, C#, SQL Server, Microsoft Azure, and AWS — plus select backend architecture engagements in FinTech and enterprise environments.",
};

/** Spoken languages as BCP 47 codes (Portuguese native, English for daily work with US teams). */
export const SPOKEN_LANGUAGES = ["pt-BR", "en"];

export const LANGUAGES_SPOKEN = [
  { name: "Portuguese", detail: "Native" },
  { name: "English", detail: "Advanced (C1) — daily remote work with US teams" },
];

export const RESUME_HIGHLIGHTS = [
  {
    title: `${YEARS_OF_EXPERIENCE} Years · .NET, Cloud & SQL`,
    detail: "C#, .NET 8 / Core / Framework, ASP.NET Core, SQL Server / RDS, Azure & AWS (CDK, Bicep)",
  },
  {
    title: "US Fintech & High Reliability",
    detail: "General Ledger & Hedge Accounting (Derivative Path); cross-border wire SAGA flows (XP Inc.)",
  },
  {
    title: "Remote US Overlap · C1 English",
    detail: "Daily remote delivery with US companies since 2021; AI-assisted testing & refactoring",
  },
];

export const RECRUITER_SNAPSHOT = [
  {
    line: 2 as const,
    kicker: "Core Stack",
    title: `${YEARS_OF_EXPERIENCE} Years · .NET & SQL`,
    detail: "C#, .NET 8 / Core / Framework, ASP.NET Core, EF Core, SQL Server, AWS & Azure",
  },
  {
    line: 1 as const,
    kicker: "Domain Proof",
    title: "US Fintech & Enterprise",
    detail: "Derivative Path (GL & Hedge Accounting) · XP Inc. · Mercedes-Benz · KnowFully",
  },
  {
    line: 3 as const,
    kicker: "Remote Fit",
    title: "Brazil · US Timezone Overlap",
    detail: "Itanhaém, SP (UTC−3) · 5+ yrs with US teams · English C1",
  },
  {
    line: 4 as const,
    kicker: "Architecture & AI",
    title: "CQRS, Cloud & AI Workflows",
    detail: "Microservices, DDD, Clean Architecture · Claude Code, OpenAI Codex, Copilot",
  },
];

export type FeaturedProject = {
  name: string;
  stack: string;
  href: string;
  displayUrl: string;
  description: string;
};

/** Projects listed on the 2-page A4 resume (synced with cv-2026-12.html). */
export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    name: "csharpc",
    stack: "C# · Roslyn · LLVM 20 · .NET 11 · PublishAot",
    href: "https://jonathanperis.dev/csharpc/",
    displayUrl: "jonathanperis.dev/csharpc",
    description:
      "C# front-end for LLVM 20 (.NET 11 / C# 14), standalone or drop-in PublishAot (Csharpc.Sdk NuGet): 28 KiB ELF (47× smaller than NativeAOT), 2.8 ms cold start, 24/24 CI wins vs JIT, 97.6% TechEmpower ASP.NET Core, 247/249 MS compat + 125/125 upstream parity tests.",
  },
  {
    name: "cpnucleo",
    stack: ".NET 11 · REST & gRPC · EF Core · Dapper · OIDC · OpenTelemetry",
    href: "https://jonathanperis.dev/cpnucleo/",
    displayUrl: "jonathanperis.dev/cpnucleo",
    description:
      "Full-stack .NET 11 architecture lab comparing FastEndpoints REST & gRPC, EF Core & Dapper on PostgreSQL, an OIDC PKCE identity provider (JWKS, Argon2id, token rotation), Astro/TypeScript UI, SSE updates, and OpenTelemetry.",
  },
  {
    name: "fletch",
    stack: "Blood · Wasm32 WebGPU/WebGL2 · Metal · Vulkan · D3D11",
    href: "https://jonathanperis.dev/fletch/",
    displayUrl: "jonathanperis.dev/fletch",
    description:
      "Native 2D/3D game and graphics engine in Blood 0.0.22 (v0.1.0-beta.2): zero-FFI pure core across 7 backends including zero-import Wasm32 WebGPU/WebGL2, backed by 59 statically loop-proved zero-bounds-check kernels.",
  },
  {
    name: "Itaverso",
    stack: "Rust · Bevy (WASM/WebGPU) · Axum · FlatBuffers · Cloudflare R2",
    href: "https://jonathanperis.dev/itaverso/",
    displayUrl: "jonathanperis.dev/itaverso",
    description:
      "Live illustrated isometric map of Itanhaém (2,332 stitched & photo-audited tiles on R2) paired with an Axum/Tokio binary WebSocket server streaming live aircraft, ships (AIS), weather, satellite cloud shadows, and tides.",
  },
  {
    name: "blazor-mudblazor-starter",
    stack: ".NET 10 · Blazor Server & WASM · MudBlazor 9 · SQLite · Docker",
    href: "https://jonathanperis.dev/blazor-mudblazor-starter/",
    displayUrl: "jonathanperis.dev/blazor-mudblazor-starter",
    description:
      "Dual-host .NET 10 Blazor Server and offline-capable Blazor WebAssembly sandbox with MudBlazor 9 component gallery covering state, forms, REST APIs, EF Core/SQLite, auth, localization, CSV workflows, and Docker.",
  },
];

export type FlagshipProject = {
  /** GitHub repository name (used for live star enrichment and #repo-<slug> map anchors). */
  slug: string;
  name: string;
  subtitle: string;
  /** Recruiter-friendly 1-line "why it matters" proof statement. */
  why: string;
  badges: string[];
  repoUrl?: string;
  liveUrl?: string;
  demoUrl?: string;
  lang: string;
  langColor: string;
};

/** Flagship engineering proof showcased on the portfolio homepage (enriched at build time with live GitHub stars). */
export const FLAGSHIP_PROJECTS: FlagshipProject[] = [
  {
    slug: "csharpc",
    name: "csharpc",
    subtitle: "C# → LLVM 20 Native Compiler (.NET 11)",
    why: "Standalone or drop-in PublishAot (Csharpc.Sdk NuGet): 28 KiB Hello World ELF (47× smaller than NativeAOT), 2.8 ms cold start, 24/24 CI wins vs JIT, 97.6% TechEmpower ASP.NET Core, 247/249 MS compat + 125/125 upstream parity tests.",
    badges: ["C# 14", "Roslyn", "LLVM 20", ".NET 11", "PublishAot"],
    repoUrl: "https://github.com/jonathanperis/csharpc",
    liveUrl: "https://jonathanperis.dev/csharpc/",
    lang: "C#",
    langColor: "#7355dd",
  },
  {
    slug: "cpnucleo",
    name: "cpnucleo",
    subtitle: ".NET 11 Full-Stack Architecture Lab",
    why: "Production-style .NET 11 architecture reference comparing FastEndpoints REST vs. gRPC, EF Core vs. Dapper on PostgreSQL, OIDC PKCE identity, Astro/TypeScript UI, SSE, and OpenTelemetry.",
    badges: [".NET 11", "C#", "REST & gRPC", "EF Core", "Dapper", "PostgreSQL", "OpenTelemetry"],
    repoUrl: "https://github.com/jonathanperis/cpnucleo",
    liveUrl: "https://jonathanperis.dev/cpnucleo/",
    demoUrl: "https://app-cpnucleo.jonathanperis.dev/",
    lang: "C#",
    langColor: "#7355dd",
  },
  {
    slug: "fletch",
    name: "fletch",
    subtitle: "Native 2D/3D Engine in Blood",
    why: "Ground-up Blood 0.0.22 graphics, physics, and audio engine (v0.1.0-beta.2) with a zero-FFI pure core across 7 backends (incl. Metal, Vulkan, D3D11, zero-import Wasm32 WebGPU/WebGL2) and 59 statically loop-proved zero-bounds-check kernels.",
    badges: ["Blood", "Wasm32", "WebGPU", "Metal / Vulkan", "59 Proved Kernels"],
    repoUrl: "https://github.com/jonathanperis/fletch",
    liveUrl: "https://jonathanperis.dev/fletch/",
    lang: "Blood",
    langColor: "#b81d24",
  },
  {
    slug: "itaverso",
    name: "itaverso",
    subtitle: "Real-Time Geospatial & Telemetry Platform",
    why: "Full-stack binary WebSocket streaming engine (Axum/Tokio + FlatBuffers + Cloudflare R2) serving live aircraft, AIS ships, weather, and 2,332 isometric tiles in Rust/Bevy WASM.",
    badges: ["Rust", "Axum", "Bevy WASM", "FlatBuffers", "Cloudflare R2"],
    repoUrl: "https://github.com/jonathanperis/itaverso",
    liveUrl: "https://jonathanperis.dev/itaverso/",
    lang: "Rust",
    langColor: "#dea584",
  },
  {
    slug: "blazor-mudblazor-starter",
    name: "blazor-mudblazor-starter",
    subtitle: ".NET 10 Blazor & MudBlazor 9 Reference",
    why: "Dual-host .NET 10 Blazor Server and offline-capable Blazor WebAssembly sandbox with MudBlazor 9 component gallery covering authentication, REST APIs, state management, localization, SQLite, and Docker deployment.",
    badges: [".NET 10", "C#", "Blazor WASM", "MudBlazor 9", "SQLite", "Docker"],
    repoUrl: "https://github.com/jonathanperis/blazor-mudblazor-starter",
    liveUrl: "https://jonathanperis.dev/blazor-mudblazor-starter/",
    demoUrl: "https://jonathanperis.dev/blazor-mudblazor-starter/demo/",
    lang: "C#",
    langColor: "#7355dd",
  },
  {
    slug: "super-mango-whimsy",
    name: "super-mango-whimsy",
    subtitle: "3D Clay Diorama Platformer",
    why: "Playable 5-phase miniature clay diorama platformer built with Three.js WebGL2, pure-TypeScript 2.5D physics, Draco-compressed Blender 5.3 GLBs, PBR textures, and Bun.",
    badges: ["Three.js", "WebGL2", "TypeScript", "Blender 5.3", "Bun"],
    repoUrl: "https://github.com/jonathanperis/super-mango-whimsy",
    liveUrl: "https://jonathanperis.dev/super-mango-whimsy/",
    lang: "TypeScript",
    langColor: "#3178c6",
  },
];

export const ENGINEERING_PRINCIPLES = [
  {
    title: "Reliability before theater",
    body: "Prefer observable, recoverable systems over clever code that nobody wants to own at 2am.",
  },
  {
    title: "Boundaries with a reason",
    body: "Use CQRS, DDD, microservices, and hexagonal architecture when they reduce real operational cost.",
  },
  {
    title: "Delivery is part of design",
    body: "CI/CD, small releases, and clear feedback loops keep architecture honest after the diagram is gone.",
  },
];

/** Systems & personal-project languages outside the primary C# / .NET stack. */
export const EXPLORING_LANGUAGES = ["Blood", "C11", "Rust", "Go", "Python"];

/** Production skills grouped for shared metadata, terminal, and map stops. Angular/Blazor are professional; React is side projects only. */
export const SKILLS = {
  languages: ["C#", "SQL", "TypeScript", "JavaScript"],
  backend: [
    ".NET 8 / 10 / 11 (C# 14)",
    ".NET Framework",
    "ASP.NET Core",
    "ASP.NET MVC",
    "Entity Framework / EF Core",
    "Dapper",
    "REST APIs",
    "gRPC",
    "WCF",
    "Blazor",
    "MAUI",
  ],
  architecture: [
    "Microservices",
    "CQRS",
    "DDD",
    "Clean & Hexagonal Architecture",
    "Event-Driven Systems",
    "SAGA Pattern",
  ],
  cloud: ["Microsoft Azure", "AWS (SNS, SQS, RDS, CDK)", "Azure Bicep", "Docker / K8s", "Azure DevOps"],
  databases: ["SQL Server", "PostgreSQL", "RabbitMQ", "OpenTelemetry"],
  frontend: ["Angular", "TypeScript", "Blazor", "JavaScript"],
  ai: ["Claude Code", "OpenAI Codex", "GitHub Copilot", "MCP"],
};

export type SkillMatrixGroup = {
  id: string;
  line: 2 | 3 | 4 | 6 | 7 | 8;
  title: string;
  level: string;
  items: string[];
  secondaryLabel?: string;
  secondary?: string[];
  exploring?: boolean;
};

/** Recruiter-aligned skills matrix for fast screening on the portfolio homepage. */
export const SKILLS_MATRIX: SkillMatrixGroup[] = [
  {
    id: "backend",
    line: 2,
    title: "Backend & .NET",
    level: "Primary · 10+ yrs",
    items: [
      "C#",
      ".NET 8 / 10 / 11 (C# 14)",
      ".NET Framework",
      "ASP.NET Core",
      "ASP.NET MVC",
      "EF Core / Entity Framework",
      "REST APIs",
      "gRPC",
      "WCF",
      "CQRS",
      "DDD",
      "Microservices",
      "Clean & Hexagonal Architecture",
      "Event-Driven & SAGA",
      "xUnit / Automated Testing",
    ],
  },
  {
    id: "cloud",
    line: 3,
    title: "Cloud & IaC",
    level: "Production",
    items: [
      "AWS (SNS, SQS, RDS, CDK)",
      "Microsoft Azure",
      "App Service",
      "Azure Functions",
      "Azure Service Bus",
      "Azure Bicep",
      "Key Vault",
      "Entra ID",
      "Azure DevOps",
      "Docker",
      "Kubernetes",
      "CI/CD Pipelines",
    ],
  },
  {
    id: "databases",
    line: 7,
    title: "Databases & Messaging",
    level: "10+ yrs SQL",
    items: [
      "SQL Server",
      "T-SQL",
      "Schema & Index Tuning",
      "PostgreSQL",
      "Dapper",
      "RabbitMQ",
      "Azure Service Bus",
    ],
  },
  {
    id: "frontend",
    line: 8,
    title: "Frontend",
    level: "Production",
    items: ["Angular", "TypeScript", "Blazor", "JavaScript", "HTML / CSS"],
    secondaryLabel: "Side projects",
    secondary: ["React", "Astro"],
  },
  {
    id: "ai",
    line: 4,
    title: "AI-Assisted Engineering",
    level: "Daily workflow",
    items: [
      "Claude Code",
      "OpenAI Codex",
      "GitHub Copilot",
      "MCP",
      "Agentic Refactoring",
      "Automated Verification Harnesses",
    ],
  },
  {
    id: "systems",
    line: 6,
    title: "Systems & Exploring",
    level: "Compilers & OSS",
    items: ["Blood", "C11", "LLVM 20 / Roslyn", "Rust (Bevy, Axum, WASM)", "Three.js / WebGL2", "Go", "Python", "WebAssembly"],
    exploring: true,
  },
];

export const SKILL_GROUPS: Array<{ key: keyof typeof SKILLS; label: string }> = [
  { key: "backend", label: "backend runtime" },
  { key: "architecture", label: "architecture" },
  { key: "cloud", label: "cloud & devops" },
  { key: "databases", label: "data & messaging" },
  { key: "languages", label: "languages" },
  { key: "frontend", label: "frontend" },
  { key: "ai", label: "ai workflows" },
];

export const EDUCATION = {
  degree: "Bachelor of Technology (BTech)",
  field: "System Analysis and Development",
  institution: "UNIESP — União das Instituições Educacionais do Estado de São Paulo",
  period: "2011 — 2013",
  description:
    "Foundational degree in system analysis, software design, and development methodologies.",
};

export const EXPERIENCES: Experience[] = [
  {
    period: "Jul 2023 — Present",
    title: "Software Engineer",
    company: "Derivative Path",
    location: "New York, US · Remote",
    employment: "Full-time",
    description:
      "Backend and full-stack engineer building General Ledger, Hedge Accounting, and Fiscal Calendar modules for DerivativeEDGE, a US financial platform managing billions in notional value. Deliver double-entry financial reporting, period-close, and hedge accounting workflows on .NET 8, ASP.NET Core, CQRS, Clean Architecture, SQL Server (Amazon RDS), AWS (SNS, SQS, CDK), and Angular. Partner daily with US product, accounting, and engineering stakeholders via Azure DevOps CI/CD, code reviews, xUnit verification, and AI-assisted testing and refactoring pipelines.",
    bullets: [
      {
        lead: "Core Financial Modules:",
        text: "Backend and full-stack engineer building General Ledger, Hedge Accounting, and Fiscal Calendar modules for DerivativeEDGE, a US financial platform managing billions in notional value.",
      },
      {
        lead: "Auditable Accounting Architecture:",
        text: "Deliver double-entry financial reporting, period-close, and hedge accounting workflows on .NET 8, ASP.NET Core, CQRS, Clean Architecture, SQL Server (Amazon RDS), AWS (SNS, SQS, CDK), and Angular.",
      },
      {
        lead: "US Team Delivery & Automation:",
        text: "Partner daily with US product, accounting, and engineering stakeholders via Azure DevOps CI/CD, code reviews, xUnit verification, and AI-assisted testing and refactoring pipelines.",
      },
    ],
    tags: [
      "C#",
      ".NET 8",
      "ASP.NET Core",
      "AWS (SNS, SQS, RDS, CDK)",
      "SQL Server",
      "EF Core",
      "CQRS",
      "Angular",
      "Azure DevOps",
    ],
  },
  {
    period: "Feb 2023 — Jul 2023",
    title: "Principal .NET Developer",
    company: "T-Systems do Brasil",
    location: "São Bernardo do Campo, SP · Remote",
    employment: "Full-time",
    description:
      "Technical lead for the architecture modernization of SGP Eletrônica, mission-critical software used to map and parameterize Electronic Control Units (ECUs) for Mercedes-Benz trucks and buses. Executed step-by-step migration to ASP.NET Core, Blazor, and Microsoft Azure while preserving continuity and reliability for automotive diagnostics teams.",
    bullets: [
      {
        lead: "Platform Modernization Lead:",
        text: "Technical lead for the architecture modernization of SGP Eletrônica, mission-critical software used to map and parameterize Electronic Control Units (ECUs) for Mercedes-Benz trucks and buses.",
      },
      {
        lead: "Incremental Cloud Migration:",
        text: "Executed step-by-step migration to ASP.NET Core, Blazor, and Microsoft Azure while preserving continuity and reliability for automotive diagnostics teams.",
      },
    ],
    tags: ["C#", "ASP.NET Core", "Blazor", "Entity Framework", "Microsoft Azure", "SQL Server"],
  },
  {
    period: "Jun 2021 — Feb 2023",
    title: "Software Engineer",
    company: "KnowFully Learning Group",
    location: "Radnor, PA, US · Remote",
    employment: "Full-time",
    description:
      "Owned backend services, Microsoft Azure infrastructure (IaC via Azure Bicep), and mobile workflows for the ExamReview education platform. Engineered the study CMS serving thousands of students via LMS and built the Admin platform for role-based access control and organizational hierarchies using Azure microservices, CQRS, and automated test coverage.",
    bullets: [
      {
        lead: "Full-Cycle Cloud & Mobile Delivery:",
        text: "Owned backend services, Microsoft Azure infrastructure (IaC via Azure Bicep), and mobile workflows for the ExamReview education platform.",
      },
      {
        lead: "CMS & RBAC Platform:",
        text: "Engineered the study CMS serving thousands of students via LMS and built the Admin platform for role-based access control and organizational hierarchies using Azure microservices, CQRS, and automated test coverage.",
      },
    ],
    tags: ["C#", ".NET Core", "Microsoft Azure", "Azure Bicep", "Microservices", "CQRS", "Xamarin", "SQL Server", "Azure DevOps"],
  },
  {
    period: "Jan 2021 — Jun 2021",
    title: "DevOps Engineer",
    company: "XP Inc.",
    location: "Miami, FL, US · Remote",
    employment: "Full-time",
    description:
      "Maintained .NET Core microservices, Microsoft Azure infrastructure, and monitoring powering Brazil–US international wire transfers in XP Inc.’s international accounts group. Leveraged SAGA patterns, RabbitMQ message queues, and Docker CI/CD pipelines to ensure transactional consistency and safe recovery across international fund transfers.",
    bullets: [
      {
        lead: "Cross-Border Wire Microservices:",
        text: "Maintained .NET Core microservices, Microsoft Azure infrastructure, and monitoring powering Brazil–US international wire transfers in XP Inc.’s international accounts group.",
      },
      {
        lead: "Distributed Transaction Safety:",
        text: "Leveraged SAGA patterns, RabbitMQ message queues, and Docker CI/CD pipelines to ensure transactional consistency and safe recovery across international fund transfers.",
      },
    ],
    tags: ["C#", ".NET Core", "Microsoft Azure", "Docker", "SAGA Pattern", "RabbitMQ", "CI/CD"],
  },
  {
    period: "Dec 2019 — Jan 2021",
    title: "Principal .NET Developer",
    company: "T-Systems do Brasil",
    location: "São Bernardo do Campo, SP",
    employment: "Full-time",
    description:
      "Guided and mentored developers in Agile/Scrum across internal Mercedes-Benz applications built on .NET Core, Microsoft Azure, and microservices. Engineered T-Atendo (helpdesk for Mercedes-Benz factory workers), Multi Manager (on-site asset and resource booking), and T-Entrego (corporate distribution platform).",
    bullets: [
      {
        lead: "Technical Leadership & Mentoring:",
        text: "Guided and mentored developers in Agile/Scrum across internal Mercedes-Benz applications built on .NET Core, Microsoft Azure, and microservices.",
      },
      {
        lead: "Enterprise Product Delivery:",
        text: "Engineered T-Atendo (helpdesk for Mercedes-Benz factory workers), Multi Manager (on-site asset and resource booking), and T-Entrego (corporate distribution platform).",
      },
    ],
    tags: ["C#", ".NET Core", "Microsoft Azure", "Microservices", "REST APIs", "SQL Server", "Scrum"],
  },
  {
    period: "Sep 2018 — Dec 2019",
    title: "Senior .NET Developer",
    company: "T-Systems do Brasil",
    location: "São Bernardo do Campo, SP",
    employment: "Full-time",
    description:
      "Built specialized .NET applications supporting Mercedes-Benz factory operations and corporate functions. Developed mileage control systems for Mercedes-Benz commercial trucks and maintained institutional and intranet platforms for internal workflows.",
    bullets: [
      {
        lead: "Automotive Enterprise Systems:",
        text: "Built specialized .NET applications supporting Mercedes-Benz factory operations and corporate functions.",
      },
      {
        lead: "Fleet & Intranet Platforms:",
        text: "Developed mileage control systems for Mercedes-Benz commercial trucks and maintained institutional and intranet platforms for internal workflows.",
      },
    ],
    tags: ["C#", ".NET Framework", "ASP.NET MVC", "SQL Server", "JavaScript", "Azure DevOps"],
  },
  {
    period: "May 2017 — Sep 2018",
    title: ".NET Developer",
    company: "UnitedHealth Group",
    location: "São Paulo area",
    employment: "Full-time",
    description:
      "Hospital internal control apps and clinical system PoCs across Brazil (5A Attiva / Amil).",
    tags: ["C#", "ASP.NET MVC", "EF", "SQL Server"],
  },
  {
    period: "Oct 2015 — May 2017",
    title: ".NET Developer",
    company: "Leroy Merlin",
    location: "São Paulo area",
    employment: "Full-time",
    description:
      "Built v2 storewide label generation for all Brazil stores and expanded operations management apps (via SONDA).",
    tags: ["C#", "ASP.NET MVC", "Angular", "Web API", "SQL Server"],
  },
  {
    period: "May 2013 — Sep 2015",
    title: ".NET Developer",
    company: "Conecta Comercio e Serviços Ltda.",
    location: "São Paulo area",
    employment: "Full-time",
    description:
      "Insurance sales platforms (Zurich, Assurant, Mapfre, Cardiff) and Correios SIGEP WEB integration.",
    tags: ["C#", "Web Forms", "WCF", "SQL Server"],
  },
  {
    period: "Aug 2011 — Apr 2013",
    title: "Tech Support Professional",
    company: "Sabesp",
    location: "Diadema",
    employment: "Internship",
    description:
      "Active Directory, Windows Server, LDAP, VMware virtualization, backups, and internal process-system support.",
    tags: ["Active Directory", "Windows Server", "LDAP", "VMware", "Networking"],
  },
  {
    period: "Jan 2011 — Jun 2011",
    title: "E-learning Support Assistant",
    company: "Prepara Cursos Profissionalizantes",
    location: "São Bernardo do Campo, SP · On-site",
    employment: "Full-time",
    description:
      "Technical and pedagogical support for online and hybrid students (Grupo MoveEdu).",
    tags: ["E-learning", "Technical support"],
  },
  {
    period: "Jun 2008 — Dec 2010",
    title: "Digital Learning Assistant at the Acessa Escola Program",
    company: "Governo do Estado de São Paulo",
    location: "Diadema, SP · On-site",
    employment: "Part-time",
    description: "Digital inclusion program in state schools.",
    tags: ["E-learning", "Digital inclusion"],
  },
];

/** The open-ended role at the top of EXPERIENCES, if any. */
export const CURRENT_ROLE = EXPERIENCES.find((exp) => exp.period.endsWith("Present"));

export const SOCIALS = [
  { label: "GitHub", handle: "jonathanperis", href: "https://github.com/jonathanperis", icon: "M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z", vb: "0 0 16 16" },
  { label: "LinkedIn", handle: "in/jonathan-peris", href: "https://www.linkedin.com/in/jonathan-peris/", icon: "M20.5 2h-17A1.5 1.5 0 002 3.5v17A1.5 1.5 0 003.5 22h17a1.5 1.5 0 001.5-1.5v-17A1.5 1.5 0 0020.5 2zM8 19H5v-9h3zM6.5 8.25A1.75 1.75 0 118.3 6.5a1.78 1.78 0 01-1.8 1.75zM19 19h-3v-4.74c0-1.42-.6-1.93-1.38-1.93A1.74 1.74 0 0013 14.19a.66.66 0 000 .14V19h-3v-9h2.9v1.3a3.11 3.11 0 012.7-1.4c1.55 0 3.36.86 3.36 3.66z", vb: "0 0 24 24" },
  { label: "X", handle: "@jonathanperis", href: "https://x.com/jonathanperis", icon: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z", vb: "0 0 24 24" },
  { label: "Instagram", handle: "@jperis.silva", href: "https://www.instagram.com/jperis.silva", icon: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z", vb: "0 0 24 24" },
  { label: "Bluesky", handle: "jonathanperis.dev", href: "https://bsky.app/profile/jonathanperis.dev", icon: "M123.121 33.6637C188.241 82.5526 258.281 181.681 284 234.873C309.719 181.681 379.759 82.5526 444.879 33.6637C491.866-1.61183 568-28.9064 568 72.4712C568 94.5121 556.786 245.393 550.386 268.08C531.07 342.419 462.619 366.009 400.666 354.322C290.091 333.725 256.077 430.817 284 479.373C322.452 544.032 472.537 374.18 549.136 232.822C555.795 220.355 568 232.822 568 232.822V394.97C568 432.129 536.992 462.336 500.478 465.197C430.618 470.641 365.084 434.503 325.471 395.19C305.094 374.984 294.267 362.636 284 356.357C273.733 362.636 262.906 374.984 242.529 395.19C202.916 434.503 137.382 470.641 67.5218 465.197C31.0077 462.336 0 432.129 0 394.97V232.822C0 232.822 12.2046 220.355 18.8639 232.822C95.4628 374.18 245.548 544.032 284 479.373C311.923 430.817 277.909 333.725 167.334 354.322C105.381 366.009 36.9296 342.419 17.6139 268.08C11.2139 245.393 0 94.5121 0 72.4712C0-28.9064 76.1341-1.61183 123.121 33.6637Z", vb: "0 0 568 501" },
  { label: "Workana", handle: "Freelancer profile", href: "https://www.workana.com/freelancer/ce6f665020db70278890e8b1a2136812", icon: "M20 6H4a2 2 0 00-2 2v8a2 2 0 002 2h16a2 2 0 002-2V8a2 2 0 00-2-2zm-8 10a4 4 0 110-8 4 4 0 010 8z", vb: "0 0 24 24" },
  { label: "Buy Me a Coffee", handle: "buymeacoffee.com/jonathanperis", href: "https://buymeacoffee.com/jonathanperis", icon: "M4 5h12v7a5 5 0 01-5 5H9a5 5 0 01-5-5V5zm12 2h2a3 3 0 010 6h-2V7zm-1 12H5a1 1 0 000 2h10a1 1 0 100-2z", vb: "0 0 24 24" },
];
