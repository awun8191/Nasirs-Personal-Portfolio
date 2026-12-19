// Verified content for the Hybrid Editorial Swiss portfolio homepage.
// Every number here is real and confirmed. See docs/DESIGN-SYSTEM.md section 7.
// Do not add figures that are not in this module or src/data/caseStudies.ts.

export const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#projects" },
  { label: "Skills", href: "#skills" },
];

// About: value proposition and scope.
export const ABOUT_STATEMENT = [
  "I engineer production backends, web platforms, and mobile apps for startups and institutions.",
  "Electrical and Electronics Engineering graduate from ABUAD, bridging scalable APIs, edge storage, cross-platform mobile apps, and AI-integrated workflows.",
];

export const CREDENTIALS = [
  { label: "Shipped", value: "11 production & open-source systems" },
  { label: "Scale", value: "2,000+ textbooks & 1M+ semantic chunks indexed" },
  { label: "Architecture", value: "Zero-baseline-cost edge & cloud backends" },
];

export type SkillCardItem = {
  name: string;
  logo?: string;
  note: string;
};

export type SkillCluster = {
  title: string;
  items: SkillCardItem[];
};

export const SKILL_CLUSTERS: SkillCluster[] = [
  {
    title: "Backend",
    items: [
      {
        name: "Python",
        logo: "/logos/python.svg",
        note: "Core language across backend services and the 2,000+ PDF ingestion pipeline.",
      },
      {
        name: "FastAPI",
        logo: "/logos/fastapi.svg",
        note: "Async, typed REST APIs powering Vigil, NUESA Academia, AWUN, and TRAKS.",
      },
      {
        name: "PostgreSQL",
        logo: "/logos/postgresql.svg",
        note: "Relational persistence, job queues, and pgvector state for production workloads.",
      },
    ],
  },
  {
    title: "Frontend and mobile",
    items: [
      {
        name: "React",
        logo: "/logos/react.svg",
        note: "Responsive web interfaces, client state systems, and production storefronts.",
      },
      {
        name: "Flutter",
        logo: "/logos/flutter.svg",
        note: "Cross-platform Android-first apps shipped to students on Google Play.",
      },
    ],
  },
  {
    title: "Cloud and infrastructure",
    items: [
      {
        name: "Google Cloud",
        logo: "/logos/google-cloud.svg",
        note: "Containerized services on Cloud Run with zero-scale baseline economics.",
      },
      {
        name: "Cloudflare",
        logo: "/logos/cloudflare.svg",
        note: "Workers, D1 SQLite, R2 object storage, Queues, and Vectorize at the edge.",
      },
      {
        name: "AWS",
        logo: "/logos/aws.svg",
        note: "Compute instances, S3 storage pipelines, and IAM production environments.",
      },
      {
        name: "Docker",
        logo: "/logos/docker.svg",
        note: "Multi-stage container builds and isolated execution sandboxes in Vigil.",
      },
      {
        name: "Firebase",
        logo: "/logos/firebase.svg",
        note: "Identity verification, Firestore realtime sync, and push messaging.",
      },
    ],
  },
  {
    title: "AI systems",
    items: [
      {
        name: "Gemini",
        logo: "/logos/ai.svg",
        note: "Syllabus indexing, multimodal OCR fallback, and structured generation.",
      },
      {
        name: "OpenAI",
        logo: "/logos/openai.svg",
        note: "Tool-calling agent loops and structured JSON workflows in production.",
      },
      {
        name: "Anthropic",
        logo: "/logos/anthropic.svg",
        note: "Long-context reasoning and multi-step agent verification.",
      },
      {
        name: "Meta",
        logo: "/logos/meta.svg",
        note: "Open-weights Llama models evaluated for local and private inference.",
      },
      {
        name: "Qwen",
        logo: "/logos/qwen.svg",
        note: "Open-weights multilingual and coding models for self-hosted pipelines.",
      },
      {
        name: "RAG pipelines",
        note: "2,000+ academic PDFs turned into 1M+ deduplicated semantic chunks.",
      },
      {
        name: "Decision models",
        note: "XGBoost classifiers and Bayesian Knowledge Tracing adaptive scoring.",
      },
      {
        name: "LLM integrations",
        note: "Resumable tool-calling loops with human approval gates and sandboxing.",
      },
      {
        name: "Embeddings",
        note: "BGE-M3 dense vectors and sub-500ms cosine similarity retrieval.",
      },
    ],
  },
];

export type ProjectCategory = "AI / BACKEND" | "WEB" | "MOBILE";

export const PROJECT_FILTERS: readonly ("ALL" | ProjectCategory)[] = [
  "ALL",
  "AI / BACKEND",
  "WEB",
  "MOBILE",
];

