"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Container } from "@/components/layout/Container"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ArrowUpRight } from "lucide-react"
import { useLanguage } from "@/lib/i18n"
import { content } from "@/content/site"

const featuredProjects = [
  {
    title: "Freelance Starter Website",
    description: "A production-ready bilingual starter website for freelancers and SMEs with reusable sections, SEO routes, and contact form handling.",
    tags: ["Next.js", "TypeScript", "Bilingual"],
    role: "Full-Stack Developer",
    highlights: ["Centralized EN/TH content for quick customization", "Built reusable sections for common business website pages"],
    link: "/projects/freelance-starter-website",
  },
  {
    title: "Social Media App",
    description: "Full-stack social platform with real-time messaging, notifications, and media sharing capabilities.",
    tags: ["React", "Node.js", "Socket.io"],
    role: "Full Stack Developer",
    highlights: ["Scaled to 10k concurrent users", "Optimized database queries for 100ms response"],
    link: "/projects/social-media-app",
  },
  {
    title: "Task Management Tool",
    description: "Collaborative task manager with drag-and-drop kanban boards and team workspaces.",
    tags: ["Vue.js", "Firebase", "Pinia"],
    role: "Frontend Architect",
    highlights: ["Designed custom drag-and-drop library", "Built offline-first functionality"],
    link: "/projects/task-management",
  },
   {
    title: "Real Estate Platform",
    description: "Property listing platform with advanced search filters and map integration.",
    tags: ["Next.js", "PostgreSQL", "Google Maps API"],
    role: "Backend Lead",
    highlights: ["Migrated legacy monolithic app to microservices", "Implemented geospatial search"],
    link: "/projects/real-estate-platform",
  },
]

export function FeaturedProjectsSection() {
  const { language } = useLanguage()
  const t = content[language].projects

  return (
    <section className="py-24 section-spacing bg-muted/5 border-t">
      <Container className="space-y-12">
        <div className="flex flex-col items-center gap-4 text-center">
            <h2 className="text-3xl font-extrabold tracking-tight md:text-5xl">
                {t.title}
            </h2>
            <p className="max-w-175 text-lg text-muted-foreground">
                {t.subtitle}
            </p>
        </div>
        
        <div className="mx-auto grid gap-8 md:grid-cols-2">
          {featuredProjects.map((project, index) => (
             <motion.div
                key={project.title}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
             >
                <Card className="flex h-full flex-col overflow-hidden transition-all hover:shadow-xl hover:border-primary/50 group">
                    <CardHeader>
                        <div className="flex items-start justify-between">
                            <div className="space-y-1">
                                <CardTitle className="text-xl group-hover:text-primary transition-colors">
                                    <Link href={project.link} className="focus:outline-none">
                                        <span className="absolute inset-0 z-10" aria-hidden="true" />
                                        {project.title}
                                    </Link>
                                </CardTitle>
                                <CardDescription className="text-sm font-medium text-foreground/80">
                                    {project.role}
                                </CardDescription>
                            </div>
                            <ArrowUpRight className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
                        </div>
                    </CardHeader>
                    <CardContent className="space-y-4 flex-1">
                        <p className="text-muted-foreground text-sm leading-relaxed">
                            {project.description}
                        </p>
                        
                        <div className="space-y-2">
                             <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Highlights</div>
                             <ul className="list-disc list-inside text-xs text-muted-foreground space-y-1 ml-1">
                                {project.highlights.map((highlight) => (
                                    <li key={highlight}>{highlight}</li>
                                ))}
                             </ul>
                        </div>
                    </CardContent>
                    <CardFooter>
                         <div className="flex flex-wrap gap-2">
                            {project.tags.map((tag) => (
                                <Badge key={tag} variant="secondary" className="font-normal">
                                    {tag}
                                </Badge>
                            ))}
                         </div>
                    </CardFooter>
                </Card>
             </motion.div>
          ))}
        </div>
        
        <div className="flex justify-center mt-8">
            <Button variant="outline" size="lg" asChild>
                <Link href="/projects">View All Projects</Link>
            </Button>
        </div>
      </Container>
    </section>
  )
}
