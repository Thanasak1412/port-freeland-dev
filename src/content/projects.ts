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
    slug: "e-commerce-dashboard",
    title: "E-Commerce Analytics Dashboard",
    summary: "A real-time dashboard for e-commerce businesses to track sales, inventory, and customer insights with predictive analytics.",
    role: "Lead Frontend Engineer",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Recharts", "Supabase"],
    tags: ["Dashboard", "Analytics", "SaaS"],
    period: "2023",
    problem: "Small to medium e-commerce business owners lacked a unified view of their data, often relying on scattered spreadsheets and disconnected tools, leading to delayed decision-making.",
    solution: "Built a centralized dashboard aggregating data from Shopify and WooCommerce APIs. Implemented real-time WebSocket updates for order tracking and used machine learning models (via Python backend) to forecast inventory needs.",
    results: [
      "Reduced time-to-insight for store owners from hours to seconds.",
      "Predicted low stock events with 90% accuracy, reducing stockouts.",
      "Scaled to support 500+ active merchants."
    ],
    screenshots: [
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2670&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2426&auto=format&fit=crop"
    ],
    links: {
      demo: "https://demo.example.com",
      github: "https://github.com/example/repo"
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
