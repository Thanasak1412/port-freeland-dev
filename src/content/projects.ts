export interface Project {
  slug: string
  title: string
  summary: string
  role: string
  techStack: string[]
  tags: string[]
  period: string
  problem: string
  solution: string
  results: string[]
  screenshots: string[]
  links: {
    demo?: string
    github?: string
  }
}

export const projects: Project[] = [
  {
    slug: "freelance-starter-website",
    title: "Freelance Starter Website",
    summary: "A production-ready bilingual starter website for freelancers and SMEs, built with reusable sections, SEO routes, theme support, and an SMTP-powered contact form.",
    role: "Full-Stack Developer",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui", "Nodemailer", "Zod"],
    tags: ["Portfolio Reference", "Business Website", "SME", "Next.js", "Bilingual"],
    period: "2026",
    problem: "Freelancers and small businesses often need a professional website quickly, but rebuilding common sections such as services, pricing, FAQ, portfolio, contact, SEO, and bilingual content from scratch takes unnecessary time.",
    solution: "Built a reusable website starter with centralized EN/TH content, reusable UI sections, dark and light themes, responsive layouts, SEO metadata, sitemap and robots routes, and a real SMTP-backed contact form with validation.",
    results: [
      "Created a clean starting point for freelance, SME, and business landing page projects.",
      "Centralized bilingual content so copy, navigation, services, pricing, FAQ, and contact text can be customized quickly.",
      "Documented the architecture and included real screenshots for portfolio review."
    ],
    screenshots: [
      "/projects/freelance-starter-website/home-light.png",
      "/projects/freelance-starter-website/home-dark.png",
      "/projects/freelance-starter-website/services.png",
      "/projects/freelance-starter-website/contact-form-success.png"
    ],
    links: {
      github: "https://github.com/Thanasak1412/freelance-starter-website"
    }
  },
  {
    slug: "social-media-app",
    title: "Connect: Social Platform",
    summary: "A modern social networking application focused on privacy and real-time interaction for niche communities.",
    role: "Full Stack Developer",
    techStack: ["React", "Node.js", "Socket.io", "PostgreSQL", "Redis"],
    tags: ["Social", "Mobile-First", "Real-time"],
    period: "2022",
    problem: "Existing platforms were too noisy and algorithm-driven, making it hard for tight-knit communities to maintain genuine connections without distraction.",
    solution: "Developed a chronological feed system with granular privacy controls. Architected a real-time chat system using Socket.io and Redis for ephemeral messaging, ensuring low latency and high reliability.",
    results: [
      "Onboarded 10,000+ users in the first month.",
      "Maintained 99.9% uptime during peak viral traffic.",
      "Message delivery latency stayed under 100ms globally."
    ],
    screenshots: [
      "https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=2574&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1611162616475-46b635cb6868?q=80&w=2574&auto=format&fit=crop"
    ],
    links: {
      github: "https://github.com/example/social-app"
    }
  },
  {
    slug: "task-management-tool",
    title: "Flow: Task Management",
    summary: "Collaborative project management tool featuring Kanban boards, Gantt charts, and team velocity tracking.",
    role: "Frontend Architect",
    techStack: ["Vue.js", "Pinia", "Firebase", "D3.js"],
    tags: ["Productivity", "B2B", "Tooling"],
    period: "2024",
    problem: "Remote teams struggled with async collaboration on complex projects, as existing tools were either too simple or overly complex enterprise software.",
    solution: "Designed an intuitive drag-and-drop interface for Kanban boards. Integrated offline-first capabilities using Firestore persistence so users could work without internet connection and sync later.",
    results: [
      "Increased user daily active time by 40% compared to previous solution.",
      "Seamless offline support praised by users in unstable connection areas.",
      "Successfully deployed to 50+ enterprise clients."
    ],
    screenshots: [
      "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?q=80&w=2672&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1531403009284-440f080d1e12?q=80&w=2670&auto=format&fit=crop"
    ],
    links: {
      demo: "https://flow.example.com"
    }
  },
  {
    slug: "real-estate-platform",
    title: "Urban Living Real Estate",
    summary: "High-performance property listing platform with advanced geospatial search and virtual tour integrations.",
    role: "Backend Lead",
    techStack: ["Next.js", "Go", "PostGIS", "AWS", "Google Maps API"],
    tags: ["Real Estate", "Marketplace", "Maps"],
    period: "2023",
    problem: "Legacy platform suffered from slow search queries and poor map performance when handling thousands of property markers.",
    solution: "Rewrite of the backend using Go for high concurrency. Implemented PostGIS for efficient geospatial queries and clustered map markers on the frontend to improve rendering performance.",
    results: [
      "Search query time reduced by 85%.",
      "Map rendering remains smooth with 50,000+ markers.",
      "Lead generation increased by 25% due to better UX."
    ],
    screenshots: [
      "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=2573&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=2670&auto=format&fit=crop"
    ],
    links: {
      demo: "https://realestate.example.com",
      github: "https://github.com/example/real-estate"
    }
  }
]