export type Tool = {
  name: string;
  tags: string[];
  note: string;
  status: string;
  logo?: string;
  relatedProjectIds?: string[];
};

export const TOOLS: Tool[] = [
  {
    name: "Python",
    tags: ["BACKEND", "AI", "DATA"],
    note: "The workhorse behind the AI systems here. The RAG pipeline that turned 2,000+ PDFs into 1M+ semantic chunks is Python end to end.",
    status: "ACTIVE TOOL",
    logo: "/logos/python.svg",
    relatedProjectIds: ["vigil", "rag", "elegant-radiance-luxe", "nuesa", "awun"],
  },
  {
    name: "FastAPI",
    tags: ["HIGH-PERFORMANCE APIS"],
    note: "Async, typed, measurable. Every API in this portfolio runs on it, including TRAKS vector search that answers in under 500ms.",
    status: "PRODUCTION",
    logo: "/logos/fastapi.svg",
    relatedProjectIds: ["vigil", "elegant-radiance-luxe", "nuesa", "awun"],
  },
  {
    name: "React",
    tags: ["FRONTEND", "UI SYSTEMS"],
    note: "Modern, responsive client interfaces, interactive state systems, and component architectures. Fast, fluid web applications.",
    status: "PRODUCTION",
    logo: "/logos/react.svg",
    relatedProjectIds: ["vigil", "engineering-hub", "queen-brique", "elegant-radiance-luxe"],
  },
  {
    name: "Flutter",
    tags: ["CROSS-PLATFORM", "MOBILE"],
    note: "Android-first clients for Engineering Hub, TRAKS, and NUESA Academia. One codebase, shipped to real users.",
    status: "PRODUCTION",
    logo: "/logos/flutter.svg",
    relatedProjectIds: ["engineering-hub"],
  },
  {
    name: "PostgreSQL",
    tags: ["RELATIONAL DB", "SQL"],
    note: "Structured data persistence, complex relations, ACID transactions, and optimized indexing for heavy production workloads.",
    status: "PRODUCTION",
    logo: "/logos/postgresql.svg",
    relatedProjectIds: ["vigil"],
  },
  {
    name: "Firebase",
    tags: ["BAAS", "REALTIME", "AUTH"],
    note: "Rapid application infrastructure: Firestore realtime synchronization, authentication, cloud storage, and push messaging.",
    status: "PRODUCTION",
    logo: "/logos/firebase.svg",
    relatedProjectIds: ["engineering-hub", "elegant-radiance-luxe", "nuesa", "awun"],
  },
  {
    name: "Docker",
    tags: ["CONTAINERS", "DEVOPS"],
    note: "Reproducible container environments, multi-stage builds, and standardized deployments across development and cloud hosts.",
    status: "PRODUCTION",
    logo: "/logos/docker.svg",
    relatedProjectIds: ["vigil"],
  },
  {
    name: "Cloudflare",
    tags: ["EDGE", "WORKERS", "R2"],
    note: "Ultra-low latency edge compute and storage: Workers, R2, and D1. The NUESA worker is 461 lines and streams PDFs straight to R2.",
    status: "PRODUCTION",
    logo: "/logos/cloudflare.svg",
    relatedProjectIds: ["engineering-hub", "elegant-radiance-luxe", "nuesa-website", "nuesa", "awun"],
  },
  {
    name: "Google Cloud (GCP)",
    tags: ["CLOUD RUN", "CONTAINERS"],
    note: "Containerized deployments and microservices via Cloud Run, managed storage pipelines, and automated cloud workloads.",
    status: "PRODUCTION",
    logo: "/logos/google-cloud.svg",
    relatedProjectIds: ["elegant-radiance-luxe", "awun"],
  },
  {
    name: "AWS",
    tags: ["CLOUD INFRASTRUCTURE", "S3"],
    note: "Resilient cloud infrastructure: EC2 compute, S3 object storage pipelines, IAM policies, and production server environments.",
    status: "PRODUCTION",
    logo: "/logos/aws.svg",
  },
  {
    name: "AI Systems",
    tags: ["AI INTEGRATIONS", "LLM INTEGRATIONS", "RAG SYSTEMS", "DECISION MODELS"],
    note: "I implement language models into products: retrieval augmented generation systems, embeddings, and the decision models behind user-facing features.",
    status: "ACTIVE TOOL",
    logo: "/logos/ai.svg",
    relatedProjectIds: ["vigil", "rag", "nuesa", "awun"],
  },
];

