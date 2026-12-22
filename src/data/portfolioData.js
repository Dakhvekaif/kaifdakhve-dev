export const PROFILE = {
  brand: "<Kaif/D>",
  firstName: "KAIF",
  fullName: "KAIF DAKHVE",
  role: "BACKEND & FULL-STACK ENGINEER",
  location: "Mumbai, India",
  tagline:
    "I engineer production backends, high-throughput REST APIs, and full-stack web systems that turn complex business logic into reliable software.",
  email: "kaifdaakve@gmail.com",
  github: "https://github.com/Dakhvekaif",
  linkedin: "https://www.linkedin.com/in/kaifdakhve/",
  hashnode: "https://hashnode.com/@kaifdakhve",
  photoUrl: "/kaif.webp",
  resumeUrl: "/Kaif_Dakhve_Resume.pdf",
  status: "OPEN TO BACKEND / FULL-STACK ROLES",
};

export const METRICS = [
  {
    value: "5+",
    label: "PRODUCTION SYSTEMS",
    detail: "Live client & business apps shipped end-to-end",
  },
  {
    value: "30+",
    label: "REST APIs BUILT",
    detail: "Auth, billing, catalog, RBAC & payment flows",
  },
  {
    value: "6s → <1s",
    label: "API LATENCY CUT",
    detail: "83%+ speedup verified via Locust load testing",
  },
  {
    value: "1+ YR",
    label: "PRODUCTION EXP",
    detail: "Shipping Django, DRF, MySQL & React systems in prod",
  },
];

export const SKILL_GROUPS = [
  {
    id: "backend",
    num: "01",
    layerCode: "L2 // API & BUSINESS LOGIC",
    title: "Backend & APIs",
    subtitle: "Python 3.11 • Django • DRF • Node.js",
    skills: [
      "Python",
      "Django",
      "Django REST Framework",
      "REST APIs",
      "JWT / Google OAuth",
      "RBAC",
      "Razorpay Integration",
      "Node.js",
    ],
  },
  {
    id: "database",
    num: "02",
    layerCode: "L3 // DATA & STORAGE",
    title: "Databases & Modeling",
    subtitle: "Relational schemas, double-entry & query tuning",
    skills: [
      "MySQL",
      "PostgreSQL",
      "Query Optimization",
      "Double-Entry Accounting",
      "Cloudinary Storage",
    ],
  },
  {
    id: "frontend",
    num: "03",
    layerCode: "L1 // CLIENT INTERFACE",
    title: "Frontend Engineering",
    subtitle: "Fast SPAs, state management & SEO",
    skills: [
      "React",
      "Vite",
      "Redux",
      "Tailwind CSS",
      "Bootstrap",
      "JavaScript",
      "HTML5",
      "CSS",
    ],
  },
  {
    id: "devops",
    num: "04",
    layerCode: "L4 // INFRA & QA",
    title: "DevOps, Deploy & QA",
    subtitle: "Load testing, API verification & pipelines",
    skills: [
      "Docker",
      "GitHub Actions",
      "Locust",
      "Postman",
      "GoDaddy cPanel",
      "Vercel",
      "Git & GitHub",
    ],
  },
];