export type ProjectEntry = {
  id: string;
  title: string;
  line: string;
  href: string;
  tags: string[];
  categories: ProjectCategory[];
  fact: string;
  heroFeatured?: {
    label: string;
    tagline: string;
  };
  liveUrl?: string;
  githubUrl?: string;
  playStoreUrl?: string;
  screenshots?: string[];
  visual?: { src: string; alt: string; contain?: boolean };
};

export const PROJECTS: ProjectEntry[] = [
  {
    id: "vens",
    title: "VENS",
    line: "VENS is a campus marketplace where students buy, sell, and get items delivered on campus. Built as a fast, mobile-first storefront with instant search and ordering.",
    href: "https://store.vensonline.com/shop",
    tags: ["NEXT.JS", "MARKETPLACE", "PWA"],
    categories: ["WEB"],
    fact: "Campus Marketplace · Live",
    liveUrl: "https://store.vensonline.com/shop",
    visual: {
      src: "/projects/vens.jpg",
      alt: "VENS brand banner reading vens. Everything. Sorted.",
      contain: true,
    },
  },
  {
    id: "vigil",
    title: "Vigil",
    line: "Vigil is a self-hosted assistant that watches your inbox, tasks, and deadlines. It sends an action card for each event and runs the approved work in a Docker sandbox. A paused run keeps its state in PostgreSQL, not in memory.",
    href: "/projects/vigil",
    tags: ["FASTAPI", "DOCKER", "POSTGRES"],
    categories: ["AI / BACKEND", "WEB"],
    fact: "OPEN SOURCE · 612 TESTS",
    heroFeatured: {
      label: "SELF-HOSTED AI AGENT",
      tagline: "A proactive assistant with Docker-sandboxed runs and durable PostgreSQL state.",
    },
    githubUrl: "https://github.com/awun8191/vigil",
    visual: {
      src: "/projects/vigil-dashboard.png",
      alt: "Vigil home dashboard with briefing, tasks, memory and usage panels",
    },
  },
  {
    id: "engineering-hub",
    title: "Engineering Hub",
    line: "Engineering Hub gives each student an adaptive quiz. The quiz selects the next question from the last answer. More than 250 students use it across the faculty.",
    href: "/projects/engineering-hub",
    tags: ["FLUTTER", "REACT", "CLOUDFLARE D1"],
    categories: ["MOBILE", "WEB", "AI / BACKEND"],
    fact: "250+ STUDENTS · PLAY STORE",
    liveUrl: "https://engineeringhub.nuesaabuad.ng/",
    playStoreUrl:
      "https://play.google.com/store/apps/details?id=com.engineeringhub.engineeringhub&pcampaignid=web_share",
    screenshots: [
      "/projects/1.png",
      "/projects/2.png",
      "/projects/3.png",
      "/projects/4.png",
      "/projects/5.png",
      "/projects/6.png",
      "/projects/7.png",
      "/projects/8.png",
    ],
    visual: {
      src: "/projects/engineering-hub-logo.png",
      alt: "Engineering Hub platform logo",
      contain: true,
    },
  },
  {
    id: "queen-brique",
    title: "QueenBrique",
    line: "QueenBrique makes bridal and ceremonial clothes in Abuja. The site shows the collection and the services. A client books a fitting through WhatsApp.",
    href: "https://www.queenbrique.com/",
    tags: ["REACT", "WEB PLATFORM"],
    categories: ["WEB"],
    fact: "ABUJA · LIVE CLIENT",
    heroFeatured: {
      label: "Bespoke Fashion House",
      tagline: "Editorial digital showcase and direct WhatsApp fitting bookings for an Abuja bridal house.",
    },
    liveUrl: "https://www.queenbrique.com/",
    visual: {
      src: "/projects/queen-brique.png",
      alt: "QueenBrique website interface",
    },
  },
  {
    id: "elegant-radiance-luxe",
    title: "Elegant Radiance Luxe",
    line: "Elegant Radiance Luxe is a website that sells clothes and beauty products. It holds stock for 30 minutes while the buyer pays. The infrastructure has a baseline cost of zero.",
    href: "/projects/elegant-radiance-luxe",
    tags: ["FASTAPI", "CLOUD RUN", "D1 / R2"],
    categories: ["WEB", "AI / BACKEND"],
    fact: "$0.00 BASELINE INFRA",
    heroFeatured: {
      label: "Hybrid Cloud Commerce",
      tagline: "Zero-baseline-cost luxury storefront bridging Cloud Run, Cloudflare D1, and Paystack.",
    },
    liveUrl: "https://elegantradianceluxe.com/",
    visual: {
      src: "/projects/elegant-radiance-luxe.webp",
      alt: "Elegant Radiance Luxe online storefront hero",
    },
  },
  {
    id: "rag",
    title: "RAG Data Pipeline",
    line: "The pipeline reads academic PDF documents. It corrects the page orientation with OpenCV and extracts the text with OCR. It made one million text chunks from 2,000 documents.",
    href: "/projects/rag-data-pipeline",
    tags: ["PYTHON", "OPENCV", "HYBRID OCR"],
    categories: ["AI / BACKEND"],
    fact: "1M+ CHUNKS · 2,000 PDFS",
    githubUrl: "https://github.com/awun8191/CourseGen",
    visual: {
      src: "/assets/diagrams/rag-data-pipeline-01.svg",
      alt: "RAG Data Pipeline architecture schematic from PDF ingestion to Gemini retrieval",
      contain: true,
    },
  },
  {
    id: "soiling-detection",
    title: "Soiling Detection System",
    line: "An off-grid, sensor-only system that keeps solar panels clean in Harmattan dust. A Raspberry Pi Pico runs an always-on 2.64 mW trigger, and a Pi Zero 2 W wakes on alarm to confirm soiling with XGBoost.",
    href: "/projects/soiling-detection",
    tags: ["PI PICO", "XGBOOST", "EMBEDDED AI"],
    categories: ["AI / BACKEND"],
    fact: "99.98% Accuracy · 2.64 mW",
    visual: {
      src: "/projects/soiling-prototype.jpg",
      alt: "Soiling Detection System wiring diagram with solar panel, Raspberry Pi Pico, and sensors",
      contain: true,
    },
  },
  {
    id: "traks",
    title: "TRAKS",
    line: "A community-powered incident reporting and SOS platform. Users report incidents with geolocation, verify alerts collectively, and search past reports by meaning through Cloudflare Vectorize in under 500ms.",
    href: "/projects/traks",
    tags: ["FLUTTER", "FASTAPI", "VECTORIZE"],
    categories: ["MOBILE", "AI / BACKEND"],
    fact: "Vector Search <500ms",
    visual: {
      src: "/projects/traks-app.png",
      alt: "TRAKS mobile incident reporting and safety map app mockup",
    },
  },
  {
    id: "nuesa-website",
    title: "NUESA Engineering Portal",
    line: "The portal is the website for the Faculty of Engineering at ABUAD. It holds a digital library of 2,000 textbooks for nine departments. Cloudflare sends each book to the reader.",
    href: "https://nuesaabuad.ng/",
    tags: ["WEB PORTAL", "CLOUDFLARE", "CDN"],
    categories: ["WEB"],
    fact: "2,000 TEXTBOOKS · 9 DEPTS",
    liveUrl: "https://nuesaabuad.ng/",
    visual: {
      src: "/projects/nuesa-website.png",
      alt: "NUESA ABUAD website and digital library",
    },
  },
  {
    id: "nuesa",
    title: "NUESA Academia Engine",
    line: "The engine is the learning backend for the Faculty of Engineering at ABUAD. A Cloudflare Worker of 461 lines sends each document to R2 storage. Gemini indexes the syllabus and Redis caches the result.",
    href: "/projects/nuesa-academia",
    tags: ["FASTAPI", "WORKERS", "R2 / GEMINI"],
    categories: ["AI / BACKEND"],
    fact: "461-LINE WORKER",
    heroFeatured: {
      label: "Faculty Learning Engine",
      tagline: "461-line Cloudflare Worker, R2 textbook streaming, and real-time syllabus coverage analytics.",
    },
    visual: {
      src: "/projects/nuesa-academia.jpg",
      alt: "NUESA Academia dashboard with syllabus coverage",
    },
  },
  {
    id: "awun",
    title: "AWUN",
    line: "AWUN sells goods in a chat. A seller writes a request and the system builds the sales page. The system checks each payment and tracks the stock.",
    href: "/projects/awun",
    tags: ["AI AGENTS", "FASTAPI", "PAYSTACK"],
    categories: ["AI / BACKEND", "WEB"],
    fact: "AI SOCIAL COMMERCE · LIVE",
    heroFeatured: {
      label: "AI Social Commerce",
      tagline: "Conversational storefront builder with automated Paystack verification and live inventory control.",
    },
    liveUrl: "https://www.awun.dev/",
    visual: {
      src: "/projects/awun.webp",
      alt: "AWUN landing page hero and vendor dashboard preview",
    },
  },
];

export const CONTACTS = [
  { label: "Email", href: "mailto:nasirdaud2015@gmail.com" },
  { label: "GitHub", href: "https://github.com/awun8191" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/nasir-dauda-729357361/" },
];

export const CLOSING_SIGN_OFF =
  "Every good product begins with a good plan.";

export const STATUS_LINE = "Open to collaboration";