export const PROJECTS = [
  {
    id: "swiss-aromas",
    fileTag: "parfum_api.py",
    badge: "E-COMMERCE • API",
    title: "Swiss Aromas E-Commerce API",
    subtitle: "PRODUCTION BACKEND • 2026",
    summary:
      "Multi-origin luxury perfume e-commerce backend supporting India & Switzerland pricing, variant-level filtering, Razorpay payments, and admin analytics.",
    highlights: [
      "Cut /api/products response time from 6s to <1s via ORM tuning & Locust load tests",
      "Built 30+ DRF endpoints: JWT + Google OAuth, Razorpay signature verification, CGST rounding & coupons",
      "Automated deployments via GitHub Actions CI/CD (FTP/SSH) with Postman API test suites",
    ],
    stack: [
      "Django",
      "DRF",
      "MySQL",
      "Razorpay",
      "Locust",
      "Postman",
      "GitHub Actions",
    ],
    liveUrl: null,
    statusLabel: "PROPRIETARY / PROD",
    mockupType: "ecommerce",
    previewImage: null, // e.g. '/projects/swiss-aromas.png'
  },
  {
    id: "society-erp",
    fileTag: "housing_erp.sys",
    badge: "ERP • ACCOUNTING",
    title: "Housing Society ERP & Accounting",
    subtitle: "MULTI-TENANT PLATFORM • ONGOING",
    summary:
      "Multi-tenant housing society ERP engineered for real-world co-operative society bookkeeping, member billing, and role-based governance.",
    highlights: [
      "Double-entry voucher accounting engine with account groups, ledgers, contra entries & carry-forward dues",
      "Role-Based Access Control (RBAC), society KYC uploads & previous-year dues CSV/Excel import-export",
      "Maintained parallel staging & production GoDaddy cPanel deployments with OpenAPI/Swagger docs",
    ],
    stack: ["Python 3.11", "Django", "DRF", "MySQL", "RBAC", "OpenAPI"],
    liveUrl: "https://accountpromanagement.com/",
    statusLabel: "LIVE API DOCS",
    mockupType: "erp",
    previewImage: null,
  },
  {
    id: "mallika-hospital",
    fileTag: "mallika_web.app",
    badge: "HEALTHCARE • FULL-STACK",
    title: "Mallika Superspeciality Hospital",
    subtitle: "HIGH-TRAFFIC PLATFORM • 2026",
    summary:
      "Production hospital web platform handling live patient traffic, doctor directories, department browsing, appointment booking, and an integrated hospital chatbot.",
    highlights: [
      "Built Django + MySQL backend with doctor/department management and timestamped appointment tracking",
      "Implemented technical SEO: doctor profile slugs, dynamic XML sitemaps & structured metadata",
      "Deployed unified React/Vite frontend and Django API on GoDaddy cPanel via Phusion Passenger",
    ],
    stack: ["Django", "DRF", "React", "Vite", "Tailwind CSS", "MySQL"],
    liveUrl: "https://mallikahospital.co.in/",
    statusLabel: "LIVE SITE",
    mockupType: "hospital",
    previewImage: null,
  },
  {
    id: "aflaak-edu",
    fileTag: "aflaak_edu.jsx",
    badge: "EDTECH • WEB APP",
    title: "AflaakEdu Platform",
    subtitle: "INSTITUTIONAL WEB APP • 2026",
    summary:
      "Fast, mobile-first institutional website built to capture student admission enquiries and route educator onboarding applications cleanly.",
    highlights: [
      "Responsive single-page React + Vite architecture with instant load speeds on Vercel",
      "Integrated structured student enquiry flows and teacher recruitment onboarding",
      "Configured Hostinger custom DNS, sitemap.xml, and robots.txt for search indexing",
    ],
    stack: ["React", "Vite", "Tailwind CSS", "Vercel", "SEO"],
    liveUrl: "https://aflaakedu.co.in/",
    statusLabel: "LIVE SITE",
    mockupType: "edtech",
    previewImage: null,
  },
  {
    id: "husnoor-infotech",
    fileTag: "husnoor_corp.web",
    badge: "AGENCY • PRODUCTION",
    title: "Husnoor Infotech",
    subtitle: "COMPANY WEBSITE • 2026",
    summary:
      "Official company web presence showcasing digital engineering, web platform delivery, and enterprise software services.",
    highlights: [
      "Engineered clean responsive service showcases and client enquiry touchpoints",
      "Managed domain DNS, SSL certificates, and production hosting configuration",
      "Optimized core web vitals and mobile usability across devices",
    ],
    stack: ["React", "Tailwind CSS", "DNS & SSL", "cPanel"],
    liveUrl: "https://husnoorinfotech.in/",
    statusLabel: "LIVE SITE",
    mockupType: "agency",
    previewImage: null,
  },
];

export const TIMELINE = [
  {
    period: "DEC 2025 — PRESENT",
    role: "Backend & Full-Stack Developer",
    org: "Husnoor Infotech • Mumbai",
    points: [
      "Architecting and maintaining Django/DRF + MySQL production backends for ERP, healthcare, and e-commerce clients.",
      "Owned end-to-end API performance optimization, Razorpay payment pipelines, and GitHub Actions CI/CD deployments.",
    ],
  },
  {
    period: "2021 — 2025",
    role: "B.E. in Computer Science & Engineering (AI & ML)",
    org: "G.V. Acharya Institute of Engineering & Technology",
    points: [
      "Built strong foundations in data structures, relational databases, software engineering, and machine learning.",
    ],
  },
];

export const BEYOND_CODE = [
  {
    title: "Python Under the Hood",
    badge: "ONGOING",
    isOngoing: true,
    platform: "Hashnode • Beyond the Syntax",
    description:
      "Writing a technical deep-dive series unpacking CPython execution internals, memory management, references, and mutability.",
    link: null, // Replace with your Hashnode series URL
  },
  {
    title: "Python & Machine Learning Mentoring",
    badge: "MENTORING",
    isOngoing: false,
    platform: "1-on-1 Tutoring",
    description:
      "Mentored students in Python standard library fundamentals and core Machine Learning concepts with practical, intuition-first walkthroughs.",
    link: null,
  },
];
